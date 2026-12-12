"use client";
import { useActionState } from "react";
import { submitInquiry } from "@/app/actions";
export function InquiryForm({ kind }: { kind: "contact" | "demo" }) {
  const [state, action, pending] = useActionState(submitInquiry, null);
  if (state?.ok) return <p className="card mx-auto max-w-xl p-8 text-center">Thank you. Your message has been received.</p>;
  return (
    <form action={action} className="card mx-auto max-w-xl space-y-4 p-7">
      <input type="hidden" name="kind" value={kind}/>
      <input name="hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden/>
      <label className="block"><span className="label">Name</span><input className="input" name="name" required maxLength={120}/></label>
      <label className="block"><span className="label">Work email</span><input className="input" type="email" name="email" required/></label>
      <label className="block"><span className="label">Company</span><input className="input" name="company" maxLength={120}/></label>
      <label className="block"><span className="label">{kind === "demo" ? "What would you like to see?" : "Message"}</span><textarea className="input" name="message" rows={4} maxLength={2000} required={kind === "contact"}/></label>
      {state?.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
      <button className="btn btn-brand w-full" disabled={pending}>{pending ? "Sending…" : kind === "demo" ? "Request a demo" : "Send message"}</button>
    </form>
  );
}
