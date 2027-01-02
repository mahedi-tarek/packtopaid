// The listing's Measurement Protocol secret must never be sent to this site.
(() => {
  const id = "G-XXNT41S7WE",
    lang = document.documentElement.lang;
  const bn = lang === "bn",
    key = "codflow-analytics-choice";
  let choice,
    started = false;
  try {
    choice = localStorage.getItem(key);
  } catch {}
  const gtag = function () {
    window.dataLayer.push(arguments);
  };
  function enable() {
    if (started) return;
    started = true;
    // Only carry known campaign codes and calculator slugs, never raw query strings.
    const query = new URLSearchParams(location.search);
    const source = query.get("utm_source");
    const day = query.get("utm_content");
    let post = "",
      tool = "";
    try {
      const saved = JSON.parse(sessionStorage.getItem("cf_origin") || "{}");
      if (Date.now() - saved.time < 1800000) {
        post = saved.post || "";
        tool = saved.tool || "";
      }
    } catch {}
    if (query.has("utm_source")) {
      post = "";
      tool = "";
      if (
        query.get("utm_campaign") === "bd_tools" &&
        /^(facebook|youtube)$/.test(source) &&
        /^day(0[1-9]|[12][0-9]|30)$/.test(day)
      )
        post = source + "_" + day;
    }
    function tag() {
      try {
        sessionStorage.setItem(
          "cf_origin",
          JSON.stringify({ post, tool, time: Date.now() }),
        );
      } catch {}
      for (const a of document.querySelectorAll("a[data-install]")) {
        const u = new URL(a.href);
        if (u.hostname !== "apps.shopify.com") continue;
        if (post || tool) {
          u.searchParams.set("utm_campaign", post ? "bd_tools" : "calculators");
          u.searchParams.set(
            "utm_content",
            [post, tool].filter(Boolean).join("__"),
          );
          a.href = u.href;
        }
      }
    }
    tag();
    document.querySelector("form[data-tool]")?.addEventListener(
      "input",
      (e) => {
        tool = e.currentTarget.dataset.tool;
        tag();
      },
      true,
    );
    window.dataLayer = window.dataLayer || [];
    gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    gtag("js", new Date());
    gtag("config", id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.append(script);
  }
  window.siteEvent = (name, params = {}) => {
    if (choice === "yes")
      gtag("event", name, { send_to: id, site_language: lang, ...params });
  };
  function installClick(e) {
    const a = e.target.closest("a[data-install]");
    if (a)
      window.siteEvent("shopify_install_click", {
        placement: a.dataset.install,
        link_url: a.href,
      });
  }
  document.addEventListener("click", installClick);
  document.addEventListener("auxclick", (e) => {
    if (e.button === 1) installClick(e);
  });
  const banner = document.createElement("aside");
  banner.setAttribute(
    "aria-label",
    bn ? "অ্যানালিটিক্স সেটিংস" : "Analytics settings",
  );
  banner.style.cssText =
    "background:#fff;color:#163d35;display:flex;flex-wrap:wrap;padding:10px 5%;align-items:center;gap:10px;font-size:15px;border-bottom:1px solid #ccd9d3;justify-content:center";
  banner.innerHTML =
    "<span>" +
    (bn
      ? "সাইটের ব্যবহার ও ইনস্টল বাটনে ক্লিক বুঝতে Google Analytics কুকি চালু করবেন?"
      : "Allow Google Analytics cookies to measure site visits and Shopify install clicks?") +
    "</span>";
  for (const [value, label] of [
    ["yes", bn ? "অনুমতি দিন" : "Allow"],
    ["no", bn ? "না" : "Decline"],
  ]) {
    const button = document.createElement("button");
    button.textContent = label;
    button.style.cssText =
      "padding:5px 12px;border:1px solid #96aea5;border-radius:6px;font-weight:600";
    button.onclick = () => {
      choice = value;
      try {
        localStorage.setItem(key, value);
      } catch {}
      banner.remove();
      if (value === "yes") enable();
      else if (started) {
        try {
          sessionStorage.removeItem("cf_origin");
        } catch {}
        window["ga-disable-" + id] = true;
        gtag("consent", "update", { analytics_storage: "denied" });
        location.reload();
      }
    };
    banner.append(button);
  }
  const open = () => document.body.prepend(banner);
  document.querySelector("[data-consent]").onclick = () => {
    open();
    banner.querySelector("button").focus();
  };
  if (choice === "yes") enable();
  else if (!choice) open();
})();
