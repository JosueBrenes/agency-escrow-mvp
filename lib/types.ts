export type EscrowStatus =
  | "created"
  | "funded"
  | "inreview"
  | "revision"
  | "approved"
  | "released"
  | "closed";

export interface Escrow {
  id: string;
  milestone: string;
  client: string;
  clientWallet: string;
  clientEmail: string;
  agency: string;
  agencyWallet: string;
  agencyEmail: string;
  amount: number;
  asset: string;
  status: EscrowStatus;
  due: string;
  feeBps: number;
  feeAddress: string;
  visibility: "public" | "private";
  description: string;
  criteria: string;
  deliverySummary: string;
  deliveryLinks: string;
  deliveryNotes: string;
  revisionNotes: string;
}

export interface CreateEscrowInput {
  clientName: string;
  clientEmail: string;
  clientWallet: string;
  agencyName: string;
  agencyEmail: string;
  agencyWallet: string;
  milestoneTitle: string;
  description: string;
  criteria: string;
  amount: number;
  asset: string;
  due: string;
  feeBps: number;
  feeAddress: string;
  visibility: "public" | "private";
}
