// 首頁：今日精選肌群卡、接著看／新手路線、七大肌群分區
(() => {
  const GROUPS = [
    { id: "M1", label: "🔥 胸推", count: 1, first: "M1-01", hint: "胸大肌全束角度、沉肩收胛與臥推軌跡" },
    { id: "M2", label: "🦅 背拉", count: 2, first: "M2-01", hint: "背闊肌寬度、菱形肌厚度與肩胛啟動" },
    { id: "M3", label: "🛡️ 肩部", count: 1, first: "M3-01", hint: "三角肌前中後束立體感與避開肩夾擠" },
    { id: "M4", label: "🦵 下肢", count: 4, first: "M4-01", hint: "深蹲股四頭、硬舉後側鏈、臀肌與小腿" },
    { id: "M5", label: "💪 手臂", count: 2, first: "M5-01", hint: "二頭肌彎舉力矩與三頭肌長頭伸展" },
    { id: "M6", label: "🧱 核心穩定", count: 2, first: "M6-01", hint: "腹內壓呼吸、抗旋轉核心與穩定小肌群" },
    { id: "M7", label: "🩹 復健與抗肌少", count: 4, first: "M7-01", hint: "肩膝關節復健、肌腱修復與高齡防跌" }
  ];

  const GROUP_MAP = Object.fromEntries(GROUPS.map((g) => [g.id, g]));
  const $ = (id) => document.getElementById(id);

  function readJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "{}") || {};
    } catch {
      return {};
    }
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripMarks(str) {
    return String(str || "").replace(/\[\[|\]\]/g, "");
  }

  function todayKey() {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  }

  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  const cards = window.MUSCLE_CARDS || [];

  /* ---- 今日精選 ---- */
  function renderFeature(card, isToday) {
    const box = $("homeFeature");
    const grp = GROUP_MAP[card.group];
    box.className = `home-feature theme-${card.group}`;
    box.innerHTML = `
      <p class="home-meta"><b>${esc(grp ? grp.label : card.group)}</b>${isToday ? "今日精選" : "隨機一張"}・${esc(card.id)}</p>
      <h2>${esc(card.title)}</h2>
      ${card.stage ? `<p class="home-feature-sub">${esc(card.stage)}</p>` : ""}
      <p class="home-feature-core">${esc(stripMarks(card.core))}</p>
      <div class="home-actions">
        <a class="home-btn is-main" href="muscles.html#${card.group}/${card.id}">打開這張圖卡</a>
        <button class="home-btn" id="homeReroll" type="button">換一張看看</button>
      </div>`;
    $("homeReroll").addEventListener("click", () => {
      if (!cards.length) return;
      const next = cards[Math.floor(Math.random() * cards.length)];
      renderFeature(next, false);
      $("homeReroll").focus({ preventScroll: true });
    });
  }

  function initFeature() {
    if (!cards.length) {
      $("homeFeature").hidden = true;
      return;
    }
    const card = cards[hashStr("fitness-daily-card-" + todayKey()) % cards.length];
    renderFeature(card, true);
  }

  /* ---- 接著練 ／ 第一次逛 ---- */
  function initNext() {
    const box = $("homeNext");
    const lastMuscle = readJson("fitness_cards_state_muscles_v1");
    const lastNutrition = readJson("fitness_cards_state_nutrition_v1");
    const rows = [];

    if (lastMuscle.cardId) {
      const card = cards.find((c) => c.id === lastMuscle.cardId);
      if (card) {
        rows.push([`muscles.html#${card.group}/${card.id}`, card.title, `上次看到的肌群圖卡・${card.id}`]);
      }
    }

    if (lastNutrition.cardId) {
      rows.push([`nutrition.html#${lastNutrition.level || "ALL"}/${lastNutrition.cardId}`, `回到飲食營養圖卡（${lastNutrition.cardId}）`, "接續上次閱讀的營養攻略"]);
    }

    const isNew = rows.length === 0;
    if (isNew) {
      rows.push(
        ["reference.html", "先算自己的 TDEE 與蛋白質", "找出增肌或減脂的每日熱量目標"],
        ["programs.html", "挑一份實戰課表", "新手全身、上下肢二分、推拉腿都能直接照練"],
        ["muscles.html#M1/M1-01", "看肌群動作與代償避雷", "練對發力點、保護關節不受傷"]
      );
    }

    box.innerHTML = `
      <h2 id="homeNextTitle">${isNew ? "第一次開始練？" : "接著看"}</h2>
      <${isNew ? "ol" : "ul"} class="home-steps${isNew ? " is-new" : ""}">
        ${rows.map(([href, title, sub]) => `<li><a href="${href}"><strong>${esc(title)}</strong><span>${esc(sub)}</span></a></li>`).join("")}
      </${isNew ? "ol" : "ul"}>`;
  }

  /* ---- 肌群分區 ---- */
  function initGrid() {
    $("homeGrid").innerHTML = GROUPS.map((g) => `
      <li class="theme-${g.id}">
        <a href="muscles.html#${g.id}/${g.first}">
          <div class="home-grid-top">
            <h3>${esc(g.label)}</h3>
            <span class="home-grid-count">${g.count} 張</span>
          </div>
          <p class="home-grid-hint">${esc(g.hint)}</p>
        </a>
      </li>`).join("");
  }

  initGrid();
  initNext();
  initFeature();
})();
