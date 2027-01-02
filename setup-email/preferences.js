const [token, mode] = location.hash.slice(1).split("/");
const form = document.querySelector("form");
if (/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(token)) {
  form.elements.namedItem("token").value = token;
  if (mode === "stop") {
    document.getElementById("confirm").hidden = true;
    document.getElementById("intro").textContent = "Stop all CODFlow setup emails for this store?";
    document.getElementById("bangla").textContent = "এই স্টোরের সব সেটআপ ইমেইল বন্ধ করতে চান?";
  }
  form.hidden = false;
} else {
  document.querySelector('[role="status"]').textContent = "No active link · সক্রিয় লিংক নেই";
}
