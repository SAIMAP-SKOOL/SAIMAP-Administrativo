// SAIMAP Administrativo · interfaz (vanilla JS, sin dependencias)
// El progreso se guarda en este navegador (claves adm.*), se puede exportar a un archivo y, con la cuenta SAIMAP, se sincroniza.
(function () {
  'use strict';
  const P = window.AdmEngine;
  const $app = document.getElementById('app'), $nav = document.getElementById('nav');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- iconos ----------
  const I = {
    fire: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 1.7s.7 2.6.7 4.7c0 2-1.3 3.7-3.4 3.7S7.4 8.4 7.4 6.4l.1-.9C5.4 8 4.2 11.2 4.2 14.6 4.2 19 7.7 22.5 12 22.5s7.8-3.5 7.8-7.9c0-5.3-2.5-10-6.3-12.9zM11.7 19.5c-1.6 0-2.9-1.3-2.9-2.8 0-1.5.9-2.5 2.6-2.9 1.7-.3 3.5-1.2 4.5-2.5.4 1.3.6 2.6.6 4 0 2.3-2 4.2-4.8 4.2z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2zm-7-2a2 2 0 0 1 4 0v2h-4z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 3V2H6v1H2v3a5 5 0 0 0 4.4 5A6 6 0 0 0 11 14.9V18H8v3h8v-3h-3v-3.1A6 6 0 0 0 17.6 11 5 5 0 0 0 22 6V3zM4 6V5h2v3.8A3 3 0 0 1 4 6zm16 0a3 3 0 0 1-2 2.8V5h2z"/></svg>',
    redo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="17" rx="3"/><path d="M8 2.5v4M16 2.5v4M3 10h18"/><path d="m9 15 2 2 4-4"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10.5 12 3.5l8.5 7V20a1 1 0 0 1-1 1h-5v-6h-5v6h-5a1 1 0 0 1-1-1z"/></svg>',
    shelf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="4.5" height="17" rx="1"/><rect x="9.8" y="6.5" width="4.5" height="14" rx="1"/><path d="m16.6 8.2 3.4-.9 3 12.2-3.4.9z" transform="translate(-1.6 0)"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/></svg>',
    chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
  };

  // ---------- almacenamiento ----------
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { } }
  };
  let G = Object.assign(P.blankGlobal(), LS.get('adm.g', {}));
  let CS = Object.assign(P.blankCourse(), LS.get('adm.c', {}));
  let EX = LS.get('adm.ex', []);   // historial de exámenes
  const saveG = () => { LS.set('adm.g', G); queuePush(); }, saveC = () => { LS.set('adm.c', CS); queuePush(); }, saveEX = () => { LS.set('adm.ex', EX); queuePush(); };
  const prefs = Object.assign({ theme: 'auto', motion: 'auto', vib: true, snd: false, fs: 17 }, LS.get('adm.prefs', {}));
  const savePrefs = () => LS.set('adm.prefs', prefs);

  const applyTheme = () => { if (prefs.theme === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', prefs.theme); };
  const applyMotion = () => document.documentElement.classList.toggle('still', prefs.motion === 'reduce');
  const still = () => prefs.motion === 'reduce' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  applyTheme(); applyMotion();

  // ---------- efectos: vibración, sonidos (sintetizados, sin archivos) y confeti ----------
  const FX = {
    buzz(kind) { if (!prefs.vib || !navigator.vibrate) return; try { navigator.vibrate(kind === 'ok' ? 18 : kind === 'no' ? [40, 60, 40] : [20, 40, 20, 40, 60]); } catch (e) { } },
    ac: null,
    tone(kind) {
      if (!prefs.snd) return;
      try {
        const A = FX.ac || (FX.ac = new (window.AudioContext || window.webkitAudioContext)()), t0 = A.currentTime;
        const seq = kind === 'ok' ? [[660, 0, .09], [990, .08, .14]] : kind === 'no' ? [[220, 0, .12], [175, .1, .18]] : [[523, 0, .1], [659, .1, .1], [784, .2, .1], [1047, .3, .25]];
        seq.forEach(([f, d, len]) => {
          const o = A.createOscillator(), g = A.createGain(); o.type = kind === 'no' ? 'triangle' : 'sine'; o.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t0 + d); g.gain.exponentialRampToValueAtTime(0.16, t0 + d + .015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + len);
          o.connect(g).connect(A.destination); o.start(t0 + d); o.stop(t0 + d + len + .02);
        });
      } catch (e) { }
    },
    confetti() {
      if (still()) return;
      const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
      const cols = ['#F5B81F', '#D2553C', '#7A3558', '#17875A', '#6A4FC0', '#4CC6D8'];
      box.innerHTML = Array.from({ length: 90 }, () => `<i style="left:${Math.random() * 100}%;background:${cols[Math.floor(Math.random() * cols.length)]};--dx:${Math.round((Math.random() - .5) * 160)}px;--rot:${Math.round(Math.random() * 720)}deg;animation-duration:${(1.6 + Math.random() * 1.4).toFixed(2)}s;animation-delay:${(Math.random() * .4).toFixed(2)}s"></i>`).join('');
      document.body.appendChild(box); setTimeout(() => box.remove(), 3600);
    }
  };

  // ---------- curso ----------
  const C = window.COURSE;
  const TEMAS = []; C.bloques.forEach(b => b.temas.forEach(t => TEMAS.push({ n: TEMAS.length + 1, t, b })));
  // los temas que aún no tienen lecciones escritas entran con la teoría y las preguntas del libro
  TEMAS.forEach(T => { if (!C.units.some(u => u.n === T.n)) C.units.push({ n: T.n, t: T.t, mods: C.libro.temas[T.n].mods.map(t => ({ t, tip: '' })) }); });
  C.units.sort((a, b) => a.n - b.n);
  const E = P.Engine(C);
  const unitOf = n => C.units.find(u => u.n === n);
  const SUPS = C.units.flatMap(u => (u.sup || []).map(s => Object.assign({ u: u.n, m: u.t }, s)));
  const parseQ = x => { const a = x.split('|'); return { q: a[0], a: a[1], o: [a[2], a[3], a[4]], why: a[5] || '' }; };
  const plural = (n, a, b) => n + ' ' + (n === 1 ? a : b);
  const num = x => x.toLocaleString('es-ES', { maximumFractionDigits: 2 });

  // ---------- marco ----------
  const stars = n => '<div class="stars">' + [1, 2, 3].map(i => I.star.replace('<svg', '<svg class="' + (i <= n ? 'on' : '') + '"')).join('') + '</div>';
  const BRAND = cls => `<div class="${cls}"><span class="logo" aria-hidden="true">§</span><span><span>SAIMAP <i style="font-style:normal;color:var(--brand)">Administrativo</i></span><span class="stripe" aria-hidden="true"><i></i><i></i><i></i><i></i></span></span></div>`;
  function topbar(left) {
    const s = P.liveStreak(G);
    return `<header class="top ${left ? '' : 'main'}">${left || BRAND('brand')}
      <a class="stat fire ${s ? 'lit' : ''}" href="#/progreso" aria-label="Racha: ${plural(s, 'día', 'días')}. Ver el progreso" style="text-decoration:none">${I.fire}${s}</a>
      <a class="stat xp" href="#/progreso" aria-label="${G.xp} puntos de experiencia. Ver el progreso" style="text-decoration:none">${I.bolt}${G.xp}</a>
      ${left ? `<button class="stat gear" data-sets aria-label="Ajustes">${I.gear}</button>` : `<a class="stat gear" href="#/ajustes" aria-label="Ajustes">${I.gear}</a>`}</header>`;
  }
  const setShell = m => { const c = document.body.classList; c.remove('tabs', 'read', 'focus'); c.add(m); };
  const NAV = [['home', '#/', 'Inicio', 'home'], ['temario', '#/temario', 'Temario', 'shelf'], ['exam', '#/examen', 'Examen', 'target'], ['stats', '#/progreso', 'Progreso', 'chart'], ['set', '#/ajustes', 'Ajustes', 'gear']];
  function renderNav(active) {
    const s = P.liveStreak(G);
    $nav.innerHTML = BRAND('nbrand') + NAV.map(([k, h, t, ic]) => `<a href="${h}" class="${k === 'set' ? 'nset ' : ''}${k === active ? 'on' : ''}" ${k === active ? 'aria-current="page"' : ''}>${I[ic]}<span>${t}</span></a>`).join('') +
      `<div class="nfoot"><span class="nstat ${s ? 'lit' : ''}">${I.fire}<span>Racha</span><b>${plural(s, 'día', 'días')}</b></span><span class="nstat xp">${I.bolt}<span>Experiencia</span><b>${G.xp} XP</b></span></div>`;
  }
  function sheet(html, onClose) {
    const v = document.createElement('div'); v.className = 'veil';
    const prev = document.activeElement;
    v.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" tabindex="-1">${html}</div>`;
    const close = () => { document.removeEventListener('keydown', key); v.remove(); if (prev && prev.isConnected) prev.focus(); onClose && onClose(); };
    const key = e => { if (e.key === 'Escape') close(); };
    v.addEventListener('click', e => { if (e.target === v) close(); });
    document.addEventListener('keydown', key);
    document.body.appendChild(v); v.firstChild.focus();
    return { el: v.querySelector('.sheet'), close };
  }
  const greet = () => { const h = new Date().getHours(); return h < 6 ? 'Buenas noches' : h < 14 ? 'Buenos días' : h < 21 ? 'Buenas tardes' : 'Buenas noches'; };
  const scrollTop = () => window.scrollTo(0, 0);
  const lessons = n => [1, 2, 3, 4, 5].filter(m => E.has(n, m)), doneIn = n => lessons(n).filter(m => CS.done[E.modId(n, m)]).length;

  // ---------- inicio ----------
  function weekStrip() {
    const days = new Set(G.days || []), now = new Date(), dow = (now.getDay() + 6) % 7;
    return `<div class="week">${['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d, i) => { const x = new Date(now); x.setDate(now.getDate() - dow + i); const on = days.has(P.dayStr(x)); return `<span class="d ${on ? 'on' : ''} ${i === dow ? 'today' : i > dow ? 'future' : ''}"><i>${on ? I.check : ''}</i>${d}</span>`; }).join('')}</div>`;
  }
  function blockCard(b) {
    const own = TEMAS.filter(t => t.b === b), sum = f => own.reduce((s, t) => s + f(t.n), 0), d = sum(doneIn), tot = sum(n => lessons(n).length), pct = Math.round(100 * d / tot);
    return `<a class="ccard" href="#/temario/${b.n}" style="text-decoration:none;color:inherit"><span class="cico" style="font:700 15px/1 var(--display)">${b.n}</span><div><b>${esc(b.t)}</b><small>${own.length} temas · ${d} de ${tot} lecciones hechas</small><div class="meter" role="img" aria-label="${pct} % del bloque hecho"><i style="width:${pct}%"></i></div></div>${I.chev}</a>`;
  }
  function showHome() {
    const xp = P.todayXp(G), goal = G.goal || 30, nx = E.nextUp(CS), weak = E.weakItems(CS).length, dd = CS.dr === P.dayStr();
    $app.innerHTML = topbar() + `<div class="home">
      <section class="hi"><div><h1>${greet()}</h1><p>${xp >= goal ? 'Meta de hoy conseguida.' : xp ? `Te quedan ${goal - xp} XP para la meta de hoy.` : 'Unos minutos al día bastan para avanzar.'}</p></div><span class="mascot">${folio(xp >= goal ? 'wow' : 'happy')}</span></section>
      <aside class="hside"><section class="panel tpanel" aria-label="Tu semana"><div class="goalrow"><div class="meter" role="img" aria-label="${xp} de ${goal} XP hoy"><i style="width:${Math.min(100, Math.round(100 * xp / goal))}%"></i></div><span><b>${xp}</b> de ${goal} XP hoy</span></div>${weekStrip()}</section></aside>
      <div class="hmain">
        ${nx ? `<a class="cont" href="#/t/${nx.u}/${nx.m}" style="text-decoration:none;color:inherit"><div><small>Tema ${nx.u}, ${nx.m === 5 ? 'repaso' : 'lección ' + nx.m + ' de 4'}</small><b>${esc(nx.m === 5 ? 'Repaso del tema' : E.modInfo(nx.u, nx.m).t)}</b><p>${esc(unitOf(nx.u).t)}</p></div><span class="go">${I.play}<span>${Object.keys(CS.done).length ? 'Continuar' : 'Empezar'}</span></span></a>`
        : `<a class="cont" href="#/examen" style="text-decoration:none;color:inherit"><div><small>Temas disponibles completados</small><b>Practica con un supuesto</b><p>Es el mejor momento para medirte</p></div><span class="go">${I.play}<span>Ir</span></span></a>`}
        ${E.dailyReady(CS) ? `<button class="daily ${dd ? 'done' : ''}" id="daily"><span class="dico">${I.cal}</span><div><b>${dd ? 'Repaso del día hecho' : 'Repaso del día'}</b><p>${dd ? 'Puedes repetirlo cuando quieras' : 'Hasta 20 preguntas de lo que ya has visto'}</p></div>${I.chev}</button>` : ''}
        ${weak ? `<button class="daily" id="weak"><span class="dico">${I.redo}</span><div><b>Repasar fallos</b><p>${plural(weak, 'pregunta que aún se te resiste', 'preguntas que aún se te resisten')}</p></div>${I.chev}</button>` : ''}
        <h2 class="sec">Los 45 temas<a href="#/temario">Ver todos</a></h2>
        <div class="shelf">${C.bloques.map(blockCard).join('')}</div>
        <footer class="foot"><span>Leyes consultadas en su texto vigente el ${esc(C.revisado)}.</span><span>En el examen se aplica la normativa vigente ese día.</span></footer>
      </div></div>`;
    const on = (s, f) => { const b = $app.querySelector(s); if (b) b.onclick = f; };
    on('#daily', () => startLesson(0, 0, 'daily')); on('#weak', () => startLesson(0, 0, 'weak'));
    scrollTop();
  }

  // ---------- temario: bloques, temas y lecciones ----------
  function showTemario(sel) {
    const pr = E.progress(CS), nx = E.nextUp(CS), cur = nx ? nx.u : 0, listos = TEMAS.filter(t => E.has(t.n, 1)).length;
    let html = topbar() + `<section class="chead"><h1>Temario</h1><div class="cmeta"><div class="meter" role="img" aria-label="Progreso ${pr.pct} %"><i style="width:${pr.pct}%"></i></div><span>${pr.done} de ${pr.total} lecciones disponibles</span></div>
      ${listos < 45 ? `<p class="sub">Los 45 temas tienen la teoría y un repaso con preguntas del libro y de los exámenes de 2026. Las lecciones están en ${listos} temas y se irán añadiendo.</p>` : ''}</section>`;
    for (const b of C.bloques) {
      html += `<div class="cap" id="b${b.n}" style="scroll-margin-top:60px"><b>Bloque ${b.n}</b><h2>${esc(b.t)}</h2></div>`;
      for (const T of TEMAS.filter(t => t.b === b)) {
        const n = T.n, u = unitOf(n);
        const dn = doneIn(n), all = lessons(n).length;
        html += `<details class="unit" ${n === cur ? 'open' : ''}><summary class="uhead ${dn === all ? 'alldone' : ''}"><span class="badge">${n}</span><div><h2>${esc(u.t)}</h2><small>Tema ${n}${dn === all ? ', completado' : dn ? `, ${dn} de ${all} lecciones` : all === 1 ? ', teoría y repaso' : ''}</small></div>${I.chev}</summary>`;
        for (let m = 1; m <= 5; m++) {
          const rd = !E.has(n, m), d = CS.done[E.modId(n, m)], op = E.unlocked(CS, n, m), now = nx && nx.u === n && nx.m === m, t = m <= 4 ? u.mods[m - 1].t : 'Repaso del tema';
          html += `<a href="#/t/${n}/${m}" style="text-decoration:none;color:inherit" class="node ${d ? 'done' : rd ? 'open rd' : op ? 'open' : 'shut'} ${now ? 'now' : ''}" aria-label="${esc(t)}. ${d ? 'Hecha, ' + d.s + ' de 3 estrellas' : now ? 'Siguiente lección' : op ? 'Disponible' : 'Sin empezar'}"><span class="disc">${d ? I.check : rd ? I.shelf : op ? (m === 5 ? I.trophy : I.play) : I.lock}</span><span class="nt"><b>${esc(t)}</b>${now ? '<small>Siguiente lección</small>' : rd ? '<small>Lectura</small>' : ''}</span>${d ? stars(d.s) : ''}</a>`;
        }
        html += '</details>';
      }
    }
    $app.innerHTML = html;
    const tg = sel && document.getElementById('b' + sel); if (tg) tg.scrollIntoView({ block: 'start' }); else scrollTop();
  }

  // ---------- teoría ----------
  const THEORY = {};
  // cada tema es un script (y no un JSON) para que la app también funcione abriendo index.html con doble clic
  window.TEORIA = {};
  function loadTheory(u) {
    if (!THEORY[u]) THEORY[u] = new Promise((ok, ko) => { const s = document.createElement('script'); s.src = 'teoria/u' + String(u).padStart(2, '0') + '.js'; s.onload = () => window.TEORIA[u] ? ok(window.TEORIA[u]) : ko(new Error('vacío')); s.onerror = () => { delete THEORY[u]; ko(new Error('no se pudo cargar')); }; document.head.appendChild(s); });
    return THEORY[u];
  }
  async function showTheory(u, m) {
    const unit = unitOf(u); if (!unit || m < 1 || m > 5) return go('#/temario');
    const rd = !E.has(u, m), nq = E.ITEMS.filter(i => i.u === u && i.m === 5).length, info = m <= 4 ? E.modInfo(u, m) : null, op = E.unlocked(CS, u, m), d = CS.done[E.modId(u, m)];
    $app.innerHTML = topbar(`<a class="iconbtn" href="#/temario" aria-label="Volver al temario">${I.back}</a><div class="ptitle">Tema ${u}</div>`) +
      `<article class="theory c1"><header class="thead"><small>${m <= 4 ? (rd ? 'Apartado ' : 'Lección ') + m + ' de 4' : 'Repaso'}: ${esc(unit.t)}</small>
        <h1>${esc(m <= 4 ? u + '.' + m + ' ' + info.t : 'Cierre del tema ' + u)}</h1>
        ${m === 5 ? `<p class="sub">Antes del repaso, lo que conviene fijar: un caso resuelto, las confusiones típicas, los conceptos y la clave de examen. Hay ${nq} preguntas del libro sobre este tema; cada repaso toma algunas.</p>` : ''}
        ${!op ? '<p class="sub">Aún no has hecho la lección anterior. Puedes leer y practicar esta igualmente.</p>' : ''}
        ${d ? `<p class="sub">Mejor resultado: ${d.s} de 3 estrellas. Hecha ${plural(d.n, 'vez', 'veces')}.</p>` : ''}
        <div class="ttools">${rd ? '<span></span>' : `<button class="skip" data-go>${I.play}Ir a los ejercicios</button>`}<div class="fsz" role="group" aria-label="Tamaño del texto"><button data-fs="-1" aria-label="Texto más pequeño">A−</button><button data-fs="1" aria-label="Texto más grande">A+</button></div></div></header>
        <div class="tbody" aria-busy="true" style="--tfs:${prefs.fs}px"><p class="sub">Cargando el temario…</p></div></article>
      <div class="readbar" aria-hidden="true"><i></i></div>
      <div class="tbar">${rd ? `<a class="btn" style="text-decoration:none;text-align:center" href="#/t/${u}/${m + 1}">${m === 4 ? 'Ir al repaso' : 'Siguiente apartado'}</a>` : `<button class="btn" data-go>${d ? 'Repetir la lección' : m === 5 ? 'Empezar el repaso' : 'Empezar la lección'}</button>`}</div>`;
    $app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => startLesson(u, m));
    $app.querySelector('[data-sets]').onclick = quickSets;
    scrollTop();
    const body = $app.querySelector('.tbody');
    $app.querySelectorAll('[data-fs]').forEach(b => b.onclick = () => { prefs.fs = Math.max(14.5, Math.min(21, prefs.fs + (+b.dataset.fs) * 1.5)); savePrefs(); body.style.setProperty('--tfs', prefs.fs + 'px'); });
    const tip = info && info.tip ? `<div class="tip"><b>La idea clave</b>${esc(info.tip)}</div>` : '';
    try { const T = await loadTheory(u); if (!body.isConnected) return; body.innerHTML = tip + (m <= 4 ? T.m[m - 1] : T.c); }
    catch (e) { if (!body.isConnected) return; body.innerHTML = tip + '<p class="sub">No se ha podido cargar el temario de este apartado. Comprueba la conexión y vuelve a intentarlo.</p>'; }
    body.removeAttribute('aria-busy');
    body.querySelectorAll('figure img').forEach(im => im.onclick = () => { const s = sheet(`<img class="zoom" src="${im.getAttribute('src')}" alt="${esc(im.alt)}"><button class="btn plain" data-x>Cerrar</button>`); s.el.querySelector('[data-x]').onclick = s.close; });
    glossary(body, E.ITEMS.filter(i => i.kind === 'v' && i.u === u));
  }
  // términos clave del apartado: se pueden tocar para ver su definición (sale de los «Conceptos clave» del curso)
  function glossary(body, items) {
    const norm = t => t.replace(/\s*\([^)]*\)\s*$/, '').trim();
    const terms = items.map(i => [norm(i.c), i]).filter(([t]) => t.length >= 4 && t.length <= 40).sort((a, b) => b[0].length - a[0].length);
    if (!terms.length) return;
    const used = new Set(), reEsc = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('h1,h2,h3,figcaption,th,.term,button,a,.blk.claves,.obj') || !n.parentElement.closest('p,li,td') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const [t, it] of terms) {
      if (used.has(t.toLowerCase())) continue;
      const re = new RegExp('(^|[^\\p{L}\\p{N}])(' + reEsc(t) + ')(?=$|[^\\p{L}\\p{N}])', 'iu');
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i], mm = re.exec(n.data); if (!mm) continue;
        const start = mm.index + mm[1].length, after = n.splitText(start), rest = after.splitText(mm[2].length);
        const b = document.createElement('button'); b.className = 'term'; b.type = 'button'; b.textContent = after.data; b.dataset.k = it.k;
        b.setAttribute('aria-label', after.data + ': ver definición');
        after.replaceWith(b); nodes.splice(i, 1, n, rest); used.add(t.toLowerCase()); break;
      }
    }
    body.addEventListener('click', e => {
      const b = e.target.closest('.term'); if (!b) return;
      const it = items.find(x => x.k === b.dataset.k); if (!it) return;
      const sh = sheet(`<div class="gloss"><b>${esc(it.c)}</b>${esc(it.d)}</div><button class="btn plain" data-x>Cerrar</button>`); sh.el.querySelector('[data-x]').onclick = sh.close;
    });
  }
  // barra de progreso de lectura en la teoría
  window.addEventListener('scroll', () => {
    const bar = document.querySelector('.readbar i'); if (!bar) return;
    const h = document.documentElement.scrollHeight - innerHeight; bar.style.width = (h > 0 ? Math.min(100, 100 * scrollY / h) : 0) + '%';
  }, { passive: true });

  // ---------- lección ----------
  let L = null;   // lección en curso
  const typeOfItem = i => i.kind === 'seq' || i.kind === 'cls' ? i.kind : E.typeFor(i, CS);
  function startLesson(u, m, mode, items) {
    const S = CS, ex = mode === 'redo' ? P.shuffle(items).map(i => E.build(i, typeOfItem(i), true)) : mode === 'daily' ? E.genDaily(S) : mode === 'weak' ? E.genWeak(S) : E.gen(S, u, m);
    if (!ex.length) return;
    setShell('focus');
    L = { u, m, mode, E, S, queue: ex.slice(), total: ex.length, done: 0, ok: 0, retried: new Set(), start: Date.now(), combo: 0, miss: [], xp0: P.todayXp(G) };
    renderEx();
  }
  function quitLesson() {
    const sh = sheet(`<h2>¿Salir de la lección?</h2><p class="sub">La lección no contará como hecha. Tus aciertos y fallos sí quedan guardados para los repasos.</p><button class="btn warn" data-q>Salir</button><button class="btn plain" data-s>Seguir</button>`);
    sh.el.querySelector('[data-q]').onclick = () => { sh.close(); L = null; saveC(); route(); };
    sh.el.querySelector('[data-s]').onclick = sh.close;
  }
  const KIND = { match: 'Empareja', cd: '¿Qué significa?', dc: '¿Qué concepto es?', type: 'Escribe el concepto', gap: 'Completa la frase', tf: 'Verdadero o falso', q: 'Elige la respuesta', inc: 'Elige la INCORRECTA', seq: 'Ordena', cls: 'Clasifica' };
  function renderEx() {
    const ex = L.queue[0];
    if (!ex) return showResult();
    const pct = Math.round(100 * L.done / (L.total + L.retried.size));
    $app.innerHTML = `<div class="lesson"><div class="lbar"><button class="x" data-quit aria-label="Salir">${I.x}</button><div class="meter" role="progressbar" aria-label="Progreso de la lección" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div></div>
      <div class="stage"><div class="kind">${KIND[ex.type]}${ex.item && ex.item.of ? `<span class="rv">Examen de 2026: ${esc(ex.item.of.toLowerCase())}</span>` : ex.review ? '<span class="rv">Repaso</span>' : ''}</div><div id="body"></div></div>
      <div class="checkbar" id="bar" role="status" aria-live="polite"><button class="btn" id="chk" disabled>Comprobar</button></div></div>`;
    $app.querySelector('[data-quit]').onclick = quitLesson;
    const body = $app.querySelector('#body'), chk = $app.querySelector('#chk');
    const R = RENDER[ex.type](ex, body, chk);
    chk.onclick = () => { if (!chk.disabled) { const res = R.check(); feedback(ex, res); } };
    scrollTop();
  }
  function options(ex, body, chk, labels) {
    const keys = 'ABCD';
    body.insertAdjacentHTML('beforeend', `<div class="choice">${ex.options.map((o, i) => `<button class="opt" data-i="${i}"><span class="k">${keys[i]}</span><span>${esc(labels ? labels(o) : o)}</span></button>`).join('')}</div>`);
    let sel = -1;
    const btns = body.querySelectorAll('.opt');
    btns.forEach(b => b.onclick = () => { if (b.disabled) return; sel = +b.dataset.i; btns.forEach(x => x.classList.toggle('sel', x === b)); chk.disabled = false; });
    return {
      check() {
        const ok = ex.options[sel] === ex.answer;
        btns.forEach(b => { b.disabled = true; const o = ex.options[+b.dataset.i]; if (o === ex.answer) b.classList.add('right'); else if (+b.dataset.i === sel) b.classList.add('wrong'); b.classList.remove('sel'); });
        return { ok };
      }
    };
  }
  const RENDER = {
    cd(ex, body, chk) { body.innerHTML = `<p class="prompt">${esc(ex.prompt)}</p>`; return options(ex, body, chk); },
    dc(ex, body, chk) { body.innerHTML = `<p class="prompt def">${esc(ex.prompt)}</p>`; return options(ex, body, chk); },
    gap(ex, body, chk) {
      const [a, b] = ex.item.q.split('___');
      body.innerHTML = `<p class="prompt def">${esc(a)}<span class="gapw" id="gw">&nbsp;</span>${esc(b || '')}</p>`;
      const r = options(ex, body, chk), gw = body.querySelector('#gw');
      body.querySelectorAll('.opt').forEach(btn => btn.addEventListener('click', () => { gw.textContent = ex.options[+btn.dataset.i]; }));
      return r;
    },
    q(ex, body, chk) { body.innerHTML = `<p class="prompt def">${esc(ex.item.q)}</p>`; return options(ex, body, chk); },
    inc(ex, body, chk) { body.innerHTML = `<p class="prompt def">${esc(ex.item.q.replace(/[\s,;:.]*(¿\s*cu[aá]l es (la )?incorrecta\s*\??|se[ñn]ala la incorrecta\.?)\s*$/i, '').replace(/[,;:]\s*$/, ''))}, ¿qué afirmación es <u>incorrecta</u>?</p><p class="sub">Tres opciones son correctas. Marca la que no lo es.</p>`; return options(ex, body, chk); },
    tf(ex, body, chk) {
      body.innerHTML = `<p class="prompt stmt">${esc(ex.item.q)}</p><div class="tfrow"><button class="opt" data-v="V">Verdadero</button><button class="opt" data-v="F">Falso</button><button class="opt ns" data-v="?">No lo sé</button></div>`;
      let sel = null; const btns = body.querySelectorAll('.opt');
      btns.forEach(b => b.onclick = () => { if (b.disabled) return; sel = b.dataset.v; btns.forEach(x => x.classList.toggle('sel', x === b)); chk.disabled = false; });
      return { check() { const ok = sel === ex.answer; btns.forEach(b => { b.disabled = true; b.classList.remove('sel'); if (b.dataset.v === ex.answer) b.classList.add('right'); else if (b.dataset.v === sel) b.classList.add('wrong'); }); return { ok, unsure: sel === '?' }; } };
    },
    type(ex, body, chk) {
      body.innerHTML = `<p class="prompt def">${esc(ex.prompt)}</p><input class="typein" id="ti" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escribe el concepto" aria-label="Tu respuesta"><p class="small">Empieza por «${esc(ex.answer.slice(0, 1))}» · ${ex.answer.split(/\s+/).length} ${ex.answer.split(/\s+/).length === 1 ? 'palabra' : 'palabras'}</p>`;
      const ti = body.querySelector('#ti'); ti.focus();
      ti.oninput = () => { chk.disabled = !ti.value.trim(); };
      ti.onkeydown = e => { if (e.key === 'Enter' && ti.value.trim()) chk.click(); };
      return { check() { ti.disabled = true; const r = P.checkType(ex, ti.value); return { ok: r !== 'no', accent: r === 'accent' }; } };
    },
    match(ex, body, chk) {
      const items = ex.items, cs = P.shuffle(items), ds = P.shuffle(items);
      body.innerHTML = `<div class="match"><p class="sub">Toca un concepto y luego su definición.</p><div class="mchips">${cs.map(i => `<button class="mchip" data-k="${i.k}">${esc(i.c)}</button>`).join('')}</div><div class="mdefs">${ds.map(i => `<button class="mdef" data-k="${i.k}">${esc(i.d)}</button>`).join('')}</div></div>`;
      let a = null, b = null, errors = 0, left = items.length; const miss = new Set();
      const tryPair = () => {
        if (!a || !b) return;
        const ea = body.querySelector(`.mchip[data-k="${a}"]`), eb = body.querySelector(`.mdef[data-k="${b}"]`);
        if (a === b) { ea.classList.add('gone'); eb.classList.add('gone'); ea.disabled = eb.disabled = true; left--; P.record(L.S, a, !miss.has(a)); }
        else { errors++; miss.add(a); [ea, eb].forEach(x => { x.classList.add('bad'); setTimeout(() => x.classList.remove('bad'), 450); }); }
        ea.classList.remove('sel'); eb.classList.remove('sel'); a = b = null;
        if (!left) { chk.disabled = false; chk.textContent = 'Continuar'; }
      };
      body.querySelectorAll('.mchip').forEach(x => x.onclick = () => { if (x.disabled) return; body.querySelectorAll('.mchip').forEach(y => y.classList.toggle('sel', y === x)); a = x.dataset.k; tryPair(); });
      body.querySelectorAll('.mdef').forEach(x => x.onclick = () => { if (x.disabled) return; body.querySelectorAll('.mdef').forEach(y => y.classList.toggle('sel', y === x)); b = x.dataset.k; tryPair(); });
      return { check() { return { ok: errors === 0, recorded: true, silent: true }; } };
    },
    seq(ex, body, chk) {
      body.innerHTML = `<p class="prompt">${esc(ex.item.q)}</p><p class="sub">Toca los pasos en el orden correcto. Toca uno colocado para quitarlo.</p><div class="slots" id="sl"><p class="empty">Aquí irá tu secuencia</p></div><div class="bank">${ex.bank.map((s, i) => `<button class="step" data-i="${i}">${esc(s)}</button>`).join('')}</div>`;
      const chosen = [], sl = body.querySelector('#sl');
      const draw = () => {
        sl.innerHTML = chosen.length ? chosen.map((i, n) => `<button class="step" data-c="${n}"><i>${n + 1}</i>${esc(ex.bank[i])}</button>`).join('') : '<p class="empty">Aquí irá tu secuencia</p>';
        body.querySelectorAll('.bank .step').forEach(b => b.classList.toggle('used', chosen.includes(+b.dataset.i)));
        sl.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (sl.dataset.lock) return; chosen.splice(+b.dataset.c, 1); draw(); });
        chk.disabled = chosen.length !== ex.bank.length;
      };
      body.querySelectorAll('.bank .step').forEach(b => b.onclick = () => { if (sl.dataset.lock || chosen.includes(+b.dataset.i)) return; chosen.push(+b.dataset.i); draw(); });
      return { check() { sl.dataset.lock = 1; const got = chosen.map(i => ex.bank[i]), ok = P.checkSeq(ex, got); sl.querySelectorAll('.step').forEach((b, n) => b.classList.add(got[n] === ex.answer[n] ? 'right' : 'wrong')); return { ok }; } };
    },
    cls(ex, body, chk) {
      body.innerHTML = `<p class="prompt">${esc(ex.item.q)}</p><p class="sub">¿A qué categoría pertenece cada elemento?</p><div id="cur"></div><div class="cats">${ex.cats.map((c, i) => `<button class="cat" data-i="${i}"><b>${esc(c)}</b></button>`).join('')}</div>`;
      let n = 0, errors = 0; const cur = body.querySelector('#cur'), cats = body.querySelectorAll('.cat');
      const show = () => { cur.innerHTML = n < ex.cards.length ? `<div class="card1">${esc(ex.cards[n].t)}</div><p class="small" style="text-align:center;margin-top:8px">${n + 1} de ${ex.cards.length}</p>` : `<p class="sub" style="text-align:center">¡Todo clasificado!</p>`; };
      show();
      cats.forEach(b => b.onclick = () => {
        if (n >= ex.cards.length) return;
        const card = ex.cards[n], right = ex.cats.indexOf(card.cat), okk = +b.dataset.i === right;
        if (!okk) { errors++; b.classList.add('flash'); setTimeout(() => b.classList.remove('flash'), 400); }
        cats[right].insertAdjacentHTML('beforeend', `<span class="${okk ? '' : 'bad'}">${esc(card.t)}</span>`);
        n++; show(); if (n >= ex.cards.length) chk.disabled = false;
      });
      return { check() { return { ok: errors === 0, errors }; } };
    }
  };
  function feedback(ex, res) {
    const bar = $app.querySelector('#bar');
    if (!res.recorded && ex.item) P.record(L.S, ex.item.k, res.ok);
    if (res.ok) L.ok++;
    L.done++;
    if (!res.ok && ex.item && !L.miss.some(x => x.item.k === ex.item.k)) L.miss.push({ item: ex.item, type: ex.type, answer: ex.answer });
    L.combo = res.ok ? L.combo + 1 : 0;
    if (!res.silent) { FX.buzz(res.ok ? 'ok' : 'no'); FX.tone(res.ok ? 'ok' : 'no'); }
    if ([3, 5, 8, 12, 16].includes(L.combo)) showCombo(L.combo);
    // un fallo vuelve una vez al final de la lección
    if (!res.ok && ex.type !== 'match' && !ex.retry) { const again = L.E.build(ex.item, ex.type === 'cd' || ex.type === 'dc' || ex.type === 'type' ? 'cd' : ex.type, true); again.retry = true; L.retried.add(again); L.queue.push(again); }
    L.queue.shift();
    if (res.silent) { saveC(); return renderEx(); }
    let detail = '';
    const it = ex.item;
    if (ex.type === 'cd' || ex.type === 'dc' || ex.type === 'type') detail = `<b>${esc(it.c)}</b>: ${esc(it.d)}`;
    else if (ex.type === 'gap') detail = res.ok ? '' : `${esc(it.q.replace('___', '«' + it.a + '»'))}`;
    else if (ex.type === 'tf') detail = (it.a ? 'Es <b>verdadera</b>.' : 'Es <b>falsa</b>. ') + (it.why ? ' ' + esc(it.why) : '');
    else if (ex.type === 'q' || ex.type === 'inc') detail = (res.ok ? '' : `${ex.type === 'inc' ? 'La incorrecta era' : 'Respuesta'}: <b>${esc(it.a)}</b>. `) + esc(it.why);
    else if (ex.type === 'seq') detail = res.ok ? '' : 'Orden correcto: ' + it.steps.map((s, i) => `${i + 1}. ${esc(s)}`).join(' · ');
    else if (ex.type === 'cls') detail = res.ok ? '' : `${res.errors} ${res.errors === 1 ? 'elemento mal colocado' : 'elementos mal colocados'}; están marcados en rojo en su categoría correcta.`;
    const title = res.ok ? (res.accent ? '¡Bien! Ojo con las tildes' : ['¡Correcto!', '¡Muy bien!', '¡Exacto!', '¡Eso es!'][Math.floor(Math.random() * 4)]) : res.unsure ? 'Sin problema: así se aprende' : 'No exactamente';
    bar.className = 'checkbar ' + (res.ok ? 'ok' : 'no');
    bar.innerHTML = `<div class="fb">${window.folio ? `<span class="fm">${folio(res.ok ? (L.combo >= 3 ? 'wow' : 'happy') : res.unsure ? 'calm' : 'sad', true)}</span>` : `<span class="fi">${res.ok ? I.check : I.x}</span>`}<div><h3>${title}</h3>${detail ? `<p>${detail}</p>` : ''}${!res.ok && ex.type === 'type' ? `<p>Respuesta: <b>${esc(ex.answer)}</b></p>` : ''}</div></div><button class="btn ${res.ok ? 'good' : 'warn'}" id="next">Continuar</button>`;
    const nb = bar.querySelector('#next'); nb.focus();
    nb.onclick = () => { saveC(); renderEx(); };
  }
  function showCombo(n) {
    document.querySelectorAll('.combo').forEach(x => x.remove());
    const c = document.createElement('div'); c.className = 'combo'; c.setAttribute('aria-hidden', 'true');
    c.innerHTML = (window.folio ? folio('wow', true) : '') + `¡${n} seguidas!`;
    document.body.appendChild(c); setTimeout(() => c.remove(), 1500);
  }
  // una línea por fallo, para el resumen final
  function missLine(x) {
    const it = x.item;
    if (it.kind === 'v') return `<b>${esc(it.c)}</b>: ${esc(it.d)}`;
    if (it.kind === 'g') return esc(it.q.replace('___', '«' + it.a + '»'));
    if (it.kind === 'tf') return `${esc(it.q)}<small>Es ${it.a ? 'verdadera' : 'falsa'}.${it.why ? ' ' + esc(it.why) : ''}</small>`;
    if (it.kind === 'q' || it.kind === 'inc') return `${esc(it.q)}<small>${it.kind === 'inc' ? 'La incorrecta' : 'Respuesta'}: <b>${it.fix ? 'abcd'[it.fix.indexOf(it.a)] + ') ' : ''}${esc(it.a)}</b>${it.why ? '. ' + esc(it.why) : ''}</small>`;
    if (it.kind === 'seq') return `${esc(it.q)}<small>${it.steps.map((t, i) => (i + 1) + '. ' + esc(t)).join(' · ')}</small>`;
    return esc(it.q || '');
  }
  function showResult() {
    const acc = L.done ? L.ok / L.done : 1, id = L.mode ? null : E.modId(L.u, L.m), r = P.finish(G, CS, id, acc, L.mode === 'daily');
    logDay(); saveC(); saveG();
    const goalNow = L.xp0 < G.goal && P.todayXp(G) >= G.goal;
    if (r.stars === 3 || L.m === 5 || goalNow) { FX.confetti(); FX.buzz('win'); FX.tone('win'); }
    const miss = L.miss.slice(), mins = Math.max(1, Math.round((Date.now() - L.start) / 60000));
    const title = L.mode === 'daily' ? 'Repaso del día completado' : L.mode ? 'Fallos repasados' : L.m === 5 ? 'Tema ' + L.u + ' completado' : 'Lección completada';
    $app.innerHTML = `<div class="lesson"><div class="result">
      <div class="mascot big fly">${folio(acc >= 0.9 ? 'wow' : acc >= 0.7 ? 'happy' : 'calm')}</div>
      <div class="bigstars">${[1, 2, 3].map(i => I.star.replace('<svg', `<svg class="${i <= r.stars ? 'on' : ''}"`)).join('')}</div>
      <h1>${title}</h1><p class="sub">${acc >= 0.9 ? 'Lo dominas.' : 'Lo que ha fallado volverá en los repasos.'}</p>
      <div class="kpis"><div class="kpi"><b>+${r.gain}</b><small>XP</small></div><div class="kpi"><b>${Math.round(acc * 100)} %</b><small>aciertos</small></div><div class="kpi"><b>${mins}′</b><small>minutos</small></div></div>
      <div class="kpis" style="grid-template-columns:1fr 1fr"><div class="kpi"><b>${P.liveStreak(G)}</b><small>${P.liveStreak(G) === 1 ? 'día de racha' : 'días de racha'}</small></div><div class="kpi"><b>${P.todayXp(G)} / ${G.goal}</b><small>${goalNow ? 'Meta conseguida' : 'XP de hoy'}</small></div></div>
      ${miss.length ? `<div class="recap"><h2>Para repasar (${miss.length})</h2>${miss.slice(0, 6).map(x => `<div class="it">${missLine(x)}</div>`).join('')}${miss.length > 6 ? `<p class="small">y ${miss.length - 6} más</p>` : ''}</div><button class="btn plain" id="redo">Repasar ${miss.length === 1 ? 'este fallo' : 'estos ' + miss.length + ' fallos'}</button>` : ''}
      <button class="btn" id="cont">Continuar</button></div></div>`;
    const mode = L.mode; L = null;
    const rb = $app.querySelector('#redo'); if (rb) rb.onclick = () => startLesson(0, 0, 'redo', miss.map(x => x.item));
    $app.querySelector('#cont').onclick = () => go(mode ? '#/' : '#/temario');
    scrollTop();
  }
  function logDay() { G.hist = G.hist || {}; G.hist[P.dayStr()] = P.todayXp(G); }

  // ---------- examen: test, supuesto y simulacro. Acierto +1, error −1/3, en blanco 0 ----------
  const POOL = E.ITEMS.filter(i => i.kind === 'q' || i.kind === 'inc');
  const blk = i => TEMAS[i.u - 1].b.n;
  const incQ = i => i.kind === 'inc' ? i.q + '. Señala la opción INCORRECTA.' : i.q;
  const qOf = i => ({ k: i.k, q: incQ(i), a: i.a, o: i.fix || P.shuffle([i.a].concat(i.o)), why: (i.of ? `Pregunta oficial de 2026 (${i.of.toLowerCase()}). ` : '') + i.why, sec: 'test' });
  const SIM = C.libro.sim, simQ = (L, sec) => L.map(x => ({ q: x.q, a: x.o[0], o: P.shuffle(x.o), why: `Tema ${x.u}. ${x.why}`, sec }));
  const supQ = s => s.q.map(parseQ).map(i => ({ q: i.q, a: i.a, o: P.shuffle([i.a].concat(i.o)), why: i.why, sec: 'sup' }));
  const score = (qs, ans) => { let ok = 0, ko = 0; qs.forEach(([x, i]) => { if (ans[i] == null) return; if (x.o[ans[i]] === x.a) ok++; else ko++; }); const n = qs.length; return { ok, ko, bl: n - ok - ko, n, net: ok - ko / 3, nota: Math.max(0, 50 * (ok - ko / 3) / n) }; };
  const NORM = POOL.filter(i => blk(i) !== 'VI'), INFO = POOL.filter(i => blk(i) === 'VI');
  const OFI = POOL.filter(i => i.of);
  // una pregunta por tema antes de repetir, como en el examen real
  const porTemas = (L, n) => { const g = {}; P.shuffle(L).forEach(i => (g[i.u] = g[i.u] || []).push(i)); const out = []; while (out.length < n && Object.values(g).some(x => x.length)) for (const k of P.shuffle(Object.keys(g))) if (g[k].length && out.length < n) out.push(g[k].pop()); return out; };
  let X = null, tick = 0;
  function showExamHome() {
    const saved = LS.get('adm.x', null);
    $app.innerHTML = topbar() + `<section class="pagehead"><h1>Examen</h1><p>Como en la prueba real: cuatro opciones, cada error resta un tercio de acierto y las respuestas en blanco no restan.</p></section>
      <div style="display:flex;flex-direction:column;gap:12px;margin-top:14px">
      ${saved ? `<section class="excard"><h2>Tienes un examen a medias</h2><p>${esc(saved.t)}</p><div class="two"><button class="btn" id="res">Continuar</button><button class="btn plain" id="drop">Descartar</button></div></section>` : ''}
      <section class="excard"><h2>Test rápido</h2><p>20 preguntas al azar de los 45 temas, con 20 minutos.</p><button class="btn" id="quick" ${POOL.length < 20 ? 'disabled' : ''}>Empezar el test</button></section>
      <section class="excard"><h2>Preguntas oficiales de 2026</h2><p>20 de las ${OFI.length} de mayo y julio que recoge el libro, con 20 minutos.</p><button class="btn" id="ofi">Empezar</button></section>
      <section class="excard"><h2>Simulacro completo</h2><p>70 preguntas de test y un supuesto de 20, en 100 minutos. Cambia cada vez.</p><button class="btn" id="full">Empezar el simulacro</button></section>
      <section class="excard"><h2>Simulacro del libro</h2><p>El del segundo volumen, con sus 90 preguntas. Mejor cuando hayas visto todos los temas.</p><button class="btn plain" id="sim">Empezar este simulacro</button></section>
      ${SUPS.length ? `<h2 class="sec">Supuestos prácticos</h2><p class="sub">Un caso con 20 preguntas y 40 minutos cada uno.</p><div class="shelf">${SUPS.map((s, i) => { const r = EX.filter(r => r.t === 'Supuesto: ' + s.t).pop(); return `<button class="ccard" data-s="${i}"><div><b>${esc(s.t)}</b><small>Tema ${s.u}: ${esc(s.m)}</small></div><span class="pct">${r ? num(r.nota) + ' / 50' : 'Empezar'}</span></button>`; }).join('')}</div>` : ''}
      ${EX.length ? `<h2 class="sec">Tus últimos resultados</h2><div class="shelf">${EX.slice(-6).reverse().map(r => `<div class="ccard"><div><b>${esc(r.t)}</b><small>${new Date(r.d).toLocaleDateString('es-ES')}: ${r.ok} aciertos, ${r.ko} errores, ${r.bl} en blanco</small></div><span class="pct">${num(r.nota)} / 50</span></div>`).join('')}</div>` : ''}</div>`;
    const on = (s, f) => { const b = $app.querySelector(s); if (b) b.onclick = f; };
    on('#res', () => { X = saved; X.end = Date.now() + X.left; renderExam(); });
    on('#drop', () => { LS.del('adm.x'); showExamHome(); });
    on('#quick', () => begin('Test rápido', 20, null, P.shuffle(POOL).slice(0, 20).map(qOf)));
    on('#ofi', () => begin('Preguntas oficiales de 2026', 20, null, porTemas(OFI, 20).map(qOf)));
    on('#sim', () => begin('Simulacro del libro', 100, SIM.x, simQ(SIM.test, 'test').concat(simQ(SIM.sup, 'sup'))));
    on('#full', () => { const s = P.shuffle(SUPS)[0]; begin('Simulacro completo', 100, s.x, porTemas(NORM, 40).concat(porTemas(INFO, 30)).map(qOf).concat(supQ(s))); });
    $app.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const s = SUPS[+b.dataset.s]; begin('Supuesto: ' + s.t, 40, s.x, supQ(s)); });
    scrollTop();
  }
  function begin(t, min, cs, qs) { X = { t, cs, qs, ans: qs.map(() => null), left: min * 60000, end: Date.now() + min * 60000 }; saveX(); renderExam(); }
  const saveX = () => { if (X) { X.left = Math.max(0, X.end - Date.now()); LS.set('adm.x', X); } };
  function renderExam() {
    setShell('focus');
    const first = X.qs.findIndex(q => q.sec === 'sup');
    $app.innerHTML = `<div class="exam"><div class="exbar"><button class="iconbtn" data-quit aria-label="Salir del examen" style="margin:0">${I.x}</button><span id="cnt"></span><span class="time" role="timer" id="tm"></span></div><h1>${esc(X.t)}</h1>
      ${X.qs.map((q, i) => (i === first ? `<h2>Supuesto práctico</h2><div class="case">${X.cs.map(p => `<p>${esc(p)}</p>`).join('')}</div>` : '') +
        `<section class="exq" id="q${i}"><p id="t${i}"><span>${i + 1}.</span> ${esc(q.q)}</p><div class="choice" role="group" aria-labelledby="t${i}">${q.o.map((o, j) => `<button class="opt ${X.ans[i] === j ? 'sel' : ''}" aria-pressed="${X.ans[i] === j}" data-q="${i}" data-o="${j}"><span class="k">${'ABCD'[j]}</span><span>${esc(o)}</span></button>`).join('')}</div></section>`).join('')}
      <p class="sub">Para dejar una pregunta en blanco, vuelve a tocar la opción marcada.</p><button class="btn" id="end">Terminar y corregir</button></div>`;
    const cnt = () => { $app.querySelector('#cnt').textContent = `${X.ans.filter(a => a != null).length} de ${X.qs.length} contestadas`; }; cnt();
    $app.querySelectorAll('[data-q]').forEach(b => b.onclick = () => {
      const i = +b.dataset.q, j = +b.dataset.o; X.ans[i] = X.ans[i] === j ? null : j;
      b.parentNode.querySelectorAll('.opt').forEach(o => { const s = X.ans[i] === +o.dataset.o; o.classList.toggle('sel', s); o.setAttribute('aria-pressed', s); });
      cnt(); saveX();
    });
    $app.querySelector('[data-quit]').onclick = () => { saveX(); stopExam(); go('#/examen'); };
    $app.querySelector('#end').onclick = () => {
      const bl = X.ans.filter(a => a == null).length; if (!bl) return grade();
      const s = sheet(`<h2>¿Corregir ya?</h2><p class="sub">Tienes ${plural(bl, 'pregunta', 'preguntas')} en blanco. No restan.</p><button class="btn" data-y>Corregir</button><button class="btn plain" data-n>Seguir contestando</button>`);
      s.el.querySelector('[data-y]').onclick = () => { s.close(); grade(); }; s.el.querySelector('[data-n]').onclick = s.close;
    };
    const tm = $app.querySelector('#tm'), upd = () => {
      if (!X) return; const r = Math.max(0, X.end - Date.now()), s = Math.ceil(r / 1000);
      tm.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); tm.classList.toggle('low', s <= 300);
      if (s % 10 === 0) saveX(); if (!r) grade(true);
    };
    clearInterval(tick); tick = setInterval(upd, 1000); upd(); scrollTop();
  }
  function stopExam() { clearInterval(tick); X = null; }
  function grade(late) {
    const Y = X; stopExam(); LS.del('adm.x'); document.querySelectorAll('.veil').forEach(v => v.remove());
    const idx = Y.qs.map((q, i) => [q, i]), parts = [['Test', idx.filter(([q]) => q.sec === 'test')], ['Supuesto', idx.filter(([q]) => q.sec === 'sup')]].filter(([, a]) => a.length).map(([t, a]) => [t, score(a, Y.ans)]);
    const tot = score(idx, Y.ans);
    idx.forEach(([q, i]) => { if (q.k && Y.ans[i] != null) P.record(CS, q.k, q.o[Y.ans[i]] === q.a); });
    P.finish(G, CS, null, tot.ok / tot.n, false); logDay(); saveC(); saveG();
    const nota = parts.reduce((s, [, r]) => s + r.nota, 0) / parts.length;
    EX = EX.concat({ t: Y.t, d: Date.now(), ok: tot.ok, ko: tot.ko, bl: tot.bl, nota: Math.round(nota * 100) / 100 }).slice(-60); saveEX();
    $app.innerHTML = `<div class="exam"><h1>${late ? 'Se acabó el tiempo' : 'Resultado'}</h1><p class="sub">${esc(Y.t)}</p>
      ${parts.map(([t, r]) => `${parts.length > 1 ? `<h2>${t}</h2>` : ''}<div class="score"><div class="kpi"><b>${num(r.nota)}</b><small>sobre 50</small></div><div class="kpi"><b>${r.ok}</b><small>aciertos</small></div><div class="kpi"><b>${r.ko}</b><small>errores</small></div><div class="kpi"><b>${r.bl}</b><small>en blanco</small></div></div>
      <p class="sub">Puntos netos: ${r.ok} − ${r.ko} ÷ 3 = ${num(r.net)} de ${r.n}. ${r.nota >= 25 ? 'Superas la mitad de la escala.' : 'Por debajo de 25, la mitad de la escala.'}</p>`).join('')}
      <p class="small">Nota orientativa, con escala lineal. En la prueba oficial, la comisión fija la puntuación necesaria para llegar a 25.</p>
      <h2>Corrección</h2>${Y.cs ? `<details class="case"><summary>Ver el enunciado del supuesto</summary>${Y.cs.map(p => `<p style="margin-top:10px">${esc(p)}</p>`).join('')}</details>` : ''}
      ${Y.qs.map((q, i) => `<section class="exq"><p><span>${i + 1}.</span> ${esc(q.q)}</p><div class="choice">${q.o.map((o, j) => { const r = o === q.a, w = Y.ans[i] === j && !r; return `<div class="opt ${r ? 'right' : w ? 'wrong' : ''}"><span class="k">${'ABCD'[j]}</span><span>${esc(o)}${w ? ' <small>(tu respuesta)</small>' : r ? ` <small>(${Y.ans[i] === j ? 'acertada' : 'correcta'})</small>` : ''}</span></div>`; }).join('')}</div>${Y.ans[i] == null ? '<p class="why">La dejaste en blanco.</p>' : ''}<p class="why">${esc(q.why)}</p></section>`).join('')}
      <button class="btn" id="ok">Volver a exámenes</button></div>`;
    $app.querySelector('#ok').onclick = () => go('#/examen'); scrollTop();
  }

  // ---------- progreso ----------
  function showStats() {
    const days = new Set(G.days || []), hist = G.hist || {}, goal = G.goal || 30, W = 18; let best = 0, run = 0, prev = null, cells = '';
    for (const d of [...days].sort()) { const t = new Date(d + 'T12:00'); run = prev && (t - prev) / 864e5 < 1.5 ? run + 1 : 1; best = Math.max(best, run); prev = t; }
    const now = new Date(), start = new Date(now); start.setDate(now.getDate() - (now.getDay() + 6) % 7 - 7 * (W - 1));
    for (let i = 0; i < W * 7; i++) { const d = new Date(start); d.setDate(start.getDate() + i); const k = P.dayStr(d), x = hist[k] || 0; cells += d > now ? '<i style="visibility:hidden"></i>' : `<i class="${x >= goal ? 'l3' : x >= goal / 2 ? 'l2' : x ? 'l1' : ''} ${k === P.dayStr() ? 't' : ''}" title="${k}: ${x} XP"></i>`; }
    let ok = 0, ko = 0; for (const v of Object.values(CS.it)) { ok += v[0] || 0; ko += v[1] || 0; }
    const weak = E.weakItems(CS).sort((a, b) => CS.it[b.k][1] - CS.it[a.k][1]).slice(0, 8);
    $app.innerHTML = topbar() + `<section class="stats"><h1>Progreso</h1>
      <div class="kgrid"><div class="kpi"><b>${P.liveStreak(G)}</b><small>días de racha</small></div><div class="kpi"><b>${best}</b><small>mejor racha</small></div><div class="kpi"><b>${ok + ko ? Math.round(100 * ok / (ok + ko)) + ' %' : '–'}</b><small>aciertos</small></div><div class="kpi"><b>${Object.keys(CS.done).length}</b><small>lecciones hechas</small></div></div>
      <h2>Actividad de las últimas ${W} semanas</h2><div class="heat" role="img" aria-label="${days.size} días con actividad">${cells}</div>
      <h2>Lo que más te cuesta</h2><div class="weak">${weak.length ? weak.map(i => `<div><b>${esc(i.kind === 'v' ? i.c : i.q.replace('___', '…'))}</b><small>Tema ${i.u}, lección ${i.m}</small></div>`).join('') : '<p class="sub">Aquí aparecerán las preguntas que más falles.</p>'}</div>
      <a class="btn plain" href="#/ajustes" style="margin-top:26px">Ajustes y copia de seguridad</a></section>`;
    scrollTop();
  }

  // ---------- ajustes ----------
  const setVal = k => k === 'goal' ? G.goal : k === 'fs' ? [15.5, 17, 20].reduce((a, b) => Math.abs(b - prefs.fs) < Math.abs(a - prefs.fs) ? b : a) : prefs[k];
  const setRow = (k, label, opts) => `<div class="setrow"><span id="set-${k}">${label}</span><div class="seg" role="group" aria-labelledby="set-${k}">${opts.map(([v, t]) => `<button data-set="${k}" data-v="${v}">${t}</button>`).join('')}</div></div>`;
  const themeRow = () => setRow('theme', 'Aspecto', [['light', 'Claro'], ['dark', 'Oscuro'], ['auto', 'Automático']]);
  const fsRow = () => setRow('fs', 'Letra', [[15.5, 'Pequeña'], [17, 'Normal'], [20, 'Grande']]);
  function bindSets(root) {
    const all = [...root.querySelectorAll('[data-set]')];
    const paint = () => all.forEach(b => { const on = String(setVal(b.dataset.set)) === b.dataset.v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    all.forEach(b => b.onclick = () => {
      const k = b.dataset.set, v = b.dataset.v;
      if (k === 'goal') { G.goal = +v; G.t = Date.now(); saveG(); } else { prefs[k] = k === 'fs' ? +v : v === 'true' ? true : v === 'false' ? false : v; savePrefs(); applyTheme(); applyMotion(); }
      if (k === 'fs') { const t = $app.querySelector('.tbody'); if (t) t.style.setProperty('--tfs', prefs.fs + 'px'); }
      if (k === 'snd') FX.tone('ok');
      if (k === 'vib') FX.buzz('ok');
      paint();
    });
    paint();
  }
  // dentro de una lección se abre como ventana, para no perder el punto de lectura
  function quickSets() {
    const s = sheet(`<h2>Ajustes</h2>${themeRow()}${fsRow()}<button class="btn" data-x style="margin-top:18px">Listo</button>`);
    bindSets(s.el); s.el.querySelector('[data-x]').onclick = s.close;
  }
  function showSettings() {
    $app.innerHTML = topbar() + `<section class="stats"><h1>Ajustes</h1>
      <h2>Cuenta</h2><div class="acct"></div>
      <h2>Pantalla</h2>${themeRow()}<p class="sub sethint">«Automático» usa el modo claro u oscuro de tu dispositivo.</p>
      ${fsRow()}
      ${setRow('motion', 'Animaciones', [['auto', 'Sí'], ['reduce', 'Reducidas']])}
      <h2>Estudio</h2>
      ${setRow('goal', 'Meta diaria', [[15, '15 XP'], [30, '30 XP'], [60, '60 XP']])}
      ${setRow('snd', 'Sonidos', [[true, 'Sí'], [false, 'No']])}
      ${navigator.vibrate && navigator.maxTouchPoints ? setRow('vib', 'Vibración', [[true, 'Sí'], [false, 'No']]) : ''}
      <h2>Copia de seguridad</h2><p class="sub">Guarda tu progreso en un archivo, con cuenta o sin ella. Sirve para no perderlo o para pasarlo a otro dispositivo.</p>
      <div class="two"><button class="btn plain" id="exp">Guardar copia</button><button class="btn plain" id="imp">Recuperar copia</button></div><input type="file" id="file" accept="application/json,.json" hidden><p class="msg" id="msg" role="status"></p></section>`;
    bindSets($app); acctBox = $app.querySelector('.acct'); paintAcct(acctBox);
    $app.querySelector('#exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'saimap-administrativo', g: G, c: CS, ex: EX })], { type: 'application/json' })); a.download = 'progreso-administrativo-' + P.dayStr() + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
    const f = $app.querySelector('#file'), msg = $app.querySelector('#msg'); $app.querySelector('#imp').onclick = () => f.click();
    f.onchange = async () => {
      try { const j = JSON.parse(await f.files[0].text()); if (j.app !== 'saimap-administrativo') throw 0; G = P.mergeGlobal(G, j.g); CS = P.mergeCourse(CS, j.c); EX = mergeEx(EX, j.ex); saveG(); saveC(); saveEX(); renderNav('set'); showSettings(); $app.querySelector('#msg').textContent = 'Copia recuperada.'; }
      catch (e) { msg.textContent = 'Ese archivo no es una copia de esta app.'; }
    };
    scrollTop();
  }

  // ---------- cuenta SAIMAP (Firebase, la misma que Psicología y Lingo) y progreso sincronizado ----------
  // Un solo documento, users/<uid>/courses/adm, con el progreso en texto JSON: { v, g, c, ex }.
  // Sin sesión, sin conexión o abierta desde un archivo, la app funciona igual y guarda solo en este navegador.
  const Cloud = { on: false, ready: false, uid: null, name: '', email: '', photo: '', err: '', auth: null, doc: null };
  let pushTimer = 0, dirty = false, formMsg = '', acctBox = null;
  const mergeEx = (a, b) => { const seen = new Set(a.map(x => x.d)); return a.concat((Array.isArray(b) ? b : []).filter(x => x && !seen.has(x.d))).sort((x, y) => x.d - y.d).slice(-60); };
  const packed = () => ({ v: 1, g: JSON.stringify(G), c: JSON.stringify(CS), ex: JSON.stringify(EX) });
  function absorb(d) {
    if (!d) return;
    const p = k => { try { return JSON.parse(d[k]); } catch (e) { return null; } };
    G = P.mergeGlobal(G, p('g')); CS = P.mergeCourse(CS, p('c')); EX = mergeEx(EX, p('ex'));
    LS.set('adm.g', G); LS.set('adm.c', CS); LS.set('adm.ex', EX);
  }
  function queuePush() { if (!Cloud.doc) return; dirty = true; clearTimeout(pushTimer); pushTimer = setTimeout(() => flush(), 1200); }
  // Lee lo que haya en la cuenta, lo une con lo de este dispositivo y lo guarda: así dos dispositivos no se pisan.
  async function flush() {
    clearTimeout(pushTimer); const doc = Cloud.doc; if (!doc || !dirty) return true;
    dirty = false;
    try {
      await Cloud.fs.runTransaction(async t => { const s = await t.get(doc); if (Cloud.doc !== doc) return; if (s.exists) absorb(s.data()); t.set(doc, packed()); });
      if (Cloud.err) { Cloud.err = ''; refreshAcct(); }
      return true;
    } catch (e) { dirty = true; Cloud.err = 'No se ha podido guardar en tu cuenta. Tu progreso sigue en este dispositivo y se reintentará.'; refreshAcct(); return false; }
  }
  function clearLocal() {
    ['adm.g', 'adm.c', 'adm.ex', 'adm.x', 'adm.uid'].forEach(k => LS.del(k));
    G = P.blankGlobal(); CS = P.blankCourse(); EX = [];
  }
  const repaint = () => { if (!L && !X && !document.querySelector('.veil') && !/^#\/t\//.test(location.hash)) route(); };
  async function initCloud() {
    const cfg = window.SAIMAP_FIREBASE, off = () => { Cloud.ready = true; refreshAcct(); };
    if (!cfg || !/^https?:$/.test(location.protocol)) return off();
    const load = f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-' + f + '-compat.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
    try {
      await load('app'); await Promise.all([load('auth'), load('firestore')]);
      firebase.initializeApp(cfg); Cloud.auth = firebase.auth(); Cloud.fs = firebase.firestore(); Cloud.auth.languageCode = 'es'; Cloud.on = true;
      Cloud.auth.getRedirectResult().catch(e => { formMsg = authMsg(e); refreshAcct(); });
      Cloud.auth.onAuthStateChanged(async u => {
        if (u) {
          const prev = LS.get('adm.uid', null); if (prev && prev !== u.uid) { stopExam(); clearLocal(); }   // el progreso guardado era de otra cuenta
          LS.set('adm.uid', u.uid);
          Object.assign(Cloud, { uid: u.uid, name: u.displayName || '', email: u.email || '', photo: u.photoURL || '', doc: Cloud.fs.collection('users').doc(u.uid).collection('courses').doc('adm') });
          const before = JSON.stringify(packed()); dirty = true; await flush();
          Cloud.ready = true; refreshAcct(); if (before !== JSON.stringify(packed()) || prev !== u.uid) repaint();
        } else { Object.assign(Cloud, { uid: null, doc: null, name: '', email: '', photo: '', err: '', ready: true }); refreshAcct(); }
      });
    } catch (e) { Cloud.on = false; off(); }
  }
  const authMsg = e => ({ 'auth/popup-closed-by-user': 'Has cerrado la ventana de Google antes de terminar.', 'auth/cancelled-popup-request': '', 'auth/network-request-failed': 'No hay conexión. Inténtalo de nuevo.', 'auth/too-many-requests': 'Demasiados intentos. Espera un poco y vuelve a probar.', 'auth/account-exists-with-different-credential': 'Ese correo ya tiene cuenta SAIMAP con contraseña. Inicia sesión en SAIMAP Psicología y vuelve aquí: entrarás con la misma cuenta.' }[e && e.code] ?? 'No se ha podido iniciar sesión. Inténtalo de nuevo.');
  function google() {
    const p = new firebase.auth.GoogleAuthProvider(); formMsg = '';
    Cloud.auth.signInWithPopup(p).catch(e => { if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) return Cloud.auth.signInWithRedirect(p); formMsg = authMsg(e); refreshAcct(); });
  }
  async function signOut() {
    dirty = true;
    if (!await flush()) { Cloud.err = 'No hay conexión con tu cuenta. Cierra la sesión cuando vuelva, para no perder lo último que has hecho.'; return refreshAcct(); }
    await Cloud.auth.signOut(); clearLocal(); formMsg = ''; route();
  }
  function refreshAcct() { if (acctBox && document.body.contains(acctBox)) paintAcct(acctBox); }
  function paintAcct(box) {
    const WEB = 'https://saimap-skool.github.io/SAIMAP-Administrativo/#/ajustes', PSI = 'https://saimap-skool.github.io/SAIMAP-Psicologia/';
    if (!Cloud.on) { box.innerHTML = !Cloud.ready ? '<p class="small">Conectando…</p>' : location.protocol === 'file:' ? `<p class="small">Para entrar con tu cuenta de Google, abre la app en la web: <a href="${WEB}">SAIMAP Administrativo</a>.</p>` : '<p class="small">Sin conexión con las cuentas. Tu progreso se guarda en este dispositivo.</p>'; return; }
    if (!Cloud.ready) { box.innerHTML = '<p class="small">Cargando tu progreso…</p>'; return; }
    const legal = `<p class="small">Es la misma cuenta que en SAIMAP Psicología y SAIMAP Lingo. <a href="${PSI}privacidad.html">Privacidad</a> · <a href="${PSI}borrar-cuenta.html">Borrar la cuenta</a></p>`;
    box.innerHTML = Cloud.uid
      ? `<div class="who"><span class="av">${Cloud.photo ? `<img alt="" src="${esc(Cloud.photo)}" referrerpolicy="no-referrer">` : esc((Cloud.name || Cloud.email || '?')[0].toUpperCase())}</span><div><b>${esc(Cloud.name || Cloud.email)}</b><small>${Cloud.name && Cloud.email ? esc(Cloud.email) : 'Cuenta SAIMAP'}</small></div></div>
        <p class="${Cloud.err ? 'msg err' : 'small'}" role="status">${Cloud.err ? esc(Cloud.err) : 'Tu progreso se guarda en tu cuenta.'}</p><button class="btn plain" data-a="out">Cerrar sesión</button>${legal}`
      : `<p class="small">Entra para guardar tu progreso y seguir en cualquier dispositivo. Es opcional.</p>
        <button class="btn gbtn" data-a="in"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.6a4.8 4.8 0 0 1-2.1 3.1v2.6h3.4c2-1.8 3.1-4.500 3.100-7.600z"/><path fill="#34A853" d="M12 22c2.800 0 5.200-.9 6.900-2.500l-3.400-2.600c-.9.6-2.100 1-3.500 1-2.700 0-5-1.800-5.800-4.300H2.700v2.700A10.300 10.300 0 0 0 12 22z"/><path fill="#FBBC05" d="M6.200 13.600a6 6 0 0 1 0-3.900V7H2.700a10.200 10.200 0 0 0 0 9.300z"/><path fill="#EA4335" d="M12 5.900c1.500 0 2.900.5 4 1.600l3-3A10.200 10.200 0 0 0 2.700 7l3.500 2.700C7 7.300 9.300 5.900 12 5.900z"/></svg>Continuar con Google</button>
        ${formMsg ? `<p class="msg err" role="status">${esc(formMsg)}</p>` : ''}${legal}`;
    box.onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'in') google(); else { b.disabled = true; signOut(); } };
  }

  // ---------- rutas ----------
  const go = h => { if (location.hash === h || (h === '#/' && !location.hash)) route(); else location.hash = h; };
  function route() {
    if (L) L = null;
    if (X) { saveX(); stopExam(); }
    document.querySelectorAll('.veil').forEach(v => v.remove());
    const h = location.hash || '#/', m = h.match(/^#\/t\/(\d+)\/(\d)$/), t = h.match(/^#\/temario(?:\/([IV]+))?$/);
    const tab = (k, fn) => { setShell('tabs'); renderNav(k); fn(); };
    if (m) { setShell('read'); renderNav('temario'); showTheory(+m[1], +m[2]); }
    else if (t) tab('temario', () => showTemario(t[1]));
    else if (h === '#/examen') tab('exam', showExamHome);
    else if (h === '#/progreso') tab('stats', showStats);
    else if (h === '#/ajustes') tab('set', showSettings);
    else tab('home', showHome);
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('pagehide', saveX);
  window.addEventListener('online', () => { if (dirty) flush(); });
  route();
  initCloud();
})();
