# Agency Escrow MVP

A UI-only prototype for a one-milestone escrow system between agencies and clients, built as part of a UX bounty on GrantFox.

**Live demo:** https://agency-escrow-mvp-josue-brenes-projects.vercel.app

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Zustand (client-side state)

## Features

- Agency dashboard with escrow list and status badges
- Create escrow form with all required fields and live fee preview
- Share funding link flow
- Client funding screen with fee breakdown before funding
- Milestone submission and resubmission
- Client review with approve or request changes
- Release funds screen with gross/fee/net breakdown before signing
- Shared escrow viewer with activity timeline and tx placeholders
- Happy path and revision loop both complete without dead ends
- Responsive layout (mobile and desktop)

## Running locally

```bash
npm install
npm run dev
```

## Notes

This is a UI-only prototype. Connect wallet, funding, signing and transactions are all mocked. There is no real Stellar / Trustless Work integration and no backend. State resets on page reload. Not intended for production use.
