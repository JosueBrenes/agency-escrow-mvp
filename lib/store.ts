"use client";

import { create } from "zustand";
import { Escrow, EscrowStatus, CreateEscrowInput } from "./types";

const INITIAL_ESCROWS: Escrow[] = [
  {
    id: "esc-001",
    milestone: "Brand website redesign Phase 1",
    client: "Northwind Labs",
    clientWallet: "GD4KQXNF...3XLM",
    clientEmail: "pm@northwindlabs.com",
    agency: "Pixel Studio",
    agencyWallet: "GA7KQXNF...9YLM",
    agencyEmail: "hello@pixelstudio.io",
    amount: 1250,
    asset: "USDC",
    status: "created",
    due: "Jul 28, 2026",
    feeBps: 30,
    feeAddress: "GF3KQFEE...FEE1",
    visibility: "public",
    description: "Full redesign of the brand website including homepage, about, services, and contact pages.",
    criteria: "Figma file with all screens, responsive at mobile/tablet/desktop, brand guide applied.",
    deliverySummary: "",
    deliveryLinks: "",
    deliveryNotes: "",
    revisionNotes: "",
  },
  {
    id: "esc-002",
    milestone: "Mobile app onboarding flow",
    client: "Fable Health",
    clientWallet: "GB5LQXNF...2YLM",
    clientEmail: "tech@fablehealth.com",
    agency: "Pixel Studio",
    agencyWallet: "GA7KQXNF...9YLM",
    agencyEmail: "hello@pixelstudio.io",
    amount: 3200,
    asset: "USDC",
    status: "funded",
    due: "Aug 2, 2026",
    feeBps: 30,
    feeAddress: "GF3KQFEE...FEE1",
    visibility: "public",
    description: "Design and prototype the complete onboarding flow for the Fable Health mobile app.",
    criteria: "Figma prototype with all onboarding screens, user testing report, handoff specs.",
    deliverySummary: "",
    deliveryLinks: "",
    deliveryNotes: "",
    revisionNotes: "",
  },
  {
    id: "esc-003",
    milestone: "SEO content sprint 10 articles",
    client: "Cedar and Co.",
    clientWallet: "GC8MQXNF...4ZLM",
    clientEmail: "marketing@cedarco.io",
    agency: "Pixel Studio",
    agencyWallet: "GA7KQXNF...9YLM",
    agencyEmail: "hello@pixelstudio.io",
    amount: 2000,
    asset: "USDC",
    status: "inreview",
    due: "Jul 22, 2026",
    feeBps: 30,
    feeAddress: "GF3KQFEE...FEE1",
    visibility: "public",
    description: "Write 10 SEO-optimized articles for the Cedar and Co. blog.",
    criteria: "10 articles 1200-1500 words each, keyword research doc, meta descriptions included.",
    deliverySummary: "All 10 articles completed and uploaded to Google Drive.",
    deliveryLinks: "https://drive.google.com/articles-cedar",
    deliveryNotes: "Articles ready for review.",
    revisionNotes: "",
  },
  {
    id: "esc-004",
    milestone: "Design system component library",
    client: "Orbit Fintech",
    clientWallet: "GD2NQXNF...5WLM",
    clientEmail: "design@orbitfintech.com",
    agency: "Pixel Studio",
    agencyWallet: "GA7KQXNF...9YLM",
    agencyEmail: "hello@pixelstudio.io",
    amount: 5400,
    asset: "USDC",
    status: "revision",
    due: "Jul 25, 2026",
    feeBps: 30,
    feeAddress: "GF3KQFEE...FEE1",
    visibility: "private",
    description: "Create a full design system component library in Figma with tokens, components, and documentation.",
    criteria: "Figma library with 50+ components, design tokens file, Storybook integration guide.",
    deliverySummary: "Delivered Figma library with 52 components and design tokens.",
    deliveryLinks: "https://figma.com/orbit-design-system",
    deliveryNotes: "First delivery complete.",
    revisionNotes: "The button variants are missing disabled and loading states. Also need dark mode tokens.",
  },
  {
    id: "esc-005",
    milestone: "Landing page and paid ads creatives",
    client: "Lumen Retail",
    clientWallet: "GE9PQXNF...7RLM",
    clientEmail: "growth@lumenretail.com",
    agency: "Pixel Studio",
    agencyWallet: "GA7KQXNF...9YLM",
    agencyEmail: "hello@pixelstudio.io",
    amount: 1800,
    asset: "USDC",
    status: "approved",
    due: "Jul 18, 2026",
    feeBps: 30,
    feeAddress: "GF3KQFEE...FEE1",
    visibility: "public",
    description: "Design and develop a conversion-optimized landing page and 6 ad creatives.",
    criteria: "Live landing page URL, 6 ad creatives in correct dimensions, benchmarks doc.",
    deliverySummary: "Landing page live and 6 ad creatives delivered.",
    deliveryLinks: "https://lumenretail.com/summer-launch",
    deliveryNotes: "Benchmarks doc included.",
    revisionNotes: "",
  },
  {
    id: "esc-006",
    milestone: "Quarterly analytics dashboard",
    client: "Vertex Logistics",
    clientWallet: "GF1QQXNF...8SLM",
    clientEmail: "ops@vertexlogistics.com",
    agency: "Pixel Studio",
    agencyWallet: "GA7KQXNF...9YLM",
    agencyEmail: "hello@pixelstudio.io",
    amount: 4100,
    asset: "USDC",
    status: "released",
    due: "Jul 9, 2026",
    feeBps: 30,
    feeAddress: "GF3KQFEE...FEE1",
    visibility: "public",
    description: "Build an analytics dashboard for quarterly logistics KPIs with drill-down filters.",
    criteria: "Dashboard deployed on staging, user guide, data source documentation.",
    deliverySummary: "Dashboard deployed. User guide and data docs included.",
    deliveryLinks: "https://analytics.vertexlogistics.com/q2",
    deliveryNotes: "Ready for final sign-off.",
    revisionNotes: "",
  },
];

