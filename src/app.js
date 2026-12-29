/* Interactive Review Book Application Engine */
const ICONS = {
  menu: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`,
  search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>`,
  sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>`,
  moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z"/></svg>`,
  star: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"><polygon points="12 3 14.9 8.9 21.4 9.8 16.7 14.4 17.8 20.9 12 17.8 6.2 20.9 7.3 14.4 2.6 9.8 9.1 8.9 12 3"/></svg>`,
  starFilled: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><polygon points="12 3 14.9 8.9 21.4 9.8 16.7 14.4 17.8 20.9 12 17.8 6.2 20.9 7.3 14.4 2.6 9.8 9.1 8.9 12 3"/></svg>`,
  eye: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/></svg>`,
  eyeOff: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M3 3l18 18"/><path d="M10.6 10.6a2.5 2.5 0 0 0 3.5 3.5"/><path d="M9.4 5.6A10.6 10.6 0 0 1 12 5.5c6.2 0 10 6.5 10 6.5a17.6 17.6 0 0 1-3.4 4.1"/><path d="M6.3 6.3C3.6 8.2 2 12 2 12s3.8 6.5 10 6.5c1.5 0 2.9-.3 4.2-.9"/></svg>`,
  book: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  x: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  chevDown: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>`,
  chevLeft: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><polyline points="15 18 9 12 15 6"/></svg>`,
  chevRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  download: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M12 3v12"/><polyline points="7 11 12 16 17 11"/><path d="M4 20h16"/></svg>`,
  upload: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M12 16V4"/><polyline points="7 9 12 4 17 9"/><path d="M4 20h16"/></svg>`,
  printer: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 3 18 3 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg>`,
  keyboard: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="6" y1="9" x2="6.01" y2="9"/><line x1="10" y1="9" x2="10.01" y2="9"/><line x1="14" y1="9" x2="14.01" y2="9"/><line x1="18" y1="9" x2="18.01" y2="9"/><line x1="8" y1="15" x2="16" y2="15"/></svg>`,
  refresh: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/></svg>`
};

const TYPE_LABELS = {
  fill: "填空题",
  choice: "单选题",
  judge: "判断题",
  term: "名词解释",
  short: "简答与计算",
  essay: "论述题"
};

const STORAGE_KEY = "thermo_heat_review_book_v1";

const APP = {
  chapters: BOOK_DATA.chapters,
  questions: BOOK_DATA.questions,
  qById: {},
  chById: {},
  state: {
    mode: "overview", // overview | book | practice | notebook | exam | search
    chapterId: "ch01",
    typeFilter: "all",
    notebookTab: "wrong", // wrong | starred | unanswered | mastered
    maskAnswers: true, // in book mode: hide answers by default for active recall
    cheatsheetOpen: true,
    searchQuery: "",
    practiceIdx: 0,
    practiceScope: "ch01", // "all" | "thermo" | "heat" | chapterId
    practiceType: "all",
    revealedSet: {}, // temp revealed question ids in current view
    revealedBlanks: {}, // `${qid}-${blankIdx}` -> true
    theme: "light",
    // Persisted user study records:
    records: {}, // qid -> { status: "correct"|"wrong", userAnswer: any, updatedAt: number }
    starred: {}  // qid -> true
  },
  exam: {
    active: false,
    submitted: false,
    items: [],
    answers: {},
    secondsLeft: 0,
    timerHandle: null,
    scope: "all",
    count: 30,
    kind: "objective" // objective | mixed
  },

  init() {
    this.chapters.forEach(c => { this.chById[c.id] = c; });
    this.questions.forEach(q => { this.qById[q.id] = q; });
    this.loadProgress();
    this.applyTheme();
    this.bindGlobalEvents();
    this.renderAll();
  },

  loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved.records) this.state.records = saved.records;
        if (saved.starred) this.state.starred = saved.starred;
        if (saved.theme) this.state.theme = saved.theme;
        if (saved.chapterId && this.chById[saved.chapterId]) this.state.chapterId = saved.chapterId;
        if (typeof saved.maskAnswers === "boolean") this.state.maskAnswers = saved.maskAnswers;
      }
    } catch (e) {
      console.warn("Failed to read localStorage:", e);
    }
  },

  saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        records: this.state.records,
        starred: this.state.starred,
        theme: this.state.theme,
        chapterId: this.state.chapterId,
        maskAnswers: this.state.maskAnswers
      }));
    } catch (e) {
      console.warn("Failed to write localStorage:", e);
    }
  },

  applyTheme() {
    document.documentElement.setAttribute("data-theme", this.state.theme);
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      btn.innerHTML = this.state.theme === "dark" ? ICONS.sun : ICONS.moon;
      btn.title = this.state.theme === "dark" ? "切换至浅色纸质模式 (D)" : "切换至深色夜间模式 (D)";
    }
  },

  toggleTheme() {
    this.state.theme = this.state.theme === "dark" ? "light" : "dark";
    this.applyTheme();
    this.saveProgress();
    this.toast(this.state.theme === "dark" ? "已切换至夜间护眼暗色模式" : "已切换至暖白纸质书卷模式");
  },

  toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  },

  getStats() {
    const total = this.questions.length;
    let correct = 0, wrong = 0, starred = 0;
    this.questions.forEach(q => {
      const r = this.state.records[q.id];
      if (r && r.status === "correct") correct++;
      else if (r && r.status === "wrong") wrong++;
      if (this.state.starred[q.id]) starred++;
    });
    const answered = correct + wrong;
    return { total, correct, wrong, answered, unanswered: total - answered, starred };
  },

  getChapterStats(chId) {
    const qs = this.questions.filter(q => q.chapterId === chId);
    let correct = 0, wrong = 0;
    qs.forEach(q => {
      const r = this.state.records[q.id];
      if (r && r.status === "correct") correct++;
      else if (r && r.status === "wrong") wrong++;
    });
    return { total: qs.length, correct, wrong, done: correct + wrong };
  },

  setMode(mode, opts = {}) {
    if (this.exam.active && !this.exam.submitted && mode !== "exam") {
      if (!confirm("当前正在模拟考试中，切换页面将暂停并离开当前考卷，确认离开吗？")) return;
      clearInterval(this.exam.timerHandle);
      this.exam.active = false;
    }
    this.state.mode = mode;
    if (opts.chapterId) {
      this.state.chapterId = opts.chapterId;
      this.state.typeFilter = "all";
      this.state.practiceScope = opts.chapterId;
      this.state.practiceIdx = 0;
    }
    if (opts.notebookTab) this.state.notebookTab = opts.notebookTab;
    this.saveProgress();
    this.closeMobileSidebar();
    this.renderAll();
    window.scrollTo({ top: 0, behavior: "instant" });
  },

  openChapter(chId) {
    this.setMode("book", { chapterId: chId });
  },

  renderAll() {
    this.renderSidebar();
    this.renderTopbarState();
    this.renderMain();
  },

  renderTopbarState() {
    document.querySelectorAll(".mode-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.mode === this.state.mode);
    });
    const stats = this.getStats();
    const wrongBadge = document.getElementById("topbar-wrong-badge");
    if (wrongBadge) {
      wrongBadge.textContent = stats.wrong;
      wrongBadge.style.display = stats.wrong > 0 ? "inline-block" : "none";
    }
  },

  renderSidebar() {
    const stats = this.getStats();
    const pct = Math.round((stats.correct / stats.total) * 100);
    document.getElementById("overall-count").textContent = `${stats.correct} / ${stats.total} 已掌握`;
    document.getElementById("overall-pct").textContent = `${pct}%`;
    document.getElementById("overall-bar").style.width = `${pct}%`;

    const thermoChs = this.chapters.filter(c => c.part === "thermo");
    const heatChs = this.chapters.filter(c => c.part === "heat");

    const renderGroup = (list) => list.map(ch => {
      const st = this.getChapterStats(ch.id);
      const isActive = (this.state.mode === "book" || this.state.mode === "practice") && this.state.chapterId === ch.id;
      const doneClass = st.correct === st.total && st.total > 0 ? "done" : "";
      return `
        <button class="nav-item ${isActive ? "active" : ""}" onclick="APP.openChapter('${ch.id}')">
          <span class="nav-ch-num">${ch.num}</span>
          <span class="nav-ch-title">${ch.title}</span>
          <span class="nav-ch-stat ${doneClass}">${st.correct}/${st.total}</span>
        </button>`;
    }).join("");

    document.getElementById("sidebar-nav").innerHTML = `
      <button class="nav-item ${this.state.mode === "overview" ? "active" : ""}" onclick="APP.setMode('overview')">
        <span class="nav-ch-num">00</span>
        <span class="nav-ch-title">全书目录与进度总览</span>
        <span class="nav-ch-stat">${stats.total}题</span>
      </button>
      <div class="nav-section-label">
        <span><i class="nav-part-dot thermo"></i>第一篇 · 工程热力学</span>
        <span>1–253</span>
      </div>
      ${renderGroup(thermoChs)}
      <div class="nav-section-label">
        <span><i class="nav-part-dot heat"></i>第二篇 · 传热学</span>
        <span>254–325</span>
      </div>
      ${renderGroup(heatChs)}
    `;
  },

  renderMain() {
    const root = document.getElementById("content-area");
    switch (this.state.mode) {
      case "overview": root.innerHTML = this.viewOverview(); break;
      case "book": root.innerHTML = this.viewBook(); break;
      case "practice": root.innerHTML = this.viewPractice(); break;
      case "notebook": root.innerHTML = this.viewNotebook(); break;
      case "exam": root.innerHTML = this.viewExam(); break;
      case "search": root.innerHTML = this.viewSearch(); break;
      default: root.innerHTML = this.viewOverview();
    }
  },

  /* ---------- VIEW 1: OVERVIEW ---------- */
  viewOverview() {
    const st = this.getStats();
    const lastCh = this.chById[this.state.chapterId] || this.chapters[0];
    const renderCards = (part) => this.chapters.filter(c => c.part === part).map(ch => {
      const cst = this.getChapterStats(ch.id);
      const tagCls = part === "thermo" ? "tag-thermo" : "tag-heat";
      return `
        <div class="chapter-card" onclick="APP.openChapter('${ch.id}')">
          <div class="chapter-card-top">
            <h3 class="chapter-card-title">第 ${ch.num} 章 · ${ch.title}</h3>
            <span class="tag ${tagCls}">${ch.qRange[0]}–${ch.qRange[1]}</span>
          </div>
          <p class="chapter-card-summary">${ch.summary}</p>
          <div class="chapter-card-foot">
            <span>共 ${cst.total} 题${ch.diagramId ? " · 含交互图解" : ""}</span>
            <span>已掌握 ${cst.correct}/${cst.total}${cst.wrong > 0 ? ` · 错 ${cst.wrong}` : ""}</span>
          </div>
        </div>`;
    }).join("");

    return `
      <header class="overview-header">
        <div class="editorial-kicker">ENGINEERING THERMODYNAMICS &amp; HEAT TRANSFER · 325 QUESTIONS</div>
        <h1 class="overview-title">工程热力学与传热学 · 交互式复习全书</h1>
        <p class="overview-desc">
          完整收录 24 页原卷全部 19 章、325 道真题与权威解析，内置每章核心考点速查卡、11 套热工交互式 SVG 图解、沉浸刷题、随机模拟考及本地离线错题本。
        </p>
        <div class="overview-actions">
          <button class="btn btn-primary" onclick="APP.openChapter('${lastCh.id}')">
            ${ICONS.book} 进入第 ${lastCh.num} 章：${lastCh.title}
          </button>
          <button class="btn" onclick="APP.setMode('practice')">沉浸刷题模式</button>
          <button class="btn" onclick="APP.setMode('exam')">随机模拟组卷</button>
          <button class="btn" onclick="APP.setMode('notebook', {notebookTab: 'wrong'})">错题强化 (${st.wrong})</button>
        </div>
      </header>

      <section class="bento-stats">
        <div class="stat-card">
          <div class="stat-label">收录总题量</div>
          <div class="stat-value">${st.total}</div>
          <div class="stat-sub">工热 253 题 · 传热 72 题</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">已掌握题数</div>
          <div class="stat-value" style="color:var(--ok-text)">${st.correct}</div>
          <div class="stat-sub">完成度 ${Math.round(st.correct / st.total * 100)}%</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">当前错题数</div>
          <div class="stat-value" style="color:var(--err-text)">${st.wrong}</div>
          <div class="stat-sub">已自动收录至错题本</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">收藏重点题</div>
          <div class="stat-value" style="color:var(--warn-text)">${st.starred}</div>
          <div class="stat-sub">未作答剩余 ${st.unanswered} 题</div>
        </div>
      </section>

      <section class="part-block">
        <div class="part-heading">
          <h2>第一篇 · 工程热力学</h2>
          <span class="tag tag-thermo">11 章 · 第 1–253 题</span>
        </div>
        <div class="part-grid">${renderCards("thermo")}</div>
      </section>

      <section class="part-block">
        <div class="part-heading">
          <h2>第二篇 · 传热学</h2>
          <span class="tag tag-heat">8 章 · 第 254–325 题</span>
        </div>
        <div class="part-grid">${renderCards("heat")}</div>
      </section>
    `;
  },

  /* ---------- VIEW 2: BOOK MODE ---------- */
  viewBook() {
    const ch = this.chById[this.state.chapterId] || this.chapters[0];
    const chIdx = this.chapters.findIndex(c => c.id === ch.id);
    const prevCh = chIdx > 0 ? this.chapters[chIdx - 1] : null;
    const nextCh = chIdx < this.chapters.length - 1 ? this.chapters[chIdx + 1] : null;
    const allChQs = this.questions.filter(q => q.chapterId === ch.id);
    const cst = this.getChapterStats(ch.id);

    // Count by type
    const typeCounts = {};
    allChQs.forEach(q => { typeCounts[q.type] = (typeCounts[q.type] || 0) + 1; });
    const filteredQs = this.state.typeFilter === "all"
      ? allChQs
      : allChQs.filter(q => q.type === this.state.typeFilter);

    const partTagCls = ch.part === "thermo" ? "tag-thermo" : "tag-heat";

    // Cheat Sheet HTML
    const kpHtml = ch.keyPoints.map(kp => `
      <div class="kp-box">
        <h4>${kp.title}</h4>
        <ul>${kp.items.map(it => `<li>${it}</li>`).join("")}</ul>
      </div>`).join("");

    const formulaHtml = ch.formulas.length ? `
      <div class="formula-grid">
        ${ch.formulas.map(f => `
          <div class="formula-card">
            <div class="formula-name">${f.name}</div>
            <div class="formula-expr">${f.expr}</div>
            <div class="formula-note">${f.note}</div>
          </div>`).join("")}
      </div>` : "";

    const trapsHtml = ch.traps.length ? `
      <div class="traps-box">
        <div class="traps-title">高频考场易错点与避坑提示</div>
        <ul>${ch.traps.map(t => `<li>${t}</li>`).join("")}</ul>
      </div>` : "";

    const diagramHtml = ch.diagramId ? DIAGRAMS.render(ch.diagramId, `ch-${ch.id}`) : "";

    const typePills = ["all", "fill", "choice", "judge", "term", "short", "essay"]
      .filter(t => t === "all" || typeCounts[t])
      .map(t => {
        const label = t === "all" ? `全部 (${allChQs.length})` : `${TYPE_LABELS[t]} (${typeCounts[t]})`;
        return `<button class="pill-btn ${this.state.typeFilter === t ? "active" : ""}" onclick="APP.setTypeFilter('${t}')">${label}</button>`;
      }).join("");

    return `
      <header class="chapter-header">
        <div class="chapter-meta-row">
          <span class="tag ${partTagCls}">${ch.partName}</span>
          <span class="tag tag-neutral">第 ${ch.num} 章 · 题号 ${ch.qRange[0]}–${ch.qRange[1]}</span>
          <span class="tag tag-ok">已掌握 ${cst.correct} / ${cst.total}</span>
        </div>
        <h1 class="chapter-title">${ch.title}</h1>
        <p class="chapter-summary">${ch.summary}</p>
      </header>

      <section class="cheatsheet-panel">
        <div class="cheatsheet-head" onclick="APP.toggleCheatsheet()">
          <h3>${ICONS.book} 本章核心考点与公式速查手册</h3>
          <span style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:var(--text-muted);">
            ${this.state.cheatsheetOpen ? "收起速查卡" : "展开速查卡"} ${ICONS.chevDown}
          </span>
        </div>
        <div class="cheatsheet-body ${this.state.cheatsheetOpen ? "" : "collapsed"}">
          <div class="kp-grid">${kpHtml}</div>
          ${formulaHtml}
          ${trapsHtml}
          ${diagramHtml}
        </div>
      </section>

      <div class="toolbar-row">
        <div class="filter-pills">${typePills}</div>
        <div class="toolbar-actions">
          <button class="btn btn-sm" onclick="APP.toggleMaskAll()" title="切换背题遮罩 / 全部展开">
            ${this.state.maskAnswers ? ICONS.eye : ICONS.eyeOff}
            ${this.state.maskAnswers ? "全部显示答案" : "开启背题遮罩"}
          </button>
          <button class="btn btn-sm btn-primary" onclick="APP.startChapterPractice('${ch.id}')">
            沉浸刷本章
          </button>
        </div>
      </div>

      <div class="q-list">
        ${filteredQs.map(q => this.renderQuestionCard(q, { context: "book" })).join("")}
      </div>

      <footer class="chapter-nav-footer">
        ${prevCh
          ? `<button class="btn" onclick="APP.openChapter('${prevCh.id}')">${ICONS.chevLeft} 上一章：${prevCh.num} ${prevCh.title}</button>`
          : `<button class="btn" onclick="APP.setMode('overview')">${ICONS.chevLeft} 返回全书目录</button>`}
        ${nextCh
          ? `<button class="btn btn-primary" onclick="APP.openChapter('${nextCh.id}')">下一章：${nextCh.num} ${nextCh.title} ${ICONS.chevRight}</button>`
          : `<button class="btn btn-primary" onclick="APP.setMode('exam')">全书完结 · 去模拟考检验 ${ICONS.chevRight}</button>`}
      </footer>
    `;
  },

  /* ---------- QUESTION CARD RENDERER ---------- */
  renderQuestionCard(q, opts = {}) {
    const rec = this.state.records[q.id];
    const isStarred = !!this.state.starred[q.id];
    const ch = this.chById[q.chapterId];
    const isRevealed = opts.forceShow
      || (!this.state.maskAnswers && opts.context === "book")
      || !!this.state.revealedSet[q.id]
      || (rec && (q.type === "choice" || q.type === "judge"));

    const statusCls = rec ? (rec.status === "correct" ? "status-correct" : "status-wrong") : "";
    const statusBadge = rec
      ? (rec.status === "correct"
          ? `<span class="tag tag-ok">已掌握</span>`
          : `<span class="tag tag-err">错题待强化</span>`)
      : "";

    const hl = (text) => opts.highlight ? this.highlightText(text, opts.highlight) : text;

    // Build stem (for fill questions, convert ____ into clickable blank pills!)
    let stemHtml = hl(q.stem);
    if (q.type === "fill" && q.blanks && q.blanks.length) {
      let bIdx = 0;
      stemHtml = stemHtml.replace(/____/g, () => {
        const idx = bIdx++;
        const blankAns = q.blanks[idx] !== undefined ? q.blanks[idx] : q.answer;
        const shown = isRevealed || !!this.state.revealedBlanks[`${q.id}-${idx}`];
        return `<span class="blank-pill ${shown ? "revealed" : "masked"}" onclick="APP.toggleBlank(${q.id}, ${idx})" title="点击显隐此空">${blankAns}</span>`;
      });
    }

    // Options for choice & judge
    let interactiveHtml = "";
    if (q.type === "choice") {
      const longOpts = q.options.some(o => o.length > 22);
      interactiveHtml = `<div class="options-grid ${longOpts ? "single-col" : ""}">
        ${q.options.map(opt => {
          const letter = opt.charAt(0);
          const body = opt.slice(2).trim();
          let cls = "";
          if (rec) {
            if (letter === q.answer) cls = "opt-correct";
            else if (rec.userAnswer === letter) cls = "opt-wrong";
          } else if (isRevealed && letter === q.answer) {
            cls = "opt-correct";
          }
          return `<button class="opt-btn ${cls}" onclick="APP.answerChoice(${q.id}, '${letter}')">
            <span class="opt-key">${letter}</span>
            <span>${hl(body)}</span>
          </button>`;
        }).join("")}
      </div>`;
    } else if (q.type === "judge") {
      const judgeOpts = [
        { val: true, key: "√", label: "正确（对）" },
        { val: false, key: "×", label: "错误（错）" }
      ];
      interactiveHtml = `<div class="options-grid">
        ${judgeOpts.map(opt => {
          let cls = "";
          if (rec) {
            if (opt.val === q.answer) cls = "opt-correct";
            else if (rec.userAnswer === opt.val) cls = "opt-wrong";
          } else if (isRevealed && opt.val === q.answer) {
            cls = "opt-correct";
          }
          return `<button class="opt-btn ${cls}" onclick="APP.answerJudge(${q.id}, ${opt.val})">
            <span class="opt-key">${opt.key}</span>
            <span>${opt.label}</span>
          </button>`;
        }).join("")}
      </div>`;
    }

    // Special interactive Q89 table
    let specialHtml = "";
    if (q.special === "table_q89") {
      specialHtml = `
        <div class="q89-table-wrap">
          <table class="q89-table">
            <thead>
              <tr><th>热力过程</th><th>Q / kJ</th><th>W / kJ</th><th>ΔU / kJ</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>1-2</td>
                <td><input class="q89-input" id="q89-q12" type="number" placeholder="填 Q₁₋₂"></td>
                <td>0</td>
                <td>1390</td>
              </tr>
              <tr>
                <td>2-3</td>
                <td>0</td>
                <td>395</td>
                <td><input class="q89-input" id="q89-u23" type="number" placeholder="填 ΔU₂₋₃"></td>
              </tr>
              <tr>
                <td>3-4</td>
                <td><input class="q89-input" id="q89-q34" type="number" placeholder="填 Q₃₋₄"></td>
                <td>0</td>
                <td>-1000</td>
              </tr>
              <tr>
                <td>4-1</td>
                <td>0</td>
                <td><input class="q89-input" id="q89-w41" type="number" placeholder="填 W₄₋₁"></td>
                <td><input class="q89-input" id="q89-u41" type="number" placeholder="填 ΔU₄₋₁"></td>
              </tr>
            </tbody>
          </table>
          <div style="display:flex;gap:8px;margin-top:10px;align-items:center;flex-wrap:wrap;">
            <button class="btn btn-sm btn-primary" onclick="APP.checkQ89()">校验填表结果</button>
            <button class="btn btn-sm" onclick="APP.fillQ89()">填入参考数据</button>
            <span id="q89-feedback" style="font-size:12.5px;color:var(--text-secondary);"></span>
          </div>
        </div>`;
    }

    // Special Q78 missing formula notice table inside answer
    let q78Extra = "";
    if (q.special === "missing_formula_q78") {
      q78Extra = `
        <table class="q78-matrix">
          <thead><tr><th>热力学第一定律常见公式</th><th>适用范围</th><th>对应选项</th></tr></thead>
          <tbody>
            <tr><td><code>q = Δu + w</code> 或 <code>δq = du + δw</code></td><td>任意工质、任意过程</td><td><strong>D</strong></td></tr>
            <tr><td><code>δq = du + p dv</code> / <code>δq = dh - v dp</code></td><td>任意工质、可逆过程</td><td><strong>B</strong></td></tr>
            <tr><td><code>δq = c<sub>v</sub> dT + δw</code></td><td>理想气体、任意过程</td><td><strong>C</strong></td></tr>
            <tr><td><code>δq = c<sub>v</sub> dT + p dv</code></td><td>理想气体、可逆过程</td><td><strong>A</strong></td></tr>
          </tbody>
        </table>`;
    }

    // Embedded SVG diagram inside subjective question answers
    let answerDiagram = "";
    if (q.special && q.special.startsWith("diagram_")) {
      answerDiagram = DIAGRAMS.render(q.special, `q-${q.id}`);
    }

    const answerLabel = q.type === "choice"
      ? `标准答案：${q.answer}`
      : q.type === "judge"
        ? `标准答案：${q.answer ? "正确（√）" : "错误（×）"}`
        : "参考答案与得分要点";

    const answerContentHtml = (q.type === "choice" || q.type === "judge")
      ? ""
      : `<div class="answer-body">${hl(q.answer)}</div>`;

    const chapterJumpChip = opts.showChapter
      ? `<button class="tag tag-neutral" style="cursor:pointer;" onclick="APP.openChapter('${ch.id}')">第 ${ch.num} 章 · ${ch.title}</button>`
      : "";

    return `
      <article class="q-card ${statusCls}" id="q-card-${q.id}">
        <div class="q-head">
          <div class="q-head-left">
            <span class="q-num">#${String(q.id).padStart(3, "0")}</span>
            <span class="tag tag-neutral">${TYPE_LABELS[q.type]}</span>
            ${q.special === "missing_formula_q78" ? `<span class="tag tag-warn">原卷公式缺失已勘补</span>` : ""}
            ${chapterJumpChip}
            ${statusBadge}
          </div>
          <div class="q-head-right">
            ${rec ? `<button class="icon-action" title="重置本题作答记录" onclick="APP.resetQuestion(${q.id})">${ICONS.refresh}</button>` : ""}
            <button class="icon-action ${isStarred ? "starred" : ""}" title="${isStarred ? "取消收藏" : "加入收藏夹"}" onclick="APP.toggleStar(${q.id})">
              ${isStarred ? ICONS.starFilled : ICONS.star}
            </button>
          </div>
        </div>

        <div class="q-stem">${stemHtml}</div>
        ${interactiveHtml}
        ${specialHtml}

        <div class="answer-drawer ${isRevealed ? "" : "hidden"}" id="ans-${q.id}">
          <div class="answer-header-bar">
            <div class="answer-badge-row">
              <span class="tag tag-ok">${answerLabel}</span>
            </div>
          </div>
          ${answerContentHtml}
          <div class="explanation-note">${hl(q.explanation)}</div>
          ${q78Extra}
          ${answerDiagram}
        </div>

        <div class="q-footer-bar">
          <button class="btn btn-sm" onclick="APP.toggleReveal(${q.id})">
            ${isRevealed ? ICONS.eyeOff : ICONS.eye} ${isRevealed ? "收起解析" : "查看答案与解析"}
          </button>
          <div class="self-grade-group">
            <button class="btn btn-sm ${rec && rec.status === "correct" ? "btn-ok" : ""}" onclick="APP.markManual(${q.id}, 'correct')">
              ${ICONS.check} 已掌握
            </button>
            <button class="btn btn-sm ${rec && rec.status === "wrong" ? "btn-err" : ""}" onclick="APP.markManual(${q.id}, 'wrong')">
              ${ICONS.x} 加入错题
            </button>
          </div>
        </div>
      </article>
    `;
  },

  /* ---------- VIEW 3: PRACTICE MODE ---------- */
  getPracticePool() {
    let list = this.questions;
    if (this.state.practiceScope === "thermo") list = list.filter(q => this.chById[q.chapterId].part === "thermo");
    else if (this.state.practiceScope === "heat") list = list.filter(q => this.chById[q.chapterId].part === "heat");
    else if (this.state.practiceScope !== "all") list = list.filter(q => q.chapterId === this.state.practiceScope);

    if (this.state.practiceType !== "all") list = list.filter(q => q.type === this.state.practiceType);
    return list;
  },

  viewPractice() {
    const pool = this.getPracticePool();
    if (this.state.practiceIdx >= pool.length) this.state.practiceIdx = Math.max(0, pool.length - 1);
    const currentQ = pool[this.state.practiceIdx];

    const scopeOptions = [
      `<option value="all" ${this.state.practiceScope === "all" ? "selected" : ""}>全书全部 325 题</option>`,
      `<option value="thermo" ${this.state.practiceScope === "thermo" ? "selected" : ""}>第一篇 · 工程热力学 (253 题)</option>`,
      `<option value="heat" ${this.state.practiceScope === "heat" ? "selected" : ""}>第二篇 · 传热学 (72 题)</option>`,
      ...this.chapters.map(c => `<option value="${c.id}" ${this.state.practiceScope === c.id ? "selected" : ""}>第 ${c.num} 章 · ${c.title}</option>`)
    ].join("");

    const typeOptions = [
      `<option value="all" ${this.state.practiceType === "all" ? "selected" : ""}>全部题型</option>`,
      ...Object.keys(TYPE_LABELS).map(k => `<option value="${k}" ${this.state.practiceType === k ? "selected" : ""}>${TYPE_LABELS[k]}</option>`)
    ].join("");

    const body = currentQ
      ? `
        ${this.renderQuestionCard(currentQ, { context: "practice", showChapter: true })}
        <div class="chapter-nav-footer">
          <button class="btn" ${this.state.practiceIdx === 0 ? "disabled" : ""} onclick="APP.stepPractice(-1)">
            ${ICONS.chevLeft} 上一题 <kbd>J</kbd>
          </button>
          <span style="font-family:var(--font-mono);font-size:13px;color:var(--text-muted);">
            进度 ${this.state.practiceIdx + 1} / ${pool.length} · 快捷键：<kbd>1</kbd>-<kbd>4</kbd> 选答 · <kbd>Space</kbd> 看解析 · <kbd>S</kbd> 收藏
          </span>
          <button class="btn btn-primary" ${this.state.practiceIdx >= pool.length - 1 ? "disabled" : ""} onclick="APP.stepPractice(1)">
            下一题 <kbd>K</kbd> ${ICONS.chevRight}
          </button>
        </div>`
      : `<div class="empty-state"><h3>当前筛选条件下暂无题目</h3><p>请切换章节或题型筛选。</p></div>`;

    return `
      <div class="practice-bar">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <select class="config-select" style="width:auto;" onchange="APP.setPracticeScope(this.value)">${scopeOptions}</select>
          <select class="config-select" style="width:auto;" onchange="APP.setPracticeType(this.value)">${typeOptions}</select>
          <button class="btn btn-sm" onclick="APP.jumpUnansweredPractice()">跳至下一道未做题</button>
        </div>
        <span class="tag tag-neutral" style="font-family:var(--font-mono);">${pool.length ? `${this.state.practiceIdx + 1} / ${pool.length}` : "0 / 0"}</span>
      </div>
      ${body}
    `;
  },

  /* ---------- VIEW 4: NOTEBOOK (WRONG / STARRED / UNANSWERED) ---------- */
  viewNotebook() {
    const st = this.getStats();
    let list = [];
    if (this.state.notebookTab === "wrong") {
      list = this.questions.filter(q => this.state.records[q.id]?.status === "wrong");
    } else if (this.state.notebookTab === "starred") {
      list = this.questions.filter(q => !!this.state.starred[q.id]);
    } else if (this.state.notebookTab === "unanswered") {
      list = this.questions.filter(q => !this.state.records[q.id]);
    } else {
      list = this.questions.filter(q => this.state.records[q.id]?.status === "correct");
    }

    const tabs = [
      { id: "wrong", label: `错题本 (${st.wrong})` },
      { id: "starred", label: `收藏夹 (${st.starred})` },
      { id: "unanswered", label: `未做题目 (${st.unanswered})` },
      { id: "mastered", label: `已掌握 (${st.correct})` }
    ];

    const content = list.length
      ? `<div class="q-list">${list.map(q => this.renderQuestionCard(q, { context: "notebook", showChapter: true })).join("")}</div>`
      : `<div class="empty-state">
          <h3>这里还是空的</h3>
          <p>${this.state.notebookTab === "wrong" ? "太棒了，目前没有待复习的错题！做错的客观题或手动标记的题目会自动汇总到这里。" : "当前分类下还没有题目，去章节精读或刷题模式看看吧。"}</p>
          <button class="btn btn-primary" style="margin-top:12px;" onclick="APP.setMode('book')">进入章节精读</button>
        </div>`;

    return `
      <header class="chapter-header">
        <div class="chapter-meta-row"><span class="tag tag-neutral">个人复习档案</span></div>
        <h1 class="chapter-title">错题本与收藏夹</h1>
        <p class="chapter-summary">集中攻克薄弱考点，所有记录保存在本地浏览器，支持随时导出 JSON 备份。</p>
      </header>
      <div class="toolbar-row">
        <div class="filter-pills">
          ${tabs.map(t => `<button class="pill-btn ${this.state.notebookTab === t.id ? "active" : ""}" onclick="APP.setNotebookTab('${t.id}')">${t.label}</button>`).join("")}
        </div>
        <div class="toolbar-actions">
          <button class="btn btn-sm" onclick="APP.toggleMaskAll()">${this.state.maskAnswers ? "全部显示答案" : "遮罩答案自测"}</button>
        </div>
      </div>
      ${content}
    `;
  },

  /* ---------- VIEW 5: MOCK EXAM ---------- */
  viewExam() {
    if (!this.exam.active) {
      return `
        <div class="exam-setup-card">
          <div class="editorial-kicker">MOCK EXAM SIMULATOR</div>
          <h2>随机模拟考场</h2>
          <p style="color:var(--text-secondary);font-size:14px;margin:0;">
            从全部 325 道原题中随机抽题组卷，倒计时模拟真实考场节奏。交卷后自动统计客观题成绩，并支持一键将错题收入错题本。
          </p>
          <div class="exam-config-grid">
            <div class="config-field">
              <label for="exam-scope">考查范围</label>
              <select id="exam-scope" class="config-select" onchange="APP.exam.scope=this.value">
                <option value="all" ${this.exam.scope === "all" ? "selected" : ""}>全书（工程热力学 + 传热学）</option>
                <option value="thermo" ${this.exam.scope === "thermo" ? "selected" : ""}>仅工程热力学（第 1–11 章）</option>
                <option value="heat" ${this.exam.scope === "heat" ? "selected" : ""}>仅传热学（第 12–19 章）</option>
              </select>
            </div>
            <div class="config-field">
              <label for="exam-count">试卷题量</label>
              <select id="exam-count" class="config-select" onchange="APP.exam.count=parseInt(this.value,10)">
                <option value="20" ${this.exam.count === 20 ? "selected" : ""}>20 题（快速测验 · 20 分钟）</option>
                <option value="30" ${this.exam.count === 30 ? "selected" : ""}>30 题（标准模拟 · 30 分钟）</option>
                <option value="50" ${this.exam.count === 50 ? "selected" : ""}>50 题（考前全真 · 50 分钟）</option>
              </select>
            </div>
            <div class="config-field" style="grid-column: 1 / -1;">
              <label for="exam-kind">题型构成</label>
              <select id="exam-kind" class="config-select" onchange="APP.exam.kind=this.value">
                <option value="objective" ${this.exam.kind === "objective" ? "selected" : ""}>纯客观题（单选 + 判断 · 交卷全自动精确打分）</option>
                <option value="mixed" ${this.exam.kind === "mixed" ? "selected" : ""}>综合全题型（客观题自动判分 + 填空/名词/简答自评复盘）</option>
              </select>
            </div>
          </div>
          <button class="btn btn-primary" style="width:100%;height:40px;" onclick="APP.startExam()">生成试卷并开始计时</button>
        </div>`;
    }

    const mm = String(Math.floor(this.exam.secondsLeft / 60)).padStart(2, "0");
    const ss = String(this.exam.secondsLeft % 60).padStart(2, "0");
    const answeredCount = Object.keys(this.exam.answers).length;

    let scoreBanner = "";
    if (this.exam.submitted) {
      let objTotal = 0, objRight = 0, wrongIds = [];
      this.exam.items.forEach(q => {
        if (q.type === "choice" || q.type === "judge") {
          objTotal++;
          if (this.exam.answers[q.id] === q.answer) objRight++;
          else wrongIds.push(q.id);
        }
      });
      const pct = objTotal ? Math.round((objRight / objTotal) * 100) : 0;
      scoreBanner = `
        <div class="exam-score-banner">
          <div>
            <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:4px;">客观题自动判分成绩</div>
            <div class="exam-score-big" style="color:${pct >= 80 ? "var(--ok-text)" : pct >= 60 ? "var(--warn-text)" : "var(--err-text)"}">${pct} 分</div>
            <div style="font-size:13px;color:var(--text-secondary);margin-top:6px;">
              客观题答对 ${objRight} / ${objTotal} 题（答错或未答 ${wrongIds.length} 题）
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${wrongIds.length ? `<button class="btn btn-err" onclick="APP.importExamWrong()">将 ${wrongIds.length} 道错题加入错题本</button>` : ""}
            <button class="btn btn-primary" onclick="APP.exitExam()">重新组卷</button>
          </div>
        </div>`;
    }

    const dots = this.exam.items.map((q, i) => {
      let cls = "";
      if (this.exam.submitted) {
        if (q.type === "choice" || q.type === "judge") {
          cls = this.exam.answers[q.id] === q.answer ? "correct" : "wrong";
        } else if (this.exam.answers[q.id]) {
          cls = "answered";
        }
      } else if (this.exam.answers[q.id] !== undefined) {
        cls = "answered";
      }
      return `<button class="sheet-dot ${cls}" onclick="document.getElementById('exam-q-${i}').scrollIntoView({behavior:'smooth',block:'start'})">${i + 1}</button>`;
    }).join("");

    const cards = this.exam.items.map((q, idx) => this.renderExamCard(q, idx)).join("");

    return `
      <div class="exam-header-sticky">
        <div>
          <strong>模拟考场</strong> · 共 ${this.exam.items.length} 题 · 已作答 ${answeredCount} 题
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="exam-timer" id="exam-timer-display">${this.exam.submitted ? "已交卷" : `${mm}:${ss}`}</span>
          ${this.exam.submitted
            ? `<button class="btn btn-sm" onclick="APP.exitExam()">返回组卷</button>`
            : `<button class="btn btn-sm btn-primary" onclick="APP.submitExam()">交卷判分</button>`}
        </div>
      </div>
      ${scoreBanner}
      <div class="exam-sheet-dots">${dots}</div>
      <div class="q-list">${cards}</div>
    `;
  },

  renderExamCard(q, idx) {
    const ua = this.exam.answers[q.id];
    const sub = this.exam.submitted;
    let optsHtml = "";

    if (q.type === "choice") {
      const longOpts = q.options.some(o => o.length > 22);
      optsHtml = `<div class="options-grid ${longOpts ? "single-col" : ""}">
        ${q.options.map(opt => {
          const letter = opt.charAt(0);
          const body = opt.slice(2).trim();
          let cls = "";
          if (sub) {
            if (letter === q.answer) cls = "opt-correct";
            else if (ua === letter) cls = "opt-wrong";
          } else if (ua === letter) {
            cls = "selected";
          }
          return `<button class="opt-btn ${cls}" ${sub ? "disabled" : ""} onclick="APP.setExamAnswer(${q.id}, '${letter}')">
            <span class="opt-key">${letter}</span><span>${body}</span>
          </button>`;
        }).join("")}
      </div>`;
    } else if (q.type === "judge") {
      optsHtml = `<div class="options-grid">
        ${[{ val: true, k: "√", t: "正确（对）" }, { val: false, k: "×", t: "错误（错）" }].map(o => {
          let cls = "";
          if (sub) {
            if (o.val === q.answer) cls = "opt-correct";
            else if (ua === o.val) cls = "opt-wrong";
          } else if (ua === o.val) {
            cls = "selected";
          }
          return `<button class="opt-btn ${cls}" ${sub ? "disabled" : ""} onclick="APP.setExamAnswer(${q.id}, ${o.val})">
            <span class="opt-key">${o.k}</span><span>${o.t}</span>
          </button>`;
        }).join("")}
      </div>`;
    } else {
      optsHtml = `<textarea rows="3" style="width:100%;padding:10px 12px;border:1px solid var(--border-strong);border-radius:var(--radius-sm);background:var(--bg-canvas);color:var(--text-primary);font-family:var(--font-sans);font-size:13.5px;resize:vertical;" placeholder="在此写下你的思路或答案要点（交卷后对照参考解析自评）..." ${sub ? "disabled" : ""} oninput="APP.setExamAnswer(${q.id}, this.value, true)">${typeof ua === "string" ? ua : ""}</textarea>`;
    }

    const reviewHtml = sub ? `
      <div class="answer-drawer">
        <div class="answer-header-bar">
          <span class="tag tag-ok">参考答案：${q.type === "judge" ? (q.answer ? "正确（√）" : "错误（×）") : q.type === "choice" ? q.answer : "见下方"}</span>
        </div>
        ${(q.type !== "choice" && q.type !== "judge") ? `<div class="answer-body">${q.answer}</div>` : ""}
        <div class="explanation-note">${q.explanation}</div>
      </div>` : "";

    return `
      <article class="q-card" id="exam-q-${idx}">
        <div class="q-head">
          <div class="q-head-left">
            <span class="q-num">第 ${idx + 1} 题</span>
            <span class="tag tag-neutral">${TYPE_LABELS[q.type]}</span>
            <span class="tag tag-neutral">原题 #${q.id}</span>
          </div>
        </div>
        <div class="q-stem">${q.stem}</div>
        ${optsHtml}
        ${reviewHtml}
      </article>
    `;
  },

  /* ---------- VIEW 6: GLOBAL SEARCH ---------- */
  viewSearch() {
    const raw = this.state.searchQuery.trim();
    if (!raw) {
      return `<div class="empty-state"><h3>输入关键词或题号进行全书检索</h3><p>例如：输入 <code>#122</code>、<code>卡诺</code>、<code>湿砖</code>、<code>遮热板</code>、<code>朗肯</code>。</p></div>`;
    }
    const qLower = raw.toLowerCase();
    const numMatch = raw.match(/^#?(\d{1,3})$/);
    let matches = [];
    if (numMatch) {
      const id = parseInt(numMatch[1], 10);
      if (this.qById[id]) matches = [this.qById[id]];
    } else {
      matches = this.questions.filter(q => {
        const hay = `${q.stem} ${(q.options || []).join(" ")} ${String(q.answer)} ${q.explanation} ${this.chById[q.chapterId].title}`.toLowerCase();
        return hay.includes(qLower);
      });
    }

    return `
      <header class="chapter-header">
        <div class="chapter-meta-row"><span class="tag tag-neutral">全文检索结果</span></div>
        <h1 class="chapter-title">搜索 “${this.escapeHtml(raw)}”</h1>
        <p class="chapter-summary">共找到 ${matches.length} 道匹配题目。</p>
      </header>
      ${matches.length
        ? `<div class="q-list">${matches.map(q => this.renderQuestionCard(q, { context: "search", showChapter: true, forceShow: false, highlight: numMatch ? null : raw })).join("")}</div>`
        : `<div class="empty-state"><h3>未找到匹配题目</h3><p>试试更换更简短的关键词，如“熵产”“干度”“逆流”。</p></div>`}
    `;
  },

  /* ---------- INTERACTION HANDLERS ---------- */
  setTypeFilter(t) {
    this.state.typeFilter = t;
    this.renderMain();
  },

  setNotebookTab(tab) {
    this.state.notebookTab = tab;
    this.renderMain();
  },

  toggleCheatsheet() {
    this.state.cheatsheetOpen = !this.state.cheatsheetOpen;
    this.renderMain();
  },

  toggleMaskAll() {
    this.state.maskAnswers = !this.state.maskAnswers;
    if (!this.state.maskAnswers) {
      this.state.revealedSet = {};
      this.state.revealedBlanks = {};
    }
    this.saveProgress();
    this.renderMain();
  },

  toggleReveal(qid) {
    const q = this.qById[qid];
    const currentlyShown = (!this.state.maskAnswers && this.state.mode === "book")
      || !!this.state.revealedSet[qid]
      || (this.state.records[qid] && (q.type === "choice" || q.type === "judge"));
    if (currentlyShown && !this.state.maskAnswers && this.state.mode === "book") {
      // Switch to masked mode and reveal others? Better: simply toggle drawer directly in DOM
      const el = document.getElementById(`ans-${qid}`);
      if (el) el.classList.toggle("hidden");
      return;
    }
    this.state.revealedSet[qid] = !this.state.revealedSet[qid];
    this.renderMain();
  },

  toggleBlank(qid, idx) {
    const key = `${qid}-${idx}`;
    this.state.revealedBlanks[key] = !this.state.revealedBlanks[key];
    this.renderMain();
  },

  answerChoice(qid, letter) {
    const q = this.qById[qid];
    const isCorrect = letter === q.answer;
    this.state.records[qid] = { status: isCorrect ? "correct" : "wrong", userAnswer: letter, updatedAt: Date.now() };
    this.state.revealedSet[qid] = true;
    this.saveProgress();
    this.renderAll();
    if (!isCorrect) this.toast(`选 ${letter} 有误，正确答案是 ${q.answer}（已加入错题本）`);
  },

  answerJudge(qid, val) {
    const q = this.qById[qid];
    const isCorrect = val === q.answer;
    this.state.records[qid] = { status: isCorrect ? "correct" : "wrong", userAnswer: val, updatedAt: Date.now() };
    this.state.revealedSet[qid] = true;
    this.saveProgress();
    this.renderAll();
    if (!isCorrect) this.toast(`判断有误，正确答案是 ${q.answer ? "正确（√）" : "错误（×）"}（已加入错题本）`);
  },

  markManual(qid, status) {
    this.state.records[qid] = { status, userAnswer: status, updatedAt: Date.now() };
    this.saveProgress();
    this.renderAll();
    this.toast(status === "correct" ? `第 #${qid} 题已标记为掌握` : `第 #${qid} 题已加入错题本`);
  },

  resetQuestion(qid) {
    delete this.state.records[qid];
    delete this.state.revealedSet[qid];
    this.saveProgress();
    this.renderAll();
  },

  toggleStar(qid) {
    if (this.state.starred[qid]) {
      delete this.state.starred[qid];
      this.toast(`已取消收藏 #${qid}`);
    } else {
      this.state.starred[qid] = true;
      this.toast(`已收藏 #${qid} 至收藏夹`);
    }
    this.saveProgress();
    this.renderAll();
  },

  checkQ89() {
    const expected = { q12: 1390, u23: -395, q34: -1000, w41: -5, u41: 5 };
    let okCount = 0;
    Object.keys(expected).forEach(k => {
      const inp = document.getElementById(`q89-${k}`);
      if (!inp) return;
      const val = parseFloat(inp.value);
      const isOk = !isNaN(val) && Math.abs(val - expected[k]) < 1e-6;
      inp.classList.remove("ok", "err");
      inp.classList.add(isOk ? "ok" : "err");
      if (isOk) okCount++;
    });
    const fb = document.getElementById("q89-feedback");
    if (okCount === 5) {
      fb.innerHTML = `<strong style="color:var(--ok-text);">全部 5 空完全正确！∑Q = ∑W = 390 kJ，∑ΔU = 0。</strong>`;
      this.state.records[89] = { status: "correct", userAnswer: expected, updatedAt: Date.now() };
      this.saveProgress();
      this.renderSidebar();
    } else {
      fb.innerHTML = `<strong style="color:var(--err-text);">答对 ${okCount} / 5 空，标红处请检查正负号与 ∑ΔU = 0 闭合条件。</strong>`;
    }
  },

  fillQ89() {
    const expected = { q12: 1390, u23: -395, q34: -1000, w41: -5, u41: 5 };
    Object.keys(expected).forEach(k => {
      const inp = document.getElementById(`q89-${k}`);
      if (inp) { inp.value = expected[k]; inp.classList.remove("err"); inp.classList.add("ok"); }
    });
    const fb = document.getElementById("q89-feedback");
    if (fb) fb.textContent = "已填入标准参考数据，可展开下方解析查看逐步推导。";
  },

  startChapterPractice(chId) {
    this.state.practiceScope = chId;
    this.state.practiceType = "all";
    this.state.practiceIdx = 0;
    this.setMode("practice");
  },

  setPracticeScope(val) {
    this.state.practiceScope = val;
    this.state.practiceIdx = 0;
    if (this.chById[val]) this.state.chapterId = val;
    this.renderAll();
  },

  setPracticeType(val) {
    this.state.practiceType = val;
    this.state.practiceIdx = 0;
    this.renderMain();
  },

  stepPractice(delta) {
    const pool = this.getPracticePool();
    const next = this.state.practiceIdx + delta;
    if (next >= 0 && next < pool.length) {
      this.state.practiceIdx = next;
      this.renderMain();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  },

  jumpUnansweredPractice() {
    const pool = this.getPracticePool();
    const idx = pool.findIndex((q, i) => i > this.state.practiceIdx && !this.state.records[q.id]);
    const fallback = idx >= 0 ? idx : pool.findIndex(q => !this.state.records[q.id]);
    if (fallback >= 0) {
      this.state.practiceIdx = fallback;
      this.renderMain();
    } else {
      this.toast("当前范围内所有题目都已作答完毕！");
    }
  },

  /* ---------- EXAM LOGIC ---------- */
  startExam() {
    let pool = this.questions;
    if (this.exam.scope === "thermo") pool = pool.filter(q => this.chById[q.chapterId].part === "thermo");
    else if (this.exam.scope === "heat") pool = pool.filter(q => this.chById[q.chapterId].part === "heat");

    if (this.exam.kind === "objective") {
      pool = pool.filter(q => q.type === "choice" || q.type === "judge");
    }

    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const items = shuffled.slice(0, Math.min(this.exam.count, shuffled.length));

    this.exam.active = true;
    this.exam.submitted = false;
    this.exam.items = items;
    this.exam.answers = {};
    this.exam.secondsLeft = items.length * 60;
    clearInterval(this.exam.timerHandle);
    this.exam.timerHandle = setInterval(() => {
      if (this.exam.secondsLeft > 0) {
        this.exam.secondsLeft--;
        const el = document.getElementById("exam-timer-display");
        if (el) {
          const m = String(Math.floor(this.exam.secondsLeft / 60)).padStart(2, "0");
          const s = String(this.exam.secondsLeft % 60).padStart(2, "0");
          el.textContent = `${m}:${s}`;
        }
      } else {
        this.submitExam(true);
      }
    }, 1000);

    this.renderMain();
  },

  setExamAnswer(qid, val, silent = false) {
    this.exam.answers[qid] = val;
    if (!silent) this.renderMain();
  },

  submitExam(auto = false) {
    if (!auto && !confirm("确认现在交卷并查看成绩与全卷解析吗？")) return;
    clearInterval(this.exam.timerHandle);
    this.exam.submitted = true;
    this.renderMain();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  importExamWrong() {
    let count = 0;
    this.exam.items.forEach(q => {
      if ((q.type === "choice" || q.type === "judge") && this.exam.answers[q.id] !== q.answer) {
        this.state.records[q.id] = { status: "wrong", userAnswer: this.exam.answers[q.id], updatedAt: Date.now() };
        count++;
      }
    });
    this.saveProgress();
    this.renderSidebar();
    this.renderTopbarState();
    this.toast(`已将 ${count} 道考试错题收入错题本`);
  },

  exitExam() {
    clearInterval(this.exam.timerHandle);
    this.exam.active = false;
    this.exam.submitted = false;
    this.renderMain();
  },

  /* ---------- SEARCH / BACKUP / MODAL ---------- */
  onSearchInput(val) {
    this.state.searchQuery = val;
    if (val.trim()) {
      this.state.mode = "search";
      this.renderTopbarState();
      this.renderMain();
    } else if (this.state.mode === "search") {
      this.setMode("book");
    }
  },

  exportBackup() {
    const data = JSON.stringify({
      exportedAt: new Date().toISOString(),
      records: this.state.records,
      starred: this.state.starred
    }, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "工程热力学与传热学_复习进度备份.json";
    a.click();
    URL.revokeObjectURL(url);
    this.toast("已导出本地进度 JSON 备份");
  },

  importBackup(ev) {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed.records) this.state.records = { ...this.state.records, ...parsed.records };
        if (parsed.starred) this.state.starred = { ...this.state.starred, ...parsed.starred };
        this.saveProgress();
        this.renderAll();
        this.toast("已成功导入复习进度备份");
      } catch (e) {
        this.toast("备份文件格式不正确");
      }
    };
    reader.readAsText(file);
    ev.target.value = "";
  },

  toggleMobileSidebar() {
    document.getElementById("sidebar").classList.toggle("open");
    document.getElementById("sidebar-overlay").classList.toggle("open");
  },

  closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-overlay").classList.remove("open");
  },

  toggleShortcutsModal(open) {
    const el = document.getElementById("shortcuts-modal");
    if (!el) return;
    if (typeof open === "boolean") el.classList.toggle("open", open);
    else el.classList.toggle("open");
  },

  escapeHtml(str) {
    return str.replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m]));
  },

  highlightText(html, term) {
    if (!term) return html;
    const safe = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(${safe})(?![^<]*>)`, "gi");
    return html.replace(re, `<mark class="hl">$1</mark>`);
  },

  bindGlobalEvents() {
    document.addEventListener("keydown", (e) => {
      const tag = document.activeElement && document.activeElement.tagName;
      const inInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if (e.key === "/" && !inInput) {
        e.preventDefault();
        const inp = document.getElementById("global-search");
        if (inp) inp.focus();
        return;
      }
      if (e.key === "Escape") {
        this.toggleShortcutsModal(false);
        this.closeMobileSidebar();
        return;
      }
      if (inInput) return;

      if (e.key === "d" || e.key === "D") { this.toggleTheme(); return; }
      if (e.key === "?") { this.toggleShortcutsModal(); return; }

      if (this.state.mode === "practice") {
        const pool = this.getPracticePool();
        const q = pool[this.state.practiceIdx];
        if (!q) return;
        if (e.key === "ArrowLeft" || e.key === "j" || e.key === "J") { this.stepPractice(-1); }
        else if (e.key === "ArrowRight" || e.key === "k" || e.key === "K") { this.stepPractice(1); }
        else if (e.key === " ") { e.preventDefault(); this.toggleReveal(q.id); }
        else if (e.key === "s" || e.key === "S") { this.toggleStar(q.id); }
        else if (q.type === "choice" && ["1", "2", "3", "4"].includes(e.key)) {
          this.answerChoice(q.id, ["A", "B", "C", "D"][parseInt(e.key, 10) - 1]);
        } else if (q.type === "judge" && (e.key === "1" || e.key === "2")) {
          this.answerJudge(q.id, e.key === "1");
        }
      }
    });
  }
};

window.addEventListener("DOMContentLoaded", () => APP.init());
