import { tools, guides } from "./catalog.mjs";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
const origin = "https://packtopaid.com";
const urls = ["/", "/en/", "/guide.html"];
const lessons = JSON.parse(
  readFileSync("lessons.js", "utf8")
    .replace(/^const lessons\s*=\s*/, "")
    .trim()
    .replace(/;$/, ""),
);
export function pages({ lang, home, other, brand, install, t, arrow }) {
  const text = (s) => s.split("|")[lang === "bn" ? 1 : 0];
  const hub = t("Free merchant calculators", "ফ্রি ক্যালকুলেটর");
  const learn = t("Shopify guides", "Shopify গাইড");
  const list = (items, folder) =>
    items
      .map(
        ([slug, title]) =>
          `<a href="${home}${folder}/${slug}/">${text(title)} ${arrow}</a>`,
      )
      .join("");
  const library = `<section class="library wrap"><div><h2><a href="${home}tools/">${hub}</a></h2>${list(tools, "tools")}</div><div><h2>${learn}</h2>${list(guides, "guides")}</div></section>`;
  function page(path, title, description, content, type, tool = false) {
    const url = origin + home + path;
    urls.push(home + path);
    const dir = "." + home + path;
    mkdirSync(dir, { recursive: true });
    const data = {
      "@context": "https://schema.org",
      "@type": type,
      name: title,
      url,
      inLanguage: lang,
      description,
      ...(tool
        ? {
            operatingSystem: "Web",
            applicationCategory: "BusinessApplication",
            offers: { "@type": "Offer", price: "0", priceCurrency: "BDT" },
          }
        : {}),
    };
    writeFileSync(
      dir + "index.html",
      `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | CODFlow</title><meta name="description" content="${description}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="bn" href="${origin}/${path}"><link rel="alternate" hreflang="en" href="${origin}/en/${path}"><link rel="alternate" hreflang="x-default" href="${origin}/${path}">
<meta property="og:title" content="${title}"><meta property="og:url" content="${url}"><meta property="og:description" content="${description}"><meta property="og:image" content="${origin}/merchant.webp">
<link rel="icon" href="/codflow.svg"><link rel="stylesheet" href="/site.css?v=2">
<script type="application/ld+json">${JSON.stringify(data)}</script>
<script defer src="/measure.js"></script>${tool ? '<script type="module" src="/calculator.mjs"></script>' : ""}
</head><body><header><nav class="wrap">${brand}<div class="links"><a href="${home}tools/">${hub}</a><a href="${home}#demo">${t("Demo", "ডেমো")}</a><a href="${home}#plans">${t("Pricing", "মূল্য")}</a><a href="/guide.html#learn">${t("Tutorials", "ভিডিও")}</a></div>
<a class="lang" href="${other}${path}">${t("বাংলা", "English")}</a>${install("header", t("Install free", "ফ্রি ইনস্টল"))}</nav></header>
<main><div class="wrap resource"><a href="${home}">CODFlow</a> / ${tool ? `<a href="${home}tools/">${hub}</a>` : type === "Article" ? learn : hub}
<h1>${title}</h1><p>${description}</p>${content}</div>${library}</main>
<footer><div class="wrap">${brand}<a href="/guide.html#learn">${t("Bangla videos", "বাংলা ভিডিও")}</a><a href="mailto:packtopaid@gmail.com">packtopaid@gmail.com</a><a href="https://codflow.up.railway.app/privacy">${t("Privacy", "গোপনীয়তা")}</a><button data-consent>${t("Analytics settings", "অ্যানালিটিক্স সেটিংস")}</button></div></footer></body></html>`,
    );
  }
  const video = (i) =>
    `<a class="textlink" href="/guide.html#lesson-${i}">${t("Bangla video · ", "ভিডিও · ")}${lessons[i][0]} ${arrow}</a>`;
  const action = (slug) =>
    `<div class="actions">${install(slug)}<a href="${home}#demo">${t("Try a sample order", "নমুনা অর্ডার দেখুন")} ↗</a></div>`;
  page(
    "tools/",
    hub,
    t(
      "Calculate courier fees, return costs and ad performance in taka. No account needed.",
      "কুরিয়ার খরচ, রিটার্ন ও বিজ্ঞাপনের ফলাফল হিসাব করুন টাকায়। অ্যাকাউন্ট লাগবে না।",
    ),
    "",
    "CollectionPage",
  );
  for (const [slug, title, desc, fields, results, formula, lesson] of tools) {
    const digits = (n) =>
      n.toLocaleString(lang === "bn" ? "bn-BD" : "en-IN", {
        useGrouping: false,
      });
    const inputs = fields
      .map(
        ([label, value, kind]) =>
          `<label>${text(label)}${kind ? "" : " (৳)"}<input type="text" inputmode="${kind === "count" ? "numeric" : "decimal"}" value="${digits(value)}" autocomplete="off" maxlength="18"></label>`,
      )
      .join("");
    page(
      "tools/" + slug + "/",
      text(title),
      text(desc),
      `<div class="ledger"><form data-tool="${slug}"><div class="line"><b>${t("Edit the example", "নমুনা বদলে নিজের হিসাব দিন")}</b><button type="reset">↻ ${t("Reset", "রিসেট")}</button></div>${inputs}</form>
 <div class="result" aria-live="polite">${results.map(([label, unit]) => `<label>${text(label)}<output data-unit="${unit}">—</output></label>`).join("")}<div id="notice"></div>
 <noscript>${t("Enable JavaScript for live results.", "ফল দেখতে জাভাস্ক্রিপ্ট চালু করুন।")}</noscript></div></div>
 <small>${t("Your numbers stay in this browser. Use English or Bangla digits.", "আপনার অঙ্ক ব্রাউজারেই থাকে। বাংলা বা ইংরেজি সংখ্যা লিখুন।")}</small>
 <h2>${t("How it works", "হিসাবের নিয়ম")}</h2><p>${text(formula)}</p>${video(lesson)}${action(slug)}`,
      "WebApplication",
      true,
    );
  }
  for (const [slug, title, desc, steps, ids, index, image] of guides) {
    page(
      "guides/" + slug + "/",
      text(title),
      text(desc),
      `<div class="tutorial"><ol>${steps.map((step) => `<li>${text(step)}</li>`).join("")}</ol><a href="/screens/${image}.webp"><img alt="CODFlow · ${image}" src="/screens/${image}.webp"></a></div>
 <h2>${t("Watch the steps in Bangla", "ভিডিওতে ধাপগুলো দেখুন")}</h2>${ids.map(video).join("")}<a class="textlink" href="${home}tools/${tools[index][0]}/">${text(tools[index][1])} ${arrow}</a>${action(slug)}`,
      "Article",
    );
  }
  return library;
}
export function sitemap() {
  writeFileSync("sitemap.txt", urls.map((s) => origin + s).join("\n") + "\n");
  writeFileSync(
    "sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.map((s) => "<url><loc>" + origin + s + "</loc></url>").join("\n") +
      "\n</urlset>\n",
  );
}
