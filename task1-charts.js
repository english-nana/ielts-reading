// ==========================================================================
// IELTS WRITING TASK 1 — REAL EXAM IMAGES (WITH CLICK-TO-ZOOM) + TREND GUIDE
// ==========================================================================

(function () {
  function renderTrendShapesGuide() {
    const cards = [
      { label: "Tăng mạnh", en: "increase sharply / surge", path: "M 12 46 L 34 40 L 66 10", color: "#16A34A" },
      { label: "Tăng đều", en: "rise steadily / gradually", path: "M 12 44 L 66 16", color: "#2563EB" },
      { label: "Giảm mạnh", en: "drop sharply / fall dramatically", path: "M 12 12 L 38 18 L 66 48", color: "#DC2626" },
      { label: "Ổn định / đi ngang", en: "remain stable / level off", path: "M 12 30 L 66 30", color: "#52525B" },
      { label: "Dao động", en: "fluctuate", path: "M 10 34 L 22 18 L 34 38 L 46 16 L 58 34 L 68 22", color: "#D97706" },
      { label: "Đạt đỉnh", en: "reach a peak of / peak at", path: "M 12 44 L 38 12 L 66 36", color: "#7C3AED", dot: { x: 38, y: 12 } }
    ];
    return `
      <div class="t1-visual-card">
        <div class="t1-visual-head">
          <span class="t1-visual-tag">BIỂU ĐỒ MINH HOẠ XU HƯỚNG</span>
          <span class="t1-visual-sub">6 hình dáng đường thường gặp nhất trong Dynamic Charts</span>
        </div>
        <div class="t1-trend-grid">
          ${cards
            .map(
              c => `
            <div class="t1-trend-mini">
              <svg viewBox="0 0 78 56" class="t1-trend-svg">
                <line x1="8" y1="50" x2="72" y2="50" stroke="#D4D4D8" stroke-width="1.5"/>
                <line x1="8" y1="8" x2="8" y2="50" stroke="#D4D4D8" stroke-width="1.5"/>
                <path d="${c.path}" fill="none" stroke="${c.color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                ${c.dot ? `<circle cx="${c.dot.x}" cy="${c.dot.y}" r="4" fill="${c.color}" stroke="#FFFFFF" stroke-width="1.5"/>` : ""}
              </svg>
              <div class="t1-trend-vi">${c.label}</div>
              <div class="t1-trend-en">${c.en}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function renderExamImageCard(tag, title, imgSrc) {
    return `
      <div class="t1-visual-card">
        <div class="t1-visual-head">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span class="t1-visual-tag">${tag}</span>
            <span style="font-size:11px;font-weight:600;color:#71717A;">🔍 Bấm vào ảnh để phóng to</span>
          </div>
          <span class="t1-visual-title">${title}</span>
        </div>
        <figure class="t1-exam-img-wrap">
          <img src="${imgSrc}" alt="${title}" class="t1-exam-img" data-zoom-img="${imgSrc}" data-zoom-caption="${title}" loading="lazy" />
        </figure>
      </div>
    `;
  }

  const RENDERERS = {
    "trend-shapes": renderTrendShapesGuide,
    "t1-line-meat": () =>
      renderExamImageCard(
        "IELTS TASK 1 · LINE GRAPH",
        "Fish and Meat Consumption in a European Country (1979–2004)",
        "./assets/task1-line-meat.png"
      ),
    "t1-bar-calls": () =>
      renderExamImageCard(
        "IELTS TASK 1 · BAR CHART",
        "UK Telephone Calls, by Category (1995–2002)",
        "./assets/task1-bar-calls.png"
      ),
    "t1-pie-school": () =>
      renderExamImageCard(
        "IELTS TASK 1 · PIE CHARTS",
        "Total School Spending by a Particular UK School (1981, 1991 & 2001)",
        "./assets/task1-pie-school.jpg"
      ),
    "t1-table-spending": () =>
      renderExamImageCard(
        "IELTS TASK 1 · TABLE",
        "Percentage of National Consumer Expenditure by Category (2002)",
        "./assets/task1-table-spending.jpg"
      ),
    "t1-process-sugar": () =>
      renderExamImageCard(
        "IELTS TASK 1 · PROCESS DIAGRAM",
        "How Sugar Is Produced from Sugar Cane (7 Stages)",
        "./assets/task1-process-sugar.png"
      ),
    "t1-map-island": () =>
      renderExamImageCard(
        "IELTS TASK 1 · MAP (BEFORE & AFTER)",
        "A Small Island Before and After the Construction of Tourist Facilities",
        "./assets/task1-map-island.jpg"
      ),
    "t1-mixed-land": () =>
      renderExamImageCard(
        "IELTS TASK 1 · MIXED CHARTS",
        "Causes of Worldwide Land Degradation & Impact by Region (1990s)",
        "./assets/task1-mixed-land.jpg"
      )
  };

  window.TASK1_CHARTS = {
    render(key) {
      const fn = RENDERERS[key];
      return fn ? fn() : "";
    }
  };
})();
