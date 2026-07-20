import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <span className="inline-flex items-center gap-2 bg-[var(--bg2)] border border-[var(--border)] rounded-full px-4 py-1 text-xs text-[var(--muted)] mb-8">
        One-milestone escrow · Testnet prototype
      </span>
      <h1 className="text-3xl font-extrabold leading-tight mb-4">
        Escrow that protects agencies and clients through a single milestone.
      </h1>
      <p className="text-[var(--muted)] text-sm leading-relaxed mb-10 max-w-lg">
        The agency defines the work and shares a funding link. The client funds, reviews the delivery,
        and releases the payment with the platform fee visible before funding and a full gross / fee / net
        breakdown before release.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <Link href="/agency" className="bg-[var(--bg2)] border border-[var(--border)] rounded-2xl p-7 hover:border-[var(--teal)] transition-colors cursor-pointer block">
          <div className="w-12 h-12 rounded-xl bg-[var(--bg3)] flex items-center justify-center text-[var(--teal)] mb-4">
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>
            </svg>
          </div>
          <h3 className="text-base font-bold mb-2">Agency area</h3>
          <p className="text-[var(--muted)] text-sm leading-relaxed mb-4">
            Create escrows, share funding links, and submit your milestone delivery for review.
          </p>
          <div className="flex flex-wrap gap-1 mb-4">
            {["Creator", "Receiver", "Milestone Marker"].map((r) => (
              <span key={r} className="px-2.5 py-0.5 rounded-full text-xs bg-teal-500/10 text-teal-400 border border-teal-500/20">{r}</span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 bg-[var(--teal)] text-black text-sm font-medium px-4 py-2 rounded-lg">
            Enter agency area
          </span>
        </Link>

        <Link href="/client" className="bg-[var(--bg2)] border border-[var(--border)] rounded-2xl p-7 hover:border-[var(--teal)] transition-colors cursor-pointer block">
          <div className="w-12 h-12 rounded-xl bg-[var(--bg3)] flex items-center justify-content:center text-[var(--teal)] mb-4 flex items-center justify-center">
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
            </svg>
          </div>
          <h3 className="text-base font-bold mb-2">Client area</h3>
          <p className="text-[var(--muted)] text-sm leading-relaxed mb-4">
            Fund escrows, review deliveries, request changes, and release funds when satisfied.
          </p>
          <div className="flex flex-wrap gap-1 mb-4">
            {["Funder", "Approver", "Release Signer"].map((r) => (
              <span key={r} className="px-2.5 py-0.5 rounded-full text-xs bg-teal-500/10 text-teal-400 border border-teal-500/20">{r}</span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 bg-[var(--teal)] text-black text-sm font-medium px-4 py-2 rounded-lg">
            Enter client area
          </span>
        </Link>
      </div>

      <Link href="/viewer/esc-006" className="bg-[var(--bg2)] border border-[var(--border)] rounded-2xl p-5 hover:border-[var(--teal)] transition-colors flex items-center gap-4 mb-4 block">
        <div className="w-10 h-10 rounded-xl bg-[var(--bg3)] flex items-center justify-center text-[var(--teal)] shrink-0">
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
          </svg>
        </div>
        <div>
          <div className="font-bold text-sm mb-1">Shared escrow viewer</div>
          <div className="text-[var(--muted)] text-xs">Read-only status, roles, timeline and tx placeholders.</div>
        </div>
      </Link>

      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 mb-4">
        <div className="text-sm font-semibold mb-3">Status lifecycle</div>
        <div className="flex flex-wrap gap-2 mb-3">
          {[
            { label: "Created", cls: "bg-gray-500/15 text-gray-400" },
            { label: "Funded", cls: "bg-blue-500/15 text-blue-400" },
            { label: "In Review", cls: "bg-yellow-500/15 text-yellow-400" },
            { label: "Revision Requested", cls: "bg-red-500/15 text-red-400" },
            { label: "Approved", cls: "bg-green-500/15 text-green-400" },
            { label: "Released", cls: "bg-green-500/15 text-green-400" },
            { label: "Closed", cls: "bg-gray-500/15 text-gray-400" },
          ].map(({ label, cls }) => (
            <span key={label} className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${cls}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current" />{label}
            </span>
          ))}
        </div>
        <p className="text-xs text-[var(--muted)] leading-relaxed">
          Happy path runs Created to Released to Closed, with a Revision Requested loop when the client asks for changes.
        </p>
      </div>

      <div className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-4 flex items-center gap-2 text-xs text-[var(--muted)]">
        Connect wallet, funding, signing and transactions are mocked. No real Stellar / Trustless Work integration, no backend, state resets on reload.
      </div>
    </div>
  );
}
