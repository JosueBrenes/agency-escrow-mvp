"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEscrowStore, calcFee, calcNet, fmtAmount } from "@/lib/store";

const EXAMPLE = {
  clientName: "Northwind Labs", clientEmail: "pm@northwindlabs.com", clientWallet: "GD4KQXNF3XPJF2RXOHXWSZDXFRMTXL37VTBE",
  agencyName: "Pixel Studio", agencyEmail: "hello@pixelstudio.io", agencyWallet: "GA7KQXNF9YLM2PQXRA4BZMKV3LTXHYWDL38",
  milestoneTitle: "Brand website redesign Phase 1",
  description: "Full redesign of the brand website including homepage, about, services, and contact pages.",
  criteria: "Figma file with all screens delivered, responsive at mobile/tablet/desktop, brand guide applied.",
  amount: 1250, asset: "USDC", due: "2026-07-28", feeBps: 30,
  feeAddress: "GF3KQFEE1XPJF2RXOHXWSZDXFRMTXL37VTBE", visibility: "public" as const,
};

export default function CreateEscrow() {
  const router = useRouter();
  const { createEscrow } = useEscrowStore();
  const [form, setForm] = useState({ clientName:"", clientEmail:"", clientWallet:"", agencyName:"", agencyEmail:"", agencyWallet:"", milestoneTitle:"", description:"", criteria:"", amount:0, asset:"USDC", due:"", feeBps:30, feeAddress:"", visibility:"public" as const });

  const set = (k: string, v: string | number) => setForm((f) => ({ ...f, [k]: v }));
  const fillExample = () => setForm(EXAMPLE as typeof form);
  const feeAmt = calcFee(form.amount, form.feeBps);
  const netAmt = calcNet(form.amount, form.feeBps);

  const handleSubmit = () => {
    if (!form.clientName || !form.clientWallet || !form.milestoneTitle || !form.amount) return alert("Fill in all required fields");
    const id = createEscrow({ ...form });
    router.push(`/agency/escrow/${id}`);
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/agency" className="border border-[var(--border)] text-sm px-3 py-1.5 rounded-lg hover:bg-[var(--bg3)] transition-colors">Back</Link>
        <div className="flex-1">
          <h1 className="text-xl font-bold">Create a new escrow</h1>
          <p className="text-[var(--muted)] text-sm">Define the milestone, terms, and parties.</p>
        </div>
        <button onClick={fillExample} className="text-sm px-3 py-1.5 rounded-lg border border-[var(--teal)] text-[var(--teal)] hover:bg-teal-500/10 transition-colors">Fill example</button>
      </div>

      {/* Client */}
      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
        <h2 className="font-bold mb-4">Client</h2>
        <div className="mb-4"><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Client name *</label><input value={form.clientName} onChange={(e) => set("clientName", e.target.value)} placeholder="Acme Corp" /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Client email</label><input type="email" value={form.clientEmail} onChange={(e) => set("clientEmail", e.target.value)} placeholder="pm@client.com" /></div>
          <div><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Client wallet *</label><input value={form.clientWallet} onChange={(e) => set("clientWallet", e.target.value)} placeholder="GD4K...3XLM" /></div>
        </div>
      </div>

      {/* Agency */}
      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
        <h2 className="font-bold mb-4">Agency</h2>
        <div className="mb-4"><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Agency name *</label><input value={form.agencyName} onChange={(e) => set("agencyName", e.target.value)} placeholder="Your Agency Name" /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Agency email</label><input type="email" value={form.agencyEmail} onChange={(e) => set("agencyEmail", e.target.value)} placeholder="hello@agency.io" /></div>
          <div><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Agency wallet *</label><input value={form.agencyWallet} onChange={(e) => set("agencyWallet", e.target.value)} placeholder="GA7K...9YLM" /></div>
        </div>
      </div>

      {/* Milestone */}
      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
        <h2 className="font-bold mb-4">Milestone</h2>
        <div className="mb-4"><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Milestone title *</label><input value={form.milestoneTitle} onChange={(e) => set("milestoneTitle", e.target.value)} placeholder="e.g. Brand website redesign" /></div>
        <div className="mb-4"><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Description *</label><textarea className="resize-y" rows={3} value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="Describe what will be delivered..." /></div>
        <div><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Acceptance criteria *</label><textarea className="resize-y" rows={3} value={form.criteria} onChange={(e) => set("criteria", e.target.value)} placeholder="How will the client evaluate delivery?" /><p className="text-xs text-[var(--muted)] mt-1">The client reviews against these criteria before releasing funds.</p></div>
      </div>

      {/* Payment */}
      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
        <h2 className="font-bold mb-4">Payment and platform fee</h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Amount *</label><input type="number" value={form.amount || ""} onChange={(e) => set("amount", parseFloat(e.target.value) || 0)} placeholder="1250" /></div>
          <div><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Asset</label><select value={form.asset} onChange={(e) => set("asset", e.target.value)}><option>USDC</option><option>EURC</option><option>XLM</option></select></div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Due date</label><input type="date" value={form.due} onChange={(e) => set("due", e.target.value)} /></div>
          <div><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Platform fee (bps)</label><input type="number" value={form.feeBps} onChange={(e) => set("feeBps", parseInt(e.target.value) || 0)} /><p className="text-xs text-[var(--muted)] mt-1">30 bps = 0.3%</p></div>
        </div>
        <div><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Platform fee address *</label><input value={form.feeAddress} onChange={(e) => set("feeAddress", e.target.value)} placeholder="GF3K...FEE1" /></div>
      </div>

      {/* Roles */}
      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
        <h2 className="font-bold mb-3">Roles and visibility <span className="text-xs text-[var(--muted)] font-normal">(read-only MVP)</span></h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div><p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-2">Agency roles</p><div className="flex flex-wrap gap-1">{["Creator","Receiver","Milestone Marker"].map((r)=><span key={r} className="px-2 py-0.5 rounded-full text-xs bg-teal-500/10 text-teal-400 border border-teal-500/20">{r}</span>)}</div></div>
          <div><p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-2">Client roles</p><div className="flex flex-wrap gap-1">{["Funder","Approver","Release Signer"].map((r)=><span key={r} className="px-2 py-0.5 rounded-full text-xs bg-teal-500/10 text-teal-400 border border-teal-500/20">{r}</span>)}</div></div>
        </div>
        <div><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Visibility</label><select value={form.visibility} onChange={(e) => set("visibility", e.target.value)}><option value="public">Public</option><option value="private">Private</option></select></div>
      </div>

      {/* Summary */}
      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-6">
        <h2 className="font-bold mb-4">Summary</h2>
        <div className="bg-[var(--bg3)] border border-[var(--border)] rounded-xl p-4 space-y-1">
          <div className="flex justify-between text-sm py-1.5"><span className="text-[var(--muted)]">Milestone</span><span className="font-semibold">{form.milestoneTitle || "Untitled milestone"}</span></div>
          <div className="flex justify-between text-sm py-1.5"><span className="text-[var(--muted)]">Gross amount</span><span className="font-bold">{fmtAmount(form.amount)} {form.asset}</span></div>
          <div className="flex justify-between text-sm py-1.5"><span className="text-[var(--muted)]">Platform fee ({form.feeBps / 100}% / {form.feeBps} bps)</span><span className="text-yellow-400">{fmtAmount(feeAmt)} {form.asset}</span></div>
          <div className="flex justify-between text-sm py-3 border-t border-[var(--border)] mt-2 font-bold text-base"><span>Agency receives on release</span><span className="text-[var(--teal)]">{fmtAmount(netAmt)} {form.asset}</span></div>
        </div>
        <p className="text-xs text-[var(--muted)] mt-3">Fee is shown to the client before they fund.</p>
      </div>

      <div className="flex gap-3">
        <Link href="/agency" className="flex-1 border border-[var(--border)] text-sm py-2.5 rounded-lg hover:bg-[var(--bg3)] transition-colors text-center">Cancel</Link>
        <button onClick={handleSubmit} className="flex-[2] bg-[var(--teal)] text-black text-sm font-semibold py-2.5 rounded-lg hover:opacity-90 transition-opacity">Create escrow</button>
      </div>
    </div>
  );
}
