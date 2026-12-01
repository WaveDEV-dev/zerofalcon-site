/* 제로팔콘 RP 소개 사이트 — 렌더링 & 인터랙션
   콘텐츠 수정은 content.js에서 하세요. 이 파일은 화면 구성만 담당합니다. */
(function () {
  "use strict";
  const S = window.SITE;
  const $ = (q, el = document) => el.querySelector(q);
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const br = (t) => esc(t).replace(/\n/g, "<br>");
  // 빈 줄 = 문단, "## " = 소제목
  const paras = (t) =>
    String(t).trim().split(/\n\s*\n/).map((block) => {
      const lines = block.split("\n");
      let html = "";
      if (lines[0].startsWith("## ")) { html += `<h4>${esc(lines.shift().slice(3))}</h4>`; }
      if (lines.length) html += `<p>${lines.map(esc).join("<br>")}</p>`;
      return html;
    }).join("");
  const list = (arr, cls = "") => `<ul class="${cls}">${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const head = (no, en, ko, sub = "") => `
    <header class="sec-head reveal">
      <span class="sec-head__no">${no}</span>
      <span class="sec-head__en">${en}</span>
      <h2>${ko}</h2>
      ${sub ? `<p class="sec-head__sub">${br(sub)}</p>` : ""}
    </header>`;

  /* ---------- 섹션 ---------- */
  const hero = () => `
  <section class="hero" id="top">
    <div class="hero__emblem" style="background-image:url('${S.assets.emblem}')"></div>
    <div class="hero__clock" aria-hidden="true">${clockSVG()}</div>
    <div class="hero__inner">
      <div class="hero__text">
        <p class="eyebrow">ARCHIVUM · 기록되지 않았던 이야기꾼</p>
        <h1><span class="hero__ko">${esc(S.meta.name)}</span><span class="hero__en">${esc(S.meta.nameEn)}</span></h1>
        <p class="hero__tag">〈${esc(S.meta.tagline)}〉</p>
        <p class="hero__greet">${br(S.meta.greeting)}</p>
        <div class="hero__cta">
          <a class="btn btn--solid" href="#intro">세계관 보기</a>
          <a class="btn" href="#archive">삭제된 사건</a>
          ${S.meta.links.filter((l) => l.url).map((l) => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}
        </div>
      </div>
      <figure class="hero__art"><img src="${S.assets.hero}" alt="암흑 정무관 복장의 제로팔콘"></figure>
    </div>
    <a class="hero__scroll" href="#intro" aria-label="아래로">SCROLL</a>
  </section>`;

  const intro = () => `
  <section class="sec" id="intro">
    ${head("01", "PROLOGUE", "소개")}
    <div class="intro">
      <div class="intro__text reveal">
        <blockquote class="big-quote">${br(S.intro.official)}</blockquote>
        <div class="prose">${paras(S.intro.synopsis)}</div>
        <p class="sign">${esc(S.intro.sign)}</p>
      </div>
      <figure class="intro__art reveal">
        <img src="${S.assets.intro}" alt="서재에서 책을 띄운 제로팔콘" loading="lazy">
        <figcaption>${br(S.intro.motto)}</figcaption>
      </figure>
    </div>
  </section>`;


  const design = () => {
    const d = S.design;
    return `
  <section class="sec" id="design">
    ${head("02", "CHARACTER DESIGN", "캐릭터 디자인", d.lead)}
    <div class="design">
      <div class="design__stage reveal">
        <div class="design__tabs" role="tablist">
          ${d.bodies.map((b, i) => `<button role="tab" data-body="${i}" aria-selected="${i === 0}">${esc(b.label)}</button>`).join("")}
        </div>
        <figure class="design__body">
          ${d.bodies.map((b, i) => `<img src="${b.src}" alt="${esc(b.alt)}" class="${i === 0 ? "on" : ""}" loading="lazy">`).join("")}
        </figure>
        <p class="design__note" id="bodyNote">${esc(d.bodies[0].note)}</p>
      </div>
      <div class="design__side reveal">
        <dl class="design__points">${d.points.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        <h3 class="design__faces-title">표정</h3>
        <div class="faces">
          ${d.faces.map((f) => `<figure><img src="${f.src}" alt="${esc(f.label)} 표정" loading="lazy"><figcaption>${esc(f.label)}</figcaption></figure>`).join("")}
        </div>
      </div>
    </div>
  </section>`;
  };

  const profile = () => `
  <section class="sec" id="profile">
    ${head("03", "PROFILE", "프로필")}
    <div class="profile">
      <dl class="profile__table reveal">
        ${S.profile.rows.map(([k, v, n]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}${n ? `<small>${esc(n)}</small>` : ""}</dd></div>`).join("")}
      </dl>
      <div class="profile__side reveal">
        <div class="name-card">
          <p class="name-card__en">${esc(S.meta.realNameEn)}</p>
          <p class="name-card__ko">${esc(S.meta.realName)}</p>
          <div class="name-card__parts">
            ${S.profile.nameMeaning.map((m) => `<div><b>${esc(m.word)}</b><span>${esc(m.origin)}</span><em>${esc(m.meaning)}</em></div>`).join("")}
          </div>
          <p class="name-card__sum">“${esc(S.profile.nameSummary)}”</p>
        </div>
        ${list(S.profile.trivia, "trivia")}
      </div>
    </div>
  </section>`;

  const concept = () => `
  <section class="sec" id="concept">
    ${head("04", "CONCEPT", "컨셉", S.concept.lead)}
    <div class="concept-base reveal">
      <div><span class="tag">기반</span><h3>${esc(S.concept.base.title)}</h3><p>${esc(S.concept.base.body)}</p></div>
      ${list(S.concept.base.points, "checks")}
    </div>
    <div class="cards3">
      ${S.concept.cards.map((c) => `
        <article class="card reveal">
          <h3>${esc(c.title)}</h3>
          ${list(c.lines)}
          <p class="card__quote">${esc(c.quote)}</p>
        </article>`).join("")}
    </div>
    <div class="concept-foot reveal">
      <div class="outfit">${S.concept.outfit.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}</div>
      <div class="chips">${S.concept.summary.map((x) => `<span>✔ ${esc(x)}</span>`).join("")}</div>
    </div>
  </section>`;

  const eyes = () => `
  <section class="sec sec--eyes" id="eyes">
    ${head("05", "AWAKENING", "개안", "권능을 풀 때마다 눈이 달라져요. 단계를 눌러 보세요.")}
    <div class="eyes reveal">
      <div class="eyes__visual"><img id="eyeFace" src="${S.eyes[0].face}" alt="${esc(S.eyes[0].label)} 단계 얼굴"></div>
      <div class="eyes__panel">
        <div class="eyes__tabs" role="tablist">
          ${S.eyes.map((e, i) => `<button role="tab" data-eye="${e.id}" aria-selected="${i === 0}">${esc(e.label)}</button>`).join("")}
        </div>
        <div id="eyeInfo"></div>
      </div>
    </div>
  </section>`;

  const eyeInfo = (e) => `
    <p class="eyes__mode">${esc(e.mode)}</p>
    <h3>${esc(e.name)}</h3>
    ${e.trigger ? `<p class="eyes__trigger">“${esc(e.trigger)}”</p>` : ""}
    ${e.altTrigger ? `<p class="eyes__alt">조용히 갈 때는 “${esc(e.altTrigger)}”</p>` : ""}
    <p>${esc(e.desc)}</p>
    ${list(e.points, "checks")}`;

  const power = () => {
    const c = S.combat;
    return `
  <section class="sec" id="power">
    ${head("06", "POWER", "권능과 전투", c.philosophy)}
    <div class="chips chips--rules reveal">${c.rules.map((r) => `<span>${esc(r)}</span>`).join("")}</div>
    <h3 class="sub-title reveal">시그니처 기술</h3>
    <div class="skills">
      ${c.skills.map((s) => `
      <article class="skill reveal ${s.ultimate ? "skill--ult" : ""}">
        <span class="skill__no">${s.no}</span>
        <p class="skill__en">《${esc(s.name)}》</p>
        <h4>${esc(s.ko)}${s.ultimate ? ' <em>필살기</em>' : ""}</h4>
        ${list(s.lines)}
        ${s.quote ? `<p class="skill__quote">“${esc(s.quote)}”</p>` : ""}
      </article>`).join("")}
    </div>
    <h3 class="sub-title reveal">이동과 시간</h3>
    <div class="cards2">
      ${c.abilities.map((a) => `<article class="card reveal"><h3>${esc(a.title)}</h3>${list(a.lines)}</article>`).join("")}
    </div>
    <h3 class="sub-title reveal">속성 <small>같은 권능이 상황에 따라 다르게 보이는 거예요</small></h3>
    <div class="elements">
      ${c.elements.map((e) => `<div class="element reveal ${e.main ? "element--main" : ""}"><span>${e.icon}</span><b>${esc(e.name)}</b><p>${esc(e.body)}</p></div>`).join("")}
    </div>
    <h3 class="sub-title reveal">변신 능력</h3>
    <div class="transforms reveal">
      ${c.transforms.map(([n, d]) => `<div><b>${esc(n)}</b><span>${esc(d)}</span></div>`).join("")}
    </div>
  </section>`;
  };

  const world = () => {
    const w = S.world, en = w.enemy;
    return `
  <section class="sec" id="world">
    ${head("07", "CHRONICLE OF THE DARK MAGISTRATE", "세계관", w.lead)}
    <h3 class="sub-title reveal">가족</h3>
    <div class="cards2">
      ${w.family.map((f) => `
      <article class="card person reveal">
        <span class="tag">${esc(f.role)}</span>
        <h3>${esc(f.name)}</h3>
        ${f.title ? `<p class="person__title">“${esc(f.title)}”</p>` : ""}
        ${list(f.lines)}
        <p class="card__quote">${esc(f.note)}</p>
      </article>`).join("")}
    </div>

    <h3 class="sub-title reveal">가문 · ${esc(w.house.name)}</h3>
    <article class="card card--wide reveal">
      ${list(w.house.lines)}
      <p>${esc(w.house.after)}</p>
      <p class="card__quote">${esc(w.house.note)}</p>
    </article>

    <h3 class="sub-title reveal">전쟁을 만든 세력들</h3>
    <div class="cards3">
      ${w.factions.map((f, i) => `
      <article class="card reveal">
        <span class="tag">세력 ${i + 1}</span>
        <h3>${esc(f.name)}</h3>
        <p class="person__title">“${esc(f.claim)}”</p>
        ${list(f.lines)}
      </article>`).join("")}
    </div>

    <div class="enemy reveal">
      <div class="enemy__head">
        <span class="enemy__sigil" aria-hidden="true">${crossMoonSVG()}</span>
        <div>
          <p class="enemy__en">${esc(en.nameEn)}</p>
          <h3>${esc(en.name)}</h3>
          <p class="enemy__sub">${esc(en.sub)}</p>
        </div>
      </div>
      <blockquote class="enemy__motto">“${esc(en.motto)}”</blockquote>
      <div class="enemy__grid">
        <div><h4>이념</h4>${list(en.ideology)}</div>
        <div><h4>상징</h4><p>${esc(en.symbol)}</p></div>
        <div><h4>특징</h4>${list(en.lines)}</div>
      </div>
      <div class="members">
        ${en.members.map((m) => `
        <article class="member ${m.status ? "member--dead" : ""}">
          <span class="tag tag--red">${esc(m.role)}${m.status ? ` · ${esc(m.status)}` : ""}</span>
          <h4>${esc(m.name)}</h4>
          <p class="member__title">${esc(m.title)} · ${esc(m.trait)}</p>
          ${list(m.lines)}
          <p class="card__quote">${esc(m.note)}</p>
        </article>`).join("")}
      </div>
    </div>

    <div class="rivalry reveal">
      <h3>${esc(w.rivalry.title)}</h3>
      <div class="prose">${paras(w.rivalry.body)}</div>
      <p class="card__quote">${esc(w.rivalry.note)}</p>
    </div>

    <div class="position reveal">
      <h3 class="sub-title">제로팔콘의 자리</h3>
      <div class="prose prose--center">${paras(w.position)}</div>
    </div>

    <div class="themes reveal">
      <h3 class="sub-title">이 세계의 주제</h3>
      <div class="themes__row">${w.themes.map(([a, b]) => `<div><b>${esc(a)}</b><i>≠</i><b>${esc(b)}</b></div>`).join("")}</div>
      <p class="themes__last">${esc(w.themeLast)}</p>
    </div>
  </section>`;
  };

  const extra = () => `
  <section class="sec sec--extra" id="extra">
    ${head("08", "BEHIND", "설정 뒷이야기", S.extra.length ? "2026년 7월 16일 유입 설명회에서 본인이 직접 들려준 이야기예요." : "")}
    ${S.extra.length
      ? `<div class="cards2">${S.extra.map((x) => `<article class="card reveal"><h3>${esc(x.title)}</h3><div class="prose">${paras(x.body)}</div></article>`).join("")}</div>`
      : `<div class="sealed reveal"><span class="sealed__seal">${crossMoonSVG()}</span><p class="sealed__title">준비 중</p><p>유입회에서 풀었던 설정을 정리해서 올릴 예정이에요.</p></div>`}
  </section>`;

  const archive = () => `
  <section class="sec sec--archive" id="archive">
    <div class="archive-bg" style="background-image:url('${S.assets.archive}')" aria-hidden="true"></div>
    ${head("09", "DELETED RECORDS", "삭제된 사건", "공식 역사에서는 지워진 일들이에요. 눌러서 읽어 보세요.")}
    <div class="files">
      ${S.archive.map((a, i) => `
      <button class="file reveal" data-file="${i}">
        <span class="file__code">FILE ${esc(a.code)}</span>
        <span class="file__title">〈${esc(a.title)}〉</span>
        <span class="file__sum">${esc(a.summary)}</span>
        <span class="file__open">읽기 →</span>
      </button>`).join("")}
    </div>
  </section>`;

  const chronicle = () => `
  <section class="sec" id="chronicle">
    ${head("10", "TIMELINE", "연대기")}
    <div class="eras">
      ${S.eras.map((e) => `
      <article class="era reveal">
        <p class="era__name">${esc(e.name)}</p>
        <p class="era__sub">${esc(e.sub)}</p>
        <p>${esc(e.body)}</p>
        <p class="era__quote">“${esc(e.quote)}”</p>
      </article>`).join("")}
    </div>
    <ol class="timeline">
      ${S.timeline.map((t) => `
      <li class="reveal">
        <span class="timeline__era">${esc(t.era)}</span>
        <div><h4>${esc(t.title)}</h4><p>${esc(t.body)}</p>${t.link ? `<a href="#${t.link}">삭제된 사건 보기 →</a>` : ""}</div>
      </li>`).join("")}
    </ol>
  </section>`;

  const quotes = () => `
  <section class="sec" id="quotes">
    ${head("11", "LINES", "방송 대사", "RP를 켰든 껐든 방송하다가 툭 던지는 말들이에요.")}
    <div class="oracle reveal">
      <p id="oracleText">“${esc(S.quotes[S.quotes.length - 1])}”</p>
      <button class="btn" id="oracleBtn">다른 대사</button>
    </div>
    <ol class="quotes">
      ${S.quotes.map((q, i) => `<li class="reveal"><span>${String(i + 1).padStart(2, "0")}</span>${esc(q)}</li>`).join("")}
    </ol>
  </section>`;

  const epilogue = () => `
  <section class="sec sec--epilogue" id="epilogue">
    ${head("12", "EPILOGUE", "관이 열린 뒤")}
    <div class="awaken reveal"><div class="prose prose--center">${paras(S.awakening)}</div></div>
    <div class="ending reveal">
      <p class="ending__label">이 이야기의 끝</p>
      <h3>“${esc(S.ending.concept)}”</h3>
      <div class="prose prose--center">${paras(S.ending.body)}</div>
      <div class="coffin" aria-hidden="true"></div>
      <p class="ending__outro">“${esc(S.ending.outro)}”</p>
      <p class="ending__last">${esc(S.ending.last)}</p>
    </div>
  </section>
  <footer class="footer">
    <div class="closing prose prose--center reveal">${paras(S.closing)}</div>
    <img src="${S.assets.logo}" alt="ZF 로고" class="footer__logo">
    <p class="footer__name">ZERO FALCON · ${esc(S.meta.tagline)}</p>
    <p class="footer__small">방송용 RP 설정입니다. 실제 역사와는 관계없는 평행세계 이야기예요.</p>
  </footer>`;

  /* ---------- SVG ---------- */
  function clockSVG() {
    let ticks = "";
    for (let i = 0; i < 60; i++) {
      const a = (i * 6 * Math.PI) / 180, r1 = i % 5 ? 188 : 178;
      ticks += `<line x1="${200 + Math.sin(a) * r1}" y1="${200 - Math.cos(a) * r1}" x2="${200 + Math.sin(a) * 194}" y2="${200 - Math.cos(a) * 194}"/>`;
    }
    const roman = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"]
      .map((n, i) => { const a = (i * 30 * Math.PI) / 180; return `<text x="${200 + Math.sin(a) * 160}" y="${205 - Math.cos(a) * 160}">${n}</text>`; }).join("");
    return `<svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="196"/><circle cx="200" cy="200" r="140" class="thin"/><g class="ticks">${ticks}</g><g class="roman">${roman}</g>
      <g class="hand hand--h"><line x1="200" y1="200" x2="200" y2="110"/></g><g class="hand hand--m"><line x1="200" y1="210" x2="200" y2="60"/></g><circle cx="200" cy="200" r="5" class="pin"/></svg>`;
  }
  function crossMoonSVG() {
    return `<svg viewBox="0 0 100 100"><path d="M64 18a34 34 0 1 1-38 54 30 30 0 1 0 38-54z" class="moon"/><path d="M50 6v88M26 46h48" class="cross"/><path d="M50 6l-4 10h8zM50 94l-4-10h8z" class="cross-tip"/></svg>`;
  }
  /* ---------- 렌더 ---------- */
  $("#app").innerHTML = [hero(), intro(), design(), profile(), concept(), eyes(), power(), world(), extra(), archive(), chronicle(), quotes(), epilogue()].join("");

  // 개안 탭
  const setEye = (id) => {
    const e = S.eyes.find((x) => x.id === id) || S.eyes[0];
    document.body.dataset.eye = e.id;
    $("#eyeInfo").innerHTML = eyeInfo(e);
    const img = $("#eyeFace");
    if (img && !img.src.endsWith(e.face)) { img.classList.add("swap"); setTimeout(() => { img.src = e.face; img.alt = e.label + " 단계 얼굴"; img.classList.remove("swap"); }, 180); }
    document.querySelectorAll(".eyes__tabs button").forEach((b) => b.setAttribute("aria-selected", b.dataset.eye === e.id));
  };
  setEye("off");
  $(".eyes__tabs").addEventListener("click", (ev) => { const b = ev.target.closest("button"); if (b) setEye(b.dataset.eye); });

  // 캐릭터 디자인: 기본 / 날개 전환
  $(".design__tabs").addEventListener("click", (ev) => {
    const b = ev.target.closest("button"); if (!b) return;
    const i = +b.dataset.body;
    document.querySelectorAll(".design__tabs button").forEach((x) => x.setAttribute("aria-selected", x === b));
    document.querySelectorAll(".design__body img").forEach((im, k) => im.classList.toggle("on", k === i));
    $("#bodyNote").textContent = S.design.bodies[i].note;
  });

  // 기록 모달
  const modal = $("#modal");
  const openFile = (i) => {
    const a = S.archive[i];
    $("#modalBody").innerHTML = `<p class="file__code">FILE ${esc(a.code)}</p><h2 id="modalTitle">〈${esc(a.title)}〉</h2><div class="prose">${paras(a.body)}</div>`;
    modal.hidden = false; document.body.classList.add("lock");
    $(".modal__panel").scrollTop = 0; $(".modal__close").focus();
  };
  const closeModal = () => { modal.hidden = true; document.body.classList.remove("lock"); };
  document.addEventListener("click", (ev) => {
    const f = ev.target.closest("[data-file]"); if (f) openFile(+f.dataset.file);
    if (ev.target.closest("[data-close]")) closeModal();
  });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && !modal.hidden) closeModal(); });

  // 대사 뽑기
  let lastQ = -1;
  $("#oracleBtn").addEventListener("click", () => {
    let i; do { i = Math.floor(Math.random() * S.quotes.length); } while (i === lastQ);
    lastQ = i; const t = $("#oracleText");
    t.classList.remove("flash"); void t.offsetWidth; t.textContent = `“${S.quotes[i]}”`; t.classList.add("flash");
  });

  // 내비게이션
  const nav = $("#nav"), tog = $("#navToggle"), links = $("#navLinks");
  tog.addEventListener("click", () => { const o = nav.classList.toggle("open"); tog.setAttribute("aria-expanded", o); });
  links.addEventListener("click", (ev) => { if (ev.target.tagName === "A") { nav.classList.remove("open"); tog.setAttribute("aria-expanded", false); } });
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 40), { passive: true });
  const secs = [...document.querySelectorAll("section[id]")];
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach((s) => spy.observe(s));

  // 스크롤 등장 효과
  const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => rv.observe(el));

  // 시계 바늘 (현재 시각)
  const tick = () => {
    const d = new Date(), m = d.getMinutes() + d.getSeconds() / 60, h = (d.getHours() % 12) + m / 60;
    const hm = $(".hand--m"), hh = $(".hand--h");
    if (hm) hm.style.transform = `rotate(${m * 6}deg)`;
    if (hh) hh.style.transform = `rotate(${h * 30}deg)`;
  };
  tick(); setInterval(tick, 1000);

  // 별 배경
  const cv = $("#stars"), cx = cv.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let stars = [];
  const size = () => {
    cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio;
    stars = Array.from({ length: Math.min(220, Math.floor(innerWidth / 6)) }, () => ({
      x: Math.random() * cv.width, y: Math.random() * cv.height, r: (Math.random() * 1.2 + 0.2) * devicePixelRatio, p: Math.random() * Math.PI * 2, s: 0.4 + Math.random()
    }));
  };
  const draw = (t) => {
    cx.clearRect(0, 0, cv.width, cv.height);
    for (const s of stars) {
      const a = reduce ? 0.6 : 0.35 + 0.45 * Math.sin(t / 1000 * s.s + s.p);
      cx.fillStyle = `rgba(214,196,255,${a})`; cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 7); cx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  };
  size(); addEventListener("resize", size); requestAnimationFrame(draw);
})();
