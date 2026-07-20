"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEscrowStore, calcFee, calcNet, fmtAmount } from "@/lib/store";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { FeeBreakdown } from "@/components/ui/FeeBreakdown";

export default function AgencyEscrow({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { getEscrow, submitMilestone, updateStatus } = useEscrowStore();
  const [summary, setSummary] = useState("");
  const [links, setLinks] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const e = getEscrow(id);
  if (!e) return <div className="max-w-2xl mx-auto px-6 py-8"><p>Escrow not found.</p></div>;

  const shareLink = `https://escrow.app/fund/${e.id}`;
  const netAmt = calcNet(e.amount, e.feeBps);

  const handleCopy = () => { navigator.clipboard.writeText(shareLink); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const handleSubmit = () => {
    if (!summary.trim()) return alert("Add a delivery summary");
    submitMilestone(e.id, summary, links, notes);
    router.refresh();
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/agency" className="border border-[var(--border)] text-sm px-3 py-1.5 rounded-lg hover:bg-[var(--bg3)] transition-colors">Back</Link>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap"><span className="font-bold">{e.milestone}</span><StatusBadge status={e.status} /></div>
          <div className="text-xs text-[var(--muted)] font-mono mt-0.5">{e.id} · {e.client}</div>
        </div>
      </div>

      {/* Action panel */}
      {e.status === "created" && (
        <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
          <h2 className="font-bold mb-2">Share funding link</h2>
          <p className="text-[var(--muted)] text-sm mb-4">Send this link to your client so they can review the terms and fund the escrow.</p>
          <div className="flex items-center gap-2 bg-[var(--bg3)] border border-[var(--border)] rounded-lg px-4 py-2.5">
            <input readOnly value={shareLink} className="flex-1 bg-transparent border-none p-0 text-xs font-mono" />
            <button onClick={handleCopy} className="bg-[var(--teal)] text-black text-xs font-semibold px-3 py-1.5 rounded-lg">{copied ? "Copied!" : "Copy"}</button>
          </div>
        </div>
      )}

      {(e.status === "funded" || e.status === "revision") && (
        <>
          {e.status === "revision" && (
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-4 text-yellow-400 text-sm">
              <strong>Changes requested:</strong> {e.revisionNotes}
            </div>
          )}
          <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
            <h2 className="font-bold mb-4">{e.status === "revision" ? "Resubmit delivery" : "Submit milestone delivery"}</h2>
            <div className="mb-4"><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Delivery summary *</label><textarea rows={3} className="resize-y" value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Describe what was delivered..." /></div>
            <div className="mb-4"><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Deliverable links</label><input value={links} onChange={(e) => setLinks(e.target.value)} placeholder="https://..." /></div>
            <div className="mb-4"><label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">Notes</label><textarea rows={2} className="resize-y" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Additional context..." /></div>
          </div>
          <button onClick={handleSubmit} className="w-full bg-[var(--teal)] text-black font-semibold py-2.5 rounded-lg hover:opacity-90 mb-4">
            {e.status === "revision" ? "Resubmit for review" : "Submit for review"}
          </button>
        </>
      )}

      {e.status === "inreview" && (
        <div className="bg-teal-500/10 border border-teal-500/20 rounded-xl p-4 mb-4 text-[var(--muted)] text-sm">Your delivery is under client review.</div>
      )}
      {e.status === "approved" && (
        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 mb-4 text-green-400 text-sm">Delivery approved. Awaiting client to release funds.</div>
      )}
      {e.status === "released" && (
        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 mb-4 text-green-400 text-sm">Funds released. {fmtAmount(netAmt)} {e.asset} sent to your wallet.</div>
      )}

      {/* Escrow details */}
      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
        <h2 className="font-bold mb-4">Escrow details</h2>
        <FeeBreakdown amount={e.amount} feeBps={e.feeBps} asset={e.asset} />
        <div className="grid grid-cols-2 gap-4 mt-4 mb-4">
          <div><p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">Client</p><p className="font-semibold text-sm">{e.client}</p><p className="font-mono text-xs text-[var(--muted)]">{e.clientWallet}</p></div>
          <div><p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">Agency</p><p className="font-semibold text-sm">{e.agency}</p><p className="font-mono text-xs text-[var(--muted)]">{e.agencyWallet}</p></div>
        </div>
        <hr className="border-[var(--border)] my-4" />
        <div className="mb-3"><p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">Description</p><p className="text-sm text-[var(--muted)]">{e.description}</p></div>
        <div><p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">Acceptance criteria</p><p className="text-sm text-[var(--muted)]">{e.criteria}</p></div>
      </div>

      <div className="text-center">
        <Link href={`/viewer/${e.id}`} className="text-sm border border-[var(--border)] px-4 py-2 rounded-lg hover:bg-[var(--bg3)] transition-colors">Open shared viewer</Link>
      </div>
    </div>
  );
}
