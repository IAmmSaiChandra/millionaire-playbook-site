import http from "node:http";
import { readFileSync } from "node:fs";
import { product as p } from "./product.mjs";
if (p.checkout.mode !== "demo" || p.checkout.provider)
  throw Error(
    "Live payments disabled until a verified checkout adapter is implemented",
  );
const price = "$" + p.priceUSD,
  buy = "Get the complete set",
  books = p.books;
const arrow =
  ' <span aria-hidden="true"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 17L17 3M4 3H17V16"/></svg></span>';
const cta = (label = buy, event = "checkout_start", href = "/checkout") =>
  `<a class="btn" data-event="${event}" href="${href}">${label}${arrow}</a>`;
const mark =
  '<svg aria-hidden="true" viewBox="0 0 40 32" width="39"><path d="M0 31V11L10 1v30zm13 0V11L23 1v30zm13 0V11L36 1v30z"/></svg>';
const brand = `<a class="brand" href="/">${mark}<span>The 2027<br>Millionaire Playbook</span></a>`;
const header = `<a class="skip" href="#main">Skip to content</a><header>${brand}<button id="toggle" aria-controls="menu" aria-expanded="false">Menu</button><nav id="menu"><a href="/#books">The Books</a><a href="/#how">How It Works</a><a href="/#faq">FAQ</a></nav>${cta()}</header>`;
const footer = `<footer>${brand}<div>${p.contact ? `<a href="mailto:${p.contact}">Contact</a>` : "Contact pending"} · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></div><small>For educational use. Results vary. No income is guaranteed.</small></footer>`;
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
function art(i) {
  const shapes = [
    repeat(
      36,
      (j) =>
        `<path transform="rotate(${j * 10} 100 100)" d="M100 100 Q137 71 120 3 L131 6 Q138 76 100 100"/>`,
    ),
    repeat(
      13,
      (j) =>
        `<ellipse cx="100" cy="${12 + j * 14.5}" rx="${92 - 55 * Math.sin((j * Math.PI) / 12)}" ry="11"/>`,
    ),
    repeat(
      11,
      (j) =>
        `<path d="M${j * 16} 195v-${31 + j * 15}l13 -12v${43 + j * 15}Z"/>`,
    ),
    repeat(
      18,
      (j) =>
        `<ellipse cx="100" cy="100" rx="95" ry="42" transform="rotate(${j * 10} 100 100)" fill="none" stroke="currentColor" stroke-width="4"/>`,
    ),
    repeat(
      10,
      (j) =>
        `<path transform="translate(${j * 9} ${-j * 9})" d="M5 194V95h99v10H15v89Z"/>`,
    ),
  ];
  return `<svg viewBox="0 0 200 200" aria-hidden="true">${shapes[i]}</svg>`;
}
const title = (b) => b.title.replace("|", " ");
const set = books
  .map(
    (b, i) =>
      `<a href="#book${i}" class="volume" style="--c:${b.color};--r:${(i - 2) * 4}deg;--y:${(2 - Math.abs(i - 2)) * -6}%">${b.cover ? `<img alt="${title(b)}" src="${b.cover}">` : `<div class="meta">MP / 2027 <b>VOL. 0${i + 1}</b></div><strong>${b.title.replace("|", "<br>")}</strong>${art(i)}<div class="meta">The Millionaire Playbook ${mark}</div>`}</a>`,
  )
  .join("");
const delivery =
  p.delivery ||
  "Delivery method and timing pending. No files are sent in this demo.";
