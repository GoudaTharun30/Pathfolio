/**
 * Public Landing Page View — Scroll-Driven Pathfolio Experience
 * Supports Normal & Paper World themes, Light/Dark modes, and Off/Subtle/Smooth animations.
 */
const LandingView = {
  _lenis: null,
  _rafId: 0,
  _triggers: [],
  _onScrollNav: null,
  _onResizePath: null,
  _activeJourneyStep: 0,

  render() {
    return `
      <div class="landing-root" id="landing-root">
        <!-- Signature Continuous Path Line SVG -->
        <div class="landing-path-layer" aria-hidden="true">
          <svg id="landing-path-svg" class="landing-path-svg" preserveAspectRatio="none">
            <defs>
              <linearGradient id="lp-path-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="var(--accent, #6366f1)" />
                <stop offset="50%" stop-color="#38bdf8" />
                <stop offset="100%" stop-color="var(--accent, #6366f1)" />
              </linearGradient>
              <filter id="paper-wobble-filter">
                <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" />
              </filter>
            </defs>
            <path id="landing-path-bg" class="landing-path-bg" d="" />
            <path id="landing-path-draw" class="landing-path-draw" d="" />
          </svg>
        </div>

        <!-- 2. HERO SECTION -->
        <section class="hero-section landing-section-layer" id="home">
          <div class="container hero-grid">
            <div class="hero-left">
              <div class="hero-badge">
                <i class="fa-solid fa-sparkles"></i> Connected Career Ecosystem
              </div>
              <h1 class="hero-title">
                <span class="hero-line-wrap"><span class="hero-line">Build Your Career.</span></span>
                <span class="hero-line-wrap"><span class="hero-line"><span class="hero-highlight">Build Your Path.</span></span></span>
              </h1>
              <p class="hero-subtitle">
                Create your resume and portfolio, discover the right career path, plan your learning, build meaningful projects, and get AI-powered career guidance — all in one personal career sketchbook.
              </p>
              <div class="hero-ctas">
                <button class="btn btn-primary btn-lg btn-marker-blue" onclick="app.openSignUp()">
                  <i class="fa-solid fa-rocket"></i> Get Started
                </button>
                <button class="btn btn-secondary btn-lg" onclick="app.scrollToSection('features')">
                  <i class="fa-solid fa-compass"></i> Explore Pathfolio
                </button>
              </div>
            </div>

            <div class="hero-preview-wrap">
              <div class="hero-preview-card" id="hero-preview-card">
                <div class="hero-preview-top">
                  <span class="hero-preview-label">Example Dashboard Preview</span>
                  <span class="hero-preview-pill">Full Stack Track</span>
                </div>
                <div class="preview-progress-box">
                  <div class="preview-progress-head">
                    <span>Roadmap Progress</span>
                    <span id="hero-preview-pct">68%</span>
                  </div>
                  <div class="preview-progress-track">
                    <div class="preview-progress-fill" id="hero-preview-fill"></div>
                  </div>
                </div>
                <div class="preview-skills-row">
                  <span class="preview-skill-chip"><i class="fa-solid fa-check"></i> React</span>
                  <span class="preview-skill-chip"><i class="fa-solid fa-check"></i> Node.js</span>
                  <span class="preview-skill-chip"><i class="fa-solid fa-check"></i> MongoDB</span>
                  <span class="preview-skill-chip"><i class="fa-solid fa-check"></i> REST APIs</span>
                </div>
                <div class="preview-next-list">
                  <div class="preview-next-item"><i class="fa-solid fa-circle-check"></i><span>Week 4: Build JWT Auth Service</span></div>
                  <div class="preview-next-item"><i class="fa-regular fa-circle"></i><span>Next: Deploy Portfolio Project to Cloud</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 3. CONNECTED JOURNEY -->
        <section class="lp-journey-section landing-section-layer" id="connected-journey">
          <div class="container">
            <div class="section-header lp-reveal">
              <h2>One Connected Career Path</h2>
              <p class="section-subtitle">Pick a roadmap, plan it week by week, build recommended projects, and turn them into a resume and portfolio.</p>
            </div>

            <div class="journey-pin-grid" id="journey-pin-grid">
              <div class="journey-steps-col">
                <div class="journey-step-card is-active" data-step="0" onclick="LandingView.setJourneyStep(0)">
                  <div class="journey-step-kicker">01 • Roadmap</div>
                  <h3>Pick Your Career Roadmap</h3>
                  <p>Structured skill nodes light up as you master each level.</p>
                </div>
                <div class="journey-step-card" data-step="1" onclick="LandingView.setJourneyStep(1)">
                  <div class="journey-step-kicker">02 • Planner</div>
                  <h3>Plan Week by Week</h3>
                  <p>Weekly study tasks tick off automatically with your schedule.</p>
                </div>
                <div class="journey-step-card" data-step="2" onclick="LandingView.setJourneyStep(2)">
                  <div class="journey-step-kicker">03 • Projects</div>
                  <h3>Build Recommended Projects</h3>
                  <p>Skill-matched project specs slide in as you unlock milestones.</p>
                </div>
                <div class="journey-step-card" data-step="3" onclick="LandingView.setJourneyStep(3)">
                  <div class="journey-step-kicker">04 • Resume</div>
                  <h3>Generate Your Resume</h3>
                  <p>Completed projects drop directly into an ATS-ready sheet.</p>
                </div>
                <div class="journey-step-card" data-step="4" onclick="LandingView.setJourneyStep(4)">
                  <div class="journey-step-kicker">05 • Portfolio</div>
                  <h3>Publish Your Portfolio</h3>
                  <p>Your resume sheet unfolds into a clean developer portfolio.</p>
                </div>
              </div>

              <div class="journey-center-rail" aria-hidden="true">
                <div class="journey-rail-line"><div class="journey-rail-fill" id="journey-rail-fill"></div></div>
                ${[0, 1, 2, 3, 4].map(i => `<div class="journey-rail-dot ${i === 0 ? 'is-active' : ''}" data-dot="${i}"></div>`).join('')}
              </div>

              <div class="journey-stage-col">
                <div class="journey-visual-stage" id="journey-visual-stage">
                  <div class="journey-visual-panel is-active" data-panel="0">
                    <div class="jv-node-row">
                      <div class="jv-node lit"><i class="fa-solid fa-circle-check"></i> HTML, CSS &amp; Responsive Grid</div>
                      <div class="jv-node lit"><i class="fa-solid fa-circle-check"></i> Modern JavaScript &amp; Async APIs</div>
                      <div class="jv-node"><i class="fa-regular fa-circle-dot"></i> React State &amp; Routing</div>
                    </div>
                  </div>
                  <div class="journey-visual-panel" data-panel="1">
                    <div class="jv-task"><span><i class="fa-solid fa-square-check" style="color: var(--accent);"></i> Week 1: Semantic Layout</span><strong>Done</strong></div>
                    <div class="jv-task"><span><i class="fa-solid fa-square-check" style="color: var(--accent);"></i> Week 2: REST API Integration</span><strong>Done</strong></div>
                    <div class="jv-task"><span><i class="fa-regular fa-square"></i> Week 3: Auth &amp; Protected Routes</span><span>In Progress</span></div>
                  </div>
                  <div class="journey-visual-panel" data-panel="2">
                    <div class="jv-resume-sheet">
                      <div class="journey-step-kicker">Recommended Project • Medium</div>
                      <h4 style="margin: 0.25rem 0 0.5rem;">Full-Stack Task &amp; API Tracker</h4>
                      <p style="margin: 0; color: var(--lp-muted);">Built with Express, MongoDB, and JWT authentication — verified for your active roadmap.</p>
                    </div>
                  </div>
                  <div class="journey-visual-panel" data-panel="3">
                    <div class="jv-resume-sheet">
                      <div class="journey-step-kicker">ATS Resume Sheet</div>
                      <h4 style="margin: 0.25rem 0 0.5rem;">Selected Projects</h4>
                      <p style="margin: 0; color: var(--lp-muted);">• Full-Stack Task &amp; API Tracker — Engineered REST endpoints, JWT auth, and automated tests.</p>
                    </div>
                  </div>
                  <div class="journey-visual-panel" data-panel="4">
                    <div class="jv-portfolio-page">
                      <div class="journey-step-kicker">Live Portfolio Page</div>
                      <h4 style="margin: 0.25rem 0 0.5rem;">Developer Showcase</h4>
                      <p style="margin: 0; color: var(--lp-muted);">Interactive project cards, verified skills, and exportable HTML/CSS ready for recruiters.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 5. FEATURES BENTO GRID -->
        <section class="features-section landing-section-layer" id="features">
          <div class="container">
            <div class="section-header lp-reveal">
              <h2>Everything You Need for Career Growth</h2>
              <p class="section-subtitle">A unified platform replacing fragmented tools for resume building, roadmaps, project recommendations, and career planning.</p>
            </div>
            <div class="bento-grid">
              <div class="feature-card bento-wide lp-bento-card">
                <div class="feature-icon"><i class="fa-solid fa-map-location-dot"></i></div>
                <h3>Career Roadmaps</h3>
                <p>Explore structured learning levels for Full Stack, Backend, Data, Cloud/DevOps, and Cybersecurity tailored to your skills and background.</p>
              </div>
              <div class="feature-card lp-bento-card">
                <div class="feature-icon"><i class="fa-solid fa-list-check"></i></div>
                <h3>Learning Planner</h3>
                <p>Turn career roadmaps into actionable week-by-week todo tasks, set deadlines, track completion %, and prepare for interviews.</p>
              </div>
              <div class="feature-card lp-bento-card">
                <div class="feature-icon"><i class="fa-solid fa-rocket"></i></div>
                <h3>Project Recommendations</h3>
                <p>Get skill-matched project specifications designed to expand your capabilities and automatically feature on your profile upon completion.</p>
              </div>
              <div class="feature-card lp-bento-card">
                <div class="feature-icon"><i class="fa-solid fa-file-invoice"></i></div>
                <h3>Resume Builder</h3>
                <p>Generate clean, ATS-optimized software developer resumes powered by your profile data and customizable AI layout styles.</p>
              </div>
              <div class="feature-card lp-bento-card">
                <div class="feature-icon"><i class="fa-solid fa-laptop-code"></i></div>
                <h3>Portfolio Builder</h3>
                <p>Select modern portfolio templates or describe your custom design in natural language for AI-driven safe configuration rendering.</p>
              </div>
              <div class="feature-card bento-wide lp-bento-card">
                <div class="feature-icon"><i class="fa-solid fa-robot"></i></div>
                <h3>AI Career Assistant</h3>
                <p>Chat with a floating AI mentor aware of your active roadmap, completed skills, and learning goals for personalized career advice.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 6. HOW IT WORKS — ZIG-ZAG TIMELINE -->
        <section class="how-it-works-section landing-section-layer" id="how-it-works">
          <div class="container">
            <div class="section-header lp-reveal">
              <h2>How Pathfolio Works</h2>
              <p class="section-subtitle">Your step-by-step path from learning basics to landing your dream tech role.</p>
            </div>
            <div class="zigzag-timeline">
              ${[
                ['01', 'Create Profile', 'Add your background, branch, and current skills so every recommendation starts from where you are.'],
                ['02', 'Choose Career Path', 'Pick an engineering roadmap aligned with your target software role.'],
                ['03', 'Follow Roadmap', 'Work through structured milestones with weekly study plans and progress tracking.'],
                ['04', 'Build Projects', 'Complete real-world project briefs matched to your current roadmap stage.'],
                ['05', 'Create Resume & Portfolio', 'Turn verified skills and completed projects into an ATS resume and live portfolio.'],
                ['06', 'Prepare for Interviews', 'Use AI-guided interview prep tied directly to your roadmap and project work.']
              ].map(([num, title, desc]) => `
                <div class="zigzag-item lp-zigzag-item">
                  <div class="zigzag-card">
                    <h4>${title}</h4>
                    <p>${desc}</p>
                  </div>
                  <div class="zigzag-num-badge">${num}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- 7. FAQ SECTION -->
        <section class="faq-section landing-section-layer" id="faq">
          <div class="container">
            <div class="section-header lp-reveal">
              <h2>Frequently Asked Questions</h2>
              <p class="section-subtitle">Got questions? We've got answers.</p>
            </div>
            <div class="faq-accordion">
              <div class="faq-item active">
                <button type="button" class="faq-question" aria-expanded="true" onclick="LandingView.toggleFaq(this)">
                  <span>What is Pathfolio?</span>
                  <i class="fa-solid fa-chevron-down faq-icon"></i>
                </button>
                <div class="faq-answer">
                  <div class="faq-answer-inner">
                    Pathfolio is an all-in-one career platform for students and early-career software developers to plan learning, build projects, generate resumes, and construct portfolios.
                  </div>
                </div>
              </div>
              <div class="faq-item">
                <button type="button" class="faq-question" aria-expanded="false" onclick="LandingView.toggleFaq(this)">
                  <span>Is Pathfolio free to use?</span>
                  <i class="fa-solid fa-chevron-down faq-icon"></i>
                </button>
                <div class="faq-answer">
                  <div class="faq-answer-inner">
                    Yes! Pathfolio provides core career roadmaps, learning planners, resume generators, and project recommendations free of charge.
                  </div>
                </div>
              </div>
              <div class="faq-item">
                <button type="button" class="faq-question" aria-expanded="false" onclick="LandingView.toggleFaq(this)">
                  <span>How does the AI Assistant work?</span>
                  <i class="fa-solid fa-chevron-down faq-icon"></i>
                </button>
                <div class="faq-answer">
                  <div class="faq-answer-inner">
                    Our AI Assistant uses server-side provider abstraction (Gemini or OpenAI) and reads your profile skills and active roadmap context to give personalized guidance.
                  </div>
                </div>
              </div>
              <div class="faq-item">
                <button type="button" class="faq-question" aria-expanded="false" onclick="LandingView.toggleFaq(this)">
                  <span>Can I download my resume and portfolio?</span>
                  <i class="fa-solid fa-chevron-down faq-icon"></i>
                </button>
                <div class="faq-answer">
                  <div class="faq-answer-inner">
                    Yes! Resumes can be printed or exported to PDF, and portfolios can be previewed or exported as standalone HTML/CSS files.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 8. FINAL CTA -->
        <section class="final-cta-section landing-section-layer" id="final-cta">
          <div class="container">
            <div class="final-cta-card lp-reveal">
              <h2>Your path starts with one step.</h2>
              <button type="button" id="final-cta-btn" class="btn btn-primary btn-lg btn-marker-blue" onclick="app.openSignUp()">
                <i class="fa-solid fa-rocket"></i> Get Started
              </button>
            </div>
          </div>
        </section>

        <!-- 9. FOOTER -->
        <footer class="public-footer landing-section-layer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-col">
                <a href="/" class="logo" style="margin-bottom: 1rem; display: inline-flex;" onclick="event.preventDefault(); app.navigate('landing');">
                  <i class="fa-solid fa-compass"></i> Pathfolio<span>.</span>
                </a>
                <p style="font-size: 0.95rem; max-width: 320px; color: var(--lp-muted);">Empowering students and early-career developers to build meaningful software engineering careers.</p>
              </div>
              <div class="footer-col">
                <h5>Platform</h5>
                <ul class="footer-links">
                  <li><a href="/#features" onclick="event.preventDefault(); app.scrollToSection('features');">Features</a></li>
                  <li><a href="/#how-it-works" onclick="event.preventDefault(); app.scrollToSection('how-it-works');">How It Works</a></li>
                  <li><a href="/#faq" onclick="event.preventDefault(); app.scrollToSection('faq');">FAQ</a></li>
                </ul>
              </div>
              <div class="footer-col">
                <h5>Account</h5>
                <ul class="footer-links">
                  <li><a href="/login" onclick="event.preventDefault(); app.openSignIn();">Login</a></li>
                  <li><a href="/register" onclick="event.preventDefault(); app.openSignUp();">Sign Up</a></li>
                </ul>
              </div>
              <div class="footer-col">
                <h5>Legal</h5>
                <ul class="footer-links">
                  <li><a href="/#faq" onclick="event.preventDefault(); app.scrollToSection('faq');">Privacy Policy</a></li>
                  <li><a href="/#faq" onclick="event.preventDefault(); app.scrollToSection('faq');">Terms of Service</a></li>
                  <li><a href="/#faq" onclick="event.preventDefault(); app.scrollToSection('faq');">Contact Us</a></li>
                </ul>
              </div>
            </div>
            <div style="border-top: 1px solid var(--border-color); padding-top: 1.5rem; text-align: center; font-size: 0.9rem; color: var(--lp-muted);">
              &copy; ${new Date().getFullYear()} Pathfolio. All rights reserved. Built for developers.
            </div>
          </div>
        </footer>
      </div>
    `;
  },

  setJourneyStep(stepIdx) {
    this._activeJourneyStep = stepIdx;
    const root = document.getElementById('landing-root');
    if (!root) return;

    root.querySelectorAll('.journey-step-card').forEach((el, idx) => {
      el.classList.toggle('is-active', idx === stepIdx);
    });
    root.querySelectorAll('.journey-visual-panel').forEach((el, idx) => {
      el.classList.toggle('is-active', idx === stepIdx);
    });
    root.querySelectorAll('.journey-rail-dot').forEach((el, idx) => {
      el.classList.toggle('is-active', idx <= stepIdx);
    });

    const fill = document.getElementById('journey-rail-fill');
    if (fill) {
      fill.style.height = `${((stepIdx + 1) / 5) * 100}%`;
    }
  },

  getMotionMode() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'off';
    }
    const mode = window.themeManager?.config?.animations || 'subtle';
    return ['off', 'subtle', 'smooth'].includes(mode) ? mode : 'subtle';
  },

  buildContinuousPath() {
    const root = document.getElementById('landing-root');
    const svg = document.getElementById('landing-path-svg');
    const bgPath = document.getElementById('landing-path-bg');
    const drawPath = document.getElementById('landing-path-draw');
    const hero = document.getElementById('home');
    const ctaBtn = document.getElementById('final-cta-btn');
    if (!root || !svg || !bgPath || !drawPath || !hero || !ctaBtn) return 0;

    const rootRect = root.getBoundingClientRect();
    const w = rootRect.width;
    const h = root.scrollHeight;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

    const heroRect = hero.getBoundingClientRect();
    const ctaRect = ctaBtn.getBoundingClientRect();
    const startX = w * 0.5;
    const startY = Math.max(0, heroRect.bottom - rootRect.top - 12);
    const endX = ctaRect.left - rootRect.left + ctaRect.width / 2;
    const endY = Math.max(startY + 120, ctaRect.top - rootRect.top);

    const spanY = endY - startY;
    const sway = Math.min(280, w * 0.22);

    // Smooth continuous S-curve (matched tangent handles via C + S commands)
    const y1 = startY + spanY * 0.22;
    const y2 = startY + spanY * 0.45;
    const y3 = startY + spanY * 0.68;
    const y4 = startY + spanY * 0.88;

    const d = [
      `M ${startX} ${startY}`,
      `C ${startX + sway} ${startY + spanY * 0.08}, ${startX + sway} ${y1 - spanY * 0.08}, ${startX} ${y1}`,
      `S ${startX - sway} ${y2 - spanY * 0.08}, ${startX} ${y2}`,
      `S ${startX + sway} ${y3 - spanY * 0.08}, ${startX} ${y3}`,
      `S ${startX - sway * 0.85} ${y4 - spanY * 0.08}, ${startX} ${y4}`,
      `S ${endX} ${endY - spanY * 0.05}, ${endX} ${endY}`
    ].join(' ');

    bgPath.setAttribute('d', d);
    drawPath.setAttribute('d', d);

    const len = typeof drawPath.getTotalLength === 'function' ? drawPath.getTotalLength() : 0;
    return len;
  },

  initAnimations() {
    this.destroy();

    const header = document.getElementById('public-header');
    this._onScrollNav = () => {
      if (header) header.classList.toggle('scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', this._onScrollNav, { passive: true });
    this._onScrollNav();

    const mode = this.getMotionMode();
    const totalLen = this.buildContinuousPath();
    const drawPath = document.getElementById('landing-path-draw');

    if (mode === 'off' || !window.gsap || !window.ScrollTrigger) {
      if (drawPath && totalLen) {
        drawPath.style.strokeDasharray = 'none';
        drawPath.style.strokeDashoffset = '0';
      }
      document.querySelectorAll('.lp-zigzag-item').forEach(el => el.classList.add('is-filled'));
      return;
    }

    window.gsap.registerPlugin(window.ScrollTrigger);
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    // 1. Headline line-by-line rise (plays once, 0.6s ease-out)
    gsap.from('.hero-line', {
      y: 28,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      stagger: 0.12,
      clearProps: 'transform,opacity'
    });

    // 2. Section headers & Final CTA reveal
    document.querySelectorAll('.lp-reveal').forEach((el) => {
      const tween = gsap.from(el, {
        y: 20,
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true
        }
      });
      if (tween.scrollTrigger) this._triggers.push(tween.scrollTrigger);
    });

    // 3. Bento cards 80ms stagger reveal
    const bentoTween = gsap.from('.lp-bento-card', {
      y: 22,
      opacity: 0,
      duration: 0.55,
      ease: 'power2.out',
      stagger: 0.08,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.bento-grid',
        start: 'top 84%',
        once: true
      }
    });
    if (bentoTween.scrollTrigger) this._triggers.push(bentoTween.scrollTrigger);

    // 4. Zig-zag timeline steps fill on enter
    document.querySelectorAll('.lp-zigzag-item').forEach((el) => {
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 78%',
        once: true,
        onEnter: () => el.classList.add('is-filled')
      });
      this._triggers.push(st);
    });

    if (mode === 'subtle') {
      if (drawPath && totalLen) {
        drawPath.style.strokeDasharray = 'none';
        drawPath.style.strokeDashoffset = '0';
      }
      return;
    }

    // --- SMOOTH MODE ONLY: Lenis + Scrubbed Hero + Pinned Connected Journey + Path Draw ---
    if (window.Lenis) {
      this._lenis = new window.Lenis({
        duration: 1.05,
        smoothWheel: true
      });
      this._lenis.on('scroll', ScrollTrigger.update);
      const raf = (time) => {
        if (!this._lenis || document.hidden) {
          this._rafId = 0;
          return;
        }
        this._lenis.raf(time);
        this._rafId = requestAnimationFrame(raf);
      };
      this._onVisibilityChange = () => {
        if (document.hidden) {
          if (this._rafId) {
            cancelAnimationFrame(this._rafId);
            this._rafId = 0;
          }
        } else if (this._lenis && !this._rafId) {
          this._rafId = requestAnimationFrame(raf);
        }
      };
      document.addEventListener('visibilitychange', this._onVisibilityChange);
      if (!document.hidden) {
        this._rafId = requestAnimationFrame(raf);
      }
    }

    // Continuous path draw
    if (drawPath && totalLen > 0) {
      drawPath.style.strokeDasharray = `${totalLen}`;
      drawPath.style.strokeDashoffset = `${totalLen}`;
      const pathTween = gsap.to(drawPath, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '#landing-root',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4
        }
      });
      if (pathTween.scrollTrigger) this._triggers.push(pathTween.scrollTrigger);
    }

    // Hero preview flatten + progress fill
    const previewCard = document.getElementById('hero-preview-card');
    const previewFill = document.getElementById('hero-preview-fill');
    if (previewCard && window.innerWidth > 960) {
      const heroTween = gsap.to(previewCard, {
        rotateX: 0,
        rotateY: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4
        }
      });
      if (heroTween.scrollTrigger) this._triggers.push(heroTween.scrollTrigger);
    }
    if (previewFill) {
      const fillTween = gsap.fromTo(
        previewFill,
        { scaleX: 0.45 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom center',
            scrub: 0.4
          }
        }
      );
      if (fillTween.scrollTrigger) this._triggers.push(fillTween.scrollTrigger);
    }

    // Pinned Connected Journey on desktop (> 960px)
    const journeySection = document.getElementById('connected-journey');
    if (journeySection && window.innerWidth > 960) {
      const pinSt = ScrollTrigger.create({
        trigger: journeySection,
        start: 'top top+=72',
        end: '+=1400',
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const step = Math.min(4, Math.floor(self.progress * 5));
          if (step !== this._activeJourneyStep) {
            this.setJourneyStep(step);
          }
        }
      });
      this._triggers.push(pinSt);
    }

    this._onResizePath = () => {
      const len = this.buildContinuousPath();
      if (drawPath && len > 0 && mode === 'smooth') {
        drawPath.style.strokeDasharray = `${len}`;
      }
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', this._onResizePath);
  },

  refreshAnimations() {
    if (document.getElementById('landing-root')) {
      this.initAnimations();
    }
  },

  destroy() {
    if (this._onVisibilityChange) {
      document.removeEventListener('visibilitychange', this._onVisibilityChange);
      this._onVisibilityChange = null;
    }
    if (this._rafId) {
      cancelAnimationFrame(this._rafId);
      this._rafId = 0;
    }
    if (this._lenis) {
      this._lenis.destroy();
      this._lenis = null;
    }
    if (this._triggers.length) {
      this._triggers.forEach((st) => st && st.kill && st.kill());
      this._triggers = [];
    }
    if (this._onScrollNav) {
      window.removeEventListener('scroll', this._onScrollNav);
      this._onScrollNav = null;
    }
    if (this._onResizePath) {
      window.removeEventListener('resize', this._onResizePath);
      this._onResizePath = null;
    }
  },

  toggleFaq(button) {
    const item = button.closest('.faq-item');
    const wasActive = item.classList.contains('active');

    document.querySelectorAll('.faq-item').forEach(el => {
      el.classList.remove('active');
      const q = el.querySelector('.faq-question');
      if (q) q.setAttribute('aria-expanded', 'false');
    });

    if (!wasActive) {
      item.classList.add('active');
      button.setAttribute('aria-expanded', 'true');
    }
  }
};

window.LandingView = LandingView;
