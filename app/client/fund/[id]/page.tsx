"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEscrowStore, fmtAmount, calcFee, calcNet } from "@/lib/store";
import { FeeBreakdown } from "@/components/ui/FeeBreakdown";

export default function ClientFund({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { getEscrow, updateStatus } = useEscrowStore();
  const e = getEscrow(id);
  if (!e) return <div className="max-w-2xl mx-auto px-6 py-8"><p>Escrow not found.</p></div>;

  const handleFund = () => { updateStatus(e.id, "funded"); router.push("/client"); };

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/client" className="border border-[var(--border)] text-sm px-3 py-1.5 rounded-lg hover:bg-[var(--bg3)] transition-colors">Back</Link>
        <div><h1 className="text-xl font-bold">Fund escrow</h1><p className="text-[var(--muted)] text-sm">Review the terms and fee before funding.</p></div>
      </div>

      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
        <h2 className="font-bold mb-4">Escrow terms</h2>
        <div className="mb-3"><p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">Milestone</p><p className="font-semibold">{e.milestone}</p></div>
        <div className="mb-3"><p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">Agency</p><p>{e.agency} <span className="font-mono text-xs text-[var(--muted)]">{e.agencyWallet}</span></p></div>
        <div className="mb-3"><p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">Description</p><p className="text-sm text-[var(--muted)]">{e.description}</p></div>
        <div><p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">Acceptance criteria</p><p className="text-sm text-[var(--muted)]">{e.criteria}</p></div>
      </div>

      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
        <h2 className="font-bold mb-4">Fee breakdown - visible before funding</h2>
        <FeeBreakdown amount={e.amount} feeBps={e.feeBps} asset={e.asset} />
      </div>

      <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 mb-6 text-yellow-400 text-sm">
        Once funded, your {fmtAmount(e.amount)} {e.asset} will be locked until you approve the delivery or the agency resubmits.
      </div>

      <div className="flex gap-3">
        <Link href="/client" className="flex-1 border border-[var(--border)] text-sm py-2.5 rounded-lg hover:bg-[var(--bg3)] transition-colors text-center">Cancel</Link>
        <button onClick={handleFund} className="flex-[2] bg-[var(--teal)] text-black font-semibold py-2.5 rounded-lg hover:opacity-90">Fund {fmtAmount(e.amount)} {e.asset}</button>
      </div>
    </div>
  );
}
