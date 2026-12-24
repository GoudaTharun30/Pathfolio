import React, { useEffect, useRef } from 'react';
import { escapeHtml } from '../utils/escapeHtml';

function buildStops(roadmap, completedSet, topicMap) {
  const stops = [];
  let firstUncompletedFound = false;
  let topicNumber = 0;

  stops.push({
    index: 0,
    type: 'start',
    title: 'Start Journey',
    subtitle: roadmap.title || 'Engineering Fundamentals'
  });

  (roadmap.levels || []).forEach((lvl, lvlIdx) => {
    const topics = lvl.topics || [];
    const collected = topics.filter(t => completedSet.has(t.id)).length;
    stops.push({
      index: stops.length,
      type: 'chapter',
      chapterNum: Number(lvl.level) || (lvlIdx + 1),
      title: lvl.title || `Chapter ${lvlIdx + 1}`,
      collected,
      total: topics.length
    });

    topics.forEach(top => {
      topicNumber++;
      const isCompleted = completedSet.has(top.id);
      let isCurrent = false;
      if (!isCompleted && !firstUncompletedFound) {
        isCurrent = true;
        firstUncompletedFound = true;
      }
      const missingPrereqs = (top.prerequisites || []).filter(pid => !completedSet.has(pid));
      const firstMissing = missingPrereqs.length
        ? (topicMap.get(missingPrereqs[0])?.title || missingPrereqs[0])
        : null;

      stops.push({
        index: stops.length,
        type: 'topic',
        topicNumber,
        topic: top,
        isCompleted,
        isCurrent,
        firstMissingPrereq: !isCompleted ? firstMissing : null
      });
    });
  });

  stops.push({
    index: stops.length,
    type: 'project',
    title: 'Project Base Camp',
    subtitle: '2 Easy • 2 Medium • 1 Hard Portfolio Project',
    slug: roadmap.slug
  });

  stops.push({
    index: stops.length,
    type: 'interview',
    title: 'Interview Checkpoint',
    subtitle: 'Core Technical Questions & Study Resources'
  });

  stops.push({
    index: stops.length,
    type: 'summit',
    title: 'Career Ready',
    subtitle: roadmap.title || 'Software Engineer'
  });

  return stops;
}

