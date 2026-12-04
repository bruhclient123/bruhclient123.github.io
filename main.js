// Feeds the "100 Days of Data" section from the daily repo's manifest.
const DAYS_URL = "https://bruhclient123.github.io/100-days-of-data/days.json";
const GALLERY_URL = "https://bruhclient123.github.io/100-days-of-data/";
const SHOW = 6;

document.getElementById("year").textContent = new Date().getFullYear();

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function renderDays(days) {
  const grid = document.getElementById("daily-grid");
  const count = days.length;

  const dots = document.querySelector(".day-dots");
  if (dots) dots.innerHTML = Array.from({ length: 100 }, (_, i) => `<i class="${i < count ? "done" : ""}"></i>`).join("");

  document.getElementById("stat-days").textContent = count;
  document.getElementById("progress-label").textContent = `${count} / 100`;
  requestAnimationFrame(() => {
    document.getElementById("progress-fill").style.width = `${Math.min(count, 100)}%`;
  });

  if (!count) {
    grid.innerHTML = '<div class="daily-empty muted">Day 1 is on its way. Check back soon.</div>';
    return;
  }

  const latest = days[0];
  document.getElementById("hero-img").src = latest.thumb_url;
  document.getElementById("hero-day").textContent = `Day ${String(latest.day).padStart(3, "0")}`;
  document.getElementById("hero-title").textContent = latest.title;
  document.getElementById("hero-card").href = latest.chart_url;
  document.getElementById("hero-card").target = "_blank";

  grid.innerHTML = days
    .slice(0, SHOW)
    .map(
      (d) => `
      <article class="day-card reveal">
        <a class="day-thumb" href="${esc(d.chart_url)}" target="_blank" rel="noopener" aria-label="Open ${esc(d.title)}">
          <img src="${esc(d.thumb_url)}" alt="${esc(d.title)}" loading="lazy">
        </a>
        <div class="day-body">
          <div class="day-meta mono"><span class="day-num">Day ${String(d.day).padStart(3, "0")}</span><span>${esc(d.chart_type)}</span></div>
          <h3>${esc(d.title)}</h3>
          <p>${esc(d.summary)}</p>
          <div class="day-links">
            <a href="${esc(d.chart_url)}" target="_blank" rel="noopener">Interactive ↗</a>
            <a href="${esc(d.code_url)}" target="_blank" rel="noopener">Code</a>
          </div>
        </div>
      </article>`
    )
    .join("");

  if (count > SHOW) {
    grid.insertAdjacentHTML(
      "beforeend",
      `<a class="daily-empty muted" href="${GALLERY_URL}" target="_blank" rel="noopener">See all ${count} days →</a>`
    );
  }
  observeReveals();
}

fetch(DAYS_URL, { cache: "no-store" })
  .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
  .then(renderDays)
  .catch(() => {
    document.getElementById("daily-grid").innerHTML =
      `<div class="daily-empty muted">Charts couldn't load right now. <a href="${GALLERY_URL}" style="color:var(--cyan)">Open the gallery →</a></div>`;
    document.getElementById("hero-title").textContent = "Open the 100 Days of Data gallery →";
  });

// Fade sections in as they scroll into view.
function observeReveals() {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
}
document.querySelectorAll(".project, .skill-group, .section-head").forEach((el) => el.classList.add("reveal"));
observeReveals();
