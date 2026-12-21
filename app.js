(function () {
  const state = {
    subject: "الكل",
    topic: "الكل",
    level: "الكل",
    type: "الكل",
    search: "",
    hasDiagram: false,
    soundEnabled: true,
    page: 1,
    pageSize: 20,
    questionsPerTopic: 15,
    currentList: [],
    correctCount: 0,
    wrongCount: 0,
    answeredMap: new Map(),
    isFinalExamMode: false,
    finalExamSubject: "",
    finalExamTopicsCount: 0,
    finalExamSubmitted: false
  };

  let els = {};
  let finalExamControlsBar = null;
  let finalResultBanner = null;

  const lightboxState = {
    scale: 1,
    minScale: 0.6,
    maxScale: 2.6,
    step: 0.25,
    modal: null,
    stage: null,
    caption: null,
    zoomLabel: null
  };

  function cacheElements() {
    els = {
      sectionsView: document.getElementById("sectionsView"),
      examView: document.getElementById("examView"),
      subjectSelect: document.getElementById("subjectSelect"),
      topicSelect: document.getElementById("topicSelect"),
      levelSelect: document.getElementById("levelSelect"),
      typeSelect: document.getElementById("typeSelect"),
      searchInput: document.getElementById("searchInput"),
      diagramOnlyCheckbox: document.getElementById("diagramOnlyCheckbox"),
      diagramToggleChip: document.getElementById("diagramToggleChip"),
      soundEnabledCheckbox: document.getElementById("soundEnabledCheckbox"),
      soundToggleChip: document.getElementById("soundToggleChip"),
      resetBtn: document.getElementById("resetBtn"),
      startExamBtn: document.getElementById("startExamBtn"),
      subjectsCardsGrid: document.getElementById("subjectsCardsGrid"),
      syllabusSummaryText: document.getElementById("syllabusSummaryText"),
      activeExamTitle: document.getElementById("activeExamTitle"),
      activeExamSubtitle: document.getElementById("activeExamSubtitle"),
      shuffleExamBtn: document.getElementById("shuffleExamBtn"),
      backToSectionsBtn: document.getElementById("backToSectionsBtn"),
      questionsContainer: document.getElementById("questionsContainer"),
      paginationBar: document.getElementById("paginationBar"),
      pageInfo: document.getElementById("pageInfo"),
      prevPageBtn: document.getElementById("prevPageBtn"),
      nextPageBtn: document.getElementById("nextPageBtn"),
      statMatched: document.getElementById("statMatched"),
      statCorrect: document.getElementById("statCorrect"),
      statWrong: document.getElementById("statWrong")
    };
  }

  function playTone(ok) {
    if (!state.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = ok ? "sine" : "triangle";
      osc.frequency.value = ok ? 680 : 230;
      gain.gain.value = 0.06;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.14);
    } catch (_) {}
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getFilteredQuestions() {
    if (typeof getQuestionsByFilter !== "function") return [];
    const base = getQuestionsByFilter({
      subject: state.subject,
      topic: state.topic,
      level: state.level,
      type: state.type,
      hasDiagram: state.hasDiagram
    });
    const kw = state.search.trim().toLowerCase();
    if (!kw) return base;
    return base.filter((q) => {
      const hay = `${q.q || ""} ${q.topic || ""} ${q.subject || ""} ${(q.options || []).join(" ")}`.toLowerCase();
      return hay.includes(kw);
    });
  }

  function getSelectedTopicsForSubject(subjectName) {
    if (typeof SYLLABUS === "undefined" || !Array.isArray(SYLLABUS)) return [];
    const subjItem = SYLLABUS.find((s) => s.subject === subjectName);
    const allTopics = subjItem ? subjItem.topics : [];
    if (state.topic && state.topic !== "الكل" && allTopics.includes(state.topic)) {
      return [state.topic];
    }
    return allTopics;
  }

  function buildSubjectFinalExam(subjectName, questionsPerTopic = state.questionsPerTopic) {
    const selectedTopics = getSelectedTopicsForSubject(subjectName);
    if (!selectedTopics.length || typeof getQuestionsByFilter !== "function") return [];

    const chosen = [];
    const usedIds = new Set();

    selectedTopics.forEach((topicName) => {
      const topicPool = getQuestionsByFilter({ subject: subjectName, topic: topicName });
      const quota = Math.min(questionsPerTopic, topicPool.length);

      const mcqPool = shuffleArray(topicPool.filter((q) => q.type !== "essay" && !q.diagram));
      const diagramPool = shuffleArray(topicPool.filter((q) => Boolean(q.diagram)));
      const essayPool = shuffleArray(topicPool.filter((q) => q.type === "essay"));

      const dCount = Math.min(diagramPool.length, Math.max(1, Math.round(quota * 0.2)));
      const eCount = Math.min(essayPool.length, Math.max(1, Math.round(quota * 0.15)));
      const mCount = Math.max(0, quota - dCount - eCount);

      const initialPicks = [
        ...mcqPool.slice(0, mCount),
        ...diagramPool.slice(0, dCount),
        ...essayPool.slice(0, eCount)
      ];

      let addedForTopic = 0;
      for (const q of initialPicks) {
        if (addedForTopic >= quota) break;
        if (!usedIds.has(q.id)) {
          chosen.push(q);
          usedIds.add(q.id);
          addedForTopic += 1;
        }
      }

      if (addedForTopic < quota) {
        for (const q of shuffleArray(topicPool)) {
          if (addedForTopic >= quota) break;
          if (!usedIds.has(q.id)) {
            chosen.push(q);
            usedIds.add(q.id);
            addedForTopic += 1;
          }
        }
      }
    });

    return shuffleArray(chosen);
  }

  function updateStats() {
    if (state.isFinalExamMode && state.finalExamSubmitted) {
      const gradable = state.currentList.filter((q) => q.type !== "essay");
      let corr = 0;
      let wrg = 0;
      gradable.forEach((q) => {
        const picked = state.answeredMap.get(q.id);
        if (picked === undefined) return;
        if (picked === q.answer) corr += 1;
        else wrg += 1;
      });
      if (els.statMatched) els.statMatched.textContent = String(state.currentList.length);
      if (els.statCorrect) els.statCorrect.textContent = String(corr);
      if (els.statWrong) els.statWrong.textContent = String(wrg);
      return;
    }

    const total = state.currentList.length || getFilteredQuestions().length;
    if (els.statMatched) els.statMatched.textContent = String(total);
    if (els.statCorrect) els.statCorrect.textContent = String(state.correctCount);
    if (els.statWrong) els.statWrong.textContent = String(state.wrongCount);
  }

  function ensureFinalExamDom() {
    if (!els.examView || !els.questionsContainer || !els.questionsContainer.parentNode) return;

    if (!finalExamControlsBar) {
      finalExamControlsBar = document.createElement("div");
      finalExamControlsBar.id = "finalExamControlsBar";
      finalExamControlsBar.style.cssText =
        "display:none;margin-bottom:14px;padding:12px 14px;border-radius:12px;background:rgba(15,23,42,0.85);border:1px solid rgba(56,189,248,0.3);align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;";
      finalExamControlsBar.innerHTML = `
        <div id="finalExamProgressText" style="color:#e2e8f0;font-size:13px;font-weight:700;">امتحان آخر السنة</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" id="submitFinalExamBtn" class="btn btn-emerald">إنهاء الامتحان وتصحيحه ✓</button>
          <button type="button" id="retakeFinalExamBtn" class="btn btn-cyan" style="display:none;">امتحان آخر السنة جديد ↻</button>
        </div>
      `;
      els.questionsContainer.parentNode.insertBefore(finalExamControlsBar, els.questionsContainer);

      finalExamControlsBar.querySelector("#submitFinalExamBtn")?.addEventListener("click", submitFinalExam);
      finalExamControlsBar.querySelector("#retakeFinalExamBtn")?.addEventListener("click", () => {
        if (state.subject === "الكل") {
          openExam(true);
        } else {
          startSingleSubjectFinalExam(state.finalExamSubject);
        }
      });
    }

    if (!finalResultBanner) {
      finalResultBanner = document.createElement("div");
      finalResultBanner.id = "finalResultBanner";
      finalResultBanner.style.cssText =
        "display:none;margin-bottom:16px;padding:16px;border-radius:14px;background:#0b1220;border:1px solid rgba(52,211,153,0.4);";
      els.questionsContainer.parentNode.insertBefore(finalResultBanner, els.questionsContainer);
    }
  }

  function updateFinalExamProgress() {
    if (!finalExamControlsBar || !state.isFinalExamMode) return;
    const total = state.currentList.length;
    const mcqTotal = state.currentList.filter((q) => q.type !== "essay").length;
    const mcqAnswered = state.currentList.filter((q) => q.type !== "essay" && state.answeredMap.has(q.id)).length;
    const progEl = finalExamControlsBar.querySelector("#finalExamProgressText");
    if (progEl) {
      progEl.textContent = `${state.finalExamSubject} | الدروس المختارة: ${state.finalExamTopicsCount} | الأسئلة: ${total} | المجاب عليها: ${mcqAnswered} من ${mcqTotal}`;
    }
  }

  function getPerformanceReaction(percent) {
    if (percent >= 90) {
      return {
        badge: "امتياز ومستوى قمة 🏆",
        message: "أداء ممتاز جدًا! إتقانك لقوانين ومفاهيم الدروس المختارة قريب جدًا من مستوى آخر السنة.",
        accent: "#10b981"
      };
    }
    if (percent >= 75) {
      return {
        badge: "جيد جدًا وثابت 👏",
        message: "نتيجة قوية، راجع الأسئلة التي أخطأت فيها والرسومات لتثبيت الدرجة النهائية.",
        accent: "#38bdf8"
      };
    }
    if (percent >= 50) {
      return {
        badge: "ناجح وتحتاج تثبيت ⚡",
        message: "بداية جيدة، ركّز على القوانين والتعريفات والخطوات الحلّية ثم جرّب امتحانًا جديدًا.",
        accent: "#f59e0b"
      };
    }
    return {
      badge: "فرصة ممتازة للمراجعة 🎯",
      message: "لا تقلق؛ راجع تفسير كل سؤال أخطأت فيه وابدأ تدريبًا مركزًا على الدروس المختارة.",
      accent: "#ef4444"
    };
  }

  function submitFinalExam() {
    if (!state.isFinalExamMode) return;
    state.finalExamSubmitted = true;

    const gradable = state.currentList.filter((q) => q.type !== "essay");
    const essayCount = state.currentList.filter((q) => q.type === "essay").length;

    let correct = 0;
    let wrong = 0;
    let unanswered = 0;

    gradable.forEach((q) => {
      const picked = state.answeredMap.get(q.id);
      if (picked === undefined) {
        unanswered += 1;
      } else if (picked === q.answer) {
        correct += 1;
      } else {
        wrong += 1;
      }
    });

    const totalGradable = Math.max(1, gradable.length);
    const percent = Math.round((correct / totalGradable) * 100);
    const reaction = getPerformanceReaction(percent);

    playTone(percent >= 50);
    updateStats();

    if (finalResultBanner) {
      finalResultBanner.style.display = "block";
      finalResultBanner.style.borderColor = reaction.accent;
      finalResultBanner.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <span style="display:inline-block;background:${reaction.accent};color:#041016;font-weight:800;font-size:12px;padding:3px 10px;border-radius:999px;margin-bottom:6px;">${reaction.badge}</span>
            <h3 style="margin:0;color:#f8fafc;font-size:17px;">نتيجة امتحان آخر السنة — ${state.finalExamSubject} (${state.finalExamTopicsCount} درس/فصل)</h3>
          </div>
          <div style="text-align:left;">
            <div style="font-size:24px;font-weight:900;color:${reaction.accent};">${correct} / ${gradable.length} (${percent}%)</div>
            <div style="font-size:11.5px;color:#94a3b8;">درجة الأسئلة الموضوعية والمصورة</div>
          </div>
        </div>

        <div style="width:100%;height:10px;border-radius:999px;background:#1e293b;overflow:hidden;margin-bottom:12px;">
          <div style="width:${percent}%;height:100%;background:${reaction.accent};transition:width 0.3s ease;"></div>
        </div>

        <p style="margin:0 0 12px;color:#e2e8f0;font-size:13px;line-height:1.7;">${reaction.message}</p>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-bottom:12px;font-size:12.5px;">
          <div style="padding:8px 10px;border-radius:8px;background:rgba(16,185,129,0.12);color:#a7f3d0;">صحيح: <strong>${correct}</strong></div>
          <div style="padding:8px 10px;border-radius:8px;background:rgba(239,68,68,0.12);color:#fca5a5;">خطأ: <strong>${wrong}</strong></div>
          <div style="padding:8px 10px;border-radius:8px;background:rgba(148,163,184,0.14);color:#cbd5e1;">لم يُجب: <strong>${unanswered}</strong></div>
          <div style="padding:8px 10px;border-radius:8px;background:rgba(56,189,248,0.12);color:#7dd3fc;">مقالي للمراجعة: <strong>${essayCount}</strong></div>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" id="celebrateResultBtn" class="btn btn-emerald" style="font-size:12.5px;">تفاعل على النتيجة 🎉</button>
          <button type="button" id="jumpToFirstWrongBtn" class="btn btn-muted" style="font-size:12.5px;">مراجعة الإجابات والتفسير</button>
        </div>
        <div id="reactionFeedbackBox" style="display:none;margin-top:10px;padding:10px 12px;border-radius:10px;background:rgba(15,23,42,0.9);border:1px solid rgba(255,255,255,0.12);color:#f8fafc;font-size:12.5px;"></div>
      `;

      finalResultBanner.querySelector("#celebrateResultBtn")?.addEventListener("click", () => {
        const fb = finalResultBanner.querySelector("#reactionFeedbackBox");
        if (!fb) return;
        fb.style.display = "block";
        fb.textContent =
          percent >= 75
            ? `عاش! جبت ${percent}% في ${state.finalExamSubject} — استمر بنفس الروح لآخر السنة.`
            : `تمام إنك اختبرت نفسك وجبت ${percent}% في ${state.finalExamSubject} — مراجعة الأخطاء تقرّبك للدرجة النهائية.`;
      });

      finalResultBanner.querySelector("#jumpToFirstWrongBtn")?.addEventListener("click", () => {
        els.questionsContainer?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    const submitBtn = finalExamControlsBar?.querySelector("#submitFinalExamBtn");
    const retakeBtn = finalExamControlsBar?.querySelector("#retakeFinalExamBtn");
    if (submitBtn) submitBtn.style.display = "none";
    if (retakeBtn) retakeBtn.style.display = "inline-flex";

    renderQuestionsPage();
  }

  function populateSubjects() {
    if (!els.subjectSelect || typeof SYLLABUS === "undefined") return;
    els.subjectSelect.innerHTML = `<option value="الكل">كل المواد</option>`;
    SYLLABUS.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.subject;
      opt.textContent = s.subject;
      els.subjectSelect.appendChild(opt);
    });
    els.subjectSelect.value = state.subject;
  }

  function populateTopics() {
    if (!els.topicSelect || typeof SYLLABUS === "undefined") return;
    els.topicSelect.innerHTML = `<option value="الكل">كل الفصول / الدروس</option>`;
    const sources =
      state.subject === "الكل"
        ? SYLLABUS.flatMap((s) => s.topics)
        : (SYLLABUS.find((s) => s.subject === state.subject)?.topics || []);
    sources.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = t;
      els.topicSelect.appendChild(opt);
    });
    if (!sources.includes(state.topic)) {
      state.topic = "الكل";
    }
    els.topicSelect.value = state.topic;
  }

  function renderSubjectsCards() {
    if (!els.subjectsCardsGrid || typeof SYLLABUS === "undefined") return;
    els.subjectsCardsGrid.innerHTML = "";
    if (els.syllabusSummaryText) {
      els.syllabusSummaryText.textContent = `${SYLLABUS.length} مواد دراسية متاحة`;
    }
    SYLLABUS.forEach((item) => {
      const card = document.createElement("div");
      card.className = "subject-card";
      card.style.cssText =
        "padding:14px;border-radius:12px;border:1px solid rgba(148,163,184,0.22);background:rgba(15,23,42,0.55);cursor:pointer;";
      card.innerHTML = `
        <h3 style="margin:0 0 8px;color:#f8fafc;">${item.subject}</h3>
        <div style="font-size:0.85rem;color:#cbd5e1;line-height:1.6;">${item.topics.join(" • ")}</div>
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-cyan card-browse-btn" style="padding:5px 10px;font-size:12px;">تصفح المادة</button>
          <button type="button" class="btn btn-emerald card-final-btn" style="padding:5px 10px;font-size:12px;">امتحان آخر السنة</button>
        </div>
      `;

      card.querySelector(".card-browse-btn")?.addEventListener("click", (e) => {
        e.stopPropagation();
        state.subject = item.subject;
        state.topic = "الكل";
        state.page = 1;
        populateSubjects();
        populateTopics();
        openExam(false);
      });

      card.querySelector(".card-final-btn")?.addEventListener("click", (e) => {
        e.stopPropagation();
        startSingleSubjectFinalExam(item.subject);
      });

      card.addEventListener("click", () => {
        state.subject = item.subject;
        state.topic = "الكل";
        state.page = 1;
        populateSubjects();
        populateTopics();
        openExam(false);
      });

      els.subjectsCardsGrid.appendChild(card);
    });
  }

  function ensureFinalExamTriggerButton() {
    if (!els.startExamBtn || !els.startExamBtn.parentNode || document.getElementById("startFinalYearExamBtn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "startFinalYearExamBtn";
    btn.className = "btn btn-cyan";
    btn.textContent = "امتحان آخر السنة";
    btn.addEventListener("click", () => {
      openExam(true);
    });
    els.startExamBtn.parentNode.insertBefore(btn, els.startExamBtn);
  }

  function ensureDiagramLightbox() {
    if (lightboxState.modal || !document.body) return;

    const modal = document.createElement("div");
    modal.id = "diagramLightboxModal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "معاينة الرسم العلمي");
    modal.style.cssText =
      "display:none;position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,0.88);backdrop-filter:blur(4px);padding:16px;align-items:center;justify-content:center;";

    modal.innerHTML = `
      <div style="width:100%;max-width:780px;max-height:92vh;background:#0b1220;border:1px solid rgba(56,189,248,0.35);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:12px;box-shadow:0 20px 50px rgba(0,0,0,0.65);">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;border-bottom:1px solid rgba(148,163,184,0.18);padding-bottom:10px;">
          <div id="lightboxTitleText" style="color:#f8fafc;font-size:14px;font-weight:700;">رسم علمي</div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button type="button" id="lightboxZoomOutBtn" class="btn btn-muted" style="padding:5px 10px;font-size:13px;">-</button>
            <span id="lightboxZoomPercent" style="min-width:48px;text-align:center;color:#7dd3fc;font-size:12.5px;font-weight:700;">100%</span>
            <button type="button" id="lightboxZoomInBtn" class="btn btn-cyan" style="padding:5px 10px;font-size:13px;">+</button>
            <button type="button" id="lightboxResetZoomBtn" class="btn btn-muted" style="padding:5px 10px;font-size:12px;">100%</button>
            <button type="button" id="lightboxCloseBtn" class="btn btn-muted" style="padding:5px 12px;font-size:12px;">إغلاق ✕</button>
          </div>
        </div>

        <div id="lightboxViewport" style="flex:1;min-height:240px;max-height:66vh;overflow:auto;display:flex;align-items:center;justify-content:center;background:#050913;border-radius:10px;border:1px solid rgba(148,163,184,0.15);padding:16px;">
          <div id="lightboxStage" style="transform:scale(1);transform-origin:center center;transition:transform 0.15s ease;width:100%;max-width:620px;"></div>
        </div>

        <p id="lightboxCaptionText" style="margin:0;color:#cbd5e1;font-size:12.5px;line-height:1.6;"></p>
      </div>
    `;

    document.body.appendChild(modal);
    lightboxState.modal = modal;
    lightboxState.stage = modal.querySelector("#lightboxStage");
    lightboxState.caption = modal.querySelector("#lightboxCaptionText");
    lightboxState.zoomLabel = modal.querySelector("#lightboxZoomPercent");

    const applyZoom = () => {
      const pct = Math.round(lightboxState.scale * 100);
      if (lightboxState.stage) {
        lightboxState.stage.style.transform = `scale(${lightboxState.scale})`;
      }
      if (lightboxState.zoomLabel) {
        lightboxState.zoomLabel.textContent = `${pct}%`;
      }
    };

    modal.querySelector("#lightboxZoomInBtn")?.addEventListener("click", () => {
      lightboxState.scale = Math.min(lightboxState.maxScale, Number((lightboxState.scale + lightboxState.step).toFixed(2)));
      applyZoom();
    });

    modal.querySelector("#lightboxZoomOutBtn")?.addEventListener("click", () => {
      lightboxState.scale = Math.max(lightboxState.minScale, Number((lightboxState.scale - lightboxState.step).toFixed(2)));
      applyZoom();
    });

    modal.querySelector("#lightboxResetZoomBtn")?.addEventListener("click", () => {
      lightboxState.scale = 1;
      applyZoom();
    });

    modal.querySelector("#lightboxCloseBtn")?.addEventListener("click", closeDiagramLightbox);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeDiagramLightbox();
    });
  }

  function openDiagramLightbox(diagram) {
    if (!diagram) return;
    ensureDiagramLightbox();

    const svgHtml =
      diagram.svg ||
      (typeof renderDiagramSvg === "function" ? renderDiagramSvg(diagram) : "");

    const titleEl = lightboxState.modal?.querySelector("#lightboxTitleText");
    if (titleEl) titleEl.textContent = diagram.title || "رسم علمي";
    if (lightboxState.caption) lightboxState.caption.textContent = diagram.description || "";
    if (lightboxState.stage) lightboxState.stage.innerHTML = svgHtml;

    lightboxState.scale = 1;
    if (lightboxState.zoomLabel) lightboxState.zoomLabel.textContent = "100%";
    if (lightboxState.modal) {
      lightboxState.modal.style.display = "flex";
    }
  }

  function closeDiagramLightbox() {
    if (lightboxState.modal) {
      lightboxState.modal.style.display = "none";
    }
  }

  function createDiagramBlock(diagram) {
    const box = document.createElement("div");
    box.className = "question-diagram-box";
    box.style.cssText =
      "margin:12px 0;padding:12px;border-radius:12px;background:#0f172a;border:1px solid rgba(56,189,248,0.28);";

    const svgHtml =
      diagram.svg ||
      (typeof renderDiagramSvg === "function" ? renderDiagramSvg(diagram) : "");

    box.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span style="background:#0284c7;color:#fff;font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;">رسم علمي</span>
          <strong style="color:#f8fafc;font-size:13px;">${diagram.title || "مخطط توضيحي"}</strong>
        </div>
        <button type="button" class="btn btn-muted diagram-expand-btn" style="padding:4px 10px;font-size:11.5px;">تكبير الرسم 🔍</button>
      </div>
      ${svgHtml ? `<div class="diagram-svg-holder" title="اضغط للتكبير والتصغير" style="margin-bottom:8px;cursor:zoom-in;">${svgHtml}</div>` : ""}
      ${diagram.description ? `<p style="margin:0;color:#cbd5e1;font-size:12px;line-height:1.6;">${diagram.description}</p>` : ""}
    `;

    const svgHolder = box.querySelector(".diagram-svg-holder");
    const expandBtn = box.querySelector(".diagram-expand-btn");
    svgHolder?.addEventListener("click", () => openDiagramLightbox(diagram));
    expandBtn?.addEventListener("click", () => openDiagramLightbox(diagram));

    return box;
  }

  function levelLabel(lvl) {
    if (lvl === "easy") return "سهل";
    if (lvl === "hard") return "امتحاني متقدم";
    return "متوسط";
  }

  function renderQuestionsPage() {
    if (!els.questionsContainer) return;
    ensureFinalExamDom();

    const pagerFn =
      typeof getPagedQuestions === "function"
        ? getPagedQuestions
        : (list, p, s) => {
            const totalPages = Math.max(1, Math.ceil(list.length / s));
            const page = Math.min(Math.max(1, p), totalPages);
            return {
              items: list.slice((page - 1) * s, page * s),
              page,
              pageSize: s,
              totalItems: list.length,
              totalPages
            };
          };

    const paged = pagerFn(state.currentList, state.page, state.pageSize);
    state.page = paged.page;

    if (state.isFinalExamMode) {
      if (els.activeExamTitle) {
        els.activeExamTitle.textContent = `امتحان آخر السنة — ${state.finalExamSubject}`;
      }
      if (els.activeExamSubtitle) {
        els.activeExamSubtitle.textContent = state.finalExamSubmitted
          ? `تم تصحيح الامتحان (${state.finalExamTopicsCount} درس/فصل) — يمكنك مراجعة الإجابات والتفسيرات بالأسفل`
          : `بناءً على (${state.finalExamTopicsCount}) درس/فصل مختار — أجب ثم اضغط «إنهاء الامتحان وتصحيحه»`;
      }
      if (finalExamControlsBar) {
        finalExamControlsBar.style.display = "flex";
      }
      updateFinalExamProgress();
    } else {
      if (finalExamControlsBar) finalExamControlsBar.style.display = "none";
      if (finalResultBanner) finalResultBanner.style.display = "none";
      if (els.activeExamTitle) {
        els.activeExamTitle.textContent =
          state.topic !== "الكل"
            ? `${state.subject} — ${state.topic}`
            : state.subject !== "الكل"
              ? state.subject
              : "الامتحان الشامل";
      }
      if (els.activeExamSubtitle) {
        els.activeExamSubtitle.textContent = `عدد الأسئلة المطابقة: ${paged.totalItems} سؤال`;
      }
    }

    els.questionsContainer.innerHTML = "";
    if (!paged.items.length) {
      els.questionsContainer.innerHTML = `<div class="lab-card"><p style="margin:0;">لا توجد أسئلة مطابقة للخيارات المحددة.</p></div>`;
      if (els.pageInfo) els.pageInfo.textContent = "صفحة 1 من 1";
      updateStats();
      return;
    }

    const startOffset = (paged.page - 1) * paged.pageSize;

    paged.items.forEach((q, i) => {
      const qNum = startOffset + i + 1;
      const card = document.createElement("article");
      card.className = "lab-card question-card";
      card.style.cssText = "margin-bottom:14px;";

      const meta = document.createElement("div");
      meta.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;font-size:12px;";
      meta.innerHTML = `
        <span style="background:#1e293b;color:#7dd3fc;padding:3px 9px;border-radius:999px;">${q.subject}</span>
        <span style="background:#1e293b;color:#e2e8f0;padding:3px 9px;border-radius:999px;">${q.topic}</span>
        <span style="background:#1e293b;color:#fde68a;padding:3px 9px;border-radius:999px;">${levelLabel(q.level)}</span>
        <span style="background:#1e293b;color:#a7f3d0;padding:3px 9px;border-radius:999px;">${q.source || "امتحانات آخر العام"}</span>
        <span style="background:#1e293b;color:#cbd5e1;padding:3px 9px;border-radius:999px;">${q.type === "essay" ? "مقالي" : "اختيار من متعدد"}</span>
      `;
      card.appendChild(meta);

      const qLabel = document.createElement("div");
      qLabel.style.cssText = "font-size:12px;color:#94a3b8;margin-bottom:4px;font-weight:700;";
      qLabel.textContent = `سؤال #${qNum}`;
      card.appendChild(qLabel);

      const qText = document.createElement("h3");
      qText.style.cssText = "margin:0 0 10px;font-size:15.5px;line-height:1.7;color:#f8fafc;";
      qText.textContent = q.q;
      card.appendChild(qText);

      if (q.diagram) {
        card.appendChild(createDiagramBlock(q.diagram));
      }

      const showGradingNow = !state.isFinalExamMode || state.finalExamSubmitted;
      const answerBox = document.createElement("div");
      answerBox.style.cssText =
        "display:none;margin-top:12px;padding:12px;border-radius:10px;background:rgba(16,185,129,0.1);border:1px solid rgba(52,211,153,0.35);color:#ecfdf5;font-size:13px;line-height:1.7;";
      answerBox.innerHTML = `<div><strong>الإجابة النموذجية:</strong> ${q.answer}</div><div style="margin-top:4px;color:#cbd5e1;"><strong>التفسير:</strong> ${q.why || ""}</div>`;

      if (Array.isArray(q.options) && q.options.length > 0) {
        const optsWrap = document.createElement("div");
        optsWrap.style.cssText = "display:grid;gap:8px;margin-top:10px;";

        const prevChoice = state.answeredMap.get(q.id);
        q.options.forEach((opt) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.textContent = opt;
          btn.style.cssText =
            "text-align:right;padding:10px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.28);background:#0f172a;color:#f8fafc;font-family:inherit;font-size:13.5px;cursor:pointer;";

          if (state.isFinalExamMode && !state.finalExamSubmitted) {
            if (prevChoice === opt) {
              btn.style.borderColor = "#38bdf8";
              btn.style.background = "rgba(56,189,248,0.22)";
            }
            btn.addEventListener("click", () => {
              state.answeredMap.set(q.id, opt);
              optsWrap.querySelectorAll("button").forEach((b) => {
                b.style.borderColor = "rgba(148,163,184,0.28)";
                b.style.background = "#0f172a";
              });
              btn.style.borderColor = "#38bdf8";
              btn.style.background = "rgba(56,189,248,0.22)";
              updateFinalExamProgress();
            });
          } else if (prevChoice !== undefined || state.finalExamSubmitted) {
            btn.disabled = true;
            if (opt === q.answer) {
              btn.style.borderColor = "#10b981";
              btn.style.background = "rgba(16,185,129,0.2)";
            } else if (opt === prevChoice && opt !== q.answer) {
              btn.style.borderColor = "#ef4444";
              btn.style.background = "rgba(239,68,68,0.2)";
            }
          } else {
            btn.addEventListener("click", () => {
              if (state.answeredMap.has(q.id)) return;
              state.answeredMap.set(q.id, opt);
              const isCorrect = opt === q.answer;
              if (isCorrect) state.correctCount += 1;
              else state.wrongCount += 1;
              playTone(isCorrect);
              updateStats();

              optsWrap.querySelectorAll("button").forEach((b) => {
                b.disabled = true;
                if (b.textContent === q.answer) {
                  b.style.borderColor = "#10b981";
                  b.style.background = "rgba(16,185,129,0.2)";
                } else if (b === btn && !isCorrect) {
                  b.style.borderColor = "#ef4444";
                  b.style.background = "rgba(239,68,68,0.2)";
                }
              });
              answerBox.style.display = "block";
            });
          }

          optsWrap.appendChild(btn);
        });

        card.appendChild(optsWrap);
        if (showGradingNow && (prevChoice !== undefined || state.finalExamSubmitted)) {
          answerBox.style.display = "block";
        }
      }

      if (showGradingNow) {
        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "btn btn-muted";
        toggleBtn.style.marginTop = "12px";
        toggleBtn.textContent = answerBox.style.display === "block" ? "إخفاء الإجابة والتفسير" : "عرض الإجابة والتفسير";
        toggleBtn.addEventListener("click", () => {
          const isShown = answerBox.style.display === "block";
          answerBox.style.display = isShown ? "none" : "block";
          toggleBtn.textContent = isShown ? "عرض الإجابة والتفسير" : "إخفاء الإجابة والتفسير";
        });
        card.appendChild(toggleBtn);
      }

      card.appendChild(answerBox);
      els.questionsContainer.appendChild(card);
    });

    if (els.pageInfo) {
      els.pageInfo.textContent = `صفحة ${paged.page} من ${paged.totalPages}`;
    }
    if (els.prevPageBtn) els.prevPageBtn.disabled = paged.page <= 1;
    if (els.nextPageBtn) els.nextPageBtn.disabled = paged.page >= paged.totalPages;
    updateStats();
  }

  function openExam(finalMode = false) {
    state.isFinalExamMode = Boolean(finalMode);
    state.finalExamSubmitted = false;
    state.answeredMap.clear();
    state.correctCount = 0;
    state.wrongCount = 0;

    if (state.isFinalExamMode) {
      if (state.subject === "الكل") {
        state.finalExamSubject = "الفيزياء + الكيمياء + الأحياء";
        const allSubjects = (typeof SYLLABUS !== "undefined" ? SYLLABUS : []).map((s) => s.subject);
        let combined = [];
        let topicsCount = 0;

        allSubjects.forEach((subj) => {
          const tList = getSelectedTopicsForSubject(subj);
          topicsCount += tList.length;
          combined = combined.concat(buildSubjectFinalExam(subj, state.questionsPerTopic));
        });

        state.finalExamTopicsCount = topicsCount;
        state.currentList = shuffleArray(combined);
      } else {
        state.finalExamSubject = state.subject;
        const selectedTopics = getSelectedTopicsForSubject(state.finalExamSubject);
        state.finalExamTopicsCount = selectedTopics.length;
        state.currentList = buildSubjectFinalExam(state.finalExamSubject, state.questionsPerTopic);
      }

      ensureFinalExamDom();
      if (finalResultBanner) finalResultBanner.style.display = "none";
      const submitBtn = finalExamControlsBar?.querySelector("#submitFinalExamBtn");
      const retakeBtn = finalExamControlsBar?.querySelector("#retakeFinalExamBtn");
      if (submitBtn) submitBtn.style.display = "inline-flex";
      if (retakeBtn) retakeBtn.style.display = "none";
    } else {
      state.finalExamSubject = "";
      state.finalExamTopicsCount = 0;
      state.currentList = getFilteredQuestions();
    }

    state.page = 1;
    if (els.sectionsView) els.sectionsView.classList.remove("active");
    if (els.examView) els.examView.classList.add("active");
    renderQuestionsPage();
  }

  function startSingleSubjectFinalExam(subjectName) {
    state.subject = subjectName;
    state.topic = "الكل";
    populateSubjects();
    populateTopics();
    openExam(true);
  }

  function backToSections() {
    state.isFinalExamMode = false;
    state.finalExamSubmitted = false;
    if (finalExamControlsBar) finalExamControlsBar.style.display = "none";
    if (finalResultBanner) finalResultBanner.style.display = "none";
    if (els.examView) els.examView.classList.remove("active");
    if (els.sectionsView) els.sectionsView.classList.add("active");
    updateStats();
  }

  function bindLightboxEvents() {
    ensureDiagramLightbox();
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightboxState.modal?.style.display === "flex") {
        closeDiagramLightbox();
      }
    });
  }

  function bindEvents() {
    ensureFinalExamTriggerButton();
    bindLightboxEvents();

    els.subjectSelect?.addEventListener("change", (e) => {
      state.subject = e.target.value;
      state.topic = "الكل";
      populateTopics();
      updateStats();
    });

    els.topicSelect?.addEventListener("change", (e) => {
      state.topic = e.target.value;
      updateStats();
    });

    els.levelSelect?.addEventListener("change", (e) => {
      state.level = e.target.value;
      updateStats();
    });

    els.typeSelect?.addEventListener("change", (e) => {
      state.type = e.target.value;
      updateStats();
    });

    els.searchInput?.addEventListener("input", (e) => {
      state.search = e.target.value;
      updateStats();
    });

    els.diagramOnlyCheckbox?.addEventListener("change", (e) => {
      state.hasDiagram = Boolean(e.target.checked);
      els.diagramToggleChip?.classList.toggle("active", state.hasDiagram);
      updateStats();
    });

    els.soundEnabledCheckbox?.addEventListener("change", (e) => {
      state.soundEnabled = Boolean(e.target.checked);
      els.soundToggleChip?.classList.toggle("active", state.soundEnabled);
    });

    els.resetBtn?.addEventListener("click", () => {
      state.subject = "الكل";
      state.topic = "الكل";
      state.level = "الكل";
      state.type = "الكل";
      state.search = "";
      state.hasDiagram = false;
      state.page = 1;
      if (els.levelSelect) els.levelSelect.value = "الكل";
      if (els.typeSelect) els.typeSelect.value = "الكل";
      if (els.searchInput) els.searchInput.value = "";
      if (els.diagramOnlyCheckbox) els.diagramOnlyCheckbox.checked = false;
      els.diagramToggleChip?.classList.remove("active");
      populateSubjects();
      populateTopics();
      updateStats();
    });

    els.startExamBtn?.addEventListener("click", () => openExam(false));
    els.backToSectionsBtn?.addEventListener("click", backToSections);

    els.shuffleExamBtn?.addEventListener("click", () => {
      state.currentList = shuffleArray(state.currentList);
      state.page = 1;
      renderQuestionsPage();
    });

    els.prevPageBtn?.addEventListener("click", () => {
      if (state.page > 1) {
        state.page -= 1;
        renderQuestionsPage();
      }
    });

    els.nextPageBtn?.addEventListener("click", () => {
      state.page += 1;
      renderQuestionsPage();
    });
  }

  function initApp() {
    cacheElements();
    if (typeof getQuestionsByFilter !== "function" || typeof SYLLABUS === "undefined") {
      console.warn("bank.js لم يتم تحميله بعد أو يحتوي على خطأ.");
      return;
    }
    if (!els.questionsContainer) {
      console.warn("عنصر questionsContainer غير موجود في index.html.");
      return;
    }
    populateSubjects();
    populateTopics();
    renderSubjectsCards();
    bindEvents();
    updateStats();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();