interface EscrowStore {
  escrows: Escrow[];
  walletConnected: boolean;
  connectWallet: () => void;
  createEscrow: (input: CreateEscrowInput) => string;
  updateStatus: (id: string, status: EscrowStatus) => void;
  submitMilestone: (id: string, summary: string, links: string, notes: string) => void;
  requestChanges: (id: string, notes: string) => void;
  getEscrow: (id: string) => Escrow | undefined;
}

export const useEscrowStore = create<EscrowStore>((set, get) => ({
  escrows: INITIAL_ESCROWS,
  walletConnected: false,

  connectWallet: () => set((s) => ({ walletConnected: !s.walletConnected })),

  createEscrow: (input) => {
    const id = `esc-${String(get().escrows.length + 1).padStart(3, "0")}`;
    const newEscrow: Escrow = {
      id,
      milestone: input.milestoneTitle,
      client: input.clientName,
      clientWallet: input.clientWallet,
      clientEmail: input.clientEmail,
      agency: input.agencyName,
      agencyWallet: input.agencyWallet,
      agencyEmail: input.agencyEmail,
      amount: input.amount,
      asset: input.asset,
      status: "created",
      due: input.due || "--",
      feeBps: input.feeBps,
      feeAddress: input.feeAddress,
      visibility: input.visibility,
      description: input.description,
      criteria: input.criteria,
      deliverySummary: "",
      deliveryLinks: "",
      deliveryNotes: "",
      revisionNotes: "",
    };
    set((s) => ({ escrows: [newEscrow, ...s.escrows] }));
    return id;
  },

  updateStatus: (id, status) =>
    set((s) => ({
      escrows: s.escrows.map((e) => (e.id === id ? { ...e, status } : e)),
    })),

  submitMilestone: (id, summary, links, notes) =>
    set((s) => ({
      escrows: s.escrows.map((e) =>
        e.id === id
          ? { ...e, status: "inreview", deliverySummary: summary, deliveryLinks: links, deliveryNotes: notes }
          : e
      ),
    })),

  requestChanges: (id, notes) =>
    set((s) => ({
      escrows: s.escrows.map((e) =>
        e.id === id ? { ...e, status: "revision", revisionNotes: notes } : e
      ),
    })),

  getEscrow: (id) => get().escrows.find((e) => e.id === id),
}));

export const calcFee = (amount: number, bps: number) =>
  +(amount * bps / 10000).toFixed(2);

export const calcNet = (amount: number, bps: number) =>
  +(amount - calcFee(amount, bps)).toFixed(2);

export const fmtAmount = (n: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
