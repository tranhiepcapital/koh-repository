/* ==========================================================================
   Kho Kỹ Năng AI — Bộ điều khiển giao diện SPA hoàn chỉnh (Chạy 100% cục bộ)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.CATALOG_DATA;
  const ENG = window.KhoEngines;

  const STORAGE_SAVED = "kho_ky_nang_ai_saved_v1";
  const STORAGE_THEME = "kho_ky_nang_ai_theme_v1";

  const CATEGORY_VI = {
    "Coding": "Lập trình (Coding)",
    "Research & Web": "Nghiên cứu & Web",
    "Automation": "Tự động hóa",
    "Design / UI": "Thiết kế giao diện",
    "Data & SQL": "Dữ liệu & SQL",
    "DevOps / Cloud": "Hạ tầng & Đám mây",
    "Security": "Bảo mật",
    "Writing / Docs": "Viết & Tài liệu"
  };

  const SHOWROOM_PREVIEWS = {
    boba: {
      before: "Giỏ hàng trống · 0 ly · 0 ₫ (Trà sen cỡ M mặc định, SL: 1)",
      after: "Trà sen cỡ L × 2 ly · Thành tiền: 90.000 ₫ ✓ Đạt kiểm chứng"
    },
    saas: {
      before: "Thanh toán theo tháng · 100.000 ₫ / tháng (1.200.000 ₫ / năm)",
      after: "Thanh toán theo năm (-20%) · 960.000 ₫ · Tiết kiệm 240.000 ₫ ✓"
    },
    sales: {
      before: "Tất cả chi nhánh · 5 đơn · Tổng doanh thu 920.000 ₫",
      after: "Chi nhánh Hội An · 2 đơn · Tổng doanh thu 350.000 ₫ ✓"
    },
    form: {
      before: "Ô thư điện tử nhập 'hocvien@' · Chưa có cảnh báo & chưa đặt tiêu điểm",
      after: "Báo lỗi rõ ràng + tự đưa con trỏ về ô thư điện tử · Hợp lệ với hocvien@example.org ✓"
    },
    sheet: {
      before: "3 dòng chi phí chưa tính tổng (chưa kiểm tra lỗi nhập âm / trống)",
      after: "Tổng 3 dòng mẫu: 280.000 ₫ · Báo chính xác số dòng nếu sai định dạng ✓"
    },
    notes: {
      before: "Ghi chú văn bản thô gồm 3 dòng tách rời, chưa theo dõi được tiến độ",
      after: "Danh sách việc đánh dấu được · Tiến độ trực quan: 1/3 hoàn thành ✓"
    }
  };

  const GUIDE_DATA = [
    {
      step: "01",
      title: "Tìm kỹ năng webapp-testing trong thư viện",
      desc: "Mở mục Khám phá, nhấn phím / rồi gõ \"webapp-testing\" hoặc \"Playwright\". Bấm vào thẻ kỹ năng để mở ngăn chi tiết xem mô tả tiếng Việt, công cụ hỗ trợ và số sao trên GitHub.",
      actionLabel: "Mở chi tiết webapp-testing →",
      actionType: "skill",
      actionValue: "webapp-testing"
    },
    {
      step: "02",
      title: "Đọc kỹ tệp SKILL.md và quét an toàn trước khi cài",
      desc: "Luôn bấm \"Xem trên GitHub\" để đọc hướng dẫn gốc hoặc bấm \"Kiểm tra an toàn\" để bộ quét tĩnh rà soát quyền dòng lệnh, quyền tệp tin và nguy cơ rò rỉ dữ liệu.",
      actionLabel: "Mở Bộ kiểm tra an toàn →",
      actionType: "route",
      actionValue: "kiem-tra"
    },
    {
      step: "03",
      title: "Cài đặt kỹ năng vào trợ lý lập trình AI",
      desc: "Sao chép lệnh cài đặt trong ngăn chi tiết và dán vào trợ lý AI bạn đang dùng (Claude Code, Antigravity, Cursor, Gemini CLI hoặc Codex).",
      code: "npx skills add anthropics/skills --skill webapp-testing"
    },
    {
      step: "04",
      title: "Chuẩn bị yêu cầu mẫu rõ ràng",
      desc: "Viết yêu cầu nêu rõ trang cần mở, thao tác cần thử và kết quả kỳ vọng để trợ lý AI tự viết kịch bản kiểm thử Playwright không bị lan man.",
      code: "Mở trang demo.html?id=boba. Chọn trà sen cỡ L, đặt số lượng 2, bấm Thêm vào giỏ rồi kiểm chứng giỏ hiển thị 2 ly và tổng tiền 90.000 ₫."
    },
    {
      step: "05",
      title: "Chạy thử trực tiếp trên bài mẫu Bếp Trà",
      desc: "Mở trang thực hành Bếp Trà ngay trong bộ ứng dụng này (chạy hoàn toàn cục bộ trên máy bạn) để tự thao tác tay trước và đối chiếu với kịch bản tự động.",
      actionLabel: "Mở bài mẫu Bếp Trà ↗",
      actionType: "demo",
      actionValue: "demo.html?id=boba"
    },
    {
      step: "06",
      title: "Đối chiếu kết quả thực tế và lưu kỹ năng",
      desc: "Khi giỏ hàng xác nhận đúng 2 ly × 45.000 ₫ = 90.000 ₫, hãy bấm nút trái tim để lưu kỹ năng vào bộ sưu tập cá nhân dùng cho các dự án sau.",
      actionLabel: "Xem bộ sưu tập Đã lưu →",
      actionType: "route",
      actionValue: "da-luu"
    }
  ];

  // State
  const state = {
    view: "kham-pha",
    search: "",
    category: "Tất cả",
    tool: "",
    onlyNew: false,
    sort: "stars",
    viewMode: "grid", // 'grid' | 'list'
    pageSize: 24,
    packTool: "",
    activePackId: null,
    checkerMode: "paste", // 'paste' | 'url'
    savedIds: new Set()
  };

  // Indexes
  const skillMap = new Map();
  DATA.skills.forEach((s) => {
    s._searchBlob = ENG.normalizeVi(
      `${s.name} ${s.summary} ${s.repoFullName} ${s.category} ${(s.tags || []).join(" ")} ${(s.tools || []).join(" ")}`
    );
    skillMap.set(s.id, s);
  });

  /* ---------- Utilities ---------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmtNum(n) {
    return Number(n || 0).toLocaleString("vi-VN");
  }

  function fmtDate(iso) {
    if (!iso) return "Chưa rõ";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "Chưa rõ";
    return d.toLocaleDateString("vi-VN", { year: "numeric", month: "2-digit", day: "2-digit" });
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label || "Đã sao chép vào bộ nhớ tạm");
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(label || "Đã sao chép vào bộ nhớ tạm");
    }
  }

  /* ---------- Storage: Theme & Saved ---------- */
  function loadSaved() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_SAVED) || "[]");
      if (Array.isArray(arr)) state.savedIds = new Set(arr.filter((id) => skillMap.has(id)));
    } catch (_) {}
    updateSavedBadge();
  }

  function persistSaved() {
    try {
      localStorage.setItem(STORAGE_SAVED, JSON.stringify([...state.savedIds]));
    } catch (_) {}
    updateSavedBadge();
  }

  function updateSavedBadge() {
    const badge = document.getElementById("saved-count-badge");
    if (badge) badge.textContent = String(state.savedIds.size);
  }

  function toggleSave(skillId) {
    if (!skillMap.has(skillId)) return;
    if (state.savedIds.has(skillId)) {
      state.savedIds.delete(skillId);
      showToast("Đã bỏ khỏi danh sách lưu");
    } else {
      state.savedIds.add(skillId);
      showToast("Đã lưu kỹ năng vào máy");
    }
    persistSaved();
    renderExploreList();
    if (state.view === "da-luu") renderSavedView();
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME) || "dark";
    applyTheme(saved);
  }

  function applyTheme(theme) {
    const t = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    localStorage.setItem(STORAGE_THEME, t);
    const icon = document.getElementById("theme-icon");
    if (icon) icon.textContent = t === "dark" ? "☀️" : "🌙";
  }

  /* ---------- Routing ---------- */
  const VALID_VIEWS = [
    "kham-pha", "tim-viec", "bo-quy-trinh", "thuc-hanh",
    "huong-dan", "kiem-tra", "xu-huong", "kho-nguon", "da-luu"
  ];

  function navigateTo(viewId, updateHash) {
    const v = VALID_VIEWS.includes(viewId) ? viewId : "kham-pha";
    state.view = v;
    if (updateHash !== false && location.hash !== `#${v}`) {
      history.replaceState(null, "", `#${v}`);
    }

    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${v}`);
    });
    document.querySelectorAll(".nav-link, .menu-item[data-view]").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-view") === v);
    });
    closeMenu();

    if (v === "bo-quy-trinh") renderPacksView();
    if (v === "da-luu") renderSavedView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function closeMenu() {
    const pop = document.getElementById("menu-popover");
    const btn = document.getElementById("menu-toggle");
    if (pop) pop.classList.remove("open");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  /* ---------- Shared Skill Card Renderer ---------- */
  function renderSkillCardHtml(sk) {
    const isSaved = state.savedIds.has(sk.id);
    const catLabel = CATEGORY_VI[sk.category] || sk.category;
    const toolsHtml = (sk.tools || []).slice(0, 4).map((t) => `<span class="mini-tag">${esc(t)}</span>`).join("");
    const newBadge = sk.isNew ? `<span class="badge badge-ok">Mới</span>` : "";

    return `
      <article class="skill-card" data-skill-id="${esc(sk.id)}">
        <div class="skill-card-body">
          <div class="skill-card-top">
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <span class="badge badge-accent">${esc(catLabel)}</span>
              ${newBadge}
            </div>
            <button type="button" class="save-btn ${isSaved ? "saved" : ""}" data-action="save" data-id="${esc(sk.id)}" title="${isSaved ? "Bỏ lưu" : "Lưu kỹ năng"}" aria-label="${isSaved ? "Bỏ lưu" : "Lưu kỹ năng"}">
              ${isSaved ? "♥" : "♡"}
            </button>
          </div>
          <h3 class="skill-title" style="margin-top:8px;">${esc(sk.name)}</h3>
          <div class="skill-repo">${esc(sk.repoFullName || "")}</div>
          <p class="skill-summary" style="margin-top:8px;">${esc(sk.summary || "Chưa có mô tả.")}</p>
          <div class="tag-row" style="margin-top:10px;">${toolsHtml}</div>
        </div>
        <div class="skill-card-footer">
          <div class="skill-metrics">
            <span title="Số sao trên GitHub">★ ${fmtNum(sk.stars)}</span>
            <span title="Lượt xem tham khảo">👁 ${fmtNum(sk.views)}</span>
          </div>
          <div class="skill-actions">
            ${sk.installCmd ? `<button type="button" class="btn btn-sm" data-action="copy-cmd" data-id="${esc(sk.id)}">Sao chép</button>` : ""}
            <button type="button" class="btn btn-sm btn-primary" data-action="detail" data-id="${esc(sk.id)}">Chi tiết →</button>
          </div>
        </div>
      </article>
    `;
  }

  /* ---------- 1. EXPLORE VIEW ---------- */
  function initExplore() {
    // Hero stats
    const st = DATA.stats || { skills: DATA.skills.length, sources: DATA.sources.length, newLast7Days: 0 };
    document.getElementById("hero-stats").innerHTML = `
      <div class="hero-stat"><strong>${fmtNum(st.skills)}</strong> kỹ năng đã lập chỉ mục</div>
      <div class="hero-stat"><strong>${fmtNum(st.sources)}</strong> kho mã nguồn mở</div>
      <div class="hero-stat"><strong>+${fmtNum(st.newLast7Days)}</strong> mới cập nhật gần đây</div>
    `;

    // Category tabs with counts
    const catCounts = { "Tất cả": DATA.skills.length };
    DATA.skills.forEach((s) => {
      catCounts[s.category] = (catCounts[s.category] || 0) + 1;
    });
    const tabsEl = document.getElementById("cat-tabs");
    const cats = ["Tất cả", ...DATA.categories];
    tabsEl.innerHTML = cats.map((c) => {
      const label = c === "Tất cả" ? "Tất cả" : (CATEGORY_VI[c] || c);
      return `<button type="button" class="cat-tab ${c === state.category ? "active" : ""}" data-cat="${esc(c)}">${esc(label)} <span class="cat-count">${catCounts[c] || 0}</span></button>`;
    }).join("");

    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-tab");
      if (!btn) return;
      state.category = btn.getAttribute("data-cat");
      state.pageSize = 24;
      tabsEl.querySelectorAll(".cat-tab").forEach((b) => b.classList.toggle("active", b === btn));
      renderExploreList();
    });

    // Tool pills
    const pillsEl = document.getElementById("tool-pills");
    pillsEl.innerHTML = `<button type="button" class="pill active" data-tool="">Tất cả công cụ</button>` +
      DATA.tools.map((t) => `<button type="button" class="pill" data-tool="${esc(t)}">${esc(t)}</button>`).join("");

    pillsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".pill");
      if (!btn) return;
      state.tool = btn.getAttribute("data-tool");
      state.pageSize = 24;
      pillsEl.querySelectorAll(".pill").forEach((b) => b.classList.toggle("active", b === btn));
      renderExploreList();
    });

    // Search
    const searchEl = document.getElementById("explore-search");
    searchEl.addEventListener("input", () => {
      state.search = searchEl.value;
      state.pageSize = 24;
      renderExploreList();
    });

    // New toggle
    const newBtn = document.getElementById("filter-new-btn");
    newBtn.addEventListener("click", () => {
      state.onlyNew = !state.onlyNew;
      state.pageSize = 24;
      newBtn.classList.toggle("active", state.onlyNew);
      renderExploreList();
    });

    // Sort
    const sortEl = document.getElementById("explore-sort");
    sortEl.addEventListener("change", () => {
      state.sort = sortEl.value;
      renderExploreList();
    });

    // View mode
    const modeBtn = document.getElementById("view-mode-btn");
    modeBtn.addEventListener("click", () => {
      state.viewMode = state.viewMode === "grid" ? "list" : "grid";
      modeBtn.textContent = state.viewMode === "grid" ? "⊞ Lưới" : "☰ Danh sách";
      document.getElementById("skills-grid").classList.toggle("list-mode", state.viewMode === "list");
    });

    // Clear filters
    document.getElementById("clear-filters-btn").addEventListener("click", () => {
      state.search = "";
      state.category = "Tất cả";
      state.tool = "";
      state.onlyNew = false;
      state.pageSize = 24;
      searchEl.value = "";
      newBtn.classList.remove("active");
      tabsEl.querySelectorAll(".cat-tab").forEach((b) => b.classList.toggle("active", b.getAttribute("data-cat") === "Tất cả"));
      pillsEl.querySelectorAll(".pill").forEach((b) => b.classList.toggle("active", b.getAttribute("data-tool") === ""));
      renderExploreList();
    });

    // Load more
    document.getElementById("load-more-btn").addEventListener("click", () => {
      state.pageSize += 24;
      renderExploreList();
    });

    renderExploreList();
  }

  function getFilteredSkills() {
    const q = ENG.normalizeVi(state.search);
    const terms = q ? q.split(/\s+/).filter(Boolean) : [];

    let list = DATA.skills.filter((sk) => {
      if (state.category !== "Tất cả" && sk.category !== state.category) return false;
      if (state.tool && !(sk.tools || []).includes(state.tool)) return false;
      if (state.onlyNew && !sk.isNew) return false;
      if (terms.length) {
        for (const t of terms) {
          if (!sk._searchBlob.includes(t)) return false;
        }
      }
      return true;
    });

    if (state.sort === "stars") {
      list.sort((a, b) => (b.stars || 0) - (a.stars || 0));
    } else if (state.sort === "views") {
      list.sort((a, b) => (b.views || 0) - (a.views || 0));
    } else if (state.sort === "newest") {
      list.sort((a, b) => String(b.addedAt || b.updatedAt || "").localeCompare(String(a.addedAt || a.updatedAt || "")));
    } else if (state.sort === "name") {
      list.sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "vi"));
    }
    return list;
  }

  function renderExploreList() {
    const filtered = getFilteredSkills();
    const shown = filtered.slice(0, state.pageSize);
    const grid = document.getElementById("skills-grid");
    const countEl = document.getElementById("explore-count");
    const clearBtn = document.getElementById("clear-filters-btn");
    const moreBtn = document.getElementById("load-more-btn");

    const hasFilter = Boolean(state.search || state.category !== "Tất cả" || state.tool || state.onlyNew);
    clearBtn.style.display = hasFilter ? "inline-flex" : "none";
    countEl.textContent = `Hiển thị ${fmtNum(shown.length)} / ${fmtNum(filtered.length)} kỹ năng phù hợp`;

    if (!shown.length) {
      grid.innerHTML = `<div class="panel" style="grid-column:1/-1;text-align:center;padding:36px;">
        <p style="margin:0 0 12px;color:var(--text-secondary);">Không tìm thấy kỹ năng nào khớp với bộ lọc hiện tại.</p>
        <button type="button" class="btn btn-sm" onclick="document.getElementById('clear-filters-btn').click()">Đặt lại bộ lọc</button>
      </div>`;
    } else {
      grid.innerHTML = shown.map(renderSkillCardHtml).join("");
    }

    if (filtered.length > shown.length) {
      moreBtn.style.display = "inline-flex";
      moreBtn.textContent = `Xem thêm kỹ năng (còn ${fmtNum(filtered.length - shown.length)})`;
    } else {
      moreBtn.style.display = "none";
    }
  }

  /* ---------- 2. AI FINDER VIEW ---------- */
  function initFinder() {
    const toolSelect = document.getElementById("finder-tool");
    DATA.tools.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = t;
      toolSelect.appendChild(opt);
    });

    const inputEl = document.getElementById("finder-input");
    const submitBtn = document.getElementById("finder-submit");

    function executeFinder() {
      const query = inputEl.value.trim();
      const resEl = document.getElementById("finder-results");
      if (!query) {
        showToast("Hãy nhập mô tả công việc trước khi tìm");
        inputEl.focus();
        return;
      }
      const result = ENG.runFinder(query, toolSelect.value, DATA);
      if (!result) return;

      const stagesHtml = result.stages.map((st, idx) => `
        <div style="margin-top:20px;">
          <h3 style="margin:0 0 12px;font-size:17px;">Giai đoạn ${idx + 1}: ${esc(st.name)}</h3>
          <div class="skills-grid">
            ${st.skills.map(renderSkillCardHtml).join("")}
          </div>
        </div>
      `).join("");

      resEl.innerHTML = `
        <div class="panel" style="margin-bottom:18px;">
          <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;">
            <div>
              <div class="eyebrow" style="margin-bottom:4px;">Kết quả phân tích cục bộ</div>
              <h2 style="margin:0 0 6px;font-size:20px;">${esc(result.detectedDomain)}</h2>
              <div class="tag-row">
                <span class="badge badge-accent">Công cụ: ${esc(result.detectedTool)}</span>
                ${result.detectedStacks.map((s) => `<span class="badge">${esc(s)}</span>`).join("")}
              </div>
            </div>
            ${result.suggestedPack ? `
              <button type="button" class="btn btn-primary" data-action="open-pack" data-pack-id="${esc(result.suggestedPack.id)}">
                Xem bộ quy trình gợi ý: ${esc(result.suggestedPack.name)} →
              </button>
            ` : ""}
          </div>
        </div>
        ${stagesHtml}
      `;
    }

    submitBtn.addEventListener("click", executeFinder);
    document.getElementById("finder-chips").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-prompt]");
      if (!btn) return;
      inputEl.value = btn.getAttribute("data-prompt");
      executeFinder();
    });
  }

  /* ---------- 3. SKILL PACKS VIEW ---------- */
  function initPacks() {
    const pillsEl = document.getElementById("pack-tool-pills");
    pillsEl.innerHTML = `<button type="button" class="pill active" data-pack-tool="">Tất cả công cụ</button>` +
      DATA.tools.map((t) => `<button type="button" class="pill" data-pack-tool="${esc(t)}">${esc(t)}</button>`).join("");

    pillsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".pill");
      if (!btn) return;
      state.packTool = btn.getAttribute("data-pack-tool");
      state.activePackId = null;
      pillsEl.querySelectorAll(".pill").forEach((b) => b.classList.toggle("active", b === btn));
      renderPacksView();
    });
    renderPacksView();
  }

  function renderPacksView() {
    const container = document.getElementById("packs-container");
    if (state.activePackId) {
      const pack = DATA.packs.find((p) => p.id === state.activePackId);
      if (pack) {
        renderPackDetail(container, pack);
        return;
      }
    }

    const filtered = state.packTool
      ? DATA.packs.filter((p) => (p.tools || []).includes(state.packTool))
      : DATA.packs;

    container.innerHTML = `<div class="two-col-grid">${filtered.map((p, idx) => `
      <article class="panel" style="display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <span class="badge badge-accent">BỘ ${String(idx + 1).padStart(2, "0")} · ${esc(p.subtitle || "")}</span>
          <span class="badge">${esc(p.difficulty || "Cơ bản")} · ${p.stepCount || 5} bước</span>
        </div>
        <h2 style="margin:0;font-size:20px;">${esc(p.icon || "")} ${esc(p.name)}</h2>
        <p style="margin:0;color:var(--text-secondary);font-size:14px;">${esc(p.description)}</p>
        <div class="tag-row">
          ${(p.tools || []).map((t) => `<span class="mini-tag">${esc(t)}</span>`).join("")}
        </div>
        <div style="margin-top:auto;padding-top:12px;border-top:1px dashed var(--border);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span style="font-size:12.5px;color:var(--text-muted);">${p.skillCount || p.skillIds.length} kỹ năng · ${esc(p.estimatedTime || "")}</span>
          <button type="button" class="btn btn-sm btn-primary" data-action="open-pack" data-pack-id="${esc(p.id)}">Xem quy trình 5 bước →</button>
        </div>
      </article>
    `).join("")}</div>`;
  }

  function renderPackDetail(container, pack) {
    const stepsHtml = (pack.steps || []).map((st) => {
      const chips = (st.skillIds || []).map((sid) => {
        const sk = skillMap.get(sid);
        return `<button type="button" class="skill-chip" data-action="detail" data-id="${esc(sid)}">⚡ ${esc(sk ? sk.name : sid)}</button>`;
      }).join("");
      return `
        <div class="pack-step">
          <div class="pack-step-num">Bước ${st.order} · ${esc(st.stage)}</div>
          <h3 style="margin:4px 0 6px;font-size:16px;">${esc(st.title)}</h3>
          <p style="margin:0 0 10px;color:var(--text-secondary);font-size:14px;">${esc(st.note)}</p>
          <div class="tag-row">${chips}</div>
        </div>
      `;
    }).join("");

    container.innerHTML = `
      <div style="margin-bottom:14px;">
        <button type="button" class="btn btn-sm" id="pack-back-btn">← Quay lại danh sách 10 bộ quy trình</button>
      </div>
      <div class="panel">
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <span class="badge badge-accent">${esc(pack.subtitle)}</span>
          <span class="badge">${esc(pack.difficulty)}</span>
          <span class="badge">${esc(pack.estimatedTime)}</span>
        </div>
        <h2 style="margin:0 0 8px;font-family:var(--font-display);font-size:28px;">${esc(pack.icon || "")} ${esc(pack.name)}</h2>
        <p style="margin:0 0 18px;color:var(--text-secondary);">${esc(pack.description)}</p>

        <h3 style="margin:0 0 12px;font-size:16px;">Lộ trình 5 bước thực thi</h3>
        ${stepsHtml}

        ${pack.prompt ? `
          <div style="margin-top:20px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
              <h3 style="margin:0;font-size:16px;">Yêu cầu mẫu (Prompt) cho toàn bộ quy trình</h3>
              <button type="button" class="btn btn-sm" id="copy-pack-prompt">Sao chép yêu cầu mẫu</button>
            </div>
            <div class="code-box">${esc(pack.prompt)}</div>
          </div>
        ` : ""}
      </div>
    `;

    document.getElementById("pack-back-btn").addEventListener("click", () => {
      state.activePackId = null;
      renderPacksView();
    });
    const cpBtn = document.getElementById("copy-pack-prompt");
    if (cpBtn) {
      cpBtn.addEventListener("click", () => copyText(pack.prompt, "Đã sao chép yêu cầu mẫu của bộ quy trình"));
    }
  }

  /* ---------- 4. SHOWROOM VIEW ---------- */
  function initShowroom() {
    const grid = document.getElementById("showroom-grid");
    grid.innerHTML = DATA.showroom.map((item, idx) => {
      const pv = SHOWROOM_PREVIEWS[item.id] || { before: item.action, after: item.expected };
      return `
        <article class="panel" style="display:flex;flex-direction:column;gap:10px;" data-showroom-card="${esc(item.id)}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span class="badge badge-accent">BÀI ${String(idx + 1).padStart(2, "0")}</span>
            <span class="mini-tag">Kỹ năng: ${esc(item.skillId)}</span>
          </div>
          <h2 style="margin:0;font-size:21px;">${esc(item.title)}</h2>
          <p style="margin:0;font-size:14px;color:var(--text-secondary);"><strong>Thao tác thử:</strong> ${esc(item.action)}</p>

          <div class="showroom-preview">
            <div class="preview-toggle">
              <button type="button" class="active" data-pv="before">Ban đầu</button>
              <button type="button" data-pv="after">Kết quả</button>
            </div>
            <div class="pv-text" style="font-size:13.5px;color:var(--text);">${esc(pv.before)}</div>
          </div>

          <div style="font-size:13.5px;color:var(--ok);"><strong>Kết quả cần đạt:</strong> ${esc(item.expected)}</div>

          <details style="margin-top:4px;">
            <summary style="cursor:pointer;font-size:13.5px;font-weight:600;color:var(--accent);">Xem yêu cầu mẫu</summary>
            <div class="code-box" style="margin-top:8px;">${esc(item.prompt)}</div>
          </details>

          <div style="margin-top:auto;padding-top:12px;border-top:1px dashed var(--border);display:flex;flex-wrap:wrap;gap:8px;">
            <a class="btn btn-sm btn-primary" href="${esc(item.demoUrl)}">Thử ngay ↗</a>
            <button type="button" class="btn btn-sm" data-action="detail" data-id="${esc(item.skillId)}">Xem kỹ năng</button>
            <button type="button" class="btn btn-sm btn-ghost" data-action="copy-text" data-text="${esc(item.prompt)}">Sao chép yêu cầu</button>
          </div>
        </article>
      `;
    }).join("");

    grid.addEventListener("click", (e) => {
      const pvBtn = e.target.closest("[data-pv]");
      if (!pvBtn) return;
      const card = pvBtn.closest("[data-showroom-card]");
      const id = card.getAttribute("data-showroom-card");
      const mode = pvBtn.getAttribute("data-pv");
      card.querySelectorAll("[data-pv]").forEach((b) => b.classList.toggle("active", b === pvBtn));
      const pv = SHOWROOM_PREVIEWS[id];
      if (pv) card.querySelector(".pv-text").textContent = pv[mode];
    });
  }

  /* ---------- 5. GUIDE VIEW ---------- */
  function initGuide() {
    const el = document.getElementById("guide-steps");
    el.innerHTML = GUIDE_DATA.map((g) => `
      <article class="guide-step">
        <div class="guide-badge">
          <small>Bước</small>
          <strong>${esc(g.step)}/06</strong>
        </div>
        <div>
          <h2 style="margin:0 0 8px;font-size:19px;">${esc(g.title)}</h2>
          <p style="margin:0 0 12px;color:var(--text-secondary);">${esc(g.desc)}</p>
          ${g.code ? `
            <div class="code-box" style="margin-bottom:10px;">${esc(g.code)}</div>
            <button type="button" class="btn btn-sm" data-action="copy-text" data-text="${esc(g.code)}">Sao chép đoạn lệnh</button>
          ` : ""}
          ${g.actionType === "skill" ? `<button type="button" class="btn btn-sm btn-primary" data-action="detail" data-id="${esc(g.actionValue)}">${esc(g.actionLabel)}</button>` : ""}
          ${g.actionType === "route" ? `<a class="btn btn-sm btn-primary" href="#${esc(g.actionValue)}">${esc(g.actionLabel)}</a>` : ""}
          ${g.actionType === "demo" ? `<a class="btn btn-sm btn-primary" href="${esc(g.actionValue)}">${esc(g.actionLabel)}</a>` : ""}
        </div>
      </article>
    `).join("");
  }

  /* ---------- 6. CHECKER VIEW ---------- */
  function initChecker() {
    const tabPaste = document.getElementById("checker-tab-paste");
    const tabUrl = document.getElementById("checker-tab-url");
    const panePaste = document.getElementById("checker-paste-pane");
    const paneUrl = document.getElementById("checker-url-pane");
    const mdEl = document.getElementById("checker-markdown");
    const urlEl = document.getElementById("checker-url");
    const runBtn = document.getElementById("checker-run");

    function setMode(m) {
      state.checkerMode = m;
      tabPaste.classList.toggle("active", m === "paste");
      tabUrl.classList.toggle("active", m === "url");
      panePaste.style.display = m === "paste" ? "block" : "none";
      paneUrl.style.display = m === "url" ? "block" : "none";
    }

    tabPaste.addEventListener("click", () => setMode("paste"));
    tabUrl.addEventListener("click", () => setMode("url"));

    document.getElementById("checker-sample-safe").addEventListener("click", () => {
      setMode("paste");
      mdEl.value = ENG.SAMPLE_SAFE_SKILL;
      runCheckerAnalysis(mdEl.value, "");
    });

    document.getElementById("checker-sample-danger").addEventListener("click", () => {
      setMode("paste");
      mdEl.value = ENG.SAMPLE_DANGEROUS_SKILL;
      runCheckerAnalysis(mdEl.value, "");
    });

    runBtn.addEventListener("click", async () => {
      if (state.checkerMode === "paste") {
        if (!mdEl.value.trim()) {
          showToast("Hãy dán nội dung SKILL.md trước khi quét");
          return;
        }
        runCheckerAnalysis(mdEl.value, "");
      } else {
        const rawInput = urlEl.value.trim();
        if (!rawInput) {
          showToast("Hãy nhập đường dẫn GitHub tới tệp SKILL.md");
          return;
        }
        const rawUrl = ENG.toGithubRawUrl(rawInput);
        runBtn.disabled = true;
        runBtn.textContent = "Đang tải tệp từ GitHub...";
        try {
          const resp = await fetch(rawUrl);
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          const text = await resp.text();
          mdEl.value = text;
          runCheckerAnalysis(text, rawInput);
        } catch (err) {
          document.getElementById("checker-results").innerHTML = `
            <div class="panel">
              <div class="badge badge-warn" style="margin-bottom:8px;">Không tải được tự động</div>
              <p style="margin:0;color:var(--text-secondary);">
                Không thể tải trực tiếp từ <code>${esc(rawUrl)}</code> (${esc(err.message)}). Nguyên nhân có thể do bạn đang ngoại tuyến hoặc đường dẫn chưa trỏ đúng tới tệp <code>SKILL.md</code>. Hãy mở tệp trên GitHub, sao chép nội dung rồi chuyển sang thẻ <strong>Dán nội dung SKILL.md</strong> để quét ngay.
              </p>
            </div>
          `;
        } finally {
          runBtn.disabled = false;
          runBtn.textContent = "Quét an toàn ngay →";
        }
      }
    });
  }

  function runCheckerAnalysis(markdownText, sourceUrl) {
    const res = ENG.analyzeSkillMarkdown(markdownText, sourceUrl, DATA);
    const out = document.getElementById("checker-results");

    const badgeClass = res.verdict === "safe" ? "badge-ok" : (res.verdict === "warn" ? "badge-warn" : "badge-danger");
    const permEntries = Object.values(res.permissions);
    const permsHtml = permEntries.length
      ? permEntries.map((p) => `
          <div class="risk-item low">
            <strong>${esc(p.label)}</strong> <span class="badge">${p.count} vị trí</span>
            ${p.samples.map((s) => `<div style="font-size:12.5px;color:var(--text-muted);margin-top:4px;font-family:var(--font-mono);">Dòng ${s.line}: ${esc(s.snippet)}</div>`).join("")}
          </div>
        `).join("")
      : `<p style="color:var(--text-secondary);margin:0;">Không phát hiện yêu cầu quyền dòng lệnh, tệp hệ thống, mạng ngoài hay khóa bí mật.</p>`;

    const risksHtml = res.risks.length
      ? res.risks.map((r) => `
          <div class="risk-item ${esc(r.severity)}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <strong>${esc(r.title)}</strong>
              <span class="badge ${r.severity === "high" ? "badge-danger" : "badge-warn"}">Dòng ${r.line} · ${r.severity === "high" ? "Mức cao" : "Trung bình"}</span>
            </div>
            <p style="margin:6px 0;font-size:13.5px;color:var(--text-secondary);">${esc(r.detail)}</p>
            <div class="code-box" style="padding:8px 10px;font-size:12px;">${esc(r.snippet)}</div>
          </div>
        `).join("")
      : `<div class="risk-item low"><strong>Không phát hiện mẫu rủi ro nghiêm trọng</strong><p style="margin:4px 0 0;font-size:13.5px;color:var(--text-secondary);">Tuy vậy, bạn vẫn nên đọc trực tiếp nội dung tệp trước khi chạy lệnh thật trên máy.</p></div>`;

    const dupHtml = res.duplicates.length
      ? res.duplicates.map((d) => `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px dashed var(--border);flex-wrap:wrap;">
            <div>
              <strong>${esc(d.skill.name)}</strong>
              <span class="skill-repo" style="margin-left:8px;">${esc(d.skill.repoFullName)}</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="badge badge-accent">Tương đồng ~${d.similarity}%</span>
              <button type="button" class="btn btn-sm" data-action="detail" data-id="${esc(d.skill.id)}">Đối chiếu →</button>
            </div>
          </div>
        `).join("")
      : `<p style="margin:0;color:var(--text-secondary);">Không phát hiện kỹ năng trùng lặp rõ rệt trong 381 kỹ năng hiện có.</p>`;

    out.innerHTML = `
      <div class="panel" style="margin-bottom:16px;">
        <div class="score-layout">
          <div class="score-ring ${esc(res.verdict)}">
            <div class="score-num">${res.score}</div>
            <div style="font-size:12px;color:var(--text-muted);">/ 100 điểm</div>
          </div>
          <div>
            <span class="badge ${badgeClass}" style="margin-bottom:8px;">${esc(res.verdictLabel)}</span>
            <h2 style="margin:0 0 6px;font-size:22px;">${esc(res.title)}</h2>
            <p style="margin:0 0 10px;color:var(--text-secondary);font-size:14px;">
              Đã phân tích tĩnh ${res.lineCount} dòng · ${res.risks.length} cảnh báo rủi ro · ${permEntries.length} nhóm quyền phát hiện.
            </p>
            <div class="notice-box">
              Kết quả này dựa trên phân tích tĩnh cục bộ (quy tắc mẫu), không thay thế việc kiểm tra thủ công trước khi cấp quyền cho trợ lý AI.
            </div>
          </div>
        </div>
      </div>

      <div class="two-col-grid">
        <div class="panel">
          <h3 style="margin:0 0 12px;font-size:17px;">Cảnh báo rủi ro (${res.risks.length})</h3>
          ${risksHtml}
        </div>
        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="panel">
            <h3 style="margin:0 0 12px;font-size:17px;">Quyền hạn phát hiện</h3>
            ${permsHtml}
          </div>
          <div class="panel">
            <h3 style="margin:0 0 12px;font-size:17px;">Đối chiếu trùng lặp với kho 381 kỹ năng</h3>
            ${dupHtml}
          </div>
        </div>
      </div>
    `;
  }

  /* ---------- 7. TRENDING VIEW ---------- */
  function initTrending() {
    const popular = (DATA.trending.popularIds || []).map((id) => skillMap.get(id)).filter(Boolean);
    const newest = (DATA.trending.newIds || []).map((id) => skillMap.get(id)).filter(Boolean);

    document.getElementById("trending-content").innerHTML = `
      <h2 style="margin:0 0 14px;font-size:20px;">★ Nhiều sao trên GitHub</h2>
      <div class="skills-grid" style="margin-bottom:32px;">
        ${popular.map(renderSkillCardHtml).join("")}
      </div>
      <h2 style="margin:0 0 14px;font-size:20px;">✨ Mới cập nhật gần đây</h2>
      <div class="skills-grid">
        ${newest.map(renderSkillCardHtml).join("")}
      </div>
    `;
  }

  /* ---------- 8. SOURCES VIEW ---------- */
  function initSources() {
    document.getElementById("sources-grid").innerHTML = DATA.sources.map((src) => `
      <article class="panel" style="display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span class="badge badge-accent">${esc(CATEGORY_VI[src.category] || src.category)}</span>
          <span class="badge">${esc(src.license || "Mã nguồn mở")}</span>
        </div>
        <h2 style="margin:0;font-size:18px;font-family:var(--font-mono);">
          <a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">${esc(src.fullName)} ↗</a>
        </h2>
        <p style="margin:0;font-size:14px;color:var(--text-secondary);">${esc(src.description || "")}</p>
        <div style="margin-top:auto;padding-top:10px;border-top:1px dashed var(--border);display:flex;flex-wrap:wrap;gap:14px;font-size:13px;color:var(--text-muted);">
          <span>★ ${fmtNum(src.stars)} sao</span>
          <span>⑂ ${fmtNum(src.forks)} rẽ nhánh</span>
          <span>📦 ${fmtNum(src.skillCount)} kỹ năng</span>
          <span>Cập nhật: ${fmtDate(src.pushedAt)}</span>
        </div>
      </article>
    `).join("");
  }

  /* ---------- 9. SAVED VIEW ---------- */
  function initSavedControls() {
    document.getElementById("export-saved-btn").addEventListener("click", () => {
      const payload = { exportedAt: new Date().toISOString(), savedIds: [...state.savedIds] };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ky-nang-da-luu.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Đã xuất tệp danh sách đã lưu");
    });

    document.getElementById("import-saved-input").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || "{}"));
          const ids = Array.isArray(parsed) ? parsed : (parsed.savedIds || []);
          let added = 0;
          ids.forEach((id) => {
            if (skillMap.has(id) && !state.savedIds.has(id)) {
              state.savedIds.add(id);
              added++;
            }
          });
          persistSaved();
          renderSavedView();
          renderExploreList();
          showToast(`Đã nhập thêm ${added} kỹ năng vào danh sách lưu`);
        } catch (_) {
          showToast("Tệp JSON không đúng định dạng");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("clear-saved-btn").addEventListener("click", () => {
      if (!state.savedIds.size) return;
      state.savedIds.clear();
      persistSaved();
      renderSavedView();
      renderExploreList();
      showToast("Đã xóa toàn bộ danh sách lưu");
    });
  }

  function renderSavedView() {
    const grid = document.getElementById("saved-grid");
    const items = [...state.savedIds].map((id) => skillMap.get(id)).filter(Boolean);
    if (!items.length) {
      grid.innerHTML = `<div class="panel" style="grid-column:1/-1;text-align:center;padding:40px;">
        <h3 style="margin:0 0 8px;">Chưa có kỹ năng nào được lưu</h3>
        <p style="margin:0 0 16px;color:var(--text-secondary);">Bấm vào biểu tượng trái tim (♡) trên bất kỳ thẻ kỹ năng nào để giữ lại dùng sau.</p>
        <a href="#kham-pha" class="btn btn-primary">Đi tới mục Khám phá →</a>
      </div>`;
      return;
    }
    grid.innerHTML = items.map(renderSkillCardHtml).join("");
  }

  /* ---------- SKILL DETAIL DRAWER ---------- */
  function openSkillDrawer(skillId) {
    const sk = skillMap.get(skillId);
    if (!sk) return;
    const isSaved = state.savedIds.has(sk.id);
    const catLabel = CATEGORY_VI[sk.category] || sk.category;

    document.getElementById("drawer-title").textContent = sk.name;
    document.getElementById("drawer-body").innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
        <span class="badge badge-accent">${esc(catLabel)}</span>
        ${sk.featured ? `<span class="badge badge-ok">Nổi bật</span>` : ""}
        ${sk.isNew ? `<span class="badge badge-ok">Mới thêm</span>` : ""}
        ${sk.license ? `<span class="badge">${esc(sk.license)}</span>` : ""}
      </div>

      <div class="skill-repo" style="margin-bottom:14px;">
        Kho nguồn: <a href="${esc(sk.repoUrl || sk.skillUrl || "#")}" target="_blank" rel="noopener noreferrer">${esc(sk.repoFullName || "")} ↗</a>
      </div>

      <div class="drawer-section">
        <h4>Giới thiệu</h4>
        <p style="margin:0;color:var(--text-secondary);">${esc(sk.summary || "Chưa có mô tả.")}</p>
      </div>

      ${sk.installCmd ? `
        <div class="drawer-section">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
            <h4 style="margin:0;">Lệnh cài đặt nhanh</h4>
            <button type="button" class="btn btn-sm" id="drawer-copy-cmd">Sao chép lệnh</button>
          </div>
          <div class="code-box">${esc(sk.installCmd)}</div>
          <div class="notice-box" style="margin-top:8px;">
            Luôn đọc kỹ tệp <code>SKILL.md</code> trên GitHub hoặc chạy qua Bộ kiểm tra an toàn trước khi cài vào môi trường làm việc.
          </div>
        </div>
      ` : ""}

      ${sk.usageNote ? `
        <div class="drawer-section">
          <h4>Ghi chú sử dụng</h4>
          <p style="margin:0;color:var(--text-secondary);">${esc(sk.usageNote)}</p>
        </div>
      ` : ""}

      <div class="drawer-section">
        <h4>Công cụ AI hỗ trợ</h4>
        <div class="tag-row">
          ${(sk.tools || []).map((t) => `<span class="badge">${esc(t)}</span>`).join("")}
        </div>
      </div>

      <div class="drawer-section">
        <h4>Thông tin nguồn mở</h4>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:13.5px;color:var(--text-secondary);">
          <div>Số sao GitHub: <strong>${fmtNum(sk.stars)}</strong></div>
          <div>Lượt xem tham khảo: <strong>${fmtNum(sk.views)}</strong></div>
          <div>Giấy phép: <strong>${esc(sk.license || "Chưa rõ")}</strong></div>
          <div>Cập nhật: <strong>${fmtDate(sk.pushedAt || sk.updatedAt)}</strong></div>
        </div>
      </div>

      ${(sk.tags && sk.tags.length) ? `
        <div class="drawer-section">
          <h4>Từ khóa</h4>
          <div class="tag-row">${sk.tags.map((t) => `<span class="mini-tag">#${esc(t)}</span>`).join("")}</div>
        </div>
      ` : ""}

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:12px;border-top:1px solid var(--border);">
        <button type="button" class="btn ${isSaved ? "btn-primary" : ""}" id="drawer-save-btn">
          ${isSaved ? "♥ Đã lưu" : "♡ Lưu kỹ năng"}
        </button>
        <button type="button" class="btn" id="drawer-check-btn">🛡 Kiểm tra an toàn</button>
        ${sk.skillUrl ? `<a class="btn" href="${esc(sk.skillUrl)}" target="_blank" rel="noopener noreferrer">Xem trên GitHub ↗</a>` : ""}
      </div>
    `;

    const cpBtn = document.getElementById("drawer-copy-cmd");
    if (cpBtn) cpBtn.addEventListener("click", () => copyText(sk.installCmd, "Đã sao chép lệnh cài đặt"));

    document.getElementById("drawer-save-btn").addEventListener("click", () => {
      toggleSave(sk.id);
      openSkillDrawer(sk.id);
    });

    document.getElementById("drawer-check-btn").addEventListener("click", () => {
      closeOverlays();
      navigateTo("kiem-tra");
      document.getElementById("checker-tab-url").click();
      document.getElementById("checker-url").value = sk.skillUrl || sk.repoUrl || "";
      showToast("Đã điền đường dẫn GitHub — bấm Quét an toàn ngay");
    });

    document.getElementById("backdrop").classList.add("open");
    const drawer = document.getElementById("skill-drawer");
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }

  function openPolicyModal() {
    closeMenu();
    document.getElementById("backdrop").classList.add("open");
    const modal = document.getElementById("policy-modal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeOverlays() {
    document.getElementById("backdrop").classList.remove("open");
    const drawer = document.getElementById("skill-drawer");
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    const modal = document.getElementById("policy-modal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  /* ---------- Global Event Delegation ---------- */
  function bindGlobalEvents() {
    document.getElementById("theme-toggle").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      applyTheme(cur === "dark" ? "light" : "dark");
    });

    const menuBtn = document.getElementById("menu-toggle");
    const menuPop = document.getElementById("menu-popover");
    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !menuPop.classList.contains("open");
      menuPop.classList.toggle("open", willOpen);
      menuBtn.setAttribute("aria-expanded", String(willOpen));
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".menu-wrap")) closeMenu();

      const actionEl = e.target.closest("[data-action]");
      if (!actionEl) return;
      const action = actionEl.getAttribute("data-action");
      const id = actionEl.getAttribute("data-id");

      if (action === "detail" && id) {
        openSkillDrawer(id);
      } else if (action === "save" && id) {
        toggleSave(id);
      } else if (action === "copy-cmd" && id) {
        const sk = skillMap.get(id);
        if (sk && sk.installCmd) copyText(sk.installCmd, "Đã sao chép lệnh cài đặt");
      } else if (action === "copy-text") {
        copyText(actionEl.getAttribute("data-text") || "", "Đã sao chép nội dung");
      } else if (action === "open-pack") {
        state.activePackId = actionEl.getAttribute("data-pack-id");
        navigateTo("bo-quy-trinh");
      }
    });

    document.getElementById("drawer-close").addEventListener("click", closeOverlays);
    document.getElementById("policy-close").addEventListener("click", closeOverlays);
    document.getElementById("backdrop").addEventListener("click", closeOverlays);
    document.getElementById("open-policy-menu").addEventListener("click", openPolicyModal);
    document.getElementById("open-policy-footer").addEventListener("click", (e) => {
      e.preventDefault();
      openPolicyModal();
    });
    document.getElementById("policy-goto-sources").addEventListener("click", () => closeOverlays());

    window.addEventListener("hashchange", () => {
      const h = location.hash.replace(/^#/, "");
      if (h) navigateTo(h, false);
    });

    // Keyboard shortcuts: / to search, Escape to close
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeOverlays();
        closeMenu();
      } else if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
        e.preventDefault();
        if (state.view !== "kham-pha") navigateTo("kham-pha");
        document.getElementById("explore-search").focus();
      }
    });
  }

  /* ---------- Bootstrap ---------- */
  function init() {
    initTheme();
    loadSaved();
    initExplore();
    initFinder();
    initPacks();
    initShowroom();
    initGuide();
    initChecker();
    initTrending();
    initSources();
    initSavedControls();
    bindGlobalEvents();

    const initialHash = location.hash.replace(/^#/, "");
    navigateTo(initialHash || "kham-pha", false);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
