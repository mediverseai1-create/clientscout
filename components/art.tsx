// Original illustrated personas, logo and product mockups (no third-party assets).
export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <svg width="24" height="24" viewBox="163 93 382 382" aria-hidden>
        <path fill={dark ? "#35008e" : "#fff"} d="M541 215C508 143 437 95 358 95C251 95 165 180 165 286C165 362 211 428 282 459L353 404C287 402 235 351 235 285C235 218 289 164 357 164C399 164 435 183 458 215Z"/>
        <path fill={dark ? "#22004f" : "#cfbaf0"} d="M448 356H541C505 428 434 471 354 472L300 471C351 435 405 395 448 356Z"/>
        <path fill={dark ? "#500bd4" : "#cfbaf0"} d="M361 203C364 207 366 216 369 227C379 262 395 274 429 282L446 287L429 292C395 301 379 316 369 350L361 371L353 350C343 316 328 301 294 292L277 287L294 282C328 274 343 262 353 227C356 216 358 207 361 203Z"/>
      </svg>
      <span className="display text-[17px] uppercase tracking-[0.18em]">ClientScout</span>
    </span>
  );
}

export function Face({ who, className = "" }: { who: "nova" | "miles"; className?: string }) {
  const nova = who === "nova";
  return (
    <svg viewBox="0 0 200 220" className={className} role="img" aria-label={nova ? "Nova, the outbound scout (illustration)" : "Miles, the inbound scout (illustration)"}>
      {nova && <path d="M40 190C30 90 50 25 100 25s70 65 60 165z" fill="#221a2b"/>}
      <path d="M22 220c4-48 38-64 78-64s74 16 78 64z" fill={nova ? "#1d1722" : "#1f2a24"}/>
      <rect x="84" y="128" width="32" height="40" rx="14" fill={nova ? "#d9a184" : "#c98f6c"}/>
      <ellipse cx="100" cy="96" rx="42" ry="52" fill={nova ? "#ecb99c" : "#dfa580"}/>
      {nova ? <path d="M57 90c2-45 25-58 50-55 25 2 38 24 36 55-22-4-42-18-52-34-6 18-18 29-34 34z" fill="#221a2b"/>
            : <path d="M56 86c-8-40 18-60 46-58 30 0 50 22 42 58-4-18-10-24-20-28-18 8-42 8-56 0-6 6-9 14-12 28z" fill="#6b4226"/>}
      <g fill="#2b2230"><circle cx="84" cy="98" r="4"/><circle cx="116" cy="98" r="4"/></g>
      <g stroke="#6b3f33" strokeWidth="3" fill="none" strokeLinecap="round"><path d="M76 87q8-5 16 0M108 87q8-5 16 0M88 124q12 9 24 0"/><path d="M100 102v12"/></g>
    </svg>
  );
}

export function Panel({ title, sub, rows, tone, face }: { title: string; sub: string; rows: [string, string, string][]; tone?: "mint"; face?: "nova" | "miles" }) {
  return (
    <div className={`rounded-2xl p-4 sm:p-6 ${tone === "mint" ? "bg-gradient-to-br from-mint to-[#eef7ea]" : "bg-gradient-to-br from-lilac2 to-lilac"}`}>
      <div className="rounded-xl bg-white/80 p-4 text-ink shadow-sm">
        <div className="display text-xl">{title}</div><p className="mb-3 text-xs text-muted">{sub}</p>
        <div className="flex gap-3">
          {face && <div className="hidden w-28 shrink-0 items-end overflow-hidden rounded-lg bg-lilac sm:flex"><Face who={face} className="w-full"/></div>}
          <div className="min-w-0 flex-1 space-y-2">
            {rows.map(([t, s, tag]) => (
              <div key={t} className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 ${tone === "mint" ? "bg-mint/60" : "bg-lilac"}`}>
                <span className="flex min-w-0 items-center gap-2"><span className="h-6 w-6 shrink-0 rounded-full bg-lilac2"/><span className="min-w-0"><b className="block text-[11px]">{t}</b><span className="block text-[10px] text-muted">{s}</span></span></span>
                <span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-bold text-brand">{tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AppMock({ people = false }: { people?: boolean }) {
  const days = ["MON", "TUE", "WED", "THU", "FRI"];
  const ev = ["Discovery call", "Pricing Q&A", "Follow-up", "Demo", "Intro"];
  return (
    <div className="relative mx-auto max-w-[920px] text-left text-ink" role="img" aria-label="Illustration of the ClientScout workspace with sample data">
      <div className="rounded-3xl bg-white/30 p-3"><div className="overflow-hidden rounded-2xl bg-cream shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-4 py-3 text-xs"><span className="text-muted">Calendar · sample data</span><span className="hidden rounded-lg bg-lilac px-3 py-1 sm:block">Calendar · Leads · Analytics</span><span className="rounded-md bg-brand px-3 py-1 text-white">Launch</span></div>
        <div className="flex">
          <div className="hidden w-44 shrink-0 space-y-3 border-r border-line p-3 text-[11px] md:block"><span className="block origin-left scale-[.7]"><Logo dark/></span><p className="text-muted">Manage</p><p>Nova</p><p>Miles</p><p>Campaigns</p><p>Analytics</p></div>
          <div className="min-w-0 flex-1 p-3">
            <div className="display text-lg">Meetings</div><p className="mb-2 text-[10px] text-muted">Every qualified conversation, on one calendar.</p>
            <div className="grid grid-cols-5 gap-1.5">{days.map((d, i) => <div key={d} className="min-w-0 space-y-1.5"><p className="text-center text-[10px] text-muted">{d}<br/><span className="text-base text-ink">{16 + i}</span></p>{[0,1,2,3,4].map((j) => <div key={j} className={`truncate rounded px-1.5 py-2 text-[9px] ${(i + j) % 2 ? "bg-mint/70" : "bg-lilac"}`}>{ev[(i + j * 2) % 5]}</div>)}</div>)}</div>
          </div>
        </div>
      </div></div>
      {people && <>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center"><Face who="nova" className="w-[30%]"/><Face who="miles" className="w-[30%]"/></div>
        <div className="float absolute -left-2 bottom-12 hidden gap-3 rounded-xl bg-lilac p-3 shadow-xl sm:flex"><Face who="nova" className="w-12 rounded-lg bg-lilac2"/><div><p className="text-[10px] text-brand">Nova / Outbound</p><p className="display text-lg">Meeting booked</p></div></div>
        <div className="float absolute -right-2 bottom-4 hidden gap-3 rounded-xl bg-mint p-3 shadow-xl sm:flex"><Face who="miles" className="w-12 rounded-lg bg-white/60"/><div><p className="text-[10px] text-leaf">Miles / Inbound</p><p className="display text-lg">Lead qualified</p></div></div>
      </>}
    </div>
  );
}
