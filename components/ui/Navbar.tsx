"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEscrowStore } from "@/lib/store";

export function Navbar() {
  const pathname = usePathname();
  const { walletConnected, connectWallet } = useEscrowStore();

  const navLinks = [
    { href: "/agency", label: "Agency" },
    { href: "/client", label: "Client" },
    { href: "/viewer/esc-006", label: "Viewer" },
  ];

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <nav className="bg-[var(--bg2)] border-b border-[var(--border)] px-6 h-14 flex items-center gap-1 sticky top-0 z-50">
      <Link href="/" className="flex items-center gap-2 font-bold text-[var(--text)] mr-4">
        <div className="w-8 h-8 bg-[var(--teal)] rounded-lg flex items-center justify-center text-black">
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        </div>
        <span>Agency Escrow</span>
      </Link>

      {navLinks.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
            isActive(href)
              ? "bg-[var(--bg3)] text-[var(--text)]"
              : "text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--bg3)]"
          }`}
        >
          {label}
        </Link>
      ))}

      <div className="ml-auto flex items-center gap-2">
        <button
          onClick={connectWallet}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg3)] text-sm hover:border-[var(--teal)] transition-colors"
        >
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h2"/>
          </svg>
          {walletConnected ? "GA7K...9YLM" : "Connect wallet"}
        </button>
      </div>
    </nav>
  );
}
