# The 2027 Millionaire Playbook

This repository contains the responsive sales site for a five-ebook bundle. It includes the editorial landing page, expandable book details, FAQ, demo checkout, access preview, privacy and terms templates, local GSAP animation, accessibility-aware motion, and the generated cover artwork.

## Current state

- Product price is configured as `$200 USD` in `product.mjs`.
- Checkout is intentionally a demo. It does not collect money or claim a purchase.
- Book page counts, chapters, worksheets, excerpts, delivery timing, contact details, and policy copy still need to be filled from the final PDFs and business decisions.
- The public site currently uses generated CSS/SVG covers. Replace the `cover` fields in `product.mjs` with approved cover assets when available.
- No payment keys, customer data, or ebook PDFs belong in this repository.

## Local development

```bash
npm ci
npm start
```

Open `http://localhost:3000`. Run browser QA with `npm test` while the server is running. The project uses Node's built-in HTTP server and serves GSAP locally from `public/gsap.min.js`.

## Razorpay implementation plan

Use Razorpay Orders and Checkout for the live integration. Keep all secrets server-side.

1. Complete Razorpay account verification and update the website/business profile.
2. Enable the payment methods and international payments required for the offer.
3. Add `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET` as deployment environment variables. Never commit them.
4. Add a server endpoint that creates an order using the server-side price in `product.mjs`, with currency and amount fixed on the server.
5. Open Razorpay Checkout with the returned order ID.
6. Verify the returned signature using Razorpay's official SDK or HMAC implementation.
7. Add a webhook endpoint and verify its signature. Make event handling idempotent using the Razorpay event ID and payment/order ID.
8. Issue access only after a verified successful payment. Handle failed, canceled, duplicate, and missing-email cases.
9. Deliver files through private storage or expiring URLs. Do not expose unrestricted public Google Drive or PDF URLs if link sharing is a concern.
10. Send a receipt/access email and emit `purchase_confirmed` only after server verification.

For a simple first launch, a Razorpay Payment Link can redirect to a success page, but a redirect alone does not prove payment. Use a webhook before granting access.

## Vercel deployment plan

The current server is suitable for local preview. Before deploying to Vercel, convert the request handler into a Vercel Node function or move the frontend to a Vercel-supported framework. Keep `public/` as static assets and put payment/order/webhook endpoints under `api/`.

1. Add a Vercel-compatible entrypoint and `vercel.json` routes.
2. Create a Vercel project connected to this repository.
3. Add Razorpay environment variables in Vercel Project Settings for Preview and Production separately.
4. Set the production domain/project name to `justsaichandra` if it is available.
5. Set the Razorpay webhook URL to the production HTTPS API endpoint.
6. Test Razorpay Test Mode on the Vercel preview URL before enabling Live Mode.
7. Confirm success, failure, cancellation, duplicate webhook, and missing-email handling.

## Content and launch checklist

- [ ] Read all five final PDFs and update titles, chapter lists, worksheets, page counts, and outcomes.
- [ ] Replace generated covers with approved final cover files.
- [ ] Add seller name, support email, delivery timing, and approved privacy/terms text.
- [ ] Decide the refund policy and publish it before taking payment.
- [ ] Confirm $200 USD, currency settlement, taxes, and Razorpay approval.
- [ ] Store the five PDFs privately and test delivery on a new email address.
- [ ] Run `npm test`, keyboard checks, mobile checks, and Lighthouse/accessibility checks.
- [ ] Add analytics only after selecting a provider and documenting data retention.
- [ ] Deploy a preview, complete payment testing, then approve Production deployment.

## Important security notes

Do not put Razorpay secrets, PDF files, customer email addresses, or webhook payloads in Git. Do not trust the success-page redirect as payment proof. The website must never state that a purchase was confirmed until the server has verified the payment or webhook.
