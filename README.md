# The 2027 Millionaire Playbook

Run npm start with Node 22+ on port 3000. Set ORIGIN to the canonical origin without a trailing slash for metadata. No runtime dependencies. For QA run npm ci and npm test with Chromium installed at /usr/bin/chromium and a running server. Screenshots go in ../shared. Tests regenerate public/social.png.

## Inventory from the owner brief only
1. The AI Advantage — test an AI opportunity
2. The Growth Bottleneck — identify a constraint
3. The One-Person Powerhouse — design human-reviewed workflows
4. The Revenue Engine — improve profitable processes
5. The 90-Day Breakthrough — plan and measure execution

No PDFs or final cover art supplied. All five page counts, chapter lists, worksheets, excerpts and specific outcomes need PDF review. Discussion prompts are illustrative site copy. Replace generated covers with public/book1.webp etc. Set cover to /book1.webp in product.mjs. Use roughly 5:7 portrait art. Keep private ebooks outside public.

## Before launch
Edit product.mjs for the offer, delivery timing, support, policies and reading time. Verify copy against PDFs. Replace policy templates and their draft headings. Keep noindex until approved. No analytics service receives data. Listen for window playbook CustomEvents for hero_cta, curriculum_open, checkout_start and demo_access.

Payment is intentionally disabled. An approved hosted checkout adapter must use priceUSD on the server, validate signed webhooks and paid amount/currency, persist unique event and order IDs, handle failed, canceled and missing-email states, and issue expiring private access plus receipt email. Emit purchase_confirmed only on the first verified paid transition on the server. Never trust the success URL. Retain minimum order data. Verify these paths before enabling sales.
GSAP is served locally from public/gsap.min.js. After updating gsap, copy node_modules/gsap/dist/gsap.min.js there. Run node motion-test.cjs to verify motion.
