"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEscrowStore } from "@/lib/store";

export default function ClientReview({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { getEscrow, updateStatus } = useEscrowStore();
  const e = getEscrow(id);
  if (!e) return <div className="max-w-2xl mx-auto px-6 py-8"><p>Escrow not found.</p></div>;

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/client" className="border border-[var(--border)] text-sm px-3 py-1.5 rounded-lg hover:bg-[var(--bg3)] transition-colors">Back</Link>
        <div><h1 className="text-xl font-bold">Review delivery</h1><p className="text-[var(--muted)] text-sm">{e.milestone} · {e.agency}</p></div>
      </div>

      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
        <h2 className="font-bold mb-4">Delivery submitted by agency</h2>
        <div className="mb-3"><p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">Delivery summary</p><p className="text-sm">{e.deliverySummary || "--"}</p></div>
        <div className="mb-3"><p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">Deliverable links</p><p className="text-sm text-[var(--teal)]">{e.deliveryLinks || "--"}</p></div>
        <div><p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">Notes from agency</p><p className="text-sm text-[var(--muted)]">{e.deliveryNotes || "--"}</p></div>
      </div>

      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-6">
        <h2 className="font-bold mb-2">Acceptance criteria</h2>
        <p className="text-sm text-[var(--muted)]">{e.criteria}</p>
      </div>

      <div className="flex gap-3">
        <Link href={`/client/changes/${e.id}`} className="flex-1 bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-medium py-2.5 rounded-lg hover:bg-red-500/20 transition-colors text-center">Request changes</Link>
        <button onClick={() => { updateStatus(e.id, "approved"); router.push("/client"); }} className="flex-1 bg-[var(--teal)] text-black font-semibold py-2.5 rounded-lg hover:opacity-90">Approve delivery</button>
      </div>
    </div>
  );
}
