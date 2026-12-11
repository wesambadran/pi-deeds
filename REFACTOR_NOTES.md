# Deeds — Mainnet-Readiness Refactor Notes

This zip contains the refactored "Deeds" codebase implementing the legal,
automation, and Pi Network requirements. Highlights:

## 1. Legal Liability Shield
- `lib/legal/disclaimer.ts` + `components/disclaimer-gate.tsx`: mandatory
  first-login ToS/Disclaimer modal, consent persisted via Pi Browser Local
  Storage (`lib/pi/local-storage.ts`, falls back to `localStorage` outside
  the Pi Browser). Wired into `components/app-wrapper.tsx`.
- `lib/security/compliance.ts`: closed-set category enforcement + bilingual
  (EN/AR) keyword net banning alcohol, narcotics/drugs, pork, firearms/
  weapons, prostitution/immoral services/massage, dating services, gambling.
- `lib/legal/smart-contract-templates.ts`: four pre-approved templates
  (Task Standard, Task Recurring, Marketplace Goods, Marketplace Digital).
  Users only ever select one — no custom human legal drafting is possible.

## 2. Full Automation
- `lib/jury/select-jurors.ts` + `lib/jury/resolve-dispute.ts`: randomized,
  staking-weighted jury selection and automatic vote tallying/resolution.
- `lib/escrow/escrow.ts` + `app/api/escrow/{lock,release}/route.ts`:
  escrow state machine — lock on acceptance, release on mutual confirmation
  or automatically move funds per jury verdict.
- `lib/reputation/reputation-engine.ts` + `app/api/reviews/submit/route.ts`:
  purely algorithmic reputation scoring with automatic restrict/ban
  thresholds — no admin review queue.

## 3. Advanced Pi Network Features
- `lib/pi/share-file.ts`: `Pi.shareFile` wrapper used in dispute evidence,
  task reference photos, and marketplace listing photos
  (`components/pi-share-evidence-button.tsx`).
- `lib/pi/staking.ts`: Pi Staking Data API wrapper gating major-task posting
  and jury-pool eligibility (`STAKING_THRESHOLDS`, cached 5 min per user).
- `lib/pi/local-storage.ts`: Pi Browser local storage for consent,
  preferences, and session cache.

## 4. Cascading Dropdowns (no free text)
- `lib/data.ts`: full Tasks + Marketplace category/subcategory taxonomy.
- `components/cascading-category-select.tsx`: enforces the taxonomy in the
  UI; listing titles are derived via `buildListingTitle()`, never typed.
- `app/tasks/post/page.tsx` and `app/marketplace/sell/page.tsx` rewritten
  around this component plus `components/compliance-checkbox.tsx`.

## 5. Mandatory Compliance Checkbox
- `components/compliance-checkbox.tsx`, enforced client-side and re-checked
  server-side in `lib/security/compliance.ts` (`agreedToTerms` required).

## Dispute / Escrow UI
- `components/dispute-resolution-panel.tsx`: end-to-end demo panel wired
  into `app/tasks/[id]/page.tsx` and `app/marketplace/[id]/page.tsx` —
  accept → lock escrow → confirm completion OR raise dispute → automated
  jury assignment → jury voting → automatic fund release.

## Schema
`prisma/schema.prisma` was extended with staking, reputation, escrow,
evidence-reference, and smart-contract-template fields across `User`,
`Item`, new `Dispute`, `JurorVote`, and `Review` models.

## Before Mainnet Deployment — Outstanding Items
1. Run `npm install` and `npx prisma migrate dev` (this sandbox has no
   network access, so dependencies were not installed here).
2. Set `PI_STAKING_API_BASE` and other Pi Network env vars per
   `lib/system-config.ts` / `lib/pi/staking.ts`.
3. Wire `lib/escrow/escrow.ts` to real Pi payment approve/complete
   server-to-server calls (currently a state-machine stub).
4. `app/reviews/submit/page.tsx` uses `useSearchParams()` in a client
   component — Next.js may want this wrapped in a `<Suspense>` boundary
   for static builds; add one if `next build` flags it.
5. Tune `STAKING_THRESHOLDS` and `REPUTATION_RULES` with the team before
   launch — current values are reasonable placeholders, not final policy.
