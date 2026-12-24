# GUITAR WORLD — starter foundation

Premium Next.js storefront foundation for the GUITAR WORLD ecosystem.

## Included
- Next.js App Router + TypeScript + Tailwind foundation.
- Responsive dark premium storefront and mobile layout.
- 55 clearly labelled demonstration catalog records.
- Search, category filters and price sorting.
- Product detail routes.
- Favorites, compare selection and cart count persisted in browser localStorage.
- Guitar Lab and account foundation pages.
- PostgreSQL/Supabase schema with ownership-focused RLS policies.
- Basic security response headers and environment-variable separation.

## Run locally
1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env.local`.
3. Run `npm install`.
4. Run `npm run dev`, then open http://localhost:3000.

No external credentials are required for the current demo storefront.

## Security and production status
This is a starter implementation, not a deployed or production-certified commerce system.
- Browser localStorage is used only for demo cart/favorites/compare. It is not authoritative, cross-device, or suitable for orders.
- Supabase schema is supplied but must be applied and tested in a real project. Add server-side role checks, audit logging, backups, MFA for administrators and reviewed storage policies before production.
- Never expose service-role, payment or AI secrets to the browser. Keep them in server-only environment variables.
- No payment flow is present. Integrate Stripe/Adyen/etc. using server-created payment intents and verified webhooks before accepting orders.
- Product prices and specs in `src/lib/products.ts` are demonstration placeholders, not real offers or verified manufacturer specifications.
- No genuine product photography, 360 frames, 3D assets, licensed audio, AI model or computer-vision service is connected yet.
- Before public launch add CSP with a nonce/hash strategy, CSRF protections for state-changing endpoints, rate limiting, schema validation, upload scanning, moderation, observability and security testing.
- GDPR work required for EU launch: privacy/cookie notices, lawful basis, retention schedule, export/deletion workflows, processor agreements and VAT/shipping rules.

## Suggested next implementation sequence
1. Supabase Auth, server clients, verified role model and storage policies.
2. Replace demo records with normalized database catalog and admin CRUD.
3. Server-backed cart, inventory, VAT, shipping and checkout/webhooks.
4. Product media pipeline, real 360 frame sets and GLB model viewer.
5. Guitar Builder component system and saved configurations.
6. Licensed audio library, AI assistant and image identification APIs.
7. Community moderation, notifications and production monitoring.
