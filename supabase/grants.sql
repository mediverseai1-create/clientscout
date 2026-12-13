-- Table permissions. RLS above still decides which rows each user can touch.
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on public.leads, public.campaigns, public.messages, public.meetings, public.calls,
  public.knowledge, public.ads, public.conversations, public.visits to authenticated;
grant select, update on public.organizations to authenticated;
grant select on public.memberships, public.subscriptions, public.usage to authenticated;
grant all on public.organizations, public.memberships, public.subscriptions, public.usage, public.leads, public.campaigns,
  public.messages, public.meetings, public.calls, public.knowledge, public.ads, public.conversations, public.visits,
  public.inquiries to service_role;
