/* Bio Study · 성과 요약 & 커스텀 커리어 로드맵
 * 작성 내용은 서버로 보내지 않고 이 브라우저(localStorage)에만 임시 저장합니다. */
(() => {
  "use strict";

  /* ---------------- 예시 데이터 (가상) ---------------- */
  const SAMPLE = {
    _example: true,
    name: "김바이오 (예시)",
    study: "생명과학과 2학년 · 바이오 커리어 스터디",
    industry: "화장품",
    job: "원료 연구 · QC",
    topic: "피부 마이크로바이옴 기반 기능성 원료",
    tools: ["DART 사업보고서", "PubMed", "PyMOL", "엑셀 피벗 테이블", "잡플래닛·캐치 공고", "현직자 인터뷰"],
    dart: [
      { company: "제약사 A · 바이오의약품", focus: "항체·바이오시밀러 파이프라인과 임상 단계 R&D 비중이 큼 (R&D 비율은 매출 대비 기준 확인)", link: "QC·공정개발 직무 수요 확인" },
      { company: "화장품사 B · 기능성", focus: "피부 마이크로바이옴·기능성 원료 연구 투자 확대", link: "원료 연구·효능 평가로 관심 구체화" },
      { company: "식품사 C · 건강기능식품", focus: "개별인정형 원료, 장 건강 소재 연구", link: "기능성 평가·인허가(RA) 직무 탐색" },
    ],
    interview: "“신입이 처음 익혀야 하는 일은 무엇인가요?”라고 물었다. 시험 결과뿐 아니라 동료가 다시 읽고 확인할 수 있게 기록을 남기는 습관이라는 답이 인상적이었다.",
    keywords: ["데이터 신뢰성", "기록 습관", "근거 설명", "영어 논문", "협업"],
    quote: "실험을 잘하는 것보다, 결과를 데이터로 설명하는 사람이 오래 간다.",
    pub: "Intro에서 연구 질문을 잡고, Figure에서 축과 비교군을 표시한 뒤 Conclusion과 맞는지 확인했다.",
    pymol: "공개 단백질 구조에서 활성 부위와 나머지 영역을 다른 색으로 표시하고 그림에 설명을 붙였다.",
    jobs: "공고를 비교해 보니 R&D는 결과 해석, QA/QC는 품질 문서·시험, RA는 규정·자료, 생산은 공정 운영이 중심이었다.",
    review: "연구 트랙 친구에게 ‘논문 그림을 보여 줄 때 비교군도 함께 설명하라’는 피드백을 받아 발표 문장을 고쳤다.",
    before: "막연히 ‘바이오’가 멋있어 보였지만, 어느 직무인지 설명하기 어려웠다.",
    evidence: "DART로 기업별 R&D 투자 분야를 비교하고, PubMed 그림을 읽은 뒤 인터뷰로 기록·문서의 역할을 확인했다.",
    after: "품질에서 근거를 남기는 일과 연구에서 그림을 해석하는 일을 각각 직접 해 보고 싶다.",
    gaps: [
      { area: "제약 QA/QC", thought: "시험 장비를 다루는 능력이 가장 중요하다", real: "시험 조건과 결과를 다른 사람이 검토할 수 있게 남기는 것", now: "보고서는 써 봤지만 동료 검토용으로 정리해 본 적은 없음" },
      { area: "제약 RA", thought: "영어만 잘하면 허가 문서를 읽을 수 있다", real: "적용 기준·버전·출처를 구분하고 근거를 설명하는 힘", now: "영어 논문은 훑어봤지만 규정 문서 버전 비교는 못 해 봄" },
      { area: "의생명 연구실", thought: "실험 기법을 많이 익히는 게 우선이다", real: "논문의 비교군과 해석의 한계를 짧게 설명하는 연습", now: "그림은 읽어 봤지만 학부연구생 경험은 아직 없음" },
    ],
    top: [
      { t: "재검토할 수 있게 기록하기", how: "수업 보고서 한 편에서 관찰·해석·단위를 나눠 적고 친구에게 검토 부탁" },
      { t: "출처와 기준 확인하기", how: "공개 규정 자료 1건에서 문서명·발행처·개정일·핵심 문장 정리" },
      { t: "그림으로 근거 설명하기", how: "논문 그림 1개의 축·비교군·한계를 1분 안에 설명해 보기" },
    ],
    gapSummary: "‘바이오 지식’보다 ‘데이터와 문서로 증명하는 힘’이 먼저였다",
    path: "취업·연구 함께 탐색",
    target: "화장품·식품 기능성 원료 연구 / 품질관리(QC)",
    stages: [
      { job: "DART 보고서 월 1편 1쪽 요약\n어학 모의고사 1회로 현재 수준 확인", lab: "논문 1편을 3단계로 읽기\n관련 공개 구조를 PyMOL 이미지 1장으로 정리", out: "어학 점수 + 1쪽 요약 노트" },
      { job: "관심 직무 공고 3개 비교\n선배·현직자에게 15분 면담 요청", lab: "관심 연구실 2곳 주제 읽기\n교수님 면담·세미나 참관 문의", out: "직무 탐색 노트 + 면담 기록" },
      { job: "품질·RA 기초 교육, 현장실습, 관련 자격증 중 하나 선택", lab: "학부연구생이라면 지도 아래 기록 정리\n아니라면 논문 그림 비교 노트 작성", out: "교육 수료 또는 실험·분석 기록" },
      { job: "공고 3개에 맞춰 지원서 수정\n스터디 산출물 1개를 면접에서 설명", lab: "후보 연구실 모집 요건·일정 확인\n연구 관심 1쪽과 면담 질문 준비", out: "지원서 + 연구 관심 1쪽" },
    ],
    checks: [
      "방학 첫 달까지 DART 사업보고서 1편을 투자 분야·단위·연결 직무로 1쪽 정리",
      "개강 2주 전까지 PubMed 논문 1편과 PyMOL 이미지 1장을 한 페이지에 정리",
      "개강 전까지 교수님 또는 직무 선배에게 15분 면담 요청 메일 1통 보내기",
    ],
    done: [false, false, false],
  };

  const STAGES = [
    { tag: "겨울방학", theme: "기초 체력 (어학 / 툴 복습)", cls: "s1" },
    { tag: "3학년 1학기", theme: "학부연구생 또는 직무 탐색", cls: "s2" },
    { tag: "3학년 2학기", theme: "자격증 / 실무 경험", cls: "s3" },
    { tag: "4학년", theme: "실전 지원", cls: "s4" },
  ];
  const SOURCES = [
    ["interview", "현장 인터뷰"],
    ["pub", "PubMed 스키밍"],
    ["pymol", "PyMOL 시각화"],
    ["jobs", "직무 비교"],
    ["review", "취업 ↔ 연구 피어 리뷰"],
  ];
  const STORE_KEY = "bio-study-draft-v2";
  const TA_MAX = 220;

  /* ---------------- 유틸 ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const EMPTY = '<span class="empty-badge">미작성</span>';
  const has = (s) => !!(s && String(s).trim());
  const v = (s) => (has(s) ? esc(String(s).trim()) : EMPTY);
  const lines = (s) => String(s || "").split(/\n+/).map((x) => x.replace(/^[-•·\s]+/, "").trim()).filter(Boolean);
  const splitTags = (s) => String(s || "").split(/[,，#\n]/).map((x) => x.trim()).filter(Boolean);
  const hasRow = (r) => Object.values(r).some(has);
  const list = (s) => { const it = lines(s); return it.length ? `<ul>${it.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : EMPTY; };
  const metaOf = (d) => [d.name, d.industry, d.job, d.topic].filter(has).map(esc).join(" · ");

  /* ---------------- 슬라이드 ---------------- */
  let roadView = "cards";

  function slideArchive(d) {
    const dart = d.dart.filter(hasRow);
    const srcs = SOURCES.filter(([k]) => k !== "interview" && has(d[k]));
    const meta = metaOf(d);
    return `
      <div class="slide-kicker">SLIDE 1 · 스터디 아카이빙${d._example ? " · 가상 예시" : ""}</div>
      <h2>한 학기 동안 내가 다룬 툴 &amp; 데이터</h2>
      <p class="sub">${d.study ? esc(d.study) : "막연한 관심을 데이터로 좁혀 간 기록"}</p>
      ${meta ? `<p class="meta-line">${meta}</p>` : ""}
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
            ${has(d.interview) ? `<p style="margin:12px 0 0;font-size:13.5px;color:var(--ink-2)">${esc(d.interview)}</p>` : ""}
            ${has(d.quote) ? `<div class="quote">“${esc(d.quote)}”</div>` : ""}
          </div>
        </div>
      </div>
      ${srcs.length ? `<div class="sources">${srcs.map(([k, t]) => `<div class="src"><b>${t}</b>${esc(d[k])}</div>`).join("")}</div>` : ""}
      <div class="flow">
        <div class="flow-node"><div class="lbl">BEFORE · 처음 관심</div><p>${v(d.before)}</p></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node mid"><div class="lbl">EVIDENCE · 데이터로 확인한 것</div><p>${v(d.evidence)}</p></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node end"><div class="lbl">AFTER · 더 알아볼 관심</div><p>${v(d.after)}</p></div>
      </div>`;
  }

  const gapTable = (gaps) => `<table class="gap">
        <thead><tr><th>비교 대상</th><th>사전 조사 · 내 예상</th><th class="real">현장 탐방 · 확인한 요구</th><th class="now">현재 나의 경험 · 간극</th></tr></thead>
        <tbody>${gaps.map((g) => `<tr><td>${v(g.area)}</td><td>${v(g.thought)}</td><td class="real">${v(g.real)}</td><td class="now">${v(g.now)}</td></tr>`).join("")}</tbody>
      </table>`;
  const top3 = (d) => `<div class="top3">${d.top.map((t, i) => `<div class="top-card"><span class="r">${i + 1}</span><h4>${v(t.t)}</h4><p>${has(t.how) ? "💡 " + esc(t.how) : EMPTY}</p></div>`).join("")}</div>`;

  function slideGap(d) {
    const gaps = d.gaps.filter(hasRow);
    return `
      <div class="slide-kicker">SLIDE 2 · GAP 분석${d._example ? " · 가상 예시" : ""}</div>
      <h2>사전 조사 vs 현장 탐방, 2학년의 현실 자각</h2>
      <p class="sub">내 예상, 현장이 요구하는 것, 지금 내 경험을 나란히 놓고 보기</p>
      ${gaps.length ? gapTable(gaps) : `<div class="card">${EMPTY}</div>`}
      <h3 style="margin:22px 0 0">🔥 2학년인 지금 당장 채워야 할 역량 TOP 3</h3>
      ${top3(d)}
      ${has(d.gapSummary) ? `<p class="gap-summary">${esc(d.gapSummary)}</p>` : ""}`;
  }

  function roadmap(d) {
    if (roadView === "table") {
      return `<table class="road"><thead><tr><th>시기 · 목표</th><th>💼 취업 트랙</th><th>🔬 연구 트랙</th><th>📦 결과물</th></tr></thead>
        <tbody>${STAGES.map((s, i) => {
          const st = d.stages[i];
          return `<tr><th>${s.tag}<small>${s.theme}</small></th><td>${list(st.job)}</td><td>${list(st.lab)}</td><td>${v(st.out)}</td></tr>`;
        }).join("")}</tbody></table>`;
    }
    return `<div class="timeline">${STAGES.map((s, i) => {
      const st = d.stages[i];
      return `<div class="t-card">
          <span class="t-pin ${s.cls}">${s.tag}</span>
          <div class="t-theme">${s.theme}</div>
          <div class="track"><b>💼 취업</b>${list(st.job)}</div>
          <div class="track"><b>🔬 연구</b>${list(st.lab)}</div>
          <div class="t-out">📦 결과물: ${v(st.out)}</div>
        </div>`;
    }).join("")}</div>`;
  }

  function checklist(d, interactive) {
    const n = d.checks.filter((c, i) => has(c) && d.done[i]).length;
    return `<div class="checkbox-box">
        <div class="cb-head"><h3>✅ 당장 이번 방학에 끝낼 체크리스트 3가지</h3><span class="cb-count">${n} / 3 완료</span></div>
        <div class="cb-list">
          ${d.checks.map((c, i) => has(c)
            ? `<label class="cb-item"><input type="checkbox" data-done="${i}" ${d.done[i] ? "checked" : ""} ${interactive ? "" : "data-local"} /><span>${esc(c)}</span></label>`
            : `<div class="cb-item">${EMPTY}</div>`).join("")}
        </div>
      </div>`;
  }

  function slideRoadmap(d, interactive) {
    return `
      <div class="slide-kicker">SLIDE 3 · 커스텀 커리어 로드맵${d._example ? " · 가상 예시" : ""}</div>
      <h2>겨울방학부터 4학년까지 ${has(d.path) ? `<span class="path-badge">${esc(d.path)}</span>` : ""}</h2>
      <p class="sub">${has(d.target) ? "목표: " + esc(d.target) : "취업·연구 두 트랙을 나란히 비교하며 좁혀 가기"}</p>
      ${roadmap(d)}
      ${checklist(d, interactive)}`;
  }

  /* 3분 발표 대본 초안 */
  function scriptParts(d) {
    const q = (s) => (has(s) ? ` “${String(s).trim()}”` : "");
    const gi = d.gaps.findIndex((g) => has(g.thought) && has(g.real));
    const g = gi >= 0 ? d.gaps[gi] : null;
    const firstCheck = d.checks.find(has);
    const p1 = `안녕하세요${has(d.name) ? `, ${d.name.trim()}입니다` : ""}. 오늘은 한 학기 동안 제 관심이 어떻게 달라졌는지 말씀드리겠습니다.` +
      (has(d.before) ? ` 스터디를 시작할 때 저는 이렇게 생각했습니다.${q(d.before)}` : "") +
      (d.tools.length ? ` 이번 학기에는 ${d.tools.slice(0, 3).join(", ")} 같은 자료를 직접 살펴봤습니다.` : "") +
      (has(d.evidence) ? ` 그 과정에서 확인한 점입니다.${q(d.evidence)}` : "") +
      (has(d.after) ? ` 그래서 지금은 이 방향을 더 알아보고 싶어졌습니다.${q(d.after)}` : "") +
      (has(d.before) || has(d.evidence) || has(d.after) ? "" : " [처음 관심과 가장 기억에 남는 자료를 한 문장씩 추가하세요.]");
    const p2 = "두 번째는 사전 조사와 현장 사이의 차이입니다." +
      (g ? ` ${has(g.area) ? g.area.trim() : "제가 비교한 대상"}에 대해 저는 처음에 이렇게 예상했습니다.${q(g.thought)} 그런데 현장에서 확인한 요구는 달랐습니다.${q(g.real)}${has(g.now) ? ` 지금 제 경험과 비교하면 이렇습니다.${q(g.now)}` : ""}`
        : " [내 예상과 직접 확인한 점을 한 쌍 골라 설명하세요.]") +
      (has(d.top[0].t) ? ` 그래서 먼저 이 역량부터 연습하려고 합니다.${q(d.top[0].t)}${has(d.top[0].how) ? ` 방법은 이렇습니다.${q(d.top[0].how)}` : ""}` : "") +
      " 아직 해 보지 않은 일이 있다는 건, 다음에 무엇을 확인할지 정할 수 있다는 뜻이기도 했습니다.";
    const p3 = "마지막은 앞으로의 계획입니다." +
      (has(d.path) ? ` 지금은 ‘${d.path}’ 단계라서, 진로를 확정하기보다 부담이 적은 일부터 직접 해 보려고 합니다.` : " 지금 진로를 확정하기보다는, 부담이 적은 일부터 직접 해 보려고 합니다.") +
      (firstCheck ? ` 이번 방학 첫 목표는 이것입니다.${q(firstCheck)}` : " [이번 방학에 끝낼 일 한 가지를 날짜나 결과물과 함께 말해 보세요.]") +
      (has(d.stages[1].job) ? ` 3학년 1학기에는 취업 쪽으로 이 일을 해 보겠습니다.${q(lines(d.stages[1].job)[0])}` : "") +
      (has(d.stages[1].lab) ? ` 연구 쪽으로는 이 일을 해 보겠습니다.${q(lines(d.stages[1].lab)[0])}` : "") +
      " 두 방향에서 무엇이 재미있었고 어떤 일이 저와 맞았는지 기록해 두고, 3학년에는 그 기록을 보고 다음 선택을 하겠습니다. 들어주셔서 감사합니다.";
    return [["0:00–0:50 · 관심이 달라진 과정", p1], ["0:50–1:50 · 예상과 현장의 차이", p2], ["1:50–3:00 · 이번 방학에 해 볼 일", p3]];
  }
  function scriptHtml(d) {
    return `<div class="slide-kicker">SPEAKER NOTES${d._example ? " · 가상 예시" : ""}</div>
      <h2>🎤 3분 발표 대본 초안</h2>
      <p class="muted">작성한 내용으로 자동으로 만든 초안이에요. 시간은 연습용이니 소리 내어 읽어 보며 분량을 조절하세요.</p>
      ${scriptParts(d).map(([t, s]) => `<div class="script-part"><h4>${t}</h4><p>${esc(s)}</p></div>`).join("")}`;
  }

  /* ---------------- 덱 ---------------- */
  const deckState = new Map();
  function renderDeck(el, d, interactive) {
    const uid = el.id;
    const idx = deckState.get(uid) || 0;
    el.innerHTML = `
      <div class="slide-frame">
        <div class="slide">${slideArchive(d)}</div>
        <div class="slide">${slideGap(d)}</div>
        <div class="slide">${slideRoadmap(d, interactive)}</div>
      </div>
      <div class="deck-nav no-print">
        <button class="round" data-dir="-1" aria-label="이전 슬라이드">←</button>
        <div class="dots">${[0, 1, 2].map((i) => `<button class="dot" data-i="${i}" aria-label="${i + 1}번 슬라이드"></button>`).join("")}</div>
        <button class="round" data-dir="1" aria-label="다음 슬라이드">→</button>
      </div>`;
    $$(".deck-nav .round", el).forEach((b) => b.addEventListener("click", () => goSlide(el, (deckState.get(uid) || 0) + Number(b.dataset.dir))));
    $$(".dot", el).forEach((b) => b.addEventListener("click", () => goSlide(el, Number(b.dataset.i))));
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
  // 예시 덱의 체크박스는 화면에서만 바뀌고(data-local), 내 결과지는 완료 상태를 저장한다
  document.addEventListener("change", (e) => {
    const box = e.target.closest(".checkbox-box");
    if (!box || e.target.dataset.done === undefined) return;
    if (!e.target.hasAttribute("data-local")) {
      doneState[Number(e.target.dataset.done)] = e.target.checked;
      save();
    }
    const n = $$("input:checked", box).length;
    $(".cb-count", box).textContent = `${n} / 3 완료`;
  });

  /* ---------------- 화면 전환 ---------------- */
  let current = "home";
  function go(view) {
    current = view;
    $$(".view").forEach((s) => s.classList.toggle("active", s.id === "view-" + view));
    $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.go === view));
    if (view === "result") renderResult();
    if (view === "example") renderExample();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  $$("[data-go]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); go(b.dataset.go); }));

  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea, select")) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    let deck = null;
    if (current === "example") deck = $("#example-deck");
    if (current === "result" && resultMode === "slides") deck = $("#result-deck");
    if (!deck) return;
    e.preventDefault();
    goSlide(deck, (deckState.get(deck.id) || 0) + (e.key === "ArrowRight" ? 1 : -1));
  });

  $$(".road-toggle .seg-btn").forEach((b) => b.addEventListener("click", () => {
    roadView = b.dataset.road;
    $$(".road-toggle .seg-btn").forEach((x) => x.classList.toggle("active", x.dataset.road === roadView));
    if (current === "example") renderExample(); else renderResult();
  }));

  function renderExample() {
    renderDeck($("#example-deck"), SAMPLE, false);
    $("#example-script").innerHTML = scriptHtml(SAMPLE);
  }

  /* ---------------- 작성 폼 ---------------- */
  const form = $("#form");
  const ROW_DEF = {
    dart: { fields: [["company", "기업·분야·연도 (예: 화장품사 B, 2025)"], ["focus", "R&D 투자 분야·비율 (기준·단위 포함)"], ["link", "연결되는 직무"]], init: 2 },
    gap: { fields: [["area", "비교 대상 (예: 제약 QA/QC)"], ["thought", "사전 조사 · 내 예상"], ["real", "현장 탐방 · 확인한 요구"], ["now", "현재 나의 경험 · 간극"]], init: 3 },
  };
  function addRow(type, values = {}) {
    const def = ROW_DEF[type];
    const row = document.createElement("div");
    row.className = "row " + type;
    row.innerHTML = def.fields.map(([k, ph]) => `<input data-k="${k}" maxlength="120" placeholder="${esc(ph)}" value="${esc(values[k] || "")}" />`).join("") +
      `<button type="button" class="rm" title="행 삭제" aria-label="행 삭제">×</button>`;
    $(".rm", row).addEventListener("click", () => { row.remove(); onChange(); });
    $("#rows-" + type).appendChild(row);
  }
  $$("[data-add]").forEach((b) => b.addEventListener("click", () => addRow(b.dataset.add)));

  // 글자 수 표시
  $$("textarea", form).forEach((ta) => {
    ta.maxLength = TA_MAX;
    const c = document.createElement("small");
    c.className = "counter";
    ta.after(c);
  });
  function updateCounters() {
    $$("textarea", form).forEach((ta) => {
      const c = ta.nextElementSibling;
      c.textContent = `${ta.value.length} / ${TA_MAX}자`;
      c.classList.toggle("near", ta.value.length > TA_MAX * 0.9);
    });
  }

  let doneState = [false, false, false];
  let isExample = false;

  function collect() {
    const f = new FormData(form);
    const g = (k) => (f.get(k) || "").toString().trim();
    const rows = (type) => $$("#rows-" + type + " .row").map((r) => Object.fromEntries($$("input", r).map((i) => [i.dataset.k, i.value.trim()])));
    return {
      _example: isExample,
      name: g("name"), study: g("study"), industry: g("industry"), job: g("job"), topic: g("topic"),
      tools: splitTags(g("tools")),
      dart: rows("dart"),
      interview: g("interview"),
      keywords: splitTags(g("keywords")),
      quote: g("quote"),
      pub: g("pub"), pymol: g("pymol"), jobs: g("jobs"), review: g("review"),
      before: g("before"), evidence: g("evidence"), after: g("after"),
      gaps: rows("gap"),
      top: [1, 2, 3].map((i) => ({ t: g("top" + i), how: g("top" + i + "how") })),
      gapSummary: g("gapSummary"),
      path: g("path"), target: g("target"),
      stages: [1, 2, 3, 4].map((i) => ({ job: g("st" + i + "job"), lab: g("st" + i + "lab"), out: g("st" + i + "out") })),
      checks: [1, 2, 3].map((i) => g("ck" + i)),
      done: doneState.slice(),
    };
  }

  // 구조화된 데이터 → 폼 채우기 (저장본 복원·예시 불러오기)
  let lastChecks = ["", "", ""];
  function fill(d) {
    form.reset();
    const set = (k, val) => { const el = form.elements[k]; if (el && !(el instanceof RadioNodeList)) el.value = val || ""; };
    ["name", "study", "industry", "job", "topic", "interview", "quote", "pub", "pymol", "jobs", "review", "before", "evidence", "after", "gapSummary", "target"].forEach((k) => set(k, d[k]));
    set("tools", (d.tools || []).join(", "));
    set("keywords", (d.keywords || []).join(", "));
    (d.top || []).forEach((t, i) => { set("top" + (i + 1), t.t); set("top" + (i + 1) + "how", t.how); });
    (d.stages || []).forEach((s, i) => { set(`st${i + 1}job`, s.job); set(`st${i + 1}lab`, s.lab); set(`st${i + 1}out`, s.out); });
    (d.checks || []).forEach((c, i) => set("ck" + (i + 1), c));
    $$('input[name="path"]', form).forEach((r) => { r.checked = r.value === d.path; });
    Object.keys(ROW_DEF).forEach((t) => {
      $("#rows-" + t).innerHTML = "";
      const rows = (t === "dart" ? d.dart : d.gaps) || [];
      const n = Math.max(rows.length, ROW_DEF[t].init);
      for (let i = 0; i < n; i++) addRow(t, rows[i]);
    });
    doneState = Array.isArray(d.done) ? d.done.slice(0, 3).map(Boolean) : [false, false, false];
    isExample = !!d._example;
    lastChecks = [1, 2, 3].map((i) => form.elements["ck" + i].value);
  }

  // 핵심 항목 채움 정도
  const STEP_KEYS = {
    1: (d) => [d.name, d.industry, d.job, d.topic, d.tools.length, d.dart.some(hasRow), d.interview, d.keywords.length, d.pub, d.pymol, d.jobs, d.review, d.before, d.evidence, d.after],
    2: (d) => [d.gaps.some(hasRow), d.top[0].t, d.top[1].t, d.top[2].t, d.gapSummary],
    3: (d) => [d.path, d.target, ...d.stages.flatMap((s) => [s.job, s.lab, s.out]), ...d.checks],
  };
  function fillStats(d) {
    const core = [d.tools.length, d.dart.some(hasRow), d.keywords.length, d.before, d.evidence, d.after,
      d.gaps.some(hasRow), d.top[0].t, d.top[1].t, d.top[2].t, d.path, ...d.stages.map((s) => s.job || s.lab), ...d.checks];
    return { done: core.filter(Boolean).length, total: core.length };
  }

  let saveTimer = null;
  function onChange() {
    // 체크리스트 문구가 바뀌면 그 항목의 완료 표시는 해제
    [1, 2, 3].forEach((i, k) => {
      const val = form.elements["ck" + i].value;
      if (val !== lastChecks[k]) { doneState[k] = false; lastChecks[k] = val; }
    });
    const d = collect();
    const { done, total } = fillStats(d);
    $("#fill-progress").textContent = `핵심 항목 ${done} / ${total} 작성`;
    $$("#stepper li").forEach((li) => li.classList.toggle("has", STEP_KEYS[li.dataset.step](d).some(Boolean)));
    updateCounters();
    updateTip();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(save, 300);
  }
  form.addEventListener("input", onChange);
  form.addEventListener("change", onChange);

  /* ---------------- 임시 저장 ---------------- */
  function save() {
    let msg;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(collect()));
      msg = `💾 이 브라우저에만 임시 저장됨 · ${new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" })}`;
    } catch {
      msg = "⚠️ 이 브라우저에서는 임시 저장을 쓸 수 없어요. 닫기 전에 결과지를 저장해 주세요.";
    }
    $("#save-status").textContent = msg;
  }
  function restore() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (raw && typeof raw === "object" && !Array.isArray(raw)) {
        fill(raw);
        return true;
      }
    } catch { /* 손상된 저장본은 무시 */ }
    fill({});
    return false;
  }
  const isEmpty = () => !$$("#form input:not([type=radio]), #form textarea, #form select").some((i) => i.value.trim()) && !$$('#form input[type=radio]:checked').length;

  function loadExample() {
    if (!isEmpty() && !confirm("예시를 불러오면 지금 작성한 내용이 예시로 바뀌어요. 계속할까요?")) return;
    fill(JSON.parse(JSON.stringify(SAMPLE)));
    onChange();
    save();
    go("write");
  }
  $$('[data-act="load-example"]').forEach((b) => b.addEventListener("click", loadExample));
  $("#reset-form").addEventListener("click", () => {
    if (!confirm("작성한 내용을 모두 지우고 빈 양식으로 시작할까요? 지운 내용은 되돌릴 수 없어요.")) return;
    fill({});
    try { localStorage.removeItem(STORE_KEY); } catch { /* 무시 */ }
    onChange();
    setStep(1);
  });
  $("#unmark-example").addEventListener("click", () => {
    if (!confirm("남아 있는 가상 경험과 답변을 모두 내 실제 기록으로 바꾸셨나요?")) return;
    isExample = false;
    onChange();
  });
  function updateTip() {
    $("#tip-bar").classList.toggle("example", isExample);
    $("#unmark-example").classList.toggle("hidden", !isExample);
    $("#tip-text").textContent = isExample
      ? "⚠️ 가상 예시로 작성 중이에요. 공유하기 전에 내 경험으로 바꿔 주세요."
      : "✏️ 내 경험을 바탕으로, 쓸 수 있는 칸부터 채워 보세요. 비워 둔 칸은 결과지에 ‘미작성’으로 표시돼요.";
  }

  /* ---------------- 단계 ---------------- */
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
    $("#next-step").textContent = step === 3 ? "결과지 만들기 →" : "다음 →";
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
    const s = SAMPLE;
    const html = {
      1: `
        <h5>작성자 정보</h5><ul><li>${esc(s.industry)} · ${esc(s.job)}</li><li>${esc(s.topic)}</li></ul>
        <h5>DART 분석</h5><ul>${s.dart.map((r) => `<li><b>${esc(r.company)}</b>: ${esc(r.focus)} → ${esc(r.link)}</li>`).join("")}</ul>
        <h5>현장 인터뷰</h5><p>${esc(s.interview)}</p>
        <div class="chips">${s.keywords.map((t) => `<span class="chip mint">#${esc(t)}</span>`).join("")}</div>
        <h5>그 외 자료</h5><ul>${SOURCES.slice(1).map(([k, t]) => `<li><b>${t}</b>: ${esc(s[k])}</li>`).join("")}</ul>
        <h5>관심 변화</h5><ul><li>${esc(s.before)}</li><li>${esc(s.evidence)}</li><li>${esc(s.after)}</li></ul>
        <div class="ref-tip">💡 DART(dart.fss.or.kr) 사업보고서의 <b>‘연구개발 활동’</b> 항목에서 연구 분야와 R&amp;D 비용을 확인할 수 있어요. 투자 항목은 채용의 증거가 아니라 <b>공고를 찾아볼 단서</b>로 써 주세요.</div>`,
      2: `
        <h5>Gap 비교</h5><ul>${s.gaps.map((g) => `<li><b>${esc(g.area)}</b>: “${esc(g.thought)}” → ${esc(g.real)}<br/><small>지금 나: ${esc(g.now)}</small></li>`).join("")}</ul>
        <h5>역량 TOP 3</h5><ul>${s.top.map((t) => `<li><b>${esc(t.t)}</b> · ${esc(t.how)}</li>`).join("")}</ul>
        <div class="ref-tip">💡 역량은 ‘무엇을’보다 <b>‘이번 학기에 어떻게 연습할지’</b>까지 쓰면 로드맵과 바로 이어져요.</div>`,
      3: `
        <h5>로드맵 예시 (취업 / 연구)</h5><ul>${STAGES.map((st, i) => `<li><b>${st.tag}</b><br/>💼 ${esc(lines(s.stages[i].job).join(", "))}<br/>🔬 ${esc(lines(s.stages[i].lab).join(", "))}</li>`).join("")}</ul>
        <h5>방학 체크리스트</h5><ul>${s.checks.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
        <div class="ref-tip">💡 할 일은 줄바꿈으로 나누면 목록으로 보여요. 체크리스트는 <b>언제까지 무엇을 남길지</b> 방학 안에 끝낼 크기로!</div>`,
    };
    $("#ref-body").innerHTML = html[step] + `<button type="button" class="btn tiny" style="margin-top:14px" data-act="load-example">예시를 편집기에 불러오기</button><p style="margin:8px 0 0;font-size:12px">기업·연구실의 실제 답변이 아닌 연습용 가상 예시예요.</p>`;
    $('#ref-body [data-act="load-example"]').addEventListener("click", loadExample);
  }
  $("#ref-toggle").addEventListener("click", () => {
    const layout = $(".write-layout");
    layout.classList.toggle("ref-closed");
    $("#ref-toggle").textContent = layout.classList.contains("ref-closed") ? "펼치기" : "접기";
  });

  /* ---------------- 결과지 ---------------- */
  let resultMode = "doc";
  $$("#result-mode .seg-btn").forEach((b) => b.addEventListener("click", () => {
    resultMode = b.dataset.mode;
    $$("#result-mode .seg-btn").forEach((x) => x.classList.toggle("active", x === b));
    renderResult();
  }));

  const today = () => new Date().toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });

  function docHtml(d) {
    const { done, total } = fillStats(d);
    const dart = d.dart.filter(hasRow);
    const gaps = d.gaps.filter(hasRow);
    return `
      <div class="doc-head">
        <div>
          <div class="slide-kicker">BIO STUDY · 성과 요약 &amp; 커스텀 로드맵 결과지${d._example ? " · 가상 예시 포함" : ""}</div>
          <h1>${has(d.name) ? esc(d.name) : "이름 미작성"}의 바이오 커리어 로드맵</h1>
        </div>
        <div class="meta">
          ${has(d.study) ? esc(d.study) + "<br/>" : ""}${today()}
          <div class="fill-meter no-print" style="justify-content:flex-end;margin-top:6px">작성 ${done}/${total}<span class="fill-bar"><i style="width:${Math.round((done / total) * 100)}%"></i></span></div>
        </div>
      </div>

      <section>
        <h2><span class="n">1</span>한 학기 스터디 아카이빙</h2>
        <dl class="kv">
          <dt>관심 산업</dt><dd>${v(d.industry)}</dd>
          <dt>관심 직무</dt><dd>${v(d.job)}</dd>
          <dt>관심 연구 주제</dt><dd>${v(d.topic)}</dd>
          <dt>다룬 툴 &amp; 데이터</dt><dd>${d.tools.length ? `<div class="chips">${d.tools.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>` : EMPTY}</dd>
          <dt>인터뷰 키워드</dt><dd>${d.keywords.length ? `<div class="chips">${d.keywords.map((t) => `<span class="chip mint">#${esc(t)}</span>`).join("")}</div>` : EMPTY}</dd>
          ${has(d.quote) ? `<dt>기억에 남은 한마디</dt><dd>“${esc(d.quote)}”</dd>` : ""}
        </dl>
        <h3>DART 사업보고서 · R&amp;D 투자 분야로 본 직무 전략</h3>
        ${dart.length ? `<table class="gap"><thead><tr><th>기업·분야</th><th>R&amp;D 투자 분야</th><th class="real">연결되는 직무</th></tr></thead>
          <tbody>${dart.map((r) => `<tr><td>${v(r.company)}</td><td>${v(r.focus)}</td><td class="real">${v(r.link)}</td></tr>`).join("")}</tbody></table>` : EMPTY}
        <h3>내가 살펴본 자료</h3>
        <dl class="kv">${SOURCES.map(([k, t]) => `<dt>${t}</dt><dd>${v(d[k])}</dd>`).join("")}</dl>
        <h3>한 학기 동안 달라진 나의 관심</h3>
        <div class="flow" style="margin-top:0">
          <div class="flow-node"><div class="lbl">BEFORE</div><p>${v(d.before)}</p></div>
          <div class="flow-arrow">→</div>
          <div class="flow-node mid"><div class="lbl">EVIDENCE</div><p>${v(d.evidence)}</p></div>
          <div class="flow-arrow">→</div>
          <div class="flow-node end"><div class="lbl">AFTER</div><p>${v(d.after)}</p></div>
        </div>
      </section>

      <section>
        <h2><span class="n">2</span>사전 조사 vs 현장 탐방 Gap 분석</h2>
        ${gaps.length ? gapTable(gaps) : EMPTY}
        <h3>지금 당장 채워야 할 역량 TOP 3</h3>
        ${top3(d)}
        ${has(d.gapSummary) ? `<p class="gap-summary">${esc(d.gapSummary)}</p>` : ""}
      </section>

      <section>
        <h2><span class="n">3</span>나의 커스텀 커리어 로드맵 ${has(d.path) ? `<span class="path-badge">${esc(d.path)}</span>` : `<span class="empty-badge">탐색 방향 미선택</span>`}</h2>
        ${has(d.target) ? `<p><b>목표 분야·직무:</b> ${esc(d.target)}</p>` : ""}
        <div style="margin-top:12px">${roadmap(d)}</div>
        ${checklist(d, true)}
      </section>

      <section>
        <h2><span class="n">🎤</span>3분 발표 대본 초안</h2>
        ${scriptParts(d).map(([t, s]) => `<div class="script-part"><h4>${t}</h4><p>${esc(s)}</p></div>`).join("")}
      </section>`;
  }

  function renderResult() {
    const d = collect();
    $("#pdf-ready").classList.add("hidden");
    $("#example-warn").classList.toggle("hidden", !d._example);
    $("#result-doc").classList.toggle("hidden", resultMode !== "doc");
    $("#result-slides").classList.toggle("hidden", resultMode !== "slides");
    if (resultMode === "slides") {
      renderDeck($("#result-deck"), d, true);
      $("#result-script").innerHTML = scriptHtml(d);
      return;
    }
    $("#result-doc").innerHTML = docHtml(d);
  }

  function toText(d) {
    const T = (s) => (has(s) ? String(s).trim() : "(미작성)");
    const out = [];
    const hr = "─".repeat(40);
    out.push("Bio Study · 성과 요약 & 커스텀 로드맵 결과지");
    if (d._example) out.push("[가상 예시 포함]");
    out.push(`${T(d.name)} | ${d.study || ""} | ${today()}`);
    out.push(`관심 산업: ${T(d.industry)} | 관심 직무: ${T(d.job)} | 관심 연구 주제: ${T(d.topic)}`);
    out.push(hr, "1. 한 학기 스터디 아카이빙", hr);
    out.push(`- 다룬 툴 & 데이터: ${d.tools.length ? d.tools.join(", ") : "(미작성)"}`);
    out.push(`- 인터뷰 키워드: ${d.keywords.length ? d.keywords.map((k) => "#" + k).join(" ") : "(미작성)"}`);
    if (has(d.quote)) out.push(`- 기억에 남은 한마디: "${d.quote}"`);
    out.push("", "[DART 사업보고서 · R&D 투자 분야로 본 직무 전략]");
    const dart = d.dart.filter(hasRow);
    if (dart.length) dart.forEach((r, i) => out.push(`  ${i + 1}) ${T(r.company)} / R&D: ${T(r.focus)} → ${T(r.link)}`));
    else out.push("  (미작성)");
    out.push("", "[내가 살펴본 자료]");
    SOURCES.forEach(([k, t]) => out.push(`  - ${t}: ${T(d[k])}`));
    out.push("", "[한 학기 동안 달라진 나의 관심]", `  BEFORE: ${T(d.before)}`, `  EVIDENCE: ${T(d.evidence)}`, `  AFTER: ${T(d.after)}`);
    out.push("", hr, "2. 사전 조사 vs 현장 탐방 Gap 분석", hr);
    const gaps = d.gaps.filter(hasRow);
    if (gaps.length) gaps.forEach((g, i) => out.push(`비교 항목 ${i + 1}: ${T(g.area)}`, `  - 내 예상: ${T(g.thought)}`, `  - 현장의 요구: ${T(g.real)}`, `  - 현재 나의 경험·간극: ${T(g.now)}`));
    else out.push("(미작성)");
    out.push("", "[지금 당장 채워야 할 역량 TOP 3]");
    d.top.forEach((t, i) => out.push(`  ${i + 1}. ${T(t.t)} — 연습: ${T(t.how)}`));
    if (has(d.gapSummary)) out.push(`  한 줄 정리: ${d.gapSummary}`);
    out.push("", hr, `3. 나의 커스텀 커리어 로드맵 (탐색 방향: ${T(d.path)})`, hr);
    if (has(d.target)) out.push(`목표 분야·직무: ${d.target}`);
    STAGES.forEach((s, i) => {
      const st = d.stages[i];
      out.push("", `[${s.tag} · ${s.theme}]`);
      out.push("  취업 트랙:"); (lines(st.job).length ? lines(st.job) : ["(미작성)"]).forEach((x) => out.push(`    - ${x}`));
      out.push("  연구 트랙:"); (lines(st.lab).length ? lines(st.lab) : ["(미작성)"]).forEach((x) => out.push(`    - ${x}`));
      out.push(`  결과물: ${T(st.out)}`);
    });
    out.push("", "[당장 이번 방학에 끝낼 체크리스트]");
    d.checks.forEach((c, i) => out.push(`  [${has(c) && d.done[i] ? "✓" : " "}] ${T(c)}`));
    out.push("", hr, "3분 발표 대본 초안", hr);
    scriptParts(d).forEach(([t, s]) => out.push("", `[${t}]`, s));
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
  window.addEventListener("afterprint", () => document.body.classList.remove("print-slides"));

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
        // 슬라이드는 한 장씩 따로 그려 페이지마다 정확히 1장씩, 마지막 장은 발표 대본
        pages = [slideArchive(d), slideGap(d), slideRoadmap(d, true)]
          .map((h) => makePage(`<div class="slide-frame"><div class="slide active">${h}</div></div>`));
        pages.push(makePage(`<div class="script-card">${scriptHtml(d)}</div>`));
      } else {
        pages = [makePage(`<div class="doc">${docHtml(d)}</div>`)];
      }
      const opt = {
        margin: 24,
        filename,
        image: { type: "jpeg", quality: 0.95 },
        // iPad·iPhone은 캔버스 크기 제한이 있어 해상도를 조금 낮춘다
        html2canvas: { scale: IS_IOS ? 1.4 : 1.6, useCORS: true, backgroundColor: "#ffffff", windowWidth: 1200 },
        // A4 비율을 px 단위로 지정해 PC 화면과 같은 레이아웃(약 1040px 폭)으로 그린다
        jsPDF: { unit: "px", format: [1088, 1539], orientation: slides ? "landscape" : "portrait", hotfixes: ["px_scaling"] },
        pagebreak: { mode: ["css"], avoid: ["section > h2", ".t-card", "tr", ".top-card", ".flow", ".checkbox-box", ".dart-item", ".script-part", ".kv dd"] },
      };
      let worker = window.html2pdf().set(opt).from(pages[0]).toPdf();
      for (const el of pages.slice(1)) {
        worker = worker.get("pdf").then((pdf) => pdf.addPage()).from(el).toContainer().toCanvas().toPdf();
      }
      const blob = await worker.outputPdf("blob");
      offerPdf(blob, filename);
    } catch (err) {
      console.error(err);
      alert("PDF를 만들지 못했어요. 카카오톡 등 앱 안의 브라우저라면 Chrome·삼성 인터넷·Safari에서 다시 열어 주세요. 텍스트 다운로드도 함께 이용할 수 있어요.");
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  });

  /* ---------------- 시작 ---------------- */
  const restored = restore();
  setStep(1);
  onChange();
  if (restored) $("#save-status").textContent = "💾 이전에 이 브라우저에서 쓰던 내용을 불러왔어요.";
  renderExample();
})();
