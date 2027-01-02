const bn = document.documentElement.lang === "bn";
const t = (en, bd) => (bn ? bd : en);
const one = (s) => document.querySelector(s);
if (/^#lesson-\d+$|^#learn$|^#calc$/.test(location.hash))
  location.replace("/guide.html" + location.hash);
one(".lang").onclick = (e) => {
  if (["#demo", "#features", "#plans"].includes(location.hash))
    e.currentTarget.hash = location.hash;
};

const dialog = one("dialog");
for (const tab of document.querySelectorAll("[data-screen]")) {
  tab.ontoggle = () => {
    if (!tab.open) return;
    one(".screen img").src = "/screens/" + tab.dataset.screen + ".webp";
    one(".screen img").alt = tab.querySelector("summary").textContent;
  };
}
one(".screen").onclick = () => {
  const img = one(".screen img");
  dialog.querySelector("img").src = img.src;
  dialog.querySelector("img").alt = img.alt;
  dialog.showModal();
  dialog.scrollTo(0, 0);
};
one("#close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};

const money = (n) => "৳" + n.toLocaleString(bn ? "bn-BD" : "en-IN");
const buyers = [
  [
    t("Mina", "মিনা"),
    t(
      "9 delivered, 1 returned. Most orders arrived.",
      "৯টি ডেলিভারি, ১টি রিটার্ন। বেশির ভাগ পার্সেল পৌঁছেছে।",
    ),
  ],
  [
    t("Rafi", "রাফি"),
    t(
      "1 delivered, 4 returned. Call to confirm the address before dispatch.",
      "১টি ডেলিভারি, ৪টি রিটার্ন। পাঠানোর আগে ফোনে ঠিকানা মিলিয়ে নিন।",
    ),
  ],
  [
    t("Nila", "নীলা"),
    t(
      "No history yet. A new buyer may simply be ordering for the first time.",
      "আগের রেকর্ড নেই। ক্রেতা হয়তো প্রথমবার অর্ডার করছেন।",
    ),
  ],
];
const couriers = ["Steadfast", "Pathao"];
const initial = () => ({ stage: 0, qty: 0, area: 0, buyer: 0, carrier: 0 });
let state = initial();
const order = one("#order");
let tried = false;
function startDemo() {
  if (!tried) window.siteEvent("website_demo_started");
  tried = true;
}
function render(focus) {
  const { stage, area, qty, buyer, carrier } = state;
  const delivery = area ? 120 : 60,
    gross = 650 * (1 + qty),
    total = delivery + gross,
    cost = delivery + carrier * 10;
  const choose = (key, label, items) =>
    '<label class="line">' +
    label +
    '<select data-key="' +
    key +
    '">' +
    items
      .map(
        (item, i) =>
          "<option " +
          (i === state[key] ? "selected" : "") +
          ">" +
          item +
          "</option>",
      )
      .join("") +
    "</select></label>";
  const line = (a, b) =>
    '<div class="line"><span>' + a + "</span><strong>" + b + "</strong></div>";
  const stages = [
    [
      t("Cotton shirt", "সুতির শার্ট") + " · " + money(650),
      choose(
        "qty",
        t("Quantity", "পরিমাণ"),
        [1, 2, 3].map((i) => i.toLocaleString(bn ? "bn" : "en")),
      ) +
        choose("area", t("Deliver to", "ডেলিভারির এলাকা"), [
          t("Dhaka", "ঢাকা"),
          t("Sylhet", "সিলেট"),
        ]) +
        line(t("Delivery fee", "ডেলিভারি চার্জ"), money(delivery)),
      t("Check buyer", "ক্রেতা যাচাই করুন"),
    ],
    [
      t("Delivery history", "ডেলিভারির রেকর্ড"),
      choose(
        "buyer",
        t("Sample buyer", "নমুনা ক্রেতা"),
        buyers.map((b) => b[0]),
      ) +
        '<p role="status">' +
        buyers[buyer][1] +
        "</p>",
      t("Compare couriers", "কুরিয়ার তুলনা করুন"),
    ],
    [
      t("Choose a courier", "কুরিয়ার বাছুন"),
      choose(
        "carrier",
        t("Courier fee", "কুরিয়ার খরচ"),
        couriers.map((c, i) => c + " · " + money(delivery + i * 10)),
      ) + line(t("After courier fee", "খরচ বাদে পাবেন"), money(total - cost)),
      t("Simulate booking", "নমুনা বুকিং দিন"),
    ],
    [
      t("Sample booking complete", "নমুনা বুকিং সম্পন্ন"),
      "<p>" +
        t(
          couriers[carrier] +
            " would collect " +
            money(total) +
            " from " +
            buyers[buyer][0] +
            " and pay you " +
            money(total - cost) +
            " after the sample fee.",
          couriers[carrier] +
            " ক্রেতার কাছ থেকে " +
            money(total) +
            " নিলে নমুনা খরচ বাদে আপনি পাবেন " +
            money(total - cost) +
            "।",
        ) +
        "</p>",
      "",
    ],
  ];
  const [title, content, next] = stages[stage];
  order.innerHTML =
    '<h3 tabindex="-1">' +
    title +
    "</h3>" +
    content +
    (stage < 3
      ? '<div class="line total" aria-live="polite">' +
        t("Cash to collect", "আদায় করতে হবে") +
        "<b>" +
        money(total) +
        '</b></div><div class="line">' +
        (stage
          ? '<button class="back">' + t("Back", "পেছনে") + "</button>"
          : "") +
        '<button class="next">' +
        next +
        " →</button></div>"
      : "");
  one("#finish").hidden = stage !== 3;
  if (focus) one("#order h3").focus({ preventScroll: true });
}
order.onchange = (e) => {
  startDemo();
  const key = e.target.dataset.key;
  state[key] = e.target.selectedIndex;
  render(false);
  order
    .querySelector('[data-key="' + key + '"]')
    .focus({ preventScroll: true });
};
order.onclick = (e) => {
  if (e.target.matches(".next")) state.stage++;
  else if (e.target.matches(".back")) state.stage--;
  else return;
  startDemo();
  if (state.stage === 3) window.siteEvent("website_booking_demo");
  render(true);
};
one("#reset").onclick = () => {
  tried = false;
  state = initial();
  render(true);
};
render(false);
