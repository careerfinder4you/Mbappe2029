// ── Configuration ──────────────────────────────────────────
const CONTRACT_END   = new Date("2029-06-30T23:59:59");
const CONTRACT_START = new Date("2024-07-01T00:00:00");

// Estimated total salary over contract (EUR)
// Mbappe ~€150M total over 5 years (estimated)
const TOTAL_SALARY_EUR = 150_000_000;

// Conversion rates (approximate)
const EUR_TO_INR = 90;
const EUR_TO_USD = 1.08;
// ───────────────────────────────────────────────────────────

function pad(n) {
  return String(Math.max(0, n)).padStart(2, "0");
}

function formatNumber(n) {
  return Math.floor(n).toLocaleString("en-IN");
}

function updateCountdown() {
  const now  = new Date();
  const diff = CONTRACT_END - now;

  // If contract expired
  if (diff <= 0) {
    document.querySelector(".countdown").innerHTML =
      '<p style="font-size:1.5rem;color:#111;font-weight:600;">The contract has expired!</p>';
    document.getElementById("cost-eur").textContent = "EUR " + formatNumber(TOTAL_SALARY_EUR);
    document.getElementById("cost-inr").textContent = "INR " + formatNumber(TOTAL_SALARY_EUR * EUR_TO_INR);
    document.getElementById("cost-usd").textContent = "USD " + formatNumber(TOTAL_SALARY_EUR * EUR_TO_USD);
    return;
  }

  // ── Time calculations ──
  const totalSeconds = Math.floor(diff / 1000);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours   = Math.floor(totalSeconds / 3600) % 24;
  const totalDays = Math.floor(totalSeconds / 86400);
  const years   = Math.floor(totalDays / 365);
  const months  = Math.floor((totalDays % 365) / 30);
  const days    = totalDays % 30;

  document.getElementById("years").textContent   = pad(years);
  document.getElementById("months").textContent  = pad(months);
  document.getElementById("days").textContent    = pad(days);
  document.getElementById("hours").textContent   = pad(hours);
  document.getElementById("minutes").textContent = pad(minutes);
  document.getElementById("seconds").textContent = pad(seconds);

  // ── Cost so far ──
  const elapsed      = now - CONTRACT_START;
  const totalSpan    = CONTRACT_END - CONTRACT_START;
  const ratio        = Math.min(1, Math.max(0, elapsed / totalSpan));
  const costEUR      = ratio * TOTAL_SALARY_EUR;

  document.getElementById("cost-eur").textContent = "EUR " + formatNumber(costEUR);
  document.getElementById("cost-inr").textContent = "INR " + formatNumber(costEUR * EUR_TO_INR);
  document.getElementById("cost-usd").textContent = "USD " + formatNumber(costEUR * EUR_TO_USD);
}

// Run immediately then every second
updateCountdown();
setInterval(updateCountdown, 1000);