function renderStopHTML(s) {
  const tilt = ((s.index % 3) - 1) * 1.1;
  const staggerMs = (s.index % 6) * 35;
  const classes = ['ct-stop'];
  if (s.type === 'chapter') classes.push('is-chapter');
  if (s.type === 'topic') {
    if (s.isCompleted) classes.push('is-completed');
    if (s.isCurrent) classes.push('is-current');
    if (s.firstMissingPrereq) classes.push('is-prereq-pending');
  }

  let pinHtml = '<i class="fa-solid fa-circle" style="font-size:0.45rem;"></i>';
  if (s.type === 'start') {
    pinHtml = '<i class="fa-solid fa-flag"></i>';
  } else if (s.type === 'chapter') {
    pinHtml = `<span class="ct-paper-only">${s.chapterNum}</span><i class="fa-solid fa-layer-group ct-flight-only"></i>`;
  } else if (s.type === 'topic' && s.isCompleted) {
    pinHtml = '<i class="fa-solid fa-check"></i>';
  } else if (s.type === 'topic' && s.isCurrent) {
    pinHtml = `<i class="fa-solid fa-location-dot ct-paper-only"></i><span class="ct-flight-only">${s.topicNumber}</span>`;
  } else if (s.type === 'topic') {
    pinHtml = `<span class="ct-flight-only">${s.topicNumber}</span><i class="fa-solid fa-circle ct-paper-only" style="font-size:0.45rem;"></i>`;
  } else if (s.type === 'project') {
    pinHtml = '<i class="fa-solid fa-rocket"></i>';
  } else if (s.type === 'interview') {
    pinHtml = '<i class="fa-solid fa-user-tie"></i>';
  } else if (s.type === 'summit') {
    pinHtml = '<i class="fa-solid fa-trophy"></i>';
  }

  let noteHtml = '';
  if (s.type === 'start') {
    noteHtml = `
      <div class="ct-note ct-note-start" style="--ct-tilt:${tilt}deg; --ct-stagger:${staggerMs}ms;">
        <div style="font-size:1.35rem; color:var(--trail-accent);"><i class="fa-solid fa-flag-checkered"></i></div>
        <div class="ct-note-title">${escapeHtml(s.title)}</div>
        <div style="font-size:0.78rem; color:var(--trail-muted);">${escapeHtml(s.subtitle)}</div>
      </div>
    `;
  } else if (s.type === 'chapter') {
    const pct = s.total > 0 ? Math.round((s.collected / s.total) * 100) : 0;
    const r = 15;
    const circ = 2 * Math.PI * r;
    const offset = circ - (pct / 100) * circ;
    noteHtml = `
      <div class="ct-note ct-note-chapter" style="--ct-tilt:${tilt}deg; --ct-stagger:${staggerMs}ms;">
        <div class="ct-tape ct-paper-only" aria-hidden="true"></div>
        <div class="ct-chapter-header-row">
          <div>
            <div class="ct-chapter-label">Chapter ${s.chapterNum}</div>
            <div class="ct-note-title">${escapeHtml(s.title)}</div>
            <div class="ct-chapter-progress">
              <i class="fa-solid fa-star ct-paper-only" style="color:var(--trail-warn);"></i> ${s.collected} of ${s.total} skills collected
            </div>
          </div>
          <div class="fp-progress-ring ct-flight-only" aria-hidden="true">
            <svg viewBox="0 0 38 38">
              <circle cx="19" cy="19" r="${r}" fill="none" stroke="var(--trail-line)" stroke-width="3.5" />
              <circle cx="19" cy="19" r="${r}" fill="none" stroke="var(--trail-accent)" stroke-width="3.5"
                      stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" />
            </svg>
            <span class="fp-progress-ring-text">${s.collected}/${s.total}</span>
          </div>
        </div>
      </div>
    `;
  } else if (s.type === 'topic') {
    const t = s.topic;
    const isEssential = t.importance === 'essential';
    noteHtml = `
      <button type="button"
              class="ct-note ${isEssential ? 'is-essential-card' : ''}"
              style="--ct-tilt:${tilt}deg; --ct-stagger:${staggerMs}ms;"
              data-ct-topic-id="${escapeHtml(t.id)}"
              aria-label="Open topic ${escapeHtml(t.title)}">
        ${s.isCompleted ? '<span class="ct-done-stamp ct-paper-only">DONE</span>' : ''}
        <div class="ct-note-top">
          <span class="ct-chip ${isEssential ? 'is-essential' : ''}">${escapeHtml(t.importance || 'core')}</span>
          <span class="ct-hours">
            ${s.isCompleted ? '<span class="fp-check-badge ct-flight-only"><i class="fa-solid fa-circle-check"></i> Done · </span>' : ''}
            <i class="fa-regular fa-clock"></i> ~${Number(t.estimatedHours) || 4}h
          </span>
        </div>
        <div class="ct-note-title">${escapeHtml(t.title)}</div>
        ${s.firstMissingPrereq ? `
          <div class="ct-prereq-warn" title="Recommended after: ${escapeHtml(s.firstMissingPrereq)}">
            <i class="fa-solid fa-link"></i> After: ${escapeHtml(s.firstMissingPrereq)}
          </div>
        ` : ''}
        <div class="ct-note-footer">
          <span>${escapeHtml(t.difficulty || 'beginner')}</span>
          <span class="ct-open-cta">Open <i class="fa-solid fa-arrow-right"></i></span>
        </div>
      </button>
    `;
  } else if (s.type === 'project') {
    noteHtml = `
      <button type="button"
              class="ct-note ct-note-project"
              style="--ct-tilt:${tilt}deg; --ct-stagger:${staggerMs}ms;"
              data-ct-project-slug="${escapeHtml(s.slug)}">
        <div class="ct-note-top">
          <span class="ct-chip">Milestone</span>
          <span class="ct-hours"><i class="fa-solid fa-diagram-project"></i></span>
        </div>
        <div class="ct-note-title">${escapeHtml(s.title)}</div>
        <div style="font-size:0.76rem; color:var(--trail-muted);">${escapeHtml(s.subtitle)}</div>
        <div class="ct-note-footer">
          <span>Portfolio</span>
          <span class="ct-open-cta">Open <i class="fa-solid fa-arrow-right"></i></span>
        </div>
      </button>
    `;
  } else if (s.type === 'interview') {
    noteHtml = `
      <button type="button"
              class="ct-note ct-note-interview"
              style="--ct-tilt:${tilt}deg; --ct-stagger:${staggerMs}ms;"
              data-ct-interview="true">
        <div class="ct-note-top">
          <span class="ct-chip">Checkpoint</span>
          <span class="ct-hours"><i class="fa-solid fa-clipboard-question"></i></span>
        </div>
        <div class="ct-note-title">${escapeHtml(s.title)}</div>
        <div style="font-size:0.76rem; color:var(--trail-muted);">${escapeHtml(s.subtitle)}</div>
        <div class="ct-note-footer">
          <span>Prep</span>
          <span class="ct-open-cta">Open <i class="fa-solid fa-arrow-right"></i></span>
        </div>
      </button>
    `;
  } else if (s.type === 'summit') {
    noteHtml = `
      <div class="ct-note ct-note-summit" style="--ct-tilt:0deg; --ct-stagger:${staggerMs}ms;">
        <div class="ct-summit-icon-wrap">
          <span class="fp-summit-rays ct-flight-only" aria-hidden="true"></span>
          <i class="fa-solid fa-trophy" style="font-size:1.45rem; color:var(--trail-done); position:relative; z-index:1;"></i>
        </div>
        <div class="ct-note-title">★ ${escapeHtml(s.title)} ★</div>
        <div style="font-size:0.76rem; color:var(--trail-muted);">${escapeHtml(s.subtitle)}</div>
        <button type="button" class="ct-btn ct-btn-accent ct-summit-btn" data-ct-resume="true">
          <i class="fa-solid fa-file-invoice"></i> Build Resume
        </button>
      </div>
    `;
  }

  return `
    <div class="${classes.join(' ')}"
         data-stop-index="${s.index}"
         data-type="${s.type}"
         data-pos="${s.pos}"
         style="left:${s.x}px; top:${s.y}px;">
      <div class="ct-pin">
        ${s.isCurrent ? '<span class="ct-pin-ring" aria-hidden="true"></span>' : ''}
        ${pinHtml}
      </div>
      ${s.isCurrent ? '<div class="ct-here-flag"><span class="fp-pulse-dot ct-flight-only" aria-hidden="true"></span>You are here</div>' : ''}
      <div class="ct-string" aria-hidden="true"></div>
      <div class="ct-note-anchor">
        <div class="ct-note-sway">
          ${noteHtml}
        </div>
      </div>
    </div>
  `;
}

