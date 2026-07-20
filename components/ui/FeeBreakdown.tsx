import { calcFee, calcNet, fmtAmount } from "@/lib/store";

interface FeeBreakdownProps {
  amount: number;
  feeBps: number;
  asset: string;
  feeAddress?: string;
  showAddress?: boolean;
}

export function FeeBreakdown({ amount, feeBps, asset, feeAddress, showAddress }: FeeBreakdownProps) {
  const feeAmt = calcFee(amount, feeBps);
  const netAmt = calcNet(amount, feeBps);

  return (
    <div className="bg-[var(--bg3)] border border-[var(--border)] rounded-xl p-4 space-y-1">
      <div className="flex justify-between text-sm py-1.5">
        <span className="text-[var(--muted)]">Gross amount</span>
        <span className="font-semibold">{fmtAmount(amount)} {asset}</span>
      </div>
      <div className="flex justify-between text-sm py-1.5">
        <span className="text-[var(--muted)]">Platform fee ({feeBps} bps = {feeBps / 100}%)</span>
        <span className="text-yellow-400">{fmtAmount(feeAmt)} {asset}</span>
      </div>
      {showAddress && feeAddress && (
        <div className="flex justify-between text-sm py-1.5">
          <span className="text-[var(--muted)]">Fee address</span>
          <span className="font-mono text-xs">{feeAddress}</span>
        </div>
      )}
      <div className="flex justify-between text-sm py-3 border-t border-[var(--border)] mt-2 font-bold text-base">
        <span>Agency receives</span>
        <span className="text-[var(--teal)]">{fmtAmount(netAmt)} {asset}</span>
      </div>
    </div>
  );
}
