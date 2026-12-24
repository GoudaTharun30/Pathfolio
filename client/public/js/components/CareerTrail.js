/**
 * CareerTrail — Dual-Skin Horizontal Learning Journey
 * Single HTML markup skinned via CSS only (Paper Sketchbook vs Flight Path).
 * Single idle-stopping rAF loop, scroll-linked traveller, parallax, and mini-map.
 */
(function (global) {
  const CareerTrail = {
    _state: null,

    renderHTML(roadmap, completedSet, topicMap) {
      const stops = this._buildStops(roadmap, completedSet, topicMap);
      const chapters = stops.filter(s => s.type === 'chapter');

      const chapterButtonsHtml = chapters.map(ch => `
        <button type="button"
                class="ct-btn ct-btn-ch"
                data-ct-jump-stop="${ch.index}"
                title="Jump to Chapter ${ch.chapterNum}: ${escapeHtml(ch.title)}">
          Ch ${ch.chapterNum}
        </button>
      `).join('');

      return `
        <div class="trail-board" id="career-trail-root" tabindex="0" aria-label="Interactive Career Learning Journey">
          <div class="ct-toolbar">
            <div class="ct-chapter-jumps" role="group" aria-label="Jump to chapter">
              ${chapterButtonsHtml}
            </div>
            <div class="ct-nav-controls">
              <button type="button" class="ct-btn ct-btn-accent" data-ct-action="find-me" title="Center current topic">
                <i class="fa-solid fa-location-crosshairs"></i> Find me
              </button>
              <button type="button" class="ct-btn ct-btn-icon" data-ct-action="prev" aria-label="Scroll trail left" title="Previous stop">
                <i class="fa-solid fa-chevron-left"></i>
              </button>
              <button type="button" class="ct-btn ct-btn-icon" data-ct-action="next" aria-label="Scroll trail right" title="Next stop">
                <i class="fa-solid fa-chevron-right"></i>
              </button>
            </div>
          </div>

          <div class="trail-frame">
            <div class="trail-scroller" id="ct-viewport" aria-label="Horizontal learning trail">
              <div class="ct-parallax-sticky" aria-hidden="true">
                <div class="ct-parallax-canvas">
                  <svg class="ct-clouds-layer ct-paper-only" id="ct-clouds-layer" viewBox="0 0 2400 110" preserveAspectRatio="none">
                    ${this._cloudsSvg()}
                  </svg>
                  <svg class="ct-mountains-layer ct-paper-only" id="ct-mountains-layer" viewBox="0 0 2400 140" preserveAspectRatio="none">
                    ${this._mountainsSvg()}
                  </svg>

                  <div class="fp-glow-1 ct-flight-only" id="fp-glow-1"></div>
                  <div class="fp-glow-2 ct-flight-only" id="fp-glow-2"></div>
                  <svg class="fp-stars-layer ct-flight-only" id="fp-stars-layer" viewBox="0 0 2400 640" preserveAspectRatio="none">
                    ${this._starsSvg()}
                  </svg>
                </div>
              </div>

              <div class="ct-confetti-layer" id="ct-confetti-layer" aria-hidden="true"></div>

              <div class="ct-stage" id="ct-stage">
                <svg class="ct-road-svg" id="ct-road-svg" aria-hidden="true"></svg>
                <div class="ct-plane" id="ct-plane" aria-hidden="true">
                  <span class="ct-paper-only">${this._planeSvg()}</span>
                  <div class="fp-rocket ct-flight-only">
                    <span class="fp-comet-tail"></span>
                    <span class="fp-rocket-badge"><i class="fa-solid fa-rocket"></i></span>
                  </div>
                </div>
                <div class="ct-stops-layer" id="ct-stops-layer"></div>
              </div>
            </div>
          </div>

          <div class="ct-minimap-wrap">
            <div class="ct-minimap" id="ct-minimap" role="slider" aria-label="Trail mini-map" tabindex="0">
              <svg class="ct-minimap-svg" id="ct-minimap-svg" preserveAspectRatio="none"></svg>
              <div class="ct-minimap-window" id="ct-minimap-window"></div>
            </div>
          </div>
        </div>
      `;
    },

    mount(roadmap, completedSet, topicMap, options = {}) {
      this.destroy();

      const root = document.getElementById('career-trail-root');
      const viewport = document.getElementById('ct-viewport');
      const stage = document.getElementById('ct-stage');
      const roadSvg = document.getElementById('ct-road-svg');
      const stopsLayer = document.getElementById('ct-stops-layer');
      const planeEl = document.getElementById('ct-plane');
      const cloudsEl = document.getElementById('ct-clouds-layer');
      const mountainsEl = document.getElementById('ct-mountains-layer');
      const glow1El = document.getElementById('fp-glow-1');
      const glow2El = document.getElementById('fp-glow-2');
      const starsEl = document.getElementById('fp-stars-layer');
      const confettiLayer = document.getElementById('ct-confetti-layer');
      const minimap = document.getElementById('ct-minimap');
      const minimapSvg = document.getElementById('ct-minimap-svg');
      const minimapWin = document.getElementById('ct-minimap-window');

      if (!root || !viewport || !stage || !roadSvg || !stopsLayer || !planeEl) return;

      const stops = this._buildStops(roadmap, completedSet, topicMap);
      const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const state = {
        root,
        viewport,
        stage,
        roadSvg,
        stopsLayer,
        planeEl,
        cloudsEl,
        mountainsEl,
        glow1El,
        glow2El,
        starsEl,
        confettiLayer,
        minimap,
        minimapSvg,
        minimapWin,
        roadmap,
        stops,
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
        swayEls: []
      };

      this._state = state;
      this._layoutAndRender(state);
      this._bindEvents(state);

      if (typeof options.initialScrollLeft === 'number') {
        viewport.scrollLeft = Math.max(0, Math.min(options.initialScrollLeft, viewport.scrollWidth - viewport.clientWidth));
      }
      this._syncImmediate(state);
    },

    getScrollLeft() {
      return this._state && this._state.viewport ? this._state.viewport.scrollLeft : 0;
    },

    destroy() {
      const s = this._state;
      if (!s) return;
      if (s.rafId) cancelAnimationFrame(s.rafId);
      if (s.observer) s.observer.disconnect();
      if (s.resizeObserver) s.resizeObserver.disconnect();
      s.cleanups.forEach(fn => {
        try { fn(); } catch {}
      });
      this._state = null;
    },

    _buildStops(roadmap, completedSet, topicMap) {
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
    },

    _layoutAndRender(state) {
      const isMobile = window.innerWidth < 700;
      const stepX = isMobile ? 200 : 265;
      const amp = isMobile ? 65 : 85;
      const stageHeight = isMobile ? 540 : 640;
      const centerY = stageHeight / 2;
      const padLeft = isMobile ? 130 : 185;
      const padRight = isMobile ? 130 : 185;
      const count = state.stops.length;

      state.stepX = stepX;
      state.amp = amp;
      state.stageHeight = stageHeight;
      state.centerY = centerY;
      state.padLeft = padLeft;

      const totalWidth = Math.max(
        state.viewport.clientWidth,
        padLeft + Math.max(0, count - 1) * stepX + padRight
      );
      state.totalWidth = totalWidth;
      state.stage.style.width = `${totalWidth}px`;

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
        if (s.type === 'topic' && s.isCompleted) {
          lastCompletedX = Math.max(lastCompletedX, s.x);
        }
      });
      state.completedArcLen = lastCompletedX > state.roadStartX
        ? this._sampleAtX(state, lastCompletedX).len
        : 0;

      // Render SVG Road (Paper layers + Flight Path layers)
      state.roadSvg.setAttribute('viewBox', `0 0 ${totalWidth} ${stageHeight}`);
      state.roadSvg.innerHTML = `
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

        <!-- Paper Road Layers -->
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

        <!-- Flight Path Road Layers -->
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
      state.roadAccentPaperEl = state.roadSvg.querySelector('#ct-road-accent-paper');
      state.roadAccentFpEl = state.roadSvg.querySelector('#ct-road-accent-fp');

      state.stopsLayer.innerHTML = state.stops.map(s => this._renderStopHTML(s)).join('');
      state.swayEls = Array.from(state.stopsLayer.querySelectorAll('.ct-note-sway'));

      this._renderMinimap(state, pathD, totalWidth, stageHeight);

      if (state.observer) state.observer.disconnect();
      if (state.reducedMotion || typeof IntersectionObserver === 'undefined') {
        state.stopsLayer.querySelectorAll('.ct-stop').forEach(el => el.classList.add('is-visible'));
      } else {
        state.observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            el.classList.add('is-visible');
            if (el.dataset.type === 'summit' && !state.confettiFired) {
              state.confettiFired = true;
              this._fireConfetti(state);
            }
          });
        }, { root: state.viewport, threshold: 0.1 });

        state.stopsLayer.querySelectorAll('.ct-stop').forEach(el => state.observer.observe(el));
      }
    },

    _renderStopHTML(s) {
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
        pinHtml = '<i class="fa-solid fa-location-dot ct-paper-only"></i><span class="ct-flight-only">' + s.topicNumber + '</span>';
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
    },

    _renderMinimap(state, pathD, totalWidth, stageHeight) {
      if (!state.minimapSvg) return;
      state.minimapSvg.setAttribute('viewBox', `0 0 ${totalWidth} ${stageHeight}`);
      const dots = state.stops.map(s => {
        let fill = 'var(--trail-muted)';
        let r = 24;
        if (s.type === 'chapter') { fill = '#eab308'; r = 30; }
        else if (s.type === 'topic' && s.isCompleted) { fill = 'var(--trail-done)'; r = 28; }
        else if (s.type === 'topic' && s.isCurrent) { fill = 'var(--trail-accent)'; r = 36; }
        else if (s.type === 'summit') { fill = 'var(--trail-done)'; r = 34; }
        return `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${r}" fill="${fill}" stroke="var(--trail-ink)" stroke-width="10" />`;
      }).join('');

      state.minimapSvg.innerHTML = `
        <path d="${pathD}" fill="none" stroke="var(--trail-ink)" stroke-opacity="0.35" stroke-width="26" stroke-linecap="round" />
        ${dots}
      `;
    },

    _bindEvents(state) {
      const { root, viewport, minimap, minimapWin } = state;

      // 1. Wheel over scroller or mini-map: ALWAYS horizontal, ALWAYS preventDefault()
      const onWheel = (e) => {
        e.preventDefault();
        const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        if (delta !== 0) {
          viewport.scrollLeft += delta;
          this._startLoop(state);
        }
      };
      viewport.addEventListener('wheel', onWheel, { passive: false });
      state.cleanups.push(() => viewport.removeEventListener('wheel', onWheel));
      if (minimap) {
        minimap.addEventListener('wheel', onWheel, { passive: false });
        state.cleanups.push(() => minimap.removeEventListener('wheel', onWheel));
      }

      // Cancel any glide immediately when pointer leaves scroller or minimap
      const cancelGlide = () => {
        viewport.scrollLeft = viewport.scrollLeft;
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
        this._applyVisuals(state);
      };
      viewport.addEventListener('pointerleave', cancelGlide);
      state.cleanups.push(() => viewport.removeEventListener('pointerleave', cancelGlide));
      if (minimap) {
        minimap.addEventListener('pointerleave', cancelGlide);
        state.cleanups.push(() => minimap.removeEventListener('pointerleave', cancelGlide));
      }

      // 2. Scroll event wakes up rAF loop
      const onScroll = () => this._startLoop(state);
      viewport.addEventListener('scroll', onScroll, { passive: true });
      state.cleanups.push(() => viewport.removeEventListener('scroll', onScroll));

      // 3. Mouse drag to pan (suppress click if dragged)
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

      // 4. Flight Path mouse-only 3D tilt on cards (max 6deg, off in Paper & reduced-motion)
      const onCardMove = (e) => {
        if (e.pointerType !== 'mouse' || state.reducedMotion || document.body.classList.contains('theme-paper')) return;
        const card = e.target.closest('.ct-note');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        const rx = Math.max(-6, Math.min(6, -ny * 6));
        const ry = Math.max(-6, Math.min(6, nx * 6));
        card.style.setProperty('--fp-rx', `${rx.toFixed(2)}deg`);
        card.style.setProperty('--fp-ry', `${ry.toFixed(2)}deg`);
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

      // 5. Delegated clicks inside root
      const onRootClick = (e) => {
        const topicBtn = e.target.closest('[data-ct-topic-id]');
        if (topicBtn) {
          const id = topicBtn.getAttribute('data-ct-topic-id');
          if (id && typeof RoadmapDetailView !== 'undefined') RoadmapDetailView.openTopicModal(id);
          return;
        }
        const projBtn = e.target.closest('[data-ct-project-slug]');
        if (projBtn) {
          const slug = projBtn.getAttribute('data-ct-project-slug');
          if (typeof ProjectsView !== 'undefined') ProjectsView.selectedRoadmap = { slug };
          if (typeof app !== 'undefined') app.navigate('projects');
          return;
        }
        const intBtn = e.target.closest('[data-ct-interview]');
        if (intBtn) {
          if (typeof RoadmapDetailView !== 'undefined') RoadmapDetailView.openInterviewModal();
          return;
        }
        const resumeBtn = e.target.closest('[data-ct-resume]');
        if (resumeBtn) {
          if (typeof app !== 'undefined') app.navigate('resume');
          return;
        }
        const jumpBtn = e.target.closest('[data-ct-jump-stop]');
        if (jumpBtn) {
          const idx = Number(jumpBtn.getAttribute('data-ct-jump-stop'));
          const targetStop = state.stops[idx];
          if (targetStop) this._scrollToX(state, targetStop.x);
          return;
        }
        const actionBtn = e.target.closest('[data-ct-action]');
        if (actionBtn) {
          const act = actionBtn.getAttribute('data-ct-action');
          if (act === 'find-me') {
            const cur = state.stops.find(s => s.isCurrent) || state.stops[state.stops.length - 1];
            if (cur) this._scrollToX(state, cur.x);
          } else if (act === 'prev') {
            this._scrollBy(state, -state.stepX);
          } else if (act === 'next') {
            this._scrollBy(state, state.stepX);
          }
        }
      };
      root.addEventListener('click', onRootClick);
      state.cleanups.push(() => root.removeEventListener('click', onRootClick));

      // 6. Keyboard navigation (ArrowLeft, ArrowRight, Home, End; Tab leaves normally)
      const onKeyDown = (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          this._scrollBy(state, state.stepX);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          this._scrollBy(state, -state.stepX);
        } else if (e.key === 'Home') {
          e.preventDefault();
          this._scrollToX(state, state.roadStartX);
        } else if (e.key === 'End') {
          e.preventDefault();
          this._scrollToX(state, state.roadEndX);
        }
      };
      root.addEventListener('keydown', onKeyDown);
      state.cleanups.push(() => root.removeEventListener('keydown', onKeyDown));

      // 7. Mini-map click & draggable window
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

      // 8. ResizeObserver for responsive reflow
      if (typeof ResizeObserver !== 'undefined') {
        let lastMobile = window.innerWidth < 700;
        state.resizeObserver = new ResizeObserver(() => {
          const nowMobile = window.innerWidth < 700;
          if (nowMobile !== lastMobile) {
            lastMobile = nowMobile;
            const prevRatio = viewport.scrollWidth > viewport.clientWidth
              ? viewport.scrollLeft / (viewport.scrollWidth - viewport.clientWidth)
              : 0;
            this._layoutAndRender(state);
            viewport.scrollLeft = prevRatio * Math.max(0, viewport.scrollWidth - viewport.clientWidth);
          }
          this._syncImmediate(state);
        });
        state.resizeObserver.observe(viewport);
      }
    },

    _scrollToX(state, targetX) {
      const targetLeft = Math.max(
        0,
        Math.min(targetX - state.viewport.clientWidth / 2, state.viewport.scrollWidth - state.viewport.clientWidth)
      );
      state.viewport.scrollTo({
        left: targetLeft,
        behavior: state.reducedMotion ? 'auto' : 'smooth'
      });
      this._startLoop(state);
    },

    _scrollBy(state, deltaX) {
      state.viewport.scrollBy({
        left: deltaX,
        behavior: state.reducedMotion ? 'auto' : 'smooth'
      });
      this._startLoop(state);
    },

    _sampleAtX(state, x) {
      const samples = state.samples;
      if (!samples.length) return { x: 0, y: 320, angle: 0, len: 0 };
      const firstX = samples[0].x;
      const idx = Math.max(0, Math.min(samples.length - 1, Math.round((x - firstX) / 6)));
      return samples[idx];
    },

    _syncImmediate(state) {
      const maxScroll = Math.max(0, state.viewport.scrollWidth - state.viewport.clientWidth);
      const t = maxScroll > 0 ? state.viewport.scrollLeft / maxScroll : 0;
      const targetX = state.roadStartX + t * (state.roadEndX - state.roadStartX);
      state.planeX = targetX;
      state.planeTargetX = targetX;
      state.lastScrollLeft = state.viewport.scrollLeft;
      state.swayDeg = 0;
      this._applyVisuals(state);
    },

    _startLoop(state) {
      if (state.rafId) return;
      state.lastFrameTime = performance.now();
      const tick = (now) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - state.lastFrameTime) / 1000));
        state.lastFrameTime = now;

        const scrollLeft = state.viewport.scrollLeft;
        const maxScroll = Math.max(0, state.viewport.scrollWidth - state.viewport.clientWidth);
        const scrollDelta = scrollLeft - state.lastScrollLeft;
        state.lastScrollLeft = scrollLeft;

        if (Math.abs(scrollDelta) > 0.4) {
          state.facing = scrollDelta < 0 ? -1 : 1;
        }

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

        this._applyVisuals(state);

        const settled =
          Math.abs(scrollDelta) < 0.1 &&
          Math.abs(state.planeTargetX - state.planeX) < 0.25 &&
          Math.abs(state.swayDeg) < 0.04;

        if (settled) {
          state.planeX = state.planeTargetX;
          state.swayDeg = 0;
          this._applyVisuals(state);
          state.rafId = null;
        } else {
          state.rafId = requestAnimationFrame(tick);
        }
      };
      state.rafId = requestAnimationFrame(tick);
    },

    _applyVisuals(state) {
      const scrollLeft = state.viewport.scrollLeft;
      const sample = this._sampleAtX(state, state.planeX);

      state.planeEl.style.transform =
        `translate3d(${sample.x.toFixed(1)}px, ${sample.y.toFixed(1)}px, 0) rotate(${sample.angle.toFixed(3)}rad) scaleX(${state.facing})`;

      const dashOffset = Math.max(0, state.totalRoadLen - sample.len).toFixed(1);
      if (state.roadAccentPaperEl) state.roadAccentPaperEl.style.strokeDashoffset = dashOffset;
      if (state.roadAccentFpEl) state.roadAccentFpEl.style.strokeDashoffset = dashOffset;

      if (state.cloudsEl) state.cloudsEl.style.transform = `translate3d(${(-scrollLeft * 0.14).toFixed(1)}px, 0, 0)`;
      if (state.mountainsEl) state.mountainsEl.style.transform = `translate3d(${(-scrollLeft * 0.34).toFixed(1)}px, 0, 0)`;
      if (state.glow1El) state.glow1El.style.transform = `translate3d(${(-scrollLeft * 0.08).toFixed(1)}px, 0, 0)`;
      if (state.glow2El) state.glow2El.style.transform = `translate3d(${(-scrollLeft * 0.16).toFixed(1)}px, 0, 0)`;
      if (state.starsEl) state.starsEl.style.transform = `translate3d(${(-scrollLeft * 0.24).toFixed(1)}px, 0, 0)`;

      if (!state.reducedMotion) {
        const swayStr = Math.abs(state.swayDeg) < 0.04 ? '' : `rotate(${state.swayDeg.toFixed(2)}deg)`;
        for (let i = 0; i < state.swayEls.length; i++) {
          state.swayEls[i].style.transform = swayStr;
        }
      }

      if (state.minimap && state.minimapWin) {
        const mmW = state.minimap.clientWidth;
        const totalW = Math.max(1, state.viewport.scrollWidth);
        const visW = state.viewport.clientWidth;
        const winW = Math.max(26, (visW / totalW) * mmW);
        const maxWinX = Math.max(0, mmW - winW);
        const maxScroll = Math.max(1, totalW - visW);
        const winX = (scrollLeft / maxScroll) * maxWinX;
        state.minimapWin.style.width = `${winW.toFixed(1)}px`;
        state.minimapWin.style.transform = `translate3d(${winX.toFixed(1)}px, 0, 0)`;
      }

      const viewCenter = scrollLeft + state.viewport.clientWidth * 0.45;
      let activeCh = null;
      for (let i = 0; i < state.stops.length; i++) {
        if (state.stops[i].type === 'chapter' && state.stops[i].x <= viewCenter) {
          activeCh = state.stops[i].index;
        }
      }
      state.root.querySelectorAll('[data-ct-jump-stop]').forEach(btn => {
        btn.classList.toggle('is-active', Number(btn.getAttribute('data-ct-jump-stop')) === activeCh);
      });
    },

    _fireConfetti(state) {
      if (!state.confettiLayer || state.reducedMotion) return;
      const colors = [
        'var(--trail-confetti-1)',
        'var(--trail-confetti-2)',
        'var(--trail-confetti-3)',
        'var(--trail-confetti-4)',
        'var(--trail-confetti-5)'
      ];
      const frag = document.createDocumentFragment();
      const centerX = state.viewport.clientWidth * 0.65;
      const centerY = state.stageHeight * 0.38;

      for (let i = 0; i < 26; i++) {
        const piece = document.createElement('span');
        piece.className = 'ct-confetti-piece';
        const angle = (Math.PI * 2 * i) / 26 + (Math.random() * 0.3);
        const dist = 60 + Math.random() * 140;
        const cx = Math.cos(angle) * dist;
        const cy = Math.sin(angle) * dist + 55;
        piece.style.left = `${centerX}px`;
        piece.style.top = `${centerY}px`;
        piece.style.background = colors[i % colors.length];
        piece.style.setProperty('--cx', `${cx.toFixed(0)}px`);
        piece.style.setProperty('--cy', `${cy.toFixed(0)}px`);
        piece.style.setProperty('--cr', `${Math.round(Math.random() * 360 - 180)}deg`);
        frag.appendChild(piece);
      }

      state.confettiLayer.innerHTML = '';
      state.confettiLayer.appendChild(frag);
      setTimeout(() => {
        if (state.confettiLayer) state.confettiLayer.innerHTML = '';
      }, 1750);
    },

    _planeSvg() {
      return `
        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 22L44 10L30 38L21 26L4 22Z" fill="var(--trail-surface)" stroke="var(--trail-ink)" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M44 10L21 26L23 36L30 38" fill="var(--trail-accent)" fill-opacity="0.35" stroke="var(--trail-ink)" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M44 10L16 24" stroke="var(--trail-ink)" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      `;
    },

    _cloudsSvg() {
      return `
        <g fill="var(--trail-cloud-fill)" stroke="var(--trail-ink)" stroke-opacity="0.22" stroke-width="2">
          <path d="M90 68 C75 68 70 50 86 46 C92 30 118 28 128 42 C142 40 152 58 136 68 Z"/>
          <path d="M460 52 C445 52 442 36 456 32 C464 18 490 18 498 32 C512 32 518 48 504 52 Z"/>
          <path d="M890 74 C872 74 868 54 886 50 C894 32 924 30 936 46 C954 44 962 64 944 74 Z"/>
          <path d="M1380 56 C1366 56 1362 40 1376 36 C1384 22 1410 22 1418 36 C1432 36 1438 52 1424 56 Z"/>
          <path d="M1880 70 C1864 70 1860 52 1876 48 C1884 30 1914 28 1926 44 C1944 42 1952 62 1934 70 Z"/>
        </g>
      `;
    },

    _mountainsSvg() {
      return `
        <g fill="var(--trail-mountain-fill)" stroke="var(--trail-ink)" stroke-opacity="0.18" stroke-width="2" stroke-linejoin="round">
          <path d="M0 140 L110 52 L210 118 L320 34 L460 140 Z"/>
          <path d="M420 140 L540 48 L670 120 L790 28 L930 140 Z"/>
          <path d="M880 140 L1020 58 L1130 116 L1260 36 L1400 140 Z"/>
          <path d="M1350 140 L1490 50 L1610 118 L1740 30 L1890 140 Z"/>
          <path d="M1840 140 L1980 54 L2110 122 L2240 40 L2400 140 Z"/>
        </g>
      `;
    },

    _starsSvg() {
      const pts = [
        [110, 80, 2], [240, 190, 1.5], [390, 60, 2.2], [530, 250, 1.5], [680, 110, 1.8],
        [840, 480, 2], [990, 90, 1.6], [1150, 520, 2.2], [1310, 140, 1.5], [1490, 75, 2],
        [1650, 490, 1.8], [1810, 120, 2.2], [1980, 510, 1.6], [2160, 85, 2], [2310, 430, 1.8]
      ];
      return pts.map(([cx, cy, r]) =>
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--trail-ink)" />`
      ).join('');
    }
  };

  global.CareerTrail = CareerTrail;
})(window);
