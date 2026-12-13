// Applies supabase/schema.sql to an in-memory Postgres with a minimal Supabase stub and checks tenant isolation.
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const db = new PGlite();
await db.exec(`
create role anon; create role authenticated; create role service_role bypassrls;
create schema auth; create schema storage;
create table auth.users(id uuid primary key, raw_user_meta_data jsonb default '{}');
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true),'')::uuid $$;
create function auth.role() returns text language sql stable as $$ select current_user::text $$;
create table storage.buckets(id text primary key, name text, public boolean, file_size_limit int);
create table storage.objects(bucket_id text, name text);
create function storage.foldername(n text) returns text[] language sql as $$ select string_to_array(n,'/') $$;
alter table storage.objects enable row level security;
`);
await db.exec(readFileSync(new URL("../supabase/schema.sql", import.meta.url), "utf8"));
await db.exec("grant usage on schema auth to authenticated, anon");

const A = "00000000-0000-0000-0000-00000000000a", B = "00000000-0000-0000-0000-00000000000b";
await db.query("insert into auth.users(id, raw_user_meta_data) values ($1,'{\"company\":\"A Co\"}'), ($2,'{}')", [A, B]);
const org = async (u) => (await db.query("select id from organizations where owner_id=$1", [u])).rows[0].id;
const orgA = await org(A), orgB = await org(B);
const as = async (u) => { await db.exec(`reset role; select set_config('test.uid','${u}',false); set role authenticated;`); };
const fails = async (sql, p) => assert.rejects(db.query(sql, p));
let n = 0; const ok = (m) => console.log("ok", ++n, m);

await as(A);
const lead = (await db.query("insert into leads(org_id,name) values ($1,'Jo') returning id", [orgA])).rows[0].id;
ok("member can insert own lead");
await as(B);
assert.equal((await db.query("select * from leads")).rows.length, 0); ok("other org cannot read it");
assert.equal((await db.query("update leads set name='x' where id=$1 returning id", [lead])).rows.length, 0); ok("other org cannot update it");
await fails("insert into leads(org_id,name) values ($1,'x')", [orgA]); ok("cannot insert into another org");
await fails("insert into messages(org_id,lead_id,body) values ($1,$2,'x')", [orgB, lead]); ok("cannot attach a message to another org's lead");
await fails("update subscriptions set plan='bundle'"); ok("client cannot upgrade its own plan");
assert.equal((await db.query("select consume_ai_credit($1) c", [orgA])).rows[0].c, false); ok("cannot spend another org's credits");
let good = 0; for (let i = 0; i < 52; i++) good += (await db.query("select consume_ai_credit($1) c", [orgB])).rows[0].c ? 1 : 0;
assert.equal(good, 50); ok("free plan stops at 50 AI credits");
await as(A);
const camp = (await db.query("insert into campaigns(org_id,name) values ($1,'C') returning id", [orgA])).rows[0].id;
await db.query("insert into messages(org_id,lead_id,campaign_id,body) values ($1,$2,$3,'hi')", [orgA, lead, camp]);
await db.query("delete from campaigns where id=$1", [camp]);
assert.equal((await db.query("select campaign_id from messages")).rows[0].campaign_id, null); ok("deleting a campaign keeps its messages");
await db.query("delete from leads where id=$1", [lead]);
assert.equal((await db.query("select * from messages")).rows.length, 0); ok("deleting a lead removes its messages");
await db.exec("reset role; set role anon");
await fails("select * from organizations"); ok("signed-out visitors cannot read tables");
await as(A);
await fails("select * from inquiries"); ok("users cannot read contact form entries");
console.log("All database checks passed");
