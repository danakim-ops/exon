/* Bio Study · 성과 요약 & 커스텀 커리어 로드맵
 * 모든 데이터는 브라우저 메모리에만 있고 서버로 보내지 않습니다. */
(() => {
  "use strict";

  /* ---------------- 예시 데이터 ---------------- */
  const SAMPLE_BASE = {
    name: "김바이오 (예시)",
    study: "생명과학과 2학년 · 바이오 커리어 스터디",
    tools: ["DART 사업보고서", "엑셀 피벗 테이블", "기업 IR·뉴스", "현직자·연구실 인터뷰", "논문 검색(PubMed)"],
    dart: [
      { company: "제약사 A · 바이오의약품", focus: "항체·바이오시밀러 파이프라인과 임상 단계 R&D 비중이 큼", link: "QC·공정개발 직무 수요 확인" },
      { company: "화장품사 B · 기능성", focus: "피부 마이크로바이옴·기능성 원료 연구 투자 확대", link: "원료 연구·효능 평가로 관심 구체화" },
      { company: "식품사 C · 건강기능식품", focus: "개별인정형 원료, 장 건강 소재 연구", link: "기능성 평가·인허가(RA) 직무 탐색" },
    ],
    keywords: ["GMP 문서", "데이터 해석력", "실험 재현성", "영어 논문", "보고서 작성", "협업 커뮤니케이션"],
    quote: "실험을 잘하는 것보다, 결과를 데이터로 설명하는 사람이 오래 간다.",
    before: "막연히 '바이오'가 멋있어 보여서 제약회사 연구원을 꿈꿈",
    evidence: "DART로 비교해 보니 화장품·식품 기업도 R&D 투자가 커지고, 분야가 원료·효능 평가로 세분화돼 있음",
    after: "피부 마이크로바이옴 기반 기능성 원료 연구 (취업·대학원 모두 열어 둠)",
    gaps: [
      { area: "연구직", thought: "실험만 잘하면 된다", real: "실험 설계 → 데이터 해석 → 보고서까지 한 사이클을 혼자 끝내는 힘" },
      { area: "QC / QA", thought: "정해진 검사를 반복하는 일", real: "GMP 규정과 문서 이해, 일탈(Deviation) 원인 분석" },
      { area: "대학원 연구실", thought: "학점이 가장 중요하다", real: "논문 읽는 습관, 랩 미팅 소통, 꾸준히 실험을 기록하는 태도" },
      { area: "데이터 역량", thought: "바이오와는 거리가 멀다", real: "엑셀·R 수준의 기초 분석과 그래프는 기본으로 기대함" },
    ],
    top: [
      { t: "영어 논문·자료 읽기", how: "주 1편 초록 요약 노트 + 모르는 용어 정리" },
      { t: "데이터 분석 기초 (엑셀·R)", how: "DART 데이터를 피벗·그래프로 다시 정리해 보기" },
      { t: "실험 기록·보고서 작성", how: "실험 수업 보고서를 '목적-방법-결과-해석' 틀로 다시 쓰기" },
    ],
    gapSummary: "‘바이오 지식’보다 ‘데이터와 문서로 증명하는 힘’이 먼저였다",
  };
  const SAMPLE_PATH = {
    job: {
      path: "취업",
      target: "화장품·식품 기능성 원료 연구 / 품질관리(QC)",
      stages: [
        { todo: "토익 850 목표 RC·LC 루틴\n엑셀 함수·피벗 복습\n관심 기업 3곳 DART 다시 읽기", out: "어학 점수 + 기업 분석 1장" },
        { todo: "직무 박람회·현직자 커피챗 2회\n분석 실험 과목 수강\n전공 동아리 프로젝트", out: "직무 탐색 노트 + 실험 보고서" },
        { todo: "바이오 관련 자격증 준비(예: 품질 관련)\n방학 인턴·현장실습 지원\nGMP 기초 온라인 교육", out: "자격증 1개 + 실무 경험 1회" },
        { todo: "자기소개서 경험 정리\n상반기 공채·인턴 지원\n직무 면접 준비 스터디", out: "지원 기업 리스트 + 포트폴리오" },
      ],
      checks: ["토익 RC 문제집 1권 끝내기", "엑셀 피벗으로 관심 기업 R&D 비교표 만들기", "관심 분야 영어 논문 초록 5편 요약"],
    },
    grad: {
      path: "대학원 진학",
      target: "피부 마이크로바이옴 연구실 (석사 진학)",
      stages: [
        { todo: "영어 논문 읽기 루틴 만들기\nR 기초 문법·시각화 복습\n관심 연구실 논문 3편 정독", out: "논문 요약 노트 3편" },
        { todo: "관심 연구실 컨택 메일 보내기\n학부연구생 시작\n랩 미팅 참여", out: "학부연구생 합류 + 실험 노트" },
        { todo: "연구실 프로젝트 일부 맡기\n학회 포스터 발표 도전\n공인 영어 점수 준비", out: "포스터 1건 + 영어 점수" },
        { todo: "대학원 입시 일정 정리\n연구계획서·면접 준비\n지도교수님과 진로 면담", out: "연구계획서 + 지원 서류" },
      ],
      checks: ["관심 연구실 논문 3편 읽고 요약하기", "R로 그래프 3종 그려 보기", "연구실 컨택 메일 초안 작성"],
    },
  };
  const sample = (p) => ({ ...SAMPLE_BASE, ...SAMPLE_PATH[p] });

  const STAGES = [
    { tag: "겨울방학", theme: "기초 체력 (어학 / 툴 복습)", cls: "s1" },
    { tag: "3학년 1학기", theme: "학부연구생 또는 직무 탐색", cls: "s2" },
    { tag: "3학년 2학기", theme: "자격증 / 실무 경험", cls: "s3" },
    { tag: "4학년", theme: "실전 지원", cls: "s4" },
  ];

  /* ---------------- 유틸 ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const EMPTY = '<span class="empty-badge">미작성</span>';
  const v = (s) => (s && String(s).trim() ? esc(String(s).trim()) : EMPTY);
  const lines = (s) => String(s || "").split(/\n+/).map((x) => x.replace(/^[-•·\s]+/, "").trim()).filter(Boolean);
  const splitTags = (s) => String(s || "").split(/[,，#\n]/).map((x) => x.trim()).filter(Boolean);
  const hasRow = (r) => Object.values(r).some((x) => x && x.trim());

  /* ---------------- 슬라이드 렌더 ---------------- */
  function slideArchive(d) {
    const dart = d.dart.filter(hasRow);
    return `
      <div class="slide-kicker">SLIDE 1 · 스터디 아카이빙</div>
      <h2>한 학기 동안 내가 다룬 툴 &amp; 데이터</h2>
      <p class="sub">${d.name ? esc(d.name) + " · " : ""}${d.study ? esc(d.study) : "막연한 관심을 데이터로 좁혀 간 기록"}</p>
      <div class="cols">
        <div class="card sky">
          <h3>📊 DART 사업보고서 · R&amp;D 투자 분야로 본 직무 전략</h3>
          ${dart.length ? `<div class="dart-list">${dart.map((r) => `
            <div class="dart-item">
              <span class="k">기업·분야</span><b>${v(r.company)}</b>
              <span class="k">R&amp;D 투자</span><span>${v(r.focus)}</span>
              <span class="arrow">→ ${v(r.link)}</span>
            </div>`).join("")}</div>` : `<p>${EMPTY}</p>`}
        </div>
        <div style="display:grid;gap:16px;align-content:start">
          <div class="card">
            <h3>🧰 다룬 툴 &amp; 데이터</h3>
            ${d.tools.length ? `<div class="chips">${d.tools.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>` : EMPTY}
          </div>
          <div class="card mint">
            <h3>🎙️ 현장 인터뷰 핵심 키워드</h3>
            ${d.keywords.length ? `<div class="chips">${d.keywords.map((t) => `<span class="chip mint">#${esc(t)}</span>`).join("")}</div>` : EMPTY}
            ${d.quote ? `<div class="quote">“${esc(d.quote)}”</div>` : ""}
          </div>
        </div>
      </div>
      <div class="flow">
        <div class="flow-node"><div class="lbl">BEFORE · 바이오 관심</div><p>${v(d.before)}</p></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node mid"><div class="lbl">데이터 분석 · 현장 확인</div><p>${v(d.evidence)}</p></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node end"><div class="lbl">AFTER · 심화된 관심 분야</div><p>${v(d.after)}</p></div>
      </div>`;
  }

  function slideGap(d) {
    const gaps = d.gaps.filter(hasRow);
    return `
      <div class="slide-kicker">SLIDE 2 · GAP 분석</div>
      <h2>사전 조사 vs 현장 탐방, 2학년의 현실 자각</h2>
      <p class="sub">내가 생각했던 바이오 직무·연구와 실제 현장이 요구하는 역량</p>
      ${gaps.length ? `<table class="gap">
        <thead><tr><th>구분</th><th>내가 생각했던 것</th><th class="real">현직자·연구실이 요구하는 것</th></tr></thead>
        <tbody>${gaps.map((g) => `<tr><td>${v(g.area)}</td><td>${v(g.thought)}</td><td class="real">${v(g.real)}</td></tr>`).join("")}</tbody>
      </table>` : `<div class="card">${EMPTY}</div>`}
      <h3 style="margin:22px 0 0">🔥 2학년인 지금 당장 채워야 할 역량 TOP 3</h3>
      <div class="top3">
        ${d.top.map((t, i) => `<div class="top-card"><span class="r">${i + 1}</span><h4>${v(t.t)}</h4><p>${t.how && t.how.trim() ? "💡 " + esc(t.how) : EMPTY}</p></div>`).join("")}
      </div>
      ${d.gapSummary ? `<p class="gap-summary">${esc(d.gapSummary)}</p>` : ""}`;
  }

  function slideRoadmap(d, uid) {
    return `
      <div class="slide-kicker">SLIDE 3 · 커스텀 커리어 로드맵</div>
      <h2>겨울방학부터 4학년까지 ${d.path ? `<span class="path-badge">${esc(d.path)}</span>` : ""}</h2>
      <p class="sub">${d.target ? "목표: " + esc(d.target) : "학기별 할 일과 결과물"}</p>
      <div class="timeline">
        ${STAGES.map((s, i) => {
          const st = d.stages[i] || {};
          const items = lines(st.todo);
          return `<div class="t-card">
            <span class="t-pin ${s.cls}">${s.tag}</span>
            <div class="t-theme">${s.theme}</div>
            ${items.length ? `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : EMPTY}
            <div class="t-out">📦 결과물: ${st.out && st.out.trim() ? esc(st.out) : EMPTY}</div>
          </div>`;
        }).join("")}
      </div>
      <div class="checkbox-box" data-cb="${uid}">
        <div class="cb-head"><h3>✅ 당장 이번 방학에 끝낼 체크리스트 3가지</h3><span class="cb-count">0 / 3 완료</span></div>
        <div class="cb-list">
          ${d.checks.map((c, i) => c && c.trim()
            ? `<label class="cb-item"><input type="checkbox" data-i="${i}" /><span>${esc(c)}</span></label>`
            : `<div class="cb-item">${EMPTY}</div>`).join("")}
        </div>
      </div>`;
  }

  const deckState = new Map();
  function renderDeck(el, d, keepIndex = false) {
    const uid = el.id;
    const idx = keepIndex ? deckState.get(uid) || 0 : 0;
    el.innerHTML = `
      <div class="slide-frame">
        <div class="slide">${slideArchive(d)}</div>
        <div class="slide">${slideGap(d)}</div>
        <div class="slide">${slideRoadmap(d, uid)}</div>
      </div>
      <div class="deck-nav no-print">
        <button class="round" data-dir="-1" aria-label="이전 슬라이드">←</button>
        <div class="dots">${[0, 1, 2].map((i) => `<button class="dot" data-i="${i}" aria-label="${i + 1}번 슬라이드"></button>`).join("")}</div>
        <button class="round" data-dir="1" aria-label="다음 슬라이드">→</button>
      </div>`;
    $$(".deck-nav .round", el).forEach((b) => b.addEventListener("click", () => goSlide(el, (deckState.get(uid) || 0) + Number(b.dataset.dir))));
    $$(".dot", el).forEach((b) => b.addEventListener("click", () => goSlide(el, Number(b.dataset.i))));
    const box = $(".checkbox-box", el);
    const update = () => {
      const n = $$("input:checked", box).length;
      const total = $$("input", box).length;
      $(".cb-count", box).textContent = `${n} / ${total || 3} 완료`;
    };
    $$("input", box).forEach((i) => i.addEventListener("change", update));
    update();
    goSlide(el, idx);
  }
  function goSlide(el, i) {
    const slides = $$(".slide", el);
    i = Math.max(0, Math.min(slides.length - 1, i));
    deckState.set(el.id, i);
    slides.forEach((s, k) => s.classList.toggle("active", k === i));
    $$(".dot", el).forEach((s, k) => s.classList.toggle("active", k === i));
    const [prev, next] = $$(".deck-nav .round", el);
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
  }

  /* ---------------- 화면 전환 ---------------- */
  let current = "home";
  function go(view) {
    current = view;
    $$(".view").forEach((s) => s.classList.toggle("active", s.id === "view-" + view));
    $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.go === view));
    if (view === "result") renderResult();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  $$("[data-go]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); go(b.dataset.go); }));

  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea")) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    let deck = null;
    if (current === "example") deck = $("#example-deck");
    if (current === "result" && resultMode === "slides") deck = $("#result-slides");
    if (!deck) return;
    e.preventDefault();
    goSlide(deck, (deckState.get(deck.id) || 0) + (e.key === "ArrowRight" ? 1 : -1));
  });

  /* ---------------- 예시 덱 ---------------- */
  let examplePath = "job";
  $$("#example-path .seg-btn").forEach((b) => b.addEventListener("click", () => {
    examplePath = b.dataset.path;
    $$("#example-path .seg-btn").forEach((x) => x.classList.toggle("active", x === b));
    renderDeck($("#example-deck"), sample(examplePath), true);
  }));
  renderDeck($("#example-deck"), sample(examplePath));

  /* ---------------- 작성 폼 ---------------- */
  const form = $("#form");
  const ROW_DEF = {
    dart: { fields: [["company", "기업·분야 (예: 화장품사 B)"], ["focus", "R&D 투자 포인트"], ["link", "내 직무 선택과의 연결"]], init: 2 },
    gap: { fields: [["area", "구분 (예: 연구직)"], ["thought", "내가 생각했던 것"], ["real", "현장이 요구하는 것"]], init: 3 },
  };
  function addRow(type) {
    const def = ROW_DEF[type];
    const row = document.createElement("div");
    row.className = "row " + type;
    row.innerHTML = def.fields.map(([k, ph]) => `<input data-k="${k}" placeholder="${esc(ph)}" />`).join("") +
      `<button type="button" class="rm" title="행 삭제" aria-label="행 삭제">×</button>`;
    $(".rm", row).addEventListener("click", () => { row.remove(); refreshProgress(); });
    $("#rows-" + type).appendChild(row);
  }
  Object.entries(ROW_DEF).forEach(([t, d]) => { for (let i = 0; i < d.init; i++) addRow(t); });
  $$("[data-add]").forEach((b) => b.addEventListener("click", () => addRow(b.dataset.add)));

  function collect() {
    const f = new FormData(form);
    const g = (k) => (f.get(k) || "").toString().trim();
    const rows = (type) => $$("#rows-" + type + " .row").map((r) => Object.fromEntries($$("input", r).map((i) => [i.dataset.k, i.value.trim()])));
    return {
      name: g("name"), study: g("study"),
      tools: splitTags(g("tools")),
      dart: rows("dart"),
      keywords: splitTags(g("keywords")),
      quote: g("quote"),
      before: g("before"), evidence: g("evidence"), after: g("after"),
      gaps: rows("gap"),
      top: [1, 2, 3].map((i) => ({ t: g("top" + i), how: g("top" + i + "how") })),
      gapSummary: g("gapSummary"),
      path: g("path"), target: g("target"),
      stages: [1, 2, 3, 4].map((i) => ({ todo: g("st" + i), out: g("st" + i + "out") })),
      checks: [1, 2, 3].map((i) => g("ck" + i)),
    };
  }

  // 핵심 항목 채움 정도
  function fillStats(d) {
    const items = [
      d.tools.length, d.dart.some(hasRow), d.keywords.length, d.before, d.evidence, d.after,
      d.gaps.some(hasRow), d.top[0].t, d.top[1].t, d.top[2].t,
      d.path, ...d.stages.map((s) => s.todo), ...d.checks,
    ];
    const done = items.filter(Boolean).length;
    return { done, total: items.length };
  }
  function refreshProgress() {
    const { done, total } = fillStats(collect());
    $("#fill-progress").textContent = `핵심 항목 ${done} / ${total} 작성`;
  }
  form.addEventListener("input", refreshProgress);
  form.addEventListener("change", refreshProgress);
  refreshProgress();

  let step = 1;
  function setStep(n) {
    step = Math.max(1, Math.min(3, n));
    $$("fieldset.step").forEach((f) => f.classList.toggle("active", Number(f.dataset.step) === step));
    $$("#stepper li").forEach((li) => {
      const s = Number(li.dataset.step);
      li.classList.toggle("active", s === step);
      li.classList.toggle("done", s < step);
    });
    $("#prev-step").disabled = step === 1;
    $("#next-step").textContent = step === 3 ? "결과지 보기 →" : "다음 →";
    renderRef();
  }
  $("#prev-step").addEventListener("click", () => { setStep(step - 1); window.scrollTo({ top: 0, behavior: "smooth" }); });
  $("#next-step").addEventListener("click", () => {
    if (step === 3) go("result");
    else { setStep(step + 1); window.scrollTo({ top: 0, behavior: "smooth" }); }
  });
  $$("#stepper li").forEach((li) => li.addEventListener("click", () => setStep(Number(li.dataset.step))));

  /* 예시 참고 패널 */
  function renderRef() {
    const s = SAMPLE_BASE;
    const j = SAMPLE_PATH.job;
    const html = {
      1: `
        <h5>다룬 툴 &amp; 데이터</h5><div class="chips">${s.tools.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        <h5>DART 분석</h5><ul>${s.dart.map((r) => `<li><b>${esc(r.company)}</b>: ${esc(r.focus)} → ${esc(r.link)}</li>`).join("")}</ul>
        <h5>인터뷰 키워드</h5><div class="chips">${s.keywords.map((t) => `<span class="chip mint">#${esc(t)}</span>`).join("")}</div>
        <h5>관심 변화</h5><ul><li>${esc(s.before)}</li><li>${esc(s.evidence)}</li><li>${esc(s.after)}</li></ul>
        <div class="ref-tip">💡 DART(dart.fss.or.kr) 사업보고서의 <b>‘연구개발 활동’</b> 항목에서 연구 분야와 R&amp;D 비용을 확인할 수 있어요.</div>`,
      2: `
        <h5>Gap 비교</h5><ul>${s.gaps.map((g) => `<li><b>${esc(g.area)}</b>: “${esc(g.thought)}” → ${esc(g.real)}</li>`).join("")}</ul>
        <h5>역량 TOP 3</h5><ul>${s.top.map((t) => `<li><b>${esc(t.t)}</b> · ${esc(t.how)}</li>`).join("")}</ul>
        <div class="ref-tip">💡 역량은 ‘무엇을’보다 <b>‘이번 방학에 어떻게 연습할지’</b>까지 쓰면 로드맵과 바로 이어져요.</div>`,
      3: `
        <h5>취업 경로 예시</h5><ul>${STAGES.map((st, i) => `<li><b>${st.tag}</b>: ${esc(lines(j.stages[i].todo).join(", "))} <br/><small>📦 ${esc(j.stages[i].out)}</small></li>`).join("")}</ul>
        <h5>대학원 경로 예시</h5><ul>${STAGES.map((st, i) => `<li><b>${st.tag}</b>: ${esc(lines(SAMPLE_PATH.grad.stages[i].todo).join(", "))}</li>`).join("")}</ul>
        <h5>방학 체크리스트</h5><ul>${j.checks.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
        <div class="ref-tip">💡 할 일은 줄바꿈으로 나누면 카드에서 목록으로 보여요. 체크리스트는 <b>방학 안에 끝낼 수 있는 크기</b>로!</div>`,
    };
    $("#ref-body").innerHTML = html[step];
  }
  $("#ref-toggle").addEventListener("click", () => {
    const layout = $(".write-layout");
    layout.classList.toggle("ref-closed");
    $("#ref-toggle").textContent = layout.classList.contains("ref-closed") ? "펼치기" : "접기";
  });
  setStep(1);

  /* ---------------- 결과지 ---------------- */
  let resultMode = "doc";
  $$("#result-mode .seg-btn").forEach((b) => b.addEventListener("click", () => {
    resultMode = b.dataset.mode;
    $$("#result-mode .seg-btn").forEach((x) => x.classList.toggle("active", x === b));
    renderResult();
  }));

  const today = () => new Date().toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });

  function renderResult() {
    const d = collect();
    $("#pdf-ready").classList.add("hidden");
    $("#result-doc").classList.toggle("hidden", resultMode !== "doc");
    $("#result-slides").classList.toggle("hidden", resultMode !== "slides");
    if (resultMode === "slides") { renderDeck($("#result-slides"), d, true); return; }

    const { done, total } = fillStats(d);
    const dart = d.dart.filter(hasRow);
    const gaps = d.gaps.filter(hasRow);
    $("#result-doc").innerHTML = `
      <div class="doc-head">
        <div>
          <div class="slide-kicker">BIO STUDY · 성과 요약 &amp; 커스텀 로드맵 결과지</div>
          <h1>${d.name ? esc(d.name) : "이름 미작성"}의 바이오 커리어 로드맵</h1>
        </div>
        <div class="meta">
          ${d.study ? esc(d.study) + "<br/>" : ""}${today()}
          <div class="fill-meter no-print" style="justify-content:flex-end;margin-top:6px">작성 ${done}/${total}<span class="fill-bar"><i style="width:${Math.round((done / total) * 100)}%"></i></span></div>
        </div>
      </div>

      <section>
        <h2><span class="n">1</span>한 학기 스터디 아카이빙</h2>
        <dl class="kv">
          <dt>다룬 툴 &amp; 데이터</dt><dd>${d.tools.length ? `<div class="chips">${d.tools.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>` : EMPTY}</dd>
          <dt>인터뷰 키워드</dt><dd>${d.keywords.length ? `<div class="chips">${d.keywords.map((t) => `<span class="chip mint">#${esc(t)}</span>`).join("")}</div>` : EMPTY}</dd>
          ${d.quote ? `<dt>기억에 남은 한마디</dt><dd>“${esc(d.quote)}”</dd>` : ""}
        </dl>
        <h3>DART 사업보고서 · R&amp;D 투자 분야로 본 직무 전략</h3>
        ${dart.length ? `<table class="gap"><thead><tr><th>기업·분야</th><th>R&amp;D 투자 포인트</th><th class="real">내 직무 선택과의 연결</th></tr></thead>
          <tbody>${dart.map((r) => `<tr><td>${v(r.company)}</td><td>${v(r.focus)}</td><td class="real">${v(r.link)}</td></tr>`).join("")}</tbody></table>` : EMPTY}
        <h3>관심 분야 변화 과정</h3>
        <div class="flow" style="margin-top:0">
          <div class="flow-node"><div class="lbl">BEFORE</div><p>${v(d.before)}</p></div>
          <div class="flow-arrow">→</div>
          <div class="flow-node mid"><div class="lbl">데이터·현장 확인</div><p>${v(d.evidence)}</p></div>
          <div class="flow-arrow">→</div>
          <div class="flow-node end"><div class="lbl">AFTER</div><p>${v(d.after)}</p></div>
        </div>
      </section>

      <section>
        <h2><span class="n">2</span>사전 조사 vs 현장 탐방 Gap 분석</h2>
        ${gaps.length ? `<table class="gap"><thead><tr><th>구분</th><th>내가 생각했던 것</th><th class="real">현장이 요구하는 것</th></tr></thead>
          <tbody>${gaps.map((g) => `<tr><td>${v(g.area)}</td><td>${v(g.thought)}</td><td class="real">${v(g.real)}</td></tr>`).join("")}</tbody></table>` : EMPTY}
        <h3>지금 당장 채워야 할 역량 TOP 3</h3>
        <div class="top3" style="margin-top:0">${d.top.map((t, i) => `<div class="top-card"><span class="r">${i + 1}</span><h4>${v(t.t)}</h4><p>${t.how ? "💡 " + esc(t.how) : EMPTY}</p></div>`).join("")}</div>
        ${d.gapSummary ? `<p class="gap-summary">${esc(d.gapSummary)}</p>` : ""}
      </section>

      <section>
        <h2><span class="n">3</span>나의 커스텀 커리어 로드맵 ${d.path ? `<span class="path-badge">${esc(d.path)}</span>` : `<span class="empty-badge">경로 미선택</span>`}</h2>
        ${d.target ? `<p><b>목표 분야·직무:</b> ${esc(d.target)}</p>` : ""}
        <div class="timeline" style="margin-top:12px">${STAGES.map((s, i) => {
          const items = lines(d.stages[i].todo);
          return `<div class="t-card"><span class="t-pin ${s.cls}">${s.tag}</span><div class="t-theme">${s.theme}</div>
            ${items.length ? `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : EMPTY}
            <div class="t-out">📦 결과물: ${d.stages[i].out ? esc(d.stages[i].out) : EMPTY}</div></div>`;
        }).join("")}</div>
        <div class="checkbox-box">
          <div class="cb-head"><h3>✅ 당장 이번 방학에 끝낼 체크리스트</h3></div>
          <div class="cb-list">${d.checks.map((c) => `<div class="cb-item">☐ <span>${v(c)}</span></div>`).join("")}</div>
        </div>
      </section>`;
  }

  function toText(d) {
    const T = (s) => (s && String(s).trim() ? String(s).trim() : "(미작성)");
    const out = [];
    const hr = "─".repeat(40);
    out.push("Bio Study · 성과 요약 & 커스텀 로드맵 결과지");
    out.push(`${T(d.name)} | ${d.study || ""} | ${today()}`);
    out.push(hr, "1. 한 학기 스터디 아카이빙", hr);
    out.push(`- 다룬 툴 & 데이터: ${d.tools.length ? d.tools.join(", ") : "(미작성)"}`);
    out.push(`- 인터뷰 키워드: ${d.keywords.length ? d.keywords.map((k) => "#" + k).join(" ") : "(미작성)"}`);
    if (d.quote) out.push(`- 기억에 남은 한마디: "${d.quote}"`);
    out.push("", "[DART 사업보고서 · R&D 투자 분야로 본 직무 전략]");
    const dart = d.dart.filter(hasRow);
    if (dart.length) dart.forEach((r, i) => out.push(`  ${i + 1}) ${T(r.company)} / R&D: ${T(r.focus)} → ${T(r.link)}`));
    else out.push("  (미작성)");
    out.push("", "[관심 분야 변화]", `  BEFORE: ${T(d.before)}`, `  데이터·현장 확인: ${T(d.evidence)}`, `  AFTER: ${T(d.after)}`);
    out.push("", hr, "2. 사전 조사 vs 현장 탐방 Gap 분석", hr);
    const gaps = d.gaps.filter(hasRow);
    if (gaps.length) gaps.forEach((g) => out.push(`- [${T(g.area)}] 생각: ${T(g.thought)}  →  현장: ${T(g.real)}`));
    else out.push("(미작성)");
    out.push("", "[지금 당장 채워야 할 역량 TOP 3]");
    d.top.forEach((t, i) => out.push(`  ${i + 1}. ${T(t.t)} — 방법: ${T(t.how)}`));
    if (d.gapSummary) out.push(`  한 줄 정리: ${d.gapSummary}`);
    out.push("", hr, `3. 나의 커스텀 커리어 로드맵 (경로: ${T(d.path)})`, hr);
    if (d.target) out.push(`목표 분야·직무: ${d.target}`);
    STAGES.forEach((s, i) => {
      out.push("", `[${s.tag} · ${s.theme}]`);
      const items = lines(d.stages[i].todo);
      if (items.length) items.forEach((x) => out.push(`  - ${x}`));
      else out.push("  (미작성)");
      out.push(`  결과물: ${T(d.stages[i].out)}`);
    });
    out.push("", "[당장 이번 방학에 끝낼 체크리스트]");
    d.checks.forEach((c) => out.push(`  [ ] ${T(c)}`));
    return out.join("\n");
  }

  $("#dl-txt").addEventListener("click", () => {
    const d = collect();
    const blob = new Blob(["\uFEFF" + toText(d)], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `bio-career-roadmap_${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  $("#print").addEventListener("click", () => {
    renderResult();
    document.body.classList.toggle("print-slides", resultMode === "slides");
    window.print();
  });
  /* PDF 저장: 자동 다운로드 + 직접 누를 수 있는 저장 버튼(iPad·갤럭시 탭 대비) */
  const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let pdfUrl = null;
  let pdfFile = null;
  function offerPdf(blob, filename) {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    pdfUrl = URL.createObjectURL(blob);
    pdfFile = typeof File === "function" ? new File([blob], filename, { type: "application/pdf" }) : null;
    const link = $("#pdf-link");
    link.href = pdfUrl;
    link.download = filename;
    $("#pdf-open").href = pdfUrl;
    const canShare = !!(pdfFile && navigator.canShare && navigator.canShare({ files: [pdfFile] }));
    $("#pdf-share").classList.toggle("hidden", !canShare);
    $("#pdf-ready").classList.remove("hidden");
    // iOS는 비동기 작업 뒤 자동 다운로드가 막힐 수 있어 버튼으로 저장하게 한다
    if (!IS_IOS) link.click();
    $("#pdf-ready").scrollIntoView({ behavior: "smooth", block: "center" });
  }
  $("#pdf-share").addEventListener("click", async () => {
    if (!pdfFile) return;
    try { await navigator.share({ files: [pdfFile], title: "바이오 커리어 로드맵" }); }
    catch (e) { if (e.name !== "AbortError") $("#pdf-open").click(); }
  });

  /* PDF 파일 직접 생성: 태블릿·모바일처럼 인쇄 창으로 PDF 저장이 안 되는 환경용 */
  let pdfLibPromise = null;
  function loadPdfLib() {
    if (window.html2pdf) return Promise.resolve();
    if (!pdfLibPromise) {
      pdfLibPromise = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "vendor/html2pdf.bundle.min.js";
        s.onload = resolve;
        s.onerror = () => { pdfLibPromise = null; reject(new Error("PDF 라이브러리를 불러오지 못했어요.")); };
        document.head.appendChild(s);
      });
    }
    return pdfLibPromise;
  }

  $("#save-pdf").addEventListener("click", async () => {
    const btn = $("#save-pdf");
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = "PDF 만드는 중…";
    try {
      await loadPdfLib();
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      const d = collect();
      const slides = resultMode === "slides";
      const filename = `bio-career-roadmap_${new Date().toISOString().slice(0, 10)}${slides ? "_slides" : ""}.pdf`;
      const makePage = (html) => {
        const el = document.createElement("div");
        el.className = "pdf-export";
        el.innerHTML = html;
        $$(".no-print", el).forEach((n) => n.remove());
        return el;
      };
      let pages;
      if (slides) {
        // 슬라이드는 한 장씩 따로 그려 페이지마다 정확히 1장씩 들어가게 한다
        pages = [slideArchive(d), slideGap(d), slideRoadmap(d, "pdf-slides")]
          .map((h) => makePage(`<div class="slide-frame"><div class="slide active">${h}</div></div>`));
      } else {
        renderResult();
        pages = [makePage(`<div class="doc">${$("#result-doc").innerHTML}</div>`)];
      }
      const opt = {
        margin: 24,
        filename,
        image: { type: "jpeg", quality: 0.95 },
        // iPad·iPhone은 캔버스 크기 제한이 있어 해상도를 조금 낮춘다
        html2canvas: { scale: IS_IOS ? 1.4 : 1.6, useCORS: true, backgroundColor: "#ffffff", windowWidth: 1200 },
        // A4 비율을 px 단위로 지정해 PC 화면과 같은 레이아웃(약 1040px 폭)으로 그린다
        jsPDF: { unit: "px", format: [1088, 1539], orientation: slides ? "landscape" : "portrait", hotfixes: ["px_scaling"] },
        pagebreak: { mode: ["css"], avoid: ["section > h2", ".t-card", "tr", ".top-card", ".flow", ".checkbox-box", ".dart-item"] },
      };
      let worker = window.html2pdf().set(opt).from(pages[0]).toPdf();
      for (const el of pages.slice(1)) {
        worker = worker.get("pdf").then((pdf) => pdf.addPage()).from(el).toContainer().toCanvas().toPdf();
      }
      const blob = await worker.outputPdf("blob");
      offerPdf(blob, filename);
    } catch (err) {
      console.error(err);
      alert("PDF를 만들지 못했어요. 카카오톡 등 앱 안의 브라우저라면 Chrome이나 삼성 인터넷에서 다시 열어 주세요. 텍스트 다운로드도 함께 이용할 수 있어요.");
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  });

  window.addEventListener("afterprint", () => document.body.classList.remove("print-slides"));

  /* 작성 중 이탈 경고 */
  window.addEventListener("beforeunload", (e) => {
    if (fillStats(collect()).done > 0 || $$("#form input, #form textarea").some((i) => i.type !== "radio" && i.value.trim())) {
      e.preventDefault();
      e.returnValue = "";
    }
  });
})();
