import { EscrowStatus } from "@/lib/types";

const STATUS_CONFIG: Record<EscrowStatus, { label: string; className: string }> = {
  created:  { label: "Created",            className: "bg-gray-500/15 text-gray-400" },
  funded:   { label: "Funded",             className: "bg-blue-500/15 text-blue-400" },
  inreview: { label: "In Review",          className: "bg-yellow-500/15 text-yellow-400" },
  revision: { label: "Revision Requested", className: "bg-red-500/15 text-red-400" },
  approved: { label: "Approved",           className: "bg-green-500/15 text-green-400" },
  released: { label: "Released",           className: "bg-green-500/15 text-green-400" },
  closed:   { label: "Closed",             className: "bg-gray-500/15 text-gray-400" },
};

export function StatusBadge({ status }: { status: EscrowStatus }) {
  const { label, className } = STATUS_CONFIG[status] ?? STATUS_CONFIG.created;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
