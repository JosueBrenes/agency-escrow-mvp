"use client";

import { use } from "react";
import Link from "next/link";
import { useEscrowStore, fmtAmount, calcFee, calcNet } from "@/lib/store";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { FeeBreakdown } from "@/components/ui/FeeBreakdown";
import { EscrowStatus } from "@/lib/types";

const TIMELINE_STEPS = (status: EscrowStatus, revisionNotes: string, amount: number, feeBps: number, asset: string, id: string) => [
  { done: true, warn: false, label: "Escrow created", meta: `Agency defined terms and milestone - ${id}` },
  { done: ["funded","inreview","revision","approved","released","closed"].includes(status), warn: false, label: "Client funded", meta: `${fmtAmount(amount)} ${asset} locked in escrow` },
  { done: ["inreview","revision","approved","released","closed"].includes(status), warn: false, label: "Milestone submitted", meta: "Agency delivered work for review" },
  ...(revisionNotes ? [{ done: ["revision","approved","released","closed"].includes(status), warn: true, label: "Changes requested", meta: revisionNotes.slice(0, 80) }] : []),
  { done: ["approved","released","closed"].includes(status), warn: false, label: "Delivery approved", meta: "Client reviewed and approved the milestone" },
  { done: ["released","closed"].includes(status), warn: false, label: "Funds released", meta: `${fmtAmount(calcNet(amount, feeBps))} ${asset} sent to agency` },
  { done: status === "closed", warn: false, label: "Escrow closed", meta: "All parties settled" },
];

export default function Viewer({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { escrows, getEscrow } = useEscrowStore();
  const e = getEscrow(id) ?? escrows[0];
  if (!e) return <div className="max-w-2xl mx-auto px-6 py-8"><p>Escrow not found.</p></div>;

  const steps = TIMELINE_STEPS(e.status, e.revisionNotes, e.amount, e.feeBps, e.asset, e.id);

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <h1 className="text-xl font-bold mb-1">Shared Escrow Viewer</h1>
      <p className="text-[var(--muted)] text-sm mb-4">Read-only - any party can view this link.</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {escrows.map((ex) => (
          <Link key={ex.id} href={`/viewer/${ex.id}`} className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${ex.id === e.id ? "border-[var(--teal)] text-[var(--teal)]" : "border-[var(--border)] text-[var(--muted)] hover:bg-[var(--bg3)]"}`}>{ex.id}</Link>
        ))}
      </div>

      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
        <div className="flex items-start justify-between mb-5">
          <div><p className="font-bold text-base">{e.milestone}</p><p className="font-mono text-xs text-[var(--muted)] mt-0.5">{e.id}</p></div>
          <StatusBadge status={e.status} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">Agency</p>
            <p className="font-semibold text-sm">{e.agency}</p>
            <p className="font-mono text-xs text-[var(--muted)]">{e.agencyWallet}</p>
            <div className="flex flex-wrap gap-1 mt-2">{["Creator","Receiver","Milestone Marker"].map((r) => <span key={r} className="px-2 py-0.5 rounded-full text-xs bg-teal-500/10 text-teal-400 border border-teal-500/20">{r}</span>)}</div>
          </div>
          <div>
            <p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">Client</p>
            <p className="font-semibold text-sm">{e.client}</p>
            <p className="font-mono text-xs text-[var(--muted)]">{e.clientWallet}</p>
            <div className="flex flex-wrap gap-1 mt-2">{["Funder","Approver","Release Signer"].map((r) => <span key={r} className="px-2 py-0.5 rounded-full text-xs bg-teal-500/10 text-teal-400 border border-teal-500/20">{r}</span>)}</div>
          </div>
        </div>
      </div>

      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
        <h2 className="font-bold mb-4">Fee breakdown</h2>
        <FeeBreakdown amount={e.amount} feeBps={e.feeBps} asset={e.asset} />
      </div>

      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
        <h2 className="font-bold mb-5">Activity timeline</h2>
        <ul className="space-y-5">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-3 relative">
              {i < steps.length - 1 && <div className="absolute left-3 top-6 bottom-0 w-px bg-[var(--border)]" />}
              <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${s.done ? (s.warn ? "bg-red-500 text-white" : "bg-[var(--teal)] text-black") : "bg-[var(--border)] text-[var(--muted)]"}`}>
                {s.warn ? "!" : "✓"}
              </div>
              <div className="pt-0.5">
                <p className={`text-sm font-semibold ${!s.done ? "text-[var(--muted)]" : ""}`}>{s.label}</p>
                <p className="text-xs text-[var(--muted)] mt-0.5">{s.meta}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5">
        <h2 className="font-bold mb-4">Transactions (mock placeholders)</h2>
        {["released","closed"].includes(e.status) ? (
          <div className="space-y-2">
            <div className="flex justify-between bg-[var(--bg3)] rounded-lg px-4 py-3 text-sm"><span className="text-[var(--muted)]">Fund tx</span><span className="font-mono text-xs">0xfund7c4a...{e.id.slice(-3)}</span></div>
            <div className="flex justify-between bg-[var(--bg3)] rounded-lg px-4 py-3 text-sm"><span className="text-[var(--muted)]">Release tx</span><span className="font-mono text-xs">0xrelease3f9b...{e.id.slice(-3)}</span></div>
          </div>
        ) : (
          <p className="text-sm text-[var(--muted)]">No transactions yet - will appear once the escrow is funded and released.</p>
        )}
      </div>
    </div>
  );
}