export default function CareerTrail({
  roadmap,
  completedSet,
  topicMap,
  scrollLeftRef,
  onOpenTopic,
  onOpenInterview,
  onNavigateProjects,
  onNavigateResume
}) {
  const rootRef = useRef(null);
  const viewportRef = useRef(null);
  const stageRef = useRef(null);
  const roadSvgRef = useRef(null);
  const stopsLayerRef = useRef(null);
  const planeRef = useRef(null);
  const cloudsRef = useRef(null);
  const mountainsRef = useRef(null);
  const glow1Ref = useRef(null);
  const glow2Ref = useRef(null);
  const starsRef = useRef(null);
  const confettiRef = useRef(null);
  const minimapRef = useRef(null);
  const minimapSvgRef = useRef(null);
  const minimapWinRef = useRef(null);

  const callbacksRef = useRef({ onOpenTopic, onOpenInterview, onNavigateProjects, onNavigateResume });
  useEffect(() => {
    callbacksRef.current = { onOpenTopic, onOpenInterview, onNavigateProjects, onNavigateResume };
  }, [onOpenTopic, onOpenInterview, onNavigateProjects, onNavigateResume]);

  const stops = buildStops(roadmap, completedSet, topicMap);
  const chapters = stops.filter(s => s.type === 'chapter');

  useEffect(() => {
    const root = rootRef.current;
    const viewport = viewportRef.current;
    const stage = stageRef.current;
    const roadSvg = roadSvgRef.current;
    const stopsLayer = stopsLayerRef.current;
    const planeEl = planeRef.current;
    const cloudsEl = cloudsRef.current;
    const mountainsEl = mountainsRef.current;
    const glow1El = glow1Ref.current;
    const glow2El = glow2Ref.current;
    const starsEl = starsRef.current;
    const confettiLayer = confettiRef.current;
    const minimap = minimapRef.current;
    const minimapSvg = minimapSvgRef.current;
    const minimapWin = minimapWinRef.current;

    if (!root || !viewport || !stage || !roadSvg || !stopsLayer || !planeEl) return undefined;

    const currentStops = buildStops(roadmap, completedSet, topicMap);
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const state = {
      root, viewport, stage, roadSvg, stopsLayer, planeEl,
      cloudsEl, mountainsEl, glow1El, glow2El, starsEl,
      confettiLayer, minimap, minimapSvg, minimapWin,
      stops: currentStops,
      reducedMotion,
      rafId: null,
      observer: null,
      resizeObserver: null,
      cleanups: [],
      samples: [],
      totalRoadLen: 0,
      completedArcLen: 0,
      planeX: 0,
      planeTargetX: 0,
      facing: 1,
      lastScrollLeft: 0,
      lastFrameTime: 0,
      swayDeg: 0,
      confettiFired: false,
      justDragged: false,
      swayEls: [],
      roadAccentPaperEl: null,
      roadAccentFpEl: null,
      stepX: 265,
      stageHeight: 640,
      roadStartX: 0,
      roadEndX: 0
    };

    const sampleAtX = (x) => {
      const samples = state.samples;
      if (!samples.length) return { x: 0, y: 320, angle: 0, len: 0 };
      const firstX = samples[0].x;
      const idx = Math.max(0, Math.min(samples.length - 1, Math.round((x - firstX) / 6)));
      return samples[idx];
    };

    const applyVisuals = () => {
      const scrollLeft = viewport.scrollLeft;
      if (scrollLeftRef) scrollLeftRef.current = scrollLeft;
      const sample = sampleAtX(state.planeX);

      planeEl.style.transform =
        `translate3d(${sample.x.toFixed(1)}px, ${sample.y.toFixed(1)}px, 0) rotate(${sample.angle.toFixed(3)}rad) scaleX(${state.facing})`;

      const dashOffset = Math.max(0, state.totalRoadLen - sample.len).toFixed(1);
      if (state.roadAccentPaperEl) state.roadAccentPaperEl.style.strokeDashoffset = dashOffset;
      if (state.roadAccentFpEl) state.roadAccentFpEl.style.strokeDashoffset = dashOffset;

      if (cloudsEl) cloudsEl.style.transform = `translate3d(${(-scrollLeft * 0.14).toFixed(1)}px, 0, 0)`;
      if (mountainsEl) mountainsEl.style.transform = `translate3d(${(-scrollLeft * 0.34).toFixed(1)}px, 0, 0)`;
      if (glow1El) glow1El.style.transform = `translate3d(${(-scrollLeft * 0.08).toFixed(1)}px, 0, 0)`;
      if (glow2El) glow2El.style.transform = `translate3d(${(-scrollLeft * 0.16).toFixed(1)}px, 0, 0)`;
      if (starsEl) starsEl.style.transform = `translate3d(${(-scrollLeft * 0.24).toFixed(1)}px, 0, 0)`;

      if (!state.reducedMotion) {
        const swayStr = Math.abs(state.swayDeg) < 0.04 ? '' : `rotate(${state.swayDeg.toFixed(2)}deg)`;
        for (let i = 0; i < state.swayEls.length; i++) {
          state.swayEls[i].style.transform = swayStr;
        }
      }

      if (minimap && minimapWin) {
        const mmW = minimap.clientWidth;
        const totalW = Math.max(1, viewport.scrollWidth);
        const visW = viewport.clientWidth;
        const winW = Math.max(26, (visW / totalW) * mmW);
        const maxWinX = Math.max(0, mmW - winW);
        const maxScroll = Math.max(1, totalW - visW);
        const winX = (scrollLeft / maxScroll) * maxWinX;
        minimapWin.style.width = `${winW.toFixed(1)}px`;
        minimapWin.style.transform = `translate3d(${winX.toFixed(1)}px, 0, 0)`;
      }

      const viewCenter = scrollLeft + viewport.clientWidth * 0.45;
      let activeCh = null;
      for (let i = 0; i < state.stops.length; i++) {
        if (state.stops[i].type === 'chapter' && state.stops[i].x <= viewCenter) {
          activeCh = state.stops[i].index;
        }
      }
      root.querySelectorAll('[data-ct-jump-stop]').forEach(btn => {
        btn.classList.toggle('is-active', Number(btn.getAttribute('data-ct-jump-stop')) === activeCh);
      });
    };

    const startLoop = () => {
      if (state.rafId) return;
      state.lastFrameTime = performance.now();
      const tick = (now) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - state.lastFrameTime) / 1000));
        state.lastFrameTime = now;

        const scrollLeft = viewport.scrollLeft;
        const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
        const scrollDelta = scrollLeft - state.lastScrollLeft;
        state.lastScrollLeft = scrollLeft;

        if (Math.abs(scrollDelta) > 0.4) state.facing = scrollDelta < 0 ? -1 : 1;

        const t = maxScroll > 0 ? scrollLeft / maxScroll : 0;
        state.planeTargetX = state.roadStartX + t * (state.roadEndX - state.roadStartX);

        if (state.reducedMotion) {
          state.planeX = state.planeTargetX;
          state.swayDeg = 0;
        } else {
          state.planeX += (state.planeTargetX - state.planeX) * Math.min(1, dt * 14);
          const instantVel = scrollDelta / dt;
          const targetSway = Math.max(-5.5, Math.min(5.5, instantVel * 0.0045));
          state.swayDeg += (targetSway - state.swayDeg) * Math.min(1, dt * 10);
        }

        applyVisuals();

        const settled =
          Math.abs(scrollDelta) < 0.1 &&
          Math.abs(state.planeTargetX - state.planeX) < 0.25 &&
          Math.abs(state.swayDeg) < 0.04;

        if (settled) {
          state.planeX = state.planeTargetX;
          state.swayDeg = 0;
          applyVisuals();
          state.rafId = null;
        } else {
          state.rafId = requestAnimationFrame(tick);
        }
      };
      state.rafId = requestAnimationFrame(tick);
    };

    const syncImmediate = () => {
      const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      const t = maxScroll > 0 ? viewport.scrollLeft / maxScroll : 0;
      const targetX = state.roadStartX + t * (state.roadEndX - state.roadStartX);
      state.planeX = targetX;
      state.planeTargetX = targetX;
      state.lastScrollLeft = viewport.scrollLeft;
      state.swayDeg = 0;
      applyVisuals();
    };

    const fireConfetti = () => {
      if (!confettiLayer || state.reducedMotion) return;
      const colors = [
        'var(--trail-confetti-1)',
        'var(--trail-confetti-2)',
        'var(--trail-confetti-3)',
        'var(--trail-confetti-4)',
        'var(--trail-confetti-5)'
      ];
      const frag = document.createDocumentFragment();
      const centerX = viewport.clientWidth * 0.65;
      const centerY = state.stageHeight * 0.38;

      for (let i = 0; i < 26; i++) {
        const piece = document.createElement('span');
        piece.className = 'ct-confetti-piece';
        const angle = (Math.PI * 2 * i) / 26 + (Math.random() * 0.3);
        const dist = 60 + Math.random() * 140;
        piece.style.left = `${centerX}px`;
        piece.style.top = `${centerY}px`;
        piece.style.background = colors[i % colors.length];
        piece.style.setProperty('--cx', `${(Math.cos(angle) * dist).toFixed(0)}px`);
        piece.style.setProperty('--cy', `${(Math.sin(angle) * dist + 55).toFixed(0)}px`);
        piece.style.setProperty('--cr', `${Math.round(Math.random() * 360 - 180)}deg`);
        frag.appendChild(piece);
      }

      confettiLayer.innerHTML = '';
      confettiLayer.appendChild(frag);
      const tid = setTimeout(() => {
        if (confettiLayer) confettiLayer.innerHTML = '';
      }, 1750);
      state.cleanups.push(() => clearTimeout(tid));
    };

    const layoutAndRender = () => {
      const isMobile = window.innerWidth < 700;
      const stepX = isMobile ? 200 : 265;
      const amp = isMobile ? 65 : 85;
      const stageHeight = isMobile ? 540 : 640;
      const centerY = stageHeight / 2;
      const padLeft = isMobile ? 130 : 185;
      const padRight = isMobile ? 130 : 185;
      const count = state.stops.length;

      state.stepX = stepX;
      state.stageHeight = stageHeight;

      const totalWidth = Math.max(
        viewport.clientWidth,
        padLeft + Math.max(0, count - 1) * stepX + padRight
      );
      stage.style.width = `${totalWidth}px`;

      state.stops.forEach((stop, i) => {
        stop.x = padLeft + i * stepX;
        stop.y = centerY - amp * Math.cos(Math.PI * i);
        stop.pos = i % 2 === 0 ? 'crest' : 'trough';
      });

      const xStart = Math.max(24, padLeft - 55);
      const xEnd = Math.min(totalWidth - 24, padLeft + Math.max(0, count - 1) * stepX + 55);
      state.roadStartX = state.stops[0].x;
      state.roadEndX = state.stops[count - 1].x;

      const samples = [];
      let pathD = '';
      let shadowD = '';
      let accLen = 0;
      let prevX = xStart;
      let prevY = centerY - amp * Math.cos(Math.PI * (xStart - padLeft) / stepX);

      for (let x = xStart; x <= xEnd; x += 6) {
        const theta = Math.PI * (x - padLeft) / stepX;
        const y = centerY - amp * Math.cos(theta);
        const dydx = (Math.PI * amp / stepX) * Math.sin(theta);
        const angle = Math.atan2(dydx, 1);

        if (x === xStart) {
          pathD = `M ${x.toFixed(1)} ${y.toFixed(1)}`;
          shadowD = `M ${(x + 4).toFixed(1)} ${(y + 6).toFixed(1)}`;
        } else {
          accLen += Math.hypot(x - prevX, y - prevY);
          pathD += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
          shadowD += ` L ${(x + 4).toFixed(1)} ${(y + 6).toFixed(1)}`;
        }
        samples.push({ x, y, angle, len: accLen });
        prevX = x;
        prevY = y;
      }

      state.samples = samples;
      state.totalRoadLen = accLen;

      let lastCompletedX = state.roadStartX;
      state.stops.forEach(s => {
        if (s.type === 'topic' && s.isCompleted) lastCompletedX = Math.max(lastCompletedX, s.x);
      });
      state.completedArcLen = lastCompletedX > state.roadStartX ? sampleAtX(lastCompletedX).len : 0;

      roadSvg.setAttribute('viewBox', `0 0 ${totalWidth} ${stageHeight}`);
      roadSvg.innerHTML = `
        <defs>
          <linearGradient id="fp-grad-accent" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="var(--trail-accent)" />
            <stop offset="100%" stop-color="var(--trail-accent-2)" />
          </linearGradient>
          <linearGradient id="fp-grad-done" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="var(--trail-done)" />
            <stop offset="100%" stop-color="var(--trail-accent-2)" />
          </linearGradient>
        </defs>
        <g class="ct-paper-only">
          <path d="${shadowD}" fill="none" stroke="rgba(0,0,0,0.14)" stroke-width="28" stroke-linecap="round" />
          <path d="${pathD}" fill="none" stroke="var(--trail-ink)" stroke-width="28" stroke-linecap="round" />
          <path d="${pathD}" fill="none" stroke="var(--trail-surface)" stroke-width="22" stroke-linecap="round" />
          <path id="ct-road-accent-paper" d="${pathD}" fill="none" stroke="var(--trail-accent)" stroke-opacity="0.38" stroke-width="22" stroke-linecap="round"
                stroke-dasharray="${accLen.toFixed(1)}" stroke-dashoffset="${accLen.toFixed(1)}" />
          <path d="${pathD}" fill="none" stroke="var(--trail-done)" stroke-opacity="0.45" stroke-width="22" stroke-linecap="round"
                stroke-dasharray="${accLen.toFixed(1)}" stroke-dashoffset="${(accLen - state.completedArcLen).toFixed(1)}" />
          <path d="${pathD}" fill="none" stroke="var(--trail-ink)" stroke-opacity="0.55" stroke-width="2.2" stroke-dasharray="10 10" stroke-linecap="round" />
        </g>
        <g class="ct-flight-only">
          <path d="${pathD}" fill="none" stroke="var(--trail-accent)" stroke-opacity="0.16" stroke-width="30" stroke-linecap="round" />
          <path d="${pathD}" fill="none" stroke="var(--trail-line)" stroke-width="14" stroke-linecap="round" />
          <path id="ct-road-accent-fp" d="${pathD}" fill="none" stroke="url(#fp-grad-accent)" stroke-width="14" stroke-linecap="round"
                stroke-dasharray="${accLen.toFixed(1)}" stroke-dashoffset="${accLen.toFixed(1)}" />
          <path d="${pathD}" fill="none" stroke="url(#fp-grad-done)" stroke-width="14" stroke-linecap="round"
                stroke-dasharray="${accLen.toFixed(1)}" stroke-dashoffset="${(accLen - state.completedArcLen).toFixed(1)}" />
          <path class="ct-road-centerline-fp" d="${pathD}" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="8 12" stroke-linecap="round" />
        </g>
      `;
      state.roadAccentPaperEl = roadSvg.querySelector('#ct-road-accent-paper');
      state.roadAccentFpEl = roadSvg.querySelector('#ct-road-accent-fp');

      stopsLayer.innerHTML = state.stops.map(s => renderStopHTML(s)).join('');
      state.swayEls = Array.from(stopsLayer.querySelectorAll('.ct-note-sway'));

      if (minimapSvg) {
        minimapSvg.setAttribute('viewBox', `0 0 ${totalWidth} ${stageHeight}`);
        const dots = state.stops.map(s => {
          let fill = 'var(--trail-muted)';
          let r = 24;
          if (s.type === 'chapter') { fill = '#eab308'; r = 30; }
          else if (s.type === 'topic' && s.isCompleted) { fill = 'var(--trail-done)'; r = 28; }
          else if (s.type === 'topic' && s.isCurrent) { fill = 'var(--trail-accent)'; r = 36; }
          else if (s.type === 'summit') { fill = 'var(--trail-done)'; r = 34; }
          return `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${r}" fill="${fill}" stroke="var(--trail-ink)" stroke-width="10" />`;
        }).join('');
        minimapSvg.innerHTML = `
          <path d="${pathD}" fill="none" stroke="var(--trail-ink)" stroke-opacity="0.35" stroke-width="26" stroke-linecap="round" />
          ${dots}
        `;
      }

      if (state.observer) state.observer.disconnect();
      if (state.reducedMotion || typeof IntersectionObserver === 'undefined') {
        stopsLayer.querySelectorAll('.ct-stop').forEach(el => el.classList.add('is-visible'));
      } else {
        state.observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            el.classList.add('is-visible');
            if (el.dataset.type === 'summit' && !state.confettiFired) {
              state.confettiFired = true;
              fireConfetti();
            }
          });
        }, { root: viewport, threshold: 0.1 });
        stopsLayer.querySelectorAll('.ct-stop').forEach(el => state.observer.observe(el));
      }
    };

    const scrollToX = (targetX) => {
      const targetLeft = Math.max(
        0,
        Math.min(targetX - viewport.clientWidth / 2, viewport.scrollWidth - viewport.clientWidth)
      );
      viewport.scrollTo({ left: targetLeft, behavior: state.reducedMotion ? 'auto' : 'smooth' });
      startLoop();
    };

    const scrollBy = (deltaX) => {
      viewport.scrollBy({ left: deltaX, behavior: state.reducedMotion ? 'auto' : 'smooth' });
      startLoop();
    };

    layoutAndRender();

    if (scrollLeftRef && typeof scrollLeftRef.current === 'number' && scrollLeftRef.current > 0) {
      viewport.scrollLeft = Math.max(0, Math.min(scrollLeftRef.current, viewport.scrollWidth - viewport.clientWidth));
    }
    syncImmediate();

    // Events
    const onWheel = (e) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (delta !== 0) {
        viewport.scrollLeft += delta;
        startLoop();
      }
    };
    viewport.addEventListener('wheel', onWheel, { passive: false });
    state.cleanups.push(() => viewport.removeEventListener('wheel', onWheel));
    if (minimap) {
      minimap.addEventListener('wheel', onWheel, { passive: false });
      state.cleanups.push(() => minimap.removeEventListener('wheel', onWheel));
    }

    const cancelGlide = () => {
      const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      const t = maxScroll > 0 ? viewport.scrollLeft / maxScroll : 0;
      state.planeTargetX = state.roadStartX + t * (state.roadEndX - state.roadStartX);
      state.planeX = state.planeTargetX;
      state.swayDeg = 0;
      state.lastScrollLeft = viewport.scrollLeft;
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      applyVisuals();
    };
    viewport.addEventListener('pointerleave', cancelGlide);
    state.cleanups.push(() => viewport.removeEventListener('pointerleave', cancelGlide));
    if (minimap) {
      minimap.addEventListener('pointerleave', cancelGlide);
      state.cleanups.push(() => minimap.removeEventListener('pointerleave', cancelGlide));
    }

    const onScroll = () => startLoop();
    viewport.addEventListener('scroll', onScroll, { passive: true });
    state.cleanups.push(() => viewport.removeEventListener('scroll', onScroll));

    let dragging = false;
    let startX = 0;
    let startScroll = 0;
    const onPointerDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      dragging = true;
      state.justDragged = false;
      startX = e.clientX;
      startScroll = viewport.scrollLeft;
      viewport.classList.add('is-dragging');
    };
    const onPointerMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) state.justDragged = true;
      viewport.scrollLeft = startScroll - dx;
    };
    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      viewport.classList.remove('is-dragging');
      if (state.justDragged) {
        setTimeout(() => { state.justDragged = false; }, 50);
      }
    };
    viewport.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    state.cleanups.push(() => {
      viewport.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    });

    const onCaptureClick = (e) => {
      if (state.justDragged) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    viewport.addEventListener('click', onCaptureClick, true);
    state.cleanups.push(() => viewport.removeEventListener('click', onCaptureClick, true));

    const onCardMove = (e) => {
      if (e.pointerType !== 'mouse' || state.reducedMotion || document.body.classList.contains('theme-paper')) return;
      const card = e.target.closest('.ct-note');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      card.style.setProperty('--fp-rx', `${Math.max(-6, Math.min(6, -ny * 6)).toFixed(2)}deg`);
      card.style.setProperty('--fp-ry', `${Math.max(-6, Math.min(6, nx * 6)).toFixed(2)}deg`);
    };
    const onCardOut = (e) => {
      const card = e.target.closest('.ct-note');
      if (card && (!e.relatedTarget || !card.contains(e.relatedTarget))) {
        card.style.removeProperty('--fp-rx');
        card.style.removeProperty('--fp-ry');
      }
    };
    viewport.addEventListener('pointermove', onCardMove);
    viewport.addEventListener('pointerout', onCardOut);
    state.cleanups.push(() => {
      viewport.removeEventListener('pointermove', onCardMove);
      viewport.removeEventListener('pointerout', onCardOut);
    });

    const onRootClick = (e) => {
      const topicBtn = e.target.closest('[data-ct-topic-id]');
      if (topicBtn) {
        const id = topicBtn.getAttribute('data-ct-topic-id');
        if (id && callbacksRef.current.onOpenTopic) callbacksRef.current.onOpenTopic(id);
        return;
      }
      const projBtn = e.target.closest('[data-ct-project-slug]');
      if (projBtn) {
        const slug = projBtn.getAttribute('data-ct-project-slug');
        if (callbacksRef.current.onNavigateProjects) callbacksRef.current.onNavigateProjects(slug);
        return;
      }
      const intBtn = e.target.closest('[data-ct-interview]');
      if (intBtn) {
        if (callbacksRef.current.onOpenInterview) callbacksRef.current.onOpenInterview();
        return;
      }
      const resumeBtn = e.target.closest('[data-ct-resume]');
      if (resumeBtn) {
        if (callbacksRef.current.onNavigateResume) callbacksRef.current.onNavigateResume();
        return;
      }
      const jumpBtn = e.target.closest('[data-ct-jump-stop]');
      if (jumpBtn) {
        const idx = Number(jumpBtn.getAttribute('data-ct-jump-stop'));
        const targetStop = state.stops[idx];
        if (targetStop) scrollToX(targetStop.x);
        return;
      }
      const actionBtn = e.target.closest('[data-ct-action]');
      if (actionBtn) {
        const act = actionBtn.getAttribute('data-ct-action');
        if (act === 'find-me') {
          const cur = state.stops.find(s => s.isCurrent) || state.stops[state.stops.length - 1];
          if (cur) scrollToX(cur.x);
        } else if (act === 'prev') {
          scrollBy(-state.stepX);
        } else if (act === 'next') {
          scrollBy(state.stepX);
        }
      }
    };
    root.addEventListener('click', onRootClick);
    state.cleanups.push(() => root.removeEventListener('click', onRootClick));

    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollBy(state.stepX);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollBy(-state.stepX);
      } else if (e.key === 'Home') {
        e.preventDefault();
        scrollToX(state.roadStartX);
      } else if (e.key === 'End') {
        e.preventDefault();
        scrollToX(state.roadEndX);
      }
    };
    root.addEventListener('keydown', onKeyDown);
    state.cleanups.push(() => root.removeEventListener('keydown', onKeyDown));

    if (minimap && minimapWin) {
      let mmDragging = false;
      const scrubToClientX = (clientX) => {
        const rect = minimap.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
        viewport.scrollLeft = ratio * maxScroll;
      };
      const onMmDown = (e) => {
        mmDragging = true;
        minimap.setPointerCapture?.(e.pointerId);
        scrubToClientX(e.clientX);
      };
      const onMmMove = (e) => {
        if (!mmDragging) return;
        scrubToClientX(e.clientX);
      };
      const onMmUp = () => { mmDragging = false; };
      minimap.addEventListener('pointerdown', onMmDown);
      window.addEventListener('pointermove', onMmMove);
      window.addEventListener('pointerup', onMmUp);
      state.cleanups.push(() => {
        minimap.removeEventListener('pointerdown', onMmDown);
        window.removeEventListener('pointermove', onMmMove);
        window.removeEventListener('pointerup', onMmUp);
      });
    }

    if (typeof ResizeObserver !== 'undefined') {
      let lastMobile = window.innerWidth < 700;
      state.resizeObserver = new ResizeObserver(() => {
        const nowMobile = window.innerWidth < 700;
        if (nowMobile !== lastMobile) {
          lastMobile = nowMobile;
          const prevRatio = viewport.scrollWidth > viewport.clientWidth
            ? viewport.scrollLeft / (viewport.scrollWidth - viewport.clientWidth)
            : 0;
          layoutAndRender();
          viewport.scrollLeft = prevRatio * Math.max(0, viewport.scrollWidth - viewport.clientWidth);
        }
        syncImmediate();
      });
      state.resizeObserver.observe(viewport);
    }

    return () => {
      if (state.rafId) cancelAnimationFrame(state.rafId);
      if (state.observer) state.observer.disconnect();
      if (state.resizeObserver) state.resizeObserver.disconnect();
      state.cleanups.forEach(fn => {
        try { fn(); } catch {}
      });
    };
  }, [roadmap, completedSet, topicMap, scrollLeftRef]);

  return (
    <div className="trail-board" id="career-trail-root" ref={rootRef} tabIndex={0} aria-label="Interactive Career Learning Journey">
      <div className="ct-toolbar">
        <div className="ct-chapter-jumps" role="group" aria-label="Jump to chapter">
          {chapters.map(ch => (
            <button
              key={ch.index}
              type="button"
              className="ct-btn ct-btn-ch"
              data-ct-jump-stop={ch.index}
              title={`Jump to Chapter ${ch.chapterNum}: ${ch.title}`}
            >
              Ch {ch.chapterNum}
            </button>
          ))}
        </div>
        <div className="ct-nav-controls">
          <button type="button" className="ct-btn ct-btn-accent" data-ct-action="find-me" title="Center current topic">
            <i className="fa-solid fa-location-crosshairs" /> Find me
          </button>
          <button type="button" className="ct-btn ct-btn-icon" data-ct-action="prev" aria-label="Scroll trail left" title="Previous stop">
            <i className="fa-solid fa-chevron-left" />
          </button>
          <button type="button" className="ct-btn ct-btn-icon" data-ct-action="next" aria-label="Scroll trail right" title="Next stop">
            <i className="fa-solid fa-chevron-right" />
          </button>
        </div>
      </div>

      <div className="trail-frame">
        <div className="trail-scroller" id="ct-viewport" ref={viewportRef} aria-label="Horizontal learning trail">
          <div className="ct-parallax-sticky" aria-hidden="true">
            <div className="ct-parallax-canvas">
              <svg className="ct-clouds-layer ct-paper-only" id="ct-clouds-layer" ref={cloudsRef} viewBox="0 0 2400 110" preserveAspectRatio="none">
                <g fill="var(--trail-cloud-fill)" stroke="var(--trail-ink)" strokeOpacity="0.22" strokeWidth="2">
                  <path d="M90 68 C75 68 70 50 86 46 C92 30 118 28 128 42 C142 40 152 58 136 68 Z" />
                  <path d="M460 52 C445 52 442 36 456 32 C464 18 490 18 498 32 C512 32 518 48 504 52 Z" />
                  <path d="M890 74 C872 74 868 54 886 50 C894 32 924 30 936 46 C954 44 962 64 944 74 Z" />
                  <path d="M1380 56 C1366 56 1362 40 1376 36 C1384 22 1410 22 1418 36 C1432 36 1438 52 1424 56 Z" />
                  <path d="M1880 70 C1864 70 1860 52 1876 48 C1884 30 1914 28 1926 44 C1944 42 1952 62 1934 70 Z" />
                </g>
              </svg>
              <svg className="ct-mountains-layer ct-paper-only" id="ct-mountains-layer" ref={mountainsRef} viewBox="0 0 2400 140" preserveAspectRatio="none">
                <g fill="var(--trail-mountain-fill)" stroke="var(--trail-ink)" strokeOpacity="0.18" strokeWidth="2" strokeLinejoin="round">
                  <path d="M0 140 L110 52 L210 118 L320 34 L460 140 Z" />
                  <path d="M420 140 L540 48 L670 120 L790 28 L930 140 Z" />
                  <path d="M880 140 L1020 58 L1130 116 L1260 36 L1400 140 Z" />
                  <path d="M1350 140 L1490 50 L1610 118 L1740 30 L1890 140 Z" />
                  <path d="M1840 140 L1980 54 L2110 122 L2240 40 L2400 140 Z" />
                </g>
              </svg>

              <div className="fp-glow-1 ct-flight-only" id="fp-glow-1" ref={glow1Ref} />
              <div className="fp-glow-2 ct-flight-only" id="fp-glow-2" ref={glow2Ref} />
              <svg className="fp-stars-layer ct-flight-only" id="fp-stars-layer" ref={starsRef} viewBox="0 0 2400 640" preserveAspectRatio="none">
                {[
                  [110, 80, 2], [240, 190, 1.5], [390, 60, 2.2], [530, 250, 1.5], [680, 110, 1.8],
                  [840, 480, 2], [990, 90, 1.6], [1150, 520, 2.2], [1310, 140, 1.5], [1490, 75, 2],
                  [1650, 490, 1.8], [1810, 120, 2.2], [1980, 510, 1.6], [2160, 85, 2], [2310, 430, 1.8]
                ].map(([cx, cy, r], i) => (
                  <circle key={i} cx={cx} cy={cy} r={r} fill="var(--trail-ink)" />
                ))}
              </svg>
            </div>
          </div>

          <div className="ct-confetti-layer" id="ct-confetti-layer" ref={confettiRef} aria-hidden="true" />

          <div className="ct-stage" id="ct-stage" ref={stageRef}>
            <svg className="ct-road-svg" id="ct-road-svg" ref={roadSvgRef} aria-hidden="true" />
            <div className="ct-plane" id="ct-plane" ref={planeRef} aria-hidden="true">
              <span className="ct-paper-only">
                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 22L44 10L30 38L21 26L4 22Z" fill="var(--trail-surface)" stroke="var(--trail-ink)" strokeWidth="2.6" strokeLinejoin="round" />
                  <path d="M44 10L21 26L23 36L30 38" fill="var(--trail-accent)" fillOpacity="0.35" stroke="var(--trail-ink)" strokeWidth="2.2" strokeLinejoin="round" />
                  <path d="M44 10L16 24" stroke="var(--trail-ink)" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </span>
              <div className="fp-rocket ct-flight-only">
                <span className="fp-comet-tail" />
                <span className="fp-rocket-badge"><i className="fa-solid fa-rocket" /></span>
              </div>
            </div>
            <div className="ct-stops-layer" id="ct-stops-layer" ref={stopsLayerRef} />
          </div>
        </div>
      </div>

      <div className="ct-minimap-wrap">
        <div className="ct-minimap" id="ct-minimap" ref={minimapRef} role="slider" aria-label="Trail mini-map" tabIndex={0}>
          <svg className="ct-minimap-svg" id="ct-minimap-svg" ref={minimapSvgRef} preserveAspectRatio="none" />
          <div className="ct-minimap-window" id="ct-minimap-window" ref={minimapWinRef} />
        </div>
      </div>
    </div>
  );
}
