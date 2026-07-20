"use client";

import Link from "next/link";
import { useEscrowStore, fmtAmount } from "@/lib/store";
import { StatusBadge } from "@/components/ui/StatusBadge";

export default function ClientDashboard() {
  const { escrows } = useEscrowStore();
  const fundable = escrows.filter((e) => ["created","funded","inreview","revision","approved","released"].includes(e.status));

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <h1 className="text-xl font-bold mb-1">Client</h1>
      <p className="text-[var(--muted)] text-sm mb-6">Fund escrows, review deliveries, and release payments.</p>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-[var(--bg3)] border border-[var(--border)] rounded-xl p-5"><div className="text-2xl font-bold mb-1">1</div><div className="text-xs text-[var(--muted)]">Awaiting your funding</div></div>
        <div className="bg-[var(--bg3)] border border-[var(--border)] rounded-xl p-5"><div className="text-2xl font-bold text-yellow-400 mb-1">1</div><div className="text-xs text-[var(--muted)]">Delivery to review</div></div>
        <div className="bg-[var(--bg3)] border border-[var(--border)] rounded-xl p-5"><div className="text-2xl font-bold text-green-400 mb-1">1</div><div className="text-xs text-[var(--muted)]">Ready to release</div></div>
      </div>

      <div className="space-y-4">
        {fundable.map((e) => (
          <div key={e.id} className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 hover:border-[var(--teal)] transition-colors">
            <div className="flex items-start justify-between mb-2">
              <span className="font-semibold">{e.milestone}</span>
              <StatusBadge status={e.status} />
            </div>
            <p className="text-xs text-[var(--muted)] mb-4">{e.agency} · Due {e.due}</p>
            <div className="flex items-center justify-between">
              <span className="font-bold">{fmtAmount(e.amount)} {e.asset}</span>
              <div>
                {e.status === "created" && <Link href={`/client/fund/${e.id}`} className="bg-[var(--teal)] text-black text-xs font-semibold px-3 py-1.5 rounded-lg">Fund escrow</Link>}
                {e.status === "inreview" && <Link href={`/client/review/${e.id}`} className="bg-[var(--teal)] text-black text-xs font-semibold px-3 py-1.5 rounded-lg">Review delivery</Link>}
                {e.status === "approved" && <Link href={`/client/release/${e.id}`} className="bg-[var(--teal)] text-black text-xs font-semibold px-3 py-1.5 rounded-lg">Release funds</Link>}
                {!["created","inreview","approved"].includes(e.status) && <Link href={`/client/fund/${e.id}`} className="border border-[var(--border)] text-xs px-3 py-1.5 rounded-lg hover:bg-[var(--bg3)] transition-colors">View</Link>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