const panel = `<div class="panel"><div><div class="label">Complete collection</div><h2>${p.name}</h2><p>Five PDF ebooks · One-time payment</p><p>${delivery}</p></div><div><h2>${price} <small>USD</small></h2>${cta()}<small>Demo checkout · Sales are closed</small></div></div>`;
const home = `<section class="hero"><div class="eyebrow"><i></i> The 2027 Millionaire Playbook</div><h1>${p.headline}</h1><p>${p.intro}</p><div class="actions">${cta("Get the five-book set", "hero_cta", "/#bundle")}<a class="secondary" href="#books">Explore the books <span aria-hidden="true">↓</span></a></div><div class="cost">${price} USD · One-time purchase</div><div class="collection">${set}</div></section>
<section class="split" id="how"><div class="label">01 / How it works</div><div><h2>Start with the constraint.</h2><p>More leads won’t fix thin margins. A faster draft won’t help if approvals take a week. And an hour saved only matters if you can put it to good use.</p><p>Choose one problem in your business. Read the books in order, try one change and compare the result with where you started.</p></div></section>
<section id="books"><div class="label">02 / The collection</div><h2>Five books. One plan.</h2>${books
  .map(
    (b, i) =>
      `<details id="book${i}" style="--c:${b.color}"><summary><b>0${i + 1}</b><strong>${title(b)}</strong><span>${b.step}</span></summary><article><p>${b.description}</p><div class="label">Consider this</div><p>${b.prompt}</p>${b.pages ? `<p>${b.pages} pages</p>` : ""}${[
        ...b.chapters,
        ...b.worksheets,
        b.excerpt,
      ]
        .filter(Boolean)
        .map((s) => "<p>" + s + "</p>")
        .join("")}</article></details>`,
  )
  .join("")}</section>
<section class="split"><div class="label">03 / What you’ll do</div><div><h2>Decide what to test.</h2><p>Pick an AI opportunity, identify the limiting step and outline a workflow with a human check. Choose a sales process to improve and a number to track for 90 days.</p><h3>Is this for you?</h3><p>It’s for owners who already serve customers and are willing to measure results. If you want passive income, a shortcut to wealth or a business built for you, this set won’t fit.</p></div></section>
<section id="bundle">${panel}</section>
<section id="faq" class="split"><div><div class="label">04 / FAQ</div><h2>Questions</h2></div><div>${p.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a ?? delivery}</p></details>`).join("")}</div></section>`;
const pages = {
  "/": [p.name, home],
  "/checkout": [
    "Review your order",
    `<div class="label">Demo checkout · Payment disabled</div><h1>Review your order</h1><h3>${p.name}</h3><ol>${books.map((b) => "<li>" + title(b) + "</li>").join("")}</ol><h2>${price} USD · Once</h2><p>${delivery} No billing details are collected.</p>${cta("Preview access page", "demo_access", "/success")} <a href="/#bundle">Cancel</a>`,
  ],
  "/success": [
    "Access preview",
    `<div class="label">Demo only</div><h1>Access preview</h1><p>No order was placed or payment taken. Downloads are locked. ${delivery}</p><a href="/">Return home</a>`,
  ],
};
for (const [key, name] of Object.entries({
  privacy: "Privacy policy",
  terms: "Terms of use",
}))
  pages["/" + key] = [
    name,
    `<div class="label">Policy template · Pending approval</div><h1>${name}</h1><p>${p.policies[key] || { privacy: "Specify the seller, data collected, purpose, processors, retention and contact for privacy requests.", terms: "Define the seller, digital license, permitted use, delivery conditions and applicable law." }[key]}</p><a href="/#faq">Return to FAQ</a>`,
  ];
const origin =
  process.env.ORIGIN ??
  (process.env.CODEX_PREVIEW_HOST
    ? "https://" + process.env.CODEX_PREVIEW_HOST
    : "http://localhost:3000");
const assets = {
  ...Object.fromEntries(
    books.filter((b) => b.cover).map((b) => [b.cover.slice(1), "image/webp"]),
  ),
  "style.css": "text/css",
  "ui.js": "text/javascript",
  "gsap.min.js": "text/javascript",
  "inter.woff2": "font/woff2",
  "social.png": "image/png",
  "Inter-License.txt": "text/plain",
};
http
  .createServer((req, res) => {
    const path = req.url.split("?")[0],
      key = path.slice(1);
    if (Object.hasOwn(assets, key)) {
      try {
        let file = readFileSync("public/" + key);
        res.setHeader("Content-Type", assets[key]);
        return res.end(file);
      } catch {
        res.writeHead(404);
        return res.end();
      }
    }
    if (path === "/sitemap.xml") {
      res.setHeader("Content-Type", "application/xml");
      return res.end(
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
          origin +
          "/</loc></url></urlset>",
      );
    }
    const [name, body] = pages[path] || [
      "Page unavailable",
      '<h1>Page unavailable</h1><a href="/">Home</a>',
    ];
    res.writeHead(pages[path] ? 200 : 404, {
      "Content-Type": "text/html; charset=utf-8",
    });
    res.end(
      `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${name === p.name ? name : name + " | " + p.name}</title><meta name="robots" content="noindex"><meta name="description" content="${p.intro}"><meta property="og:title" content="${name}"><meta property="og:image" content="${origin}/social.png">${path === "/" ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.intro, image: origin + "/social.png" })}</script>` : ""}<link rel="preload" href="/inter.woff2" as="font" crossorigin><link rel="stylesheet" href="/style.css">${path === "/" ? '<script defer src="/gsap.min.js"></script>' : ""}<script defer src="/ui.js"></script><body>${header}<main id="main" class="${path === "/" ? "" : "sub"}">${body}</main>${footer}</body></html>`,
    );
  })
  .listen(3000, "0.0.0.0");
