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
  _onHeroMouseMove: null,
  _onHeroMouseLeave: null,
  _highlightTimer: null,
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
          <!-- Paper-only Open Sketchbook Background Layer -->
          <div class="paper-hero-doodles" aria-hidden="true">
            <div class="paper-coffee-ring"></div>
            <svg class="paper-hero-svg" viewBox="0 0 1440 720" preserveAspectRatio="none">
              <!-- Winding dashed route through the 4 cards (desktop >= 1024px) -->
              <g class="paper-hero-route-group">
                <path class="paper-hero-route-draw" pathLength="100"
                      d="M 160 150 C 90 280, 95 410, 180 515 C 320 650, 540 645, 720 632 C 920 620, 1140 645, 1265 515 C 1350 420, 1355 270, 1275 150" />
                <circle class="paper-hero-pin" cx="160" cy="150" r="6" />
                <circle class="paper-hero-pin" cx="180" cy="515" r="6" />
                <circle class="paper-hero-pin" cx="1265" cy="515" r="6" />
                <circle class="paper-hero-pin" cx="1275" cy="150" r="6" />
              </g>

              <!-- Faint pencil corner doodles (desktop >= 1024px) -->
              <g class="paper-doodle-desktop">
                <!-- Compass -->
                <g transform="translate(365, 68)">
                  <circle cx="0" cy="0" r="18" />
                  <path d="M0 -22 L4 -4 L22 0 L4 4 L0 22 L-4 4 L-22 0 L-4 -4 Z" />
                </g>
                <!-- Paper plane -->
                <path d="M 1035 76 L 1085 58 L 1068 96 L 1056 81 Z M 1085 58 L 1056 81" />
                <!-- Stars -->
                <path d="M 420 560 L 424 570 L 434 574 L 424 578 L 420 588 L 416 578 L 406 574 L 416 570 Z" />
                <path d="M 1020 565 L 1023 572 L 1030 575 L 1023 578 L 1020 585 L 1017 578 L 1010 575 L 1017 572 Z" />
                <!-- Arrow toward Get Started -->
                <path d="M 495 505 Q 545 480 595 462 M 582 456 L 597 461 L 588 474" />
              </g>

              <!-- Bottom hand-drawn mountain line + small flag (all widths) -->
              <g class="paper-hero-mountains">
                <path d="M 0 705 L 120 658 L 220 692 L 350 638 L 480 698 L 620 664 L 740 700 L 890 644 L 1020 696 L 1160 652 L 1300 694 L 1440 660" />
                <path d="M 890 644 L 890 618 M 890 618 L 912 625 L 890 632" class="paper-hero-flag" />
              </g>
            </svg>
            <svg class="paper-torn-edge" viewBox="0 0 1440 28" preserveAspectRatio="none">
              <path d="M0 14 L40 6 L85 18 L130 8 L175 20 L225 7 L270 17 L320 5 L370 19 L420 9 L470 21 L520 6 L575 18 L630 8 L685 20 L740 7 L795 19 L850 6 L905 18 L960 9 L1015 21 L1070 7 L1125 18 L1180 6 L1235 19 L1290 8 L1345 20 L1400 7 L1440 15 L1440 28 L0 28 Z" />
            </svg>
          </div>

          <div class="container hero-stage" id="hero-stage">
            <div class="hero-center">
              <div class="hero-badge">
                <i class="fa-solid fa-wand-magic-sparkles"></i> Connected Career Ecosystem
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

            <div class="hero-cards-layer">
              <!-- Top Left: Career Roadmaps -->
              <div class="hero-card-slot hero-card-slot--tl">
                <div class="hero-card-entrance" data-side="left">
                  <div class="hero-card-parallax" data-depth="10" data-drift-x="-40" data-drift-y="-20">
                    <div class="hero-card-float hero-card-float--1">
                      <button type="button" class="hero-float-card hero-float-card--tl" onclick="LandingView.focusFeatureCard('roadmaps')">
                        <span class="hf-tape" aria-hidden="true"></span>
                        <div class="hf-head">
                          <span class="hf-icon"><i class="fa-solid fa-map-location-dot"></i></span>
                          <div class="hf-titles">
                            <span class="hf-title">Career Roadmaps</span>
                            <span class="hf-context">Full Stack track, level by level</span>
                          </div>
                        </div>
                        <div class="hf-visual">
                          <div class="hf-progress-row">
                            <div class="hf-progress-track">
                              <div class="hf-progress-fill" id="hero-preview-fill" style="width: 68%;"></div>
                            </div>
                            <span class="hf-progress-pct">68%</span>
                          </div>
                          <div class="hf-skill-dots" aria-hidden="true">
                            <span class="hf-dot is-done"><i class="fa-solid fa-check"></i></span>
                            <span class="hf-dot is-done"><i class="fa-solid fa-check"></i></span>
                            <span class="hf-dot"></span>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Top Right: Learning Planner -->
              <div class="hero-card-slot hero-card-slot--tr">
                <div class="hero-card-entrance" data-side="right">
                  <div class="hero-card-parallax" data-depth="12" data-drift-x="40" data-drift-y="-20">
                    <div class="hero-card-float hero-card-float--2">
                      <button type="button" class="hero-float-card hero-float-card--tr" onclick="LandingView.focusFeatureCard('planner')">
                        <span class="hf-tape" aria-hidden="true"></span>
                        <div class="hf-head">
                          <span class="hf-icon"><i class="fa-solid fa-list-check"></i></span>
                          <div class="hf-titles">
                            <span class="hf-title">Learning Planner</span>
                            <span class="hf-context">Week 4: Build JWT Auth Service</span>
                          </div>
                        </div>
                        <div class="hf-visual">
                          <div class="hf-task-list">
                            <div class="hf-task-row is-done"><i class="fa-solid fa-circle-check"></i><span>Token middleware</span></div>
                            <div class="hf-task-row is-done"><i class="fa-solid fa-circle-check"></i><span>Refresh rotation</span></div>
                            <div class="hf-task-row"><i class="fa-regular fa-circle"></i><span>Role guard tests</span></div>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Bottom Left: Resume Builder -->
              <div class="hero-card-slot hero-card-slot--bl">
                <div class="hero-card-entrance" data-side="left">
                  <div class="hero-card-parallax" data-depth="9" data-drift-x="-40" data-drift-y="20">
                    <div class="hero-card-float hero-card-float--3">
                      <button type="button" class="hero-float-card hero-float-card--bl" onclick="LandingView.focusFeatureCard('resume')">
                        <span class="hf-tape" aria-hidden="true"></span>
                        <div class="hf-head">
                          <span class="hf-icon"><i class="fa-solid fa-file-invoice"></i></span>
                          <div class="hf-titles">
                            <span class="hf-title">Resume Builder</span>
                            <span class="hf-context">ATS-ready, from your profile and projects</span>
                          </div>
                        </div>
                        <div class="hf-visual">
                          <div class="hf-mini-resume">
                            <div class="hf-resume-top">
                              <span class="hf-line-bar hf-line-bar--title"></span>
                              <span class="hf-ats-tag">ATS</span>
                            </div>
                            <span class="hf-line-bar"></span>
                            <span class="hf-line-bar hf-line-bar--short"></span>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Bottom Right: Portfolio Builder -->
              <div class="hero-card-slot hero-card-slot--br">
                <div class="hero-card-entrance" data-side="right">
                  <div class="hero-card-parallax" data-depth="11" data-drift-x="40" data-drift-y="20">
                    <div class="hero-card-float hero-card-float--4">
                      <button type="button" class="hero-float-card hero-float-card--br" onclick="LandingView.focusFeatureCard('portfolio')">
                        <span class="hf-tape" aria-hidden="true"></span>
                        <div class="hf-head">
                          <span class="hf-icon"><i class="fa-solid fa-laptop-code"></i></span>
                          <div class="hf-titles">
                            <span class="hf-title">Portfolio Builder</span>
                            <span class="hf-context">Pick a template or describe your design</span>
                          </div>
                        </div>
                        <div class="hf-visual">
                          <div class="hf-mini-browser">
                            <div class="hf-browser-dots" aria-hidden="true"><span></span><span></span><span></span></div>
                            <div class="hf-browser-tiles">
                              <span class="hf-tile"></span>
                              <span class="hf-tile"></span>
                              <span class="hf-tile"></span>
                            </div>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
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
              <p class="section-subtitle">Create your profile, pick a roadmap, plan it week by week, build recommended projects, and turn them into a resume and portfolio.</p>
            </div>

            <div class="journey-pin-grid" id="journey-pin-grid">
              <div class="journey-steps-col">
                <div class="journey-step-card is-active" data-step="0" onclick="LandingView.setJourneyStep(0)">
                  <div class="journey-step-kicker">01 • Roadmap</div>
                  <h3>Pick Your Career Roadmap</h3>
                  <p>Structured skill nodes light up as you master each level and prepare for interviews.</p>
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
              <div class="feature-card bento-wide lp-bento-card" id="feature-card-roadmaps">
                <div class="feature-icon"><i class="fa-solid fa-map-location-dot"></i></div>
                <h3>Career Roadmaps</h3>
                <p>Explore structured learning levels for Full Stack, Backend, Data, Cloud/DevOps, and Cybersecurity tailored to your skills and background.</p>
              </div>
              <div class="feature-card lp-bento-card" id="feature-card-planner">
                <div class="feature-icon"><i class="fa-solid fa-list-check"></i></div>
                <h3>Learning Planner</h3>
                <p>Turn career roadmaps into actionable week-by-week todo tasks, set deadlines, track completion %, and prepare for interviews.</p>
              </div>
              <div class="feature-card lp-bento-card" id="feature-card-projects">
                <div class="feature-icon"><i class="fa-solid fa-rocket"></i></div>
                <h3>Project Recommendations</h3>
                <p>Get skill-matched project specifications designed to expand your capabilities and automatically feature on your profile upon completion.</p>
              </div>
              <div class="feature-card lp-bento-card" id="feature-card-resume">
                <div class="feature-icon"><i class="fa-solid fa-file-invoice"></i></div>
                <h3>Resume Builder</h3>
                <p>Generate clean, ATS-optimized software developer resumes powered by your profile data and customizable AI layout styles.</p>
              </div>
              <div class="feature-card lp-bento-card" id="feature-card-portfolio">
                <div class="feature-icon"><i class="fa-solid fa-laptop-code"></i></div>
                <h3>Portfolio Builder</h3>
                <p>Select modern portfolio templates or describe your custom design in natural language for AI-driven safe configuration rendering.</p>
              </div>
              <div class="feature-card bento-wide lp-bento-card" id="feature-card-ai">
                <div class="feature-icon"><i class="fa-solid fa-robot"></i></div>
                <h3>AI Career Assistant</h3>
                <p>Chat with a floating AI mentor aware of your active roadmap, completed skills, and learning goals for personalized career advice.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 6. FAQ SECTION -->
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
                  <li><a href="/#connected-journey" onclick="event.preventDefault(); app.scrollToSection('connected-journey');">How It Works</a></li>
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
            </div>
            <div style="border-top: 1px solid var(--border-color); padding-top: 1.5rem; text-align: center; font-size: 0.9rem; color: var(--lp-muted);">
              &copy; ${new Date().getFullYear()} Pathfolio. All rights reserved. Built for developers.
            </div>
          </div>
        </footer>
      </div>
    `;
  },

  focusFeatureCard(key) {
    const card = document.getElementById(`feature-card-${key}`);
    if (!card) return;
    card.scrollIntoView({ behavior: this.getMotionMode() === 'off' ? 'auto' : 'smooth', block: 'center' });
    document.querySelectorAll('.feature-card.is-highlighted').forEach(el => el.classList.remove('is-highlighted'));
    card.classList.add('is-highlighted');
    if (this._highlightTimer) clearTimeout(this._highlightTimer);
    this._highlightTimer = setTimeout(() => {
      card.classList.remove('is-highlighted');
      this._highlightTimer = null;
    }, 1800);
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
    const landingRoot = document.getElementById('landing-root');
    if (landingRoot) {
      landingRoot.classList.toggle('lp-motion-off', mode === 'off');
    }
    const totalLen = this.buildContinuousPath();
    const drawPath = document.getElementById('landing-path-draw');

    if (mode === 'off' || !window.gsap || !window.ScrollTrigger) {
      if (drawPath && totalLen) {
        drawPath.style.strokeDasharray = 'none';
        drawPath.style.strokeDashoffset = '0';
      }
      return;
    }

    window.gsap.registerPlugin(window.ScrollTrigger);
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    // 1. Headline line-by-line rise, then cards fly in from their side, staggered
    const heroTl = gsap.timeline();
    heroTl.from('.hero-line', {
      y: 28,
      opacity: 0,
      duration: 0.55,
      ease: 'power2.out',
      stagger: 0.1,
      clearProps: 'transform,opacity'
    });
    heroTl.from('.hero-card-entrance', {
      x: (i, el) => (el.dataset.side === 'right' ? 36 : -36),
      y: 14,
      opacity: 0,
      duration: 0.55,
      ease: 'power2.out',
      stagger: 0.08,
      clearProps: 'transform,opacity'
    }, '-=0.25');

    // Progress bar animates to its full labelled value (68%) on load
    const previewFill = document.getElementById('hero-preview-fill');
    if (previewFill) {
      gsap.fromTo(
        previewFill,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.85, ease: 'power2.out', delay: 0.35, clearProps: 'transform' }
      );
    }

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

    if (mode === 'subtle') {
      if (drawPath && totalLen) {
        drawPath.style.strokeDasharray = 'none';
        drawPath.style.strokeDashoffset = '0';
      }
      return;
    }

    // --- SMOOTH MODE ONLY: Lenis + Pointer Parallax + Scroll Drift + Pinned Connected Journey + Path Draw ---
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

    // Smooth mode: mouse-only gentle pointer parallax (max 12px) + scroll drift apart
    const heroStage = document.getElementById('hero-stage');
    const parallaxEls = Array.from(document.querySelectorAll('.hero-card-parallax'));
    if (heroStage && parallaxEls.length && window.innerWidth >= 1024) {
      const canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (canHover) {
        this._onHeroMouseMove = (e) => {
          const rect = heroStage.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
          parallaxEls.forEach((el) => {
            const depth = Math.min(12, Number(el.dataset.depth) || 10);
            gsap.to(el, {
              x: Math.max(-12, Math.min(12, nx * depth)),
              y: Math.max(-12, Math.min(12, ny * depth)),
              duration: 0.45,
              ease: 'power2.out',
              overwrite: 'auto'
            });
          });
        };
        this._onHeroMouseLeave = () => {
          parallaxEls.forEach((el) => {
            gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'power2.out', overwrite: 'auto' });
          });
        };
        heroStage.addEventListener('mousemove', this._onHeroMouseMove);
        heroStage.addEventListener('mouseleave', this._onHeroMouseLeave);
      }

      parallaxEls.forEach((el) => {
        const driftX = Number(el.dataset.driftX) || 0;
        const driftY = Number(el.dataset.driftY) || 0;
        const driftTween = gsap.to(el.closest('.hero-card-slot'), {
          x: driftX,
          y: driftY,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.4
          }
        });
        if (driftTween.scrollTrigger) this._triggers.push(driftTween.scrollTrigger);
      });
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
    if (this._highlightTimer) {
      clearTimeout(this._highlightTimer);
      this._highlightTimer = null;
    }
    const heroStage = document.getElementById('hero-stage');
    if (heroStage && this._onHeroMouseMove) {
      heroStage.removeEventListener('mousemove', this._onHeroMouseMove);
    }
    if (heroStage && this._onHeroMouseLeave) {
      heroStage.removeEventListener('mouseleave', this._onHeroMouseLeave);
    }
    this._onHeroMouseMove = null;
    this._onHeroMouseLeave = null;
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
