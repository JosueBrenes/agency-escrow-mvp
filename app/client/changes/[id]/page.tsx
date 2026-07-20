"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEscrowStore } from "@/lib/store";

export default function ClientChanges({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { getEscrow, requestChanges } = useEscrowStore();
  const [notes, setNotes] = useState("");
  const e = getEscrow(id);
  if (!e) return <div className="max-w-2xl mx-auto px-6 py-8"><p>Escrow not found.</p></div>;

  const handleSend = () => {
    if (!notes.trim()) return alert("Add revision notes");
    requestChanges(e.id, notes);
    router.push("/client");
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Link href={`/client/review/${e.id}`} className="border border-[var(--border)] text-sm px-3 py-1.5 rounded-lg hover:bg-[var(--bg3)] transition-colors">Back</Link>
        <div><h1 className="text-xl font-bold">Request changes</h1><p className="text-[var(--muted)] text-sm">Explain what needs to be updated.</p></div>
      </div>

      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-6">
        <h2 className="font-bold mb-4">Revision notes</h2>
        <label className="block text-xs text-[var(--muted)] uppercase tracking-wide mb-1.5">What needs to change? *</label>
        <textarea rows={5} className="resize-y" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. The button variants are missing disabled and loading states..." />
        <p className="text-xs text-[var(--muted)] mt-2">The agency will see these notes and resubmit their delivery.</p>
      </div>

      <div className="flex gap-3">
        <Link href={`/client/review/${e.id}`} className="flex-1 border border-[var(--border)] text-sm py-2.5 rounded-lg hover:bg-[var(--bg3)] transition-colors text-center">Cancel</Link>
        <button onClick={handleSend} className="flex-[2] bg-red-500/10 border border-red-500/30 text-red-400 font-semibold py-2.5 rounded-lg hover:bg-red-500/20 transition-colors">Send revision request</button>
      </div>
    </div>
  );
}
