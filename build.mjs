import {pages,sitemap} from "./pages.mjs";
import { writeFileSync } from "node:fs";
for (const lang of ["bn", "en"]) {
  const bn = lang === "bn",
    t = (en, bd) => (bn ? bd : en);
  const home = bn ? "/" : "/en/",
    other = bn ? "/en/" : "/";
  const brand = `<a class="brand" href="${home}"><img src="/codflow.svg" alt="" width="38" height="38">CODFlow</a>`;
  const arrow = `<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>`;
  const install = (
    key,
    label = t("Install on Shopify", "Shopify-তে ইনস্টল করুন"),
  ) =>
    `<a class="btn install" data-install="${key}" href="https://apps.shopify.com/codflow-2?utm_source=packtopaid&amp;utm_medium=referral&amp;utm_campaign=codflow_${lang}&amp;utm_content=${key}" target="_blank" rel="noopener">${label} ${arrow}</a>`;
  const title = t(
    "CODFlow | Cash on delivery for Shopify stores in Bangladesh",
    "CODFlow | বাংলাদেশে Shopify স্টোরের জন্য ক্যাশ অন ডেলিভারি",
  );
  const desc = t(
    "Check delivery history, add a COD form, book couriers and track payouts in Shopify. Try a sample order without signing in.",
    "Shopify থেকেই ক্রেতার ডেলিভারি রেকর্ড দেখুন, সিওডি ফর্ম বানান, কুরিয়ার বুক করুন আর পাওনা মেলান। লগইন ছাড়াই ডেমো দেখুন।",
  );
  const plans = [
    [
      "Free",
      "0",
      "0",
      [
        t(
          "100 confirmed COD orders a month",
          "মাসে ১০০টি কনফার্মড সিওডি অর্ডার",
        ),
        t("Delivery checks with one courier", "একটি কুরিয়ারে ডেলিভারি যাচাই"),
        t("Custom form with CODFlow branding", "CODFlow লোগোসহ নিজের মতো ফর্ম"),
        t(
          "Delivery rules, pixels and Conversions API",
          "ডেলিভারি চার্জের নিয়ম, পিক্সেল ও Conversions API",
        ),
      ],
    ],
    [
      "Growth",
      "7.99",
      "71.91",
      [
        t("Unlimited COD orders", "সীমাহীন সিওডি অর্ডার"),
        t(
          "Delivery checks with four couriers",
          "চারটি কুরিয়ারে ডেলিভারি যাচাই",
        ),
        t("Remove CODFlow branding", "ফর্ম থেকে CODFlow লোগো সরানোর সুবিধা"),
        t("Upsells and quantity discounts", "আপসেল ও পরিমাণ অনুযায়ী ছাড়"),
      ],
    ],
    [
      "Pro",
      "19.99",
      "179.91",
      [
        t("Everything in Growth", "Growth-এর সব সুবিধা"),
        t("Block and trust buyer lists", "ব্লক করা ও বিশ্বস্ত ক্রেতার তালিকা"),
        t("Custom risk thresholds", "ঝুঁকির সীমা নির্ধারণ"),
        t(
          "CSV exports and priority support",
          "CSV রিপোর্ট ও অগ্রাধিকার ভিত্তিতে সহায়তা",
        ),
      ],
    ],
  ];
  const tour = [
    [
      "risk",
      t("Check a buyer", "ক্রেতা যাচাই"),
      t(
        "Look up a phone number using your connected courier accounts. See delivered and returned parcels before deciding whether to call.",
        "নিজের কুরিয়ার অ্যাকাউন্ট যুক্ত করে ফোন নম্বর দিয়ে দেখুন কতগুলো পার্সেল ডেলিভারি হয়েছে, কতগুলো ফেরত এসেছে। প্রয়োজনে পাঠানোর আগে ফোন করুন।",
      ),
    ],
    [
      "form",
      t("Build a COD form", "অর্ডার ফর্ম"),
      t(
        "Choose what buyers fill in, set area-based delivery charges and preview the form on a phone. You can also keep your existing checkout.",
        "কী তথ্য নেবেন আর কোন এলাকায় কত ডেলিভারি চার্জ রাখবেন ঠিক করুন। মোবাইল প্রিভিউ দেখুন। চাইলে আগের চেকআউটও রাখতে পারেন।",
      ),
    ],
    [
      "report",
      t("Track delivered sales", "বিক্রির হিসাব"),
      t(
        "Compare placed orders with delivered sales. Check returns and reconcile what couriers have paid against the cash they collected.",
        "কত অর্ডার এসেছে আর কতগুলো ডেলিভারি হয়েছে মিলিয়ে দেখুন। কুরিয়ার কত টাকা তুলেছে আর আপনাকে কত দিয়েছে তার হিসাব রাখুন।",
      ),
    ],
  ];
  const num = (n) => n.toLocaleString(bn ? "bn-BD" : "en-IN");
  writeFileSync(
    (bn ? "" : "en/") + "index.html",
    `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="google-site-verification" content="TbP87c7pfafkqDZL5nfZRlXhpNDWfs51MCph_TCbNX0">
<link rel="alternate" hreflang="x-default" href="https://packtopaid.com/">
<meta property="og:url" content="https://packtopaid.com${home}"><meta property="og:type" content="website">
<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"SoftwareApplication",name:"CODFlow",applicationCategory:"BusinessApplication",operatingSystem:"Shopify",url:"https://packtopaid.com"+home,inLanguage:lang,description:desc,installUrl:"https://apps.shopify.com/codflow-2",offers:plans.map(([name,price])=>({"@type":"Offer",name,price,priceCurrency:"USD"}))})}</script>
<title>${title}</title><meta name="description" content="${desc}">
<link rel="canonical" href="https://packtopaid.com${home}">
<link rel="alternate" hreflang="en" href="https://packtopaid.com/en/"><link rel="alternate" hreflang="bn" href="https://packtopaid.com/">
<meta property="og:image" content="https://packtopaid.com/merchant.webp"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<meta name="theme-color" content="#fcfaf4"><link rel="icon" href="/codflow.svg">
<link rel="stylesheet" href="/site.css?v=2">
<script defer src="/measure.js"></script><script defer src="/site.js"></script>
</head><body>
<header><nav class="wrap">${brand}
<div class="links"><a href="#demo">${t("Try the demo", "ডেমো")}</a><a href="${home}tools/">${t("Free tools","ফ্রি টুলস")}</a><a href="#features">${t("Features", "ফিচার")}</a><a href="#plans">${t("Pricing", "প্ল্যান ও মূল্য")}</a><a href="/guide.html#learn">${t("Bangla tutorials", "ভিডিও গাইড")}</a></div>
<a class="lang" hreflang="${bn ? "en" : "bn"}" lang="${bn ? "en" : "bn"}" href="${other}"><svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/></svg>${t("বাংলা", "English")}</a>
${install("header", t("Install free", "ফ্রি ইনস্টল"))}</nav></header>
<main>
<section class="wrap hero"><div>
<h1>${t("Check the buyer before you ship.", "পার্সেল পাঠানোর আগে ক্রেতা যাচাই করুন।")}</h1>
<p>${t("See past deliveries and returns, book a courier and track your cash on delivery payments. All inside your Shopify store in Bangladesh.", "ক্রেতার আগের ডেলিভারি আর রিটার্ন দেখুন। কুরিয়ার বুক করুন আর ক্যাশ অন ডেলিভারির পাওনা মেলান। সবই আপনার Shopify স্টোর থেকে।")}</p>
<div class="actions">${install("hero")}<a class="btn outline" href="#demo"><svg width="17" height="17" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 2v12l11-6z" fill="currentColor"/></svg>${t("Try demo", "ডেমো দেখুন")}</a></div>
<small>${t("Free for up to 100 confirmed COD orders a month.", "মাসে ১০০টি পর্যন্ত কনফার্মড সিওডি অর্ডার ফ্রি।")}</small></div>
<div class="photo"><img src="/merchant.webp" fetchpriority="high" width="1122" height="1402" alt="${t("Shop owner checking her phone beside packed orders", "প্যাক করা পার্সেলের পাশে ফোনে অর্ডার দেখছেন বিক্রেতা")}">
<a class="receipt" href="#demo"><span>${t("Sample buyer history", "ক্রেতার নমুনা রেকর্ড")} ${arrow}</span>
<b>${num(9)} ${t("delivered", "ডেলিভারি")} <i>·</i> ${num(1)} ${t("returned", "রিটার্ন")}</b><em></em></a></div></section>
<div class="partners"><div class="wrap"><span>${t("Book parcels with", "যেসব কুরিয়ারে বুক করতে পারবেন")}</span><strong>Steadfast</strong><strong>Pathao</strong><strong>Paperfly</strong><strong>Carrybee</strong></div></div>
<section id="demo" class="wrap split section"><div><h2>${t("Take a sample order from cart to courier.", "অর্ডার থেকে কুরিয়ার বুকিং নিজেই করে দেখুন।")}</h2>
<p>${t("Change the order, review a buyer and compare courier fees. No login or courier account needed.", "অর্ডার বদলান, ক্রেতার রেকর্ড দেখুন আর কুরিয়ার খরচ তুলনা করুন। লগইন বা কুরিয়ার অ্যাকাউন্ট লাগবে না।")}</p>
<small>${t("Fictional buyers and sample rates. No real orders or bookings.", "সব তথ্য ও চার্জ উদাহরণ মাত্র। কোনো আসল অর্ডার বা বুকিং হবে না।")}</small></div>
<div class="sim"><div class="simtop"><strong>${t("Interactive demo", "ইন্টার‍্যাক্টিভ ডেমো")}</strong><button id="reset">↻ ${t("Reset", "আবার শুরু")}</button></div>
<div id="order"></div>
<div id="finish" hidden>${install("demo")}</div><noscript>${t("Enable JavaScript to try the demo.", "ডেমোর জন্য জাভাস্ক্রিপ্ট চালু করুন।")}</noscript></div></section>
<section id="features"><div class="wrap section"><h2>${t("Inside CODFlow", "CODFlow যেভাবে কাজ করে")}</h2>
<div class="tour"><div>${tour.map(([key, label, copy], i) => `<details name="screens" data-screen="${key}" ${!i ? "open" : ""}><summary>${label}</summary><p>${copy}</p></details>`).join("")}
<a class="textlink" href="/guide.html#learn">${t("Watch the Bangla tutorials", "বাংলা ভিডিও গাইড দেখুন")} ${arrow}</a></div>
<button class="screen"><img src="/screens/risk.webp" alt="${tour[0][1]}" loading="lazy"><span>${t("Enlarge", "বড় করে দেখুন")} ⤢</span></button></div></div></section>
<section class="wrap section" id="plans"><h2>${t("Plans and pricing", "প্ল্যান ও মূল্য")}</h2>
<p>${t("Prices in USD. Try Growth or Pro free for 14 days.", "মূল্য মার্কিন ডলারে। Growth বা Pro প্রথম ১৪ দিন ফ্রি।")}</p>
<div class="plans">${plans.map(([name, price, year, items]) => `<article><h3>${name}</h3><div><b>$${price}</b> / ${t("month", "মাস")}</div><small>${year === "0" ? t("No subscription fee", "সাবস্ক্রিপশন ফি নেই") : t("Or $" + year + " per year", "অথবা বছরে $" + year)}</small><ul>${items.map((x) => "<li>" + x + "</li>").join("")}</ul>${install("plan_" + name.toLowerCase(), t("Install on Shopify", "Shopify-তে ইনস্টল করুন"))}</article>`).join("")}</div>
<small>${t("Choose your plan after installing. On Free, COD orders pause at the limit until next month or an upgrade.", "ইনস্টলের পর প্ল্যান বেছে নিন। ফ্রি প্ল্যানের সীমা শেষ হলে পরের মাস পর্যন্ত সিওডি অর্ডার বন্ধ থাকে। চাইলে তার আগেই আপগ্রেড করতে পারেন।")}</small></section>
${pages({lang,home,other,brand,install,t,arrow})}
</main>
<dialog><button id="close">${t("Close", "বন্ধ করুন")} ×</button><img alt=""></dialog>
<footer><div class="wrap">${brand}<span>© Pack to Paid</span><a href="mailto:packtopaid@gmail.com">packtopaid@gmail.com</a><a href="/guide.html">${t("Bangla guide", "বাংলা গাইড")}</a><a href="https://codflow.up.railway.app/privacy">${t("Privacy", "গোপনীয়তা")}</a><button data-consent>${t("Analytics settings", "অ্যানালিটিক্স সেটিংস")}</button></div></footer>
</body></html>`,
  );
}

sitemap()
