import { number, formulas } from "./math.mjs";
const form = document.querySelector("[data-tool]");
const bn = document.documentElement.lang === "bn";
const t = (a, b) => (bn ? b : a);
const tool = form.dataset.tool;
const fields = [...form.querySelectorAll("input")];
const outputs = [...document.querySelectorAll("output")];
let tracked = false;
function compute() {
  const nums = fields.map((input) => {
    const n = number(input.value, input.inputMode === "numeric");
    input.setAttribute("aria-invalid", String(n === null));
    return n;
  });
  const results = nums.includes(null) ? null : formulas[tool](nums);
  const message = document.getElementById("notice");
  message.textContent = !results
    ? t(
        "Use non-negative numbers, whole counts and up to two decimal places for rates and money.",
        "ঋণাত্মক সংখ্যা দেবেন না। সংখ্যা গণনায় পূর্ণসংখ্যা আর টাকা ও হারে সর্বোচ্চ দুই ঘর দশমিক দিন।",
      )
    : results === "percent"
      ? t(
          "The COD percentage cannot exceed 100.",
          "সিওডি হার ১০০ শতাংশের বেশি হবে না।",
        )
      : results[0] === null
        ? tool === "break-even-roas"
          ? t(
              "Costs already meet or exceed revenue. No positive ad budget breaks even.",
              "বিজ্ঞাপন ছাড়াই খরচ আয়ের সমান বা বেশি। এই হিসাবে বিজ্ঞাপনের জন্য টাকা অবশিষ্ট নেই।",
            )
          : t(
              "Enter at least one delivered or returned parcel.",
              "অন্তত একটি ডেলিভারি বা রিটার্ন লিখুন।",
            )
        : tool === "facebook-ads-profit" && results[1] === null
          ? t(
              "ROAS needs a positive ad spend.",
              "ROAS হিসাবের জন্য বিজ্ঞাপন খরচ শূন্যের বেশি হতে হবে।",
            )
          : "";
  if (results === "percent") fields[3].setAttribute("aria-invalid", "true");
  outputs.forEach((output, i) => {
    const n = Array.isArray(results) ? results[i] : null;
    const unit = output.dataset.unit;
    output.textContent =
      n === null
        ? "—"
        : (unit === "money" ? "৳" : "") +
          n.toLocaleString(bn ? "bn-BD" : "en-IN", {
            maximumFractionDigits: 2,
          }) +
          ({ percent: "%", ratio: "×" }[unit] || "");
  });
}
form.addEventListener("input", () => {
  compute();
  if (!tracked) {
    window.siteEvent?.("calculator_used", { tool });
    tracked = true;
  }
});
form.addEventListener("reset", () => setTimeout(compute));
form.addEventListener("submit", (e) => e.preventDefault());
compute();
