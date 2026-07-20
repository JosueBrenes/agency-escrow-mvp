"use client";

import Link from "next/link";
import { useEscrowStore, fmtAmount } from "@/lib/store";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EscrowStatus } from "@/lib/types";

const ACTION_LABEL: Record<EscrowStatus, string> = {
  created: "Share funding link",
  funded: "Submit milestone",
  inreview: "Awaiting review",
  revision: "Resubmit delivery",
  approved: "Awaiting release",
  released: "View details",
  closed: "View details",
};

export default function AgencyDashboard() {
  const { escrows } = useEscrowStore();
  const active = escrows.filter((e) => !["released", "closed"].includes(e.status)).length;
  const needsAction = escrows.filter((e) => ["funded", "revision"].includes(e.status)).length;

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold mb-1">Escrows</h1>
          <p className="text-[var(--muted)] text-sm">Create escrows, share funding links, and submit milestone deliveries.</p>
        </div>
        <Link href="/agency/create" className="inline-flex items-center gap-2 bg-[var(--teal)] text-black text-sm font-medium px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
          + Create escrow
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { value: escrows.length, label: "Total escrows" },
          { value: active, label: "Active" },
          { value: needsAction, label: "Needs your action", highlight: true },
        ].map(({ value, label, highlight }) => (
          <div key={label} className="bg-[var(--bg3)] border border-[var(--border)] rounded-xl p-5">
            <div className={`text-2xl font-bold mb-1 ${highlight ? "text-yellow-400" : ""}`}>{value}</div>
            <div className="text-xs text-[var(--muted)]">{label}</div>
          </div>
        ))}
      </div>

      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {["Milestone", "Client", "Amount", "Status", "Due date", "Action"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs text-[var(--muted)] font-semibold uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {escrows.map((e) => (
              <tr key={e.id} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--bg3)] transition-colors cursor-pointer" onClick={() => window.location.href = `/agency/escrow/${e.id}`}>
                <td className="px-4 py-3">
                  <div className="font-semibold text-sm">{e.milestone}</div>
                  <div className="text-xs text-[var(--muted)] font-mono mt-0.5">{e.id}</div>
                </td>
                <td className="px-4 py-3 text-sm">{e.client}</td>
                <td className="px-4 py-3 text-sm font-semibold">{fmtAmount(e.amount)} {e.asset}</td>
                <td className="px-4 py-3"><StatusBadge status={e.status} /></td>
                <td className="px-4 py-3 text-sm text-[var(--muted)]">{e.due}</td>
                <td className="px-4 py-3">
                  <Link href={`/agency/escrow/${e.id}`} className="text-xs border border-[var(--border)] px-3 py-1.5 rounded-lg hover:bg-[var(--bg3)] transition-colors" onClick={(ev) => ev.stopPropagation()}>
                    {ACTION_LABEL[e.status]}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
