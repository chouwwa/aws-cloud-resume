"use strict";

async function updateCounter() {
  const counter = document.getElementById("views");
  try {
    const response = await fetch("https://2th74ml4tunuwevxdowlit3nma0lkczw.lambda-url.us-east-1.on.aws/", { signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error("Counter unavailable");
    const payload = await response.json();
    const value = payload?.count ?? payload;
    const valid = (typeof value === "number" && Number.isSafeInteger(value) && value >= 0)
      || (typeof value === "string" && /^\d+$/.test(value) && Number.isSafeInteger(Number(value)));
    if (valid) {
      counter.textContent = "Views: " + Number(value).toLocaleString();
      counter.hidden = false;
    }
  } catch {
    // The résumé remains available when the counter is offline.
  }
}

updateCounter();
