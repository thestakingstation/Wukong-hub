document.addEventListener("DOMContentLoaded", () => {
  const mainEl = document.querySelector("main");
  if (!mainEl) return;

  const sec = document.createElement("section");
  sec.id = "wukong-tools";
  sec.innerHTML = `
    <div class="section-head">
      <h2>Interactive EV Calculator &amp; Remote Job Pitch Builder</h2>
      <p>Calculate your true weekly house-edge rebate or generate a custom remote gaming &amp; support cover note in one click.</p>
    </div>

    <div class="calc-box" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;margin-bottom:20px;border-color:rgba(88,101,242,0.5);">
      <div>
        <span class="badge badge-discord">Wukong's Hub Live</span>
        <h3 style="margin:8px 0 4px;">Verify Codes, Claim Rebates &amp; Get Live Remote Job Alerts</h3>
        <p style="margin:0;color:var(--muted);font-size:.92rem;">Zero custody • Instant Ticket Desk • Freecash $25 Bonus &amp; Daily AI Picks</p>
      </div>
      <a href="https://discord.gg" target="_blank" rel="noopener noreferrer" class="btn btn-discord">Join Wukong Discord</a>
    </div>

    <div class="strat-tabs">
      <button class="strat-tab active" onclick="switchWukongTool('ev', this)">🎰 House-Edge &amp; Rebate EV Calculator</button>
      <button class="strat-tab" onclick="switchWukongTool('job', this)">💼 AI Remote Job Pitch Generator</button>
    </div>

    <div id="tool-ev" class="calc-box" style="margin-top:0;">
      <div class="calc-controls">
        <div>
          <label for="wk-wager" style="display:block;font-size:.82rem;font-weight:700;color:var(--muted);margin-bottom:6px;">Weekly Wager Volume ($ USD)</label>
          <input type="number" id="wk-wager" class="calc-input" value="10000" min="100" step="500" oninput="calcWukongEV()">
        </div>
        <div>
          <label for="wk-edge" style="display:block;font-size:.82rem;font-weight:700;color:var(--muted);margin-bottom:6px;">Game Category (House Edge)</label>
          <select id="wk-edge" class="calc-input" style="width:260px;" onchange="calcWukongEV()">
            <option value="0.04">Slots / High-Edge (4.0% Edge)</option>
            <option value="0.02">Table / Live Mixed (2.0% Edge)</option>
            <option value="0.0025">98%+ RTP Originals (25% Weight)</option>
          </select>
        </div>
      </div>
      <div class="calc-results">
        <div class="calc-stat"><span>Unlocked VIP Tier</span><strong id="res-tier" style="color:var(--gold);">🥈 Gold (8.5% Edge)</strong></div>
        <div class="calc-stat"><span>Weekly Crypto Rebate</span><strong id="res-rebate" style="color:var(--accent);">$34.00 / wk</strong></div>
        <div class="calc-stat"><span>Wukong Store Points</span><strong id="res-pts">100 pts ($10 Value)</strong></div>
      </div>
    </div>

    <div id="tool-job" class="calc-box" style="display:none;margin-top:0;">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:14px;">
        <input type="text" id="job-role" class="calc-input" style="width:100%;" placeholder="Role (e.g., Remote Community Mod)">
        <input type="text" id="job-studio" class="calc-input" style="width:100%;" placeholder="Studio / Company Name">
        <input type="text" id="job-skill" class="calc-input" style="width:100%;" placeholder="Top Strength (e.g., Discord &amp; ticket ops)">
      </div>
      <button onclick="genJobPitch()" class="btn btn-primary" style="width:100%;margin-bottom:12px;">⚡ Generate Application Note</button>
      <textarea id="job-output" rows="4" readonly style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--border);background:var(--bg);color:var(--text);font-family:inherit;font-size:.9rem;"></textarea>
    </div>

    <div id="earningHubContainer" class="grid-4" style="margin-top:20px;"></div>
  `;
  mainEl.appendChild(sec);

  setTimeout(() => {
    const earnContainer = document.getElementById("earningHubContainer");
    if (earnContainer && typeof WUKONG_DATA !== "undefined" && WUKONG_DATA.gptOffers && WUKONG_DATA.remoteJobs) {
      const gptCards = WUKONG_DATA.gptOffers.map(g => `
        <article class="card card-gold">
          <div><span class="badge badge-gold">${g.tag}</span><h3 style="margin-top:10px;">${g.name}</h3><div class="store-price" style="margin-top:4px;">${g.payout}</div></div>
          <a href="${g.url || WUKONG_DATA.freecashUrl || 'https://freecash.com/r/147BFD'}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">Start Earning →</a>
        </article>
      `).join("");
      const jobCards = WUKONG_DATA.remoteJobs.map(j => `
        <article class="card">
          <div><span class="badge badge-discord">${j.pay}</span><h3 style="margin-top:10px;">${j.role}</h3><p style="margin-top:6px;">Open a ticket in Wukong Discord for direct apply &amp; free resume pitch.</p></div>
          <a href="${j.applyUrl || 'https://discord.gg'}" target="_blank" rel="noopener noreferrer" class="btn btn-discord btn-sm">Apply in Discord →</a>
        </article>
      `).join("");
      earnContainer.innerHTML = gptCards + jobCards;
    }
  }, 400);

  calcWukongEV();
});

function switchWukongTool(tab, btn) {
  document.getElementById("tool-ev").style.display = tab === "ev" ? "block" : "none";
  document.getElementById("tool-job").style.display = tab === "job" ? "block" : "none";
  btn.parentElement.querySelectorAll(".strat-tab").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

function calcWukongEV() {
  const wager = parseFloat(document.getElementById("wk-wager").value) || 0;
  const edge = parseFloat(document.getElementById("wk-edge").value) || 0.04;
  let rate = 0.06, tier = "🥉 Bronze (6.0% Edge)";
  if (wager >= 25000) { rate = 0.11; tier = "👑 Whale (11.0% Edge)"; }
  else if (wager >= 5000) { rate = 0.085; tier = "🥈 Gold (8.5% Edge)"; }
  const rebate = wager * edge * rate;
  const pts = Math.floor((edge === 0.0025 ? wager * 0.25 : wager) / 100);
  document.getElementById("res-tier").textContent = tier;
  document.getElementById("res-rebate").textContent = "$" + rebate.toFixed(2) + " / wk";
  document.getElementById("res-pts").textContent = pts + " pts ($" + (pts * 0.10).toFixed(0) + " Value)";
}

function genJobPitch() {
  const role = document.getElementById("job-role").value || "Remote Support & Community Specialist";
  const studio = document.getElementById("job-studio").value || "your team";
  const skill = document.getElementById("job-skill").value || "hands-on Discord moderation, ticket resolution, and player support";
  document.getElementById("job-output").value =
    `Hi ${studio} team,\n\nI'm applying for the ${role} position. I bring ${skill}, with a strong focus on fast ticket response times, clear player communication, and keeping community channels safe and active across global timezones.\n\nI'd love to share how I can help support your players right away—happy to jump on a quick chat anytime.`;
}
