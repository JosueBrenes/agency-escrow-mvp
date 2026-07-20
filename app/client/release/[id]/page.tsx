"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEscrowStore, fmtAmount, calcFee, calcNet } from "@/lib/store";
import { FeeBreakdown } from "@/components/ui/FeeBreakdown";

export default function ClientRelease({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { getEscrow, updateStatus } = useEscrowStore();
  const e = getEscrow(id);
  if (!e) return <div className="max-w-2xl mx-auto px-6 py-8"><p>Escrow not found.</p></div>;

  const netAmt = calcNet(e.amount, e.feeBps);

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/client" className="border border-[var(--border)] text-sm px-3 py-1.5 rounded-lg hover:bg-[var(--bg3)] transition-colors">Back</Link>
        <div><h1 className="text-xl font-bold">Release funds</h1><p className="text-[var(--muted)] text-sm">Final breakdown before signing.</p></div>
      </div>

      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
        <h2 className="font-bold mb-4">Release breakdown - visible before signing</h2>
        <FeeBreakdown amount={e.amount} feeBps={e.feeBps} asset={e.asset} feeAddress={e.feeAddress} showAddress />
      </div>

      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
        <h2 className="font-bold mb-3">Approved delivery</h2>
        <div className="mb-3"><p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">Summary</p><p className="text-sm">{e.deliverySummary}</p></div>
        <div><p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">Links</p><p className="text-sm text-[var(--teal)]">{e.deliveryLinks}</p></div>
      </div>

      <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6 text-red-400 text-sm">
        This action is irreversible. Funds will be sent to <span className="font-mono">{e.agencyWallet}</span> minus the platform fee.
      </div>

      <div className="flex gap-3">
        <Link href="/client" className="flex-1 border border-[var(--border)] text-sm py-2.5 rounded-lg hover:bg-[var(--bg3)] transition-colors text-center">Cancel</Link>
        <button onClick={() => { updateStatus(e.id, "released"); router.push("/client"); }} className="flex-[2] bg-[var(--teal)] text-black font-semibold py-2.5 rounded-lg hover:opacity-90">Release {fmtAmount(netAmt)} {e.asset}</button>
      </div>
    </div>
  );
}
