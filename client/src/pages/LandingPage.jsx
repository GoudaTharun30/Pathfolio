import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const { openSignUp } = useAuth();
  const { config } = useTheme();
  const navigate = useNavigate();

  const [activeJourneyStep, setActiveJourneyStep] = useState(0);
  const [activeFaqIndex, setActiveFaqIndex] = useState(0);
  const [highlightedFeature, setHighlightedFeature] = useState(null);

  const rootRef = useRef(null);
  const heroStageRef = useRef(null);
  const pathSvgRef = useRef(null);
  const pathBgRef = useRef(null);
  const pathDrawRef = useRef(null);
  const heroSectionRef = useRef(null);
  const finalCtaBtnRef = useRef(null);
  const highlightTimerRef = useRef(null);
  const activeStepRef = useRef(0);

  const getMotionMode = () => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'off';
    }
    const mode = config?.animations || 'subtle';
    return ['off', 'subtle', 'smooth'].includes(mode) ? mode : 'subtle';
  };

  const motionMode = getMotionMode();

  const buildContinuousPath = () => {
    const root = rootRef.current;
    const svg = pathSvgRef.current;
    const bgPath = pathBgRef.current;
    const drawPath = pathDrawRef.current;
    const hero = heroSectionRef.current;
    const ctaBtn = finalCtaBtnRef.current;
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

    return typeof drawPath.getTotalLength === 'function' ? drawPath.getTotalLength() : 0;
  };

  useEffect(() => {
    const header = document.getElementById('public-header');
    const onScrollNav = () => {
      if (header) header.classList.toggle('scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScrollNav, { passive: true });
    onScrollNav();

    const mode = getMotionMode();
    const totalLen = buildContinuousPath();
    const drawPath = pathDrawRef.current;

    if (mode === 'off') {
      if (drawPath && totalLen) {
        drawPath.style.strokeDasharray = 'none';
        drawPath.style.strokeDashoffset = '0';
      }
      return () => {
        window.removeEventListener('scroll', onScrollNav);
        if (header) header.classList.remove('scrolled');
      };
    }

    const triggers = [];
    const ctx = gsap.context(() => {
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

      const previewFill = document.getElementById('hero-preview-fill');
      if (previewFill) {
        gsap.fromTo(
          previewFill,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.85, ease: 'power2.out', delay: 0.35, clearProps: 'transform' }
        );
      }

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
        if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
      });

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
      if (bentoTween.scrollTrigger) triggers.push(bentoTween.scrollTrigger);
    }, rootRef);

    let lenis = null;
    let rafId = 0;
    let onVisibilityChange = null;
    let onHeroMouseMove = null;
    let onHeroMouseLeave = null;
    let onResizePath = null;
    const heroStage = heroStageRef.current;

    if (mode === 'subtle') {
      if (drawPath && totalLen) {
        drawPath.style.strokeDasharray = 'none';
        drawPath.style.strokeDashoffset = '0';
      }
    } else {
      lenis = new Lenis({ duration: 1.05, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      const raf = (time) => {
        if (!lenis || document.hidden) {
          rafId = 0;
          return;
        }
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      onVisibilityChange = () => {
        if (document.hidden) {
          if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        } else if (lenis && !rafId) {
          rafId = requestAnimationFrame(raf);
        }
      };
      document.addEventListener('visibilitychange', onVisibilityChange);
      if (!document.hidden) {
        rafId = requestAnimationFrame(raf);
      }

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
        if (pathTween.scrollTrigger) triggers.push(pathTween.scrollTrigger);
      }

      const parallaxEls = Array.from(document.querySelectorAll('.hero-card-parallax'));
      if (heroStage && parallaxEls.length && window.innerWidth >= 1024) {
        const canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        if (canHover) {
          onHeroMouseMove = (e) => {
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
          onHeroMouseLeave = () => {
            parallaxEls.forEach((el) => {
              gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'power2.out', overwrite: 'auto' });
            });
          };
          heroStage.addEventListener('mousemove', onHeroMouseMove);
          heroStage.addEventListener('mouseleave', onHeroMouseLeave);
        }

        parallaxEls.forEach((el) => {
          const driftX = Number(el.dataset.driftX) || 0;
          const driftY = Number(el.dataset.driftY) || 0;
          const slot = el.closest('.hero-card-slot');
          if (slot) {
            const driftTween = gsap.to(slot, {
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
            if (driftTween.scrollTrigger) triggers.push(driftTween.scrollTrigger);
          }
        });
      }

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
            if (step !== activeStepRef.current) {
              activeStepRef.current = step;
              setActiveJourneyStep(step);
            }
          }
        });
        triggers.push(pinSt);
      }

      onResizePath = () => {
        const len = buildContinuousPath();
        if (drawPath && len > 0) {
          drawPath.style.strokeDasharray = `${len}`;
        }
        ScrollTrigger.refresh();
      };
      window.addEventListener('resize', onResizePath);
    }

    return () => {
      window.removeEventListener('scroll', onScrollNav);
      if (header) header.classList.remove('scrolled');
      if (onVisibilityChange) document.removeEventListener('visibilitychange', onVisibilityChange);
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
      if (heroStage && onHeroMouseMove) heroStage.removeEventListener('mousemove', onHeroMouseMove);
      if (heroStage && onHeroMouseLeave) heroStage.removeEventListener('mouseleave', onHeroMouseLeave);
      if (onResizePath) window.removeEventListener('resize', onResizePath);
      triggers.forEach(st => st && st.kill && st.kill());
      ctx.revert();
    };
  }, [config?.animations]);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const focusFeatureCard = (key) => {
    const card = document.getElementById(`feature-card-${key}`);
    if (!card) return;
    card.scrollIntoView({ behavior: motionMode === 'off' ? 'auto' : 'smooth', block: 'center' });
    setHighlightedFeature(key);
    if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
    highlightTimerRef.current = setTimeout(() => {
      setHighlightedFeature(null);
      highlightTimerRef.current = null;
    }, 1800);
  };

  const handleSelectJourneyStep = (stepIdx) => {
    activeStepRef.current = stepIdx;
    setActiveJourneyStep(stepIdx);
  };

  const faqs = [
    {
      q: 'What is Pathfolio?',
      a: 'Pathfolio is an all-in-one career platform for students and early-career software developers to plan learning, build projects, generate resumes, and construct portfolios.'
    },
    {
      q: 'Is Pathfolio free to use?',
      a: 'Yes! Pathfolio provides core career roadmaps, learning planners, resume generators, and project recommendations free of charge.'
    },
    {
      q: 'How does the AI Assistant work?',
      a: 'Our AI Assistant uses server-side provider abstraction (Gemini or OpenAI) and reads your profile skills and active roadmap context to give personalized guidance.'
    },
    {
      q: 'Can I download my resume and portfolio?',
      a: 'Yes! Resumes can be printed or exported to PDF, and portfolios can be previewed or exported as standalone HTML/CSS files.'
    }
  ];

  const journeySteps = [
    { kicker: '01 • Roadmap', title: 'Pick Your Career Roadmap', desc: 'Structured skill nodes light up as you master each level and prepare for interviews.' },
    { kicker: '02 • Planner', title: 'Plan Week by Week', desc: 'Weekly study tasks tick off automatically with your schedule.' },
    { kicker: '03 • Projects', title: 'Build Recommended Projects', desc: 'Skill-matched project specs slide in as you unlock milestones.' },
    { kicker: '04 • Resume', title: 'Generate Your Resume', desc: 'Completed projects drop directly into an ATS-ready sheet.' },
    { kicker: '05 • Portfolio', title: 'Publish Your Portfolio', desc: 'Your resume sheet unfolds into a clean developer portfolio.' }
  ];

  return (
    <div className={`landing-root${motionMode === 'off' ? ' lp-motion-off' : ''}`} id="landing-root" ref={rootRef}>
      {/* Signature Continuous Path Line SVG */}
      <div className="landing-path-layer" aria-hidden="true">
        <svg id="landing-path-svg" ref={pathSvgRef} className="landing-path-svg" preserveAspectRatio="none">
          <defs>
            <linearGradient id="lp-path-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--accent, #6366f1)" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="var(--accent, #6366f1)" />
            </linearGradient>
            <filter id="paper-wobble-filter">
              <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" />
            </filter>
          </defs>
          <path id="landing-path-bg" ref={pathBgRef} className="landing-path-bg" d="" />
          <path id="landing-path-draw" ref={pathDrawRef} className="landing-path-draw" d="" />
        </svg>
      </div>

      {/* 2. HERO SECTION */}
      <section className="hero-section landing-section-layer" id="home" ref={heroSectionRef}>
        <div className="paper-hero-doodles" aria-hidden="true">
          <div className="paper-coffee-ring" />
          <svg className="paper-hero-svg" viewBox="0 0 1440 720" preserveAspectRatio="none">
            <g className="paper-hero-route-group">
              <path
                className="paper-hero-route-draw"
                pathLength="100"
                d="M 160 150 C 90 280, 95 410, 180 515 C 320 650, 540 645, 720 632 C 920 620, 1140 645, 1265 515 C 1350 420, 1355 270, 1275 150"
              />
              <circle className="paper-hero-pin" cx="160" cy="150" r="6" />
              <circle className="paper-hero-pin" cx="180" cy="515" r="6" />
              <circle className="paper-hero-pin" cx="1265" cy="515" r="6" />
              <circle className="paper-hero-pin" cx="1275" cy="150" r="6" />
            </g>
            <g className="paper-doodle-desktop">
              <g transform="translate(365, 68)">
                <circle cx="0" cy="0" r="18" />
                <path d="M0 -22 L4 -4 L22 0 L4 4 L0 22 L-4 4 L-22 0 L-4 -4 Z" />
              </g>
              <path d="M 1035 76 L 1085 58 L 1068 96 L 1056 81 Z M 1085 58 L 1056 81" />
              <path d="M 420 560 L 424 570 L 434 574 L 424 578 L 420 588 L 416 578 L 406 574 L 416 570 Z" />
              <path d="M 1020 565 L 1023 572 L 1030 575 L 1023 578 L 1020 585 L 1017 578 L 1010 575 L 1017 572 Z" />
              <path d="M 495 505 Q 545 480 595 462 M 582 456 L 597 461 L 588 474" />
            </g>
            <g className="paper-hero-mountains">
              <path d="M 0 705 L 120 658 L 220 692 L 350 638 L 480 698 L 620 664 L 740 700 L 890 644 L 1020 696 L 1160 652 L 1300 694 L 1440 660" />
              <path d="M 890 644 L 890 618 M 890 618 L 912 625 L 890 632" className="paper-hero-flag" />
            </g>
          </svg>
          <svg className="paper-torn-edge" viewBox="0 0 1440 28" preserveAspectRatio="none">
            <path d="M0 14 L40 6 L85 18 L130 8 L175 20 L225 7 L270 17 L320 5 L370 19 L420 9 L470 21 L520 6 L575 18 L630 8 L685 20 L740 7 L795 19 L850 6 L905 18 L960 9 L1015 21 L1070 7 L1125 18 L1180 6 L1235 19 L1290 8 L1345 20 L1400 7 L1440 15 L1440 28 L0 28 Z" />
          </svg>
        </div>

        <div className="container hero-stage" id="hero-stage" ref={heroStageRef}>
          <div className="hero-center">
            <div className="hero-badge">
              <i className="fa-solid fa-wand-magic-sparkles" /> Connected Career Ecosystem
            </div>
            <h1 className="hero-title">
              <span className="hero-line-wrap"><span className="hero-line">Build Your Career.</span></span>
              <span className="hero-line-wrap"><span className="hero-line"><span className="hero-highlight">Build Your Path.</span></span></span>
            </h1>
            <p className="hero-subtitle">
              Create your resume and portfolio, discover the right career path, plan your learning, build meaningful projects, and get AI-powered career guidance — all in one personal career sketchbook.
            </p>
            <div className="hero-ctas">
              <button className="btn btn-primary btn-lg btn-marker-blue" onClick={() => openSignUp()}>
                <i className="fa-solid fa-rocket" /> Get Started
              </button>
              <button className="btn btn-secondary btn-lg" onClick={() => scrollToSection('features')}>
                <i className="fa-solid fa-compass" /> Explore Pathfolio
              </button>
            </div>
          </div>

          <div className="hero-cards-layer">
            {/* Top Left: Career Roadmaps */}
            <div className="hero-card-slot hero-card-slot--tl">
              <div className="hero-card-entrance" data-side="left">
                <div className="hero-card-parallax" data-depth="10" data-drift-x="-40" data-drift-y="-20">
                  <div className="hero-card-float hero-card-float--1">
                    <button type="button" className="hero-float-card hero-float-card--tl" onClick={() => focusFeatureCard('roadmaps')}>
                      <span className="hf-tape" aria-hidden="true" />
                      <div className="hf-head">
                        <span className="hf-icon"><i className="fa-solid fa-map-location-dot" /></span>
                        <div className="hf-titles">
                          <span className="hf-title">Career Roadmaps</span>
                          <span className="hf-context">Full Stack track, level by level</span>
                        </div>
                      </div>
                      <div className="hf-visual">
                        <div className="hf-progress-row">
                          <div className="hf-progress-track">
                            <div className="hf-progress-fill" id="hero-preview-fill" style={{ width: '68%' }} />
                          </div>
                          <span className="hf-progress-pct">68%</span>
                        </div>
                        <div className="hf-skill-dots" aria-hidden="true">
                          <span className="hf-dot is-done"><i className="fa-solid fa-check" /></span>
                          <span className="hf-dot is-done"><i className="fa-solid fa-check" /></span>
                          <span className="hf-dot" />
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Right: Learning Planner */}
            <div className="hero-card-slot hero-card-slot--tr">
              <div className="hero-card-entrance" data-side="right">
                <div className="hero-card-parallax" data-depth="12" data-drift-x="40" data-drift-y="-20">
                  <div className="hero-card-float hero-card-float--2">
                    <button type="button" className="hero-float-card hero-float-card--tr" onClick={() => focusFeatureCard('planner')}>
                      <span className="hf-tape" aria-hidden="true" />
                      <div className="hf-head">
                        <span className="hf-icon"><i className="fa-solid fa-list-check" /></span>
                        <div className="hf-titles">
                          <span className="hf-title">Learning Planner</span>
                          <span className="hf-context">Week 4: Build JWT Auth Service</span>
                        </div>
                      </div>
                      <div className="hf-visual">
                        <div className="hf-task-list">
                          <div className="hf-task-row is-done"><i className="fa-solid fa-circle-check" /><span>Token middleware</span></div>
                          <div className="hf-task-row is-done"><i className="fa-solid fa-circle-check" /><span>Refresh rotation</span></div>
                          <div className="hf-task-row"><i className="fa-regular fa-circle" /><span>Role guard tests</span></div>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Left: Resume Builder */}
            <div className="hero-card-slot hero-card-slot--bl">
              <div className="hero-card-entrance" data-side="left">
                <div className="hero-card-parallax" data-depth="9" data-drift-x="-40" data-drift-y="20">
                  <div className="hero-card-float hero-card-float--3">
                    <button type="button" className="hero-float-card hero-float-card--bl" onClick={() => focusFeatureCard('resume')}>
                      <span className="hf-tape" aria-hidden="true" />
                      <div className="hf-head">
                        <span className="hf-icon"><i className="fa-solid fa-file-invoice" /></span>
                        <div className="hf-titles">
                          <span className="hf-title">Resume Builder</span>
                          <span className="hf-context">ATS-ready, from your profile and projects</span>
                        </div>
                      </div>
                      <div className="hf-visual">
                        <div className="hf-mini-resume">
                          <div className="hf-resume-top">
                            <span className="hf-line-bar hf-line-bar--title" />
                            <span className="hf-ats-tag">ATS</span>
                          </div>
                          <span className="hf-line-bar" />
                          <span className="hf-line-bar hf-line-bar--short" />
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Right: Portfolio Builder */}
            <div className="hero-card-slot hero-card-slot--br">
              <div className="hero-card-entrance" data-side="right">
                <div className="hero-card-parallax" data-depth="11" data-drift-x="40" data-drift-y="20">
                  <div className="hero-card-float hero-card-float--4">
                    <button type="button" className="hero-float-card hero-float-card--br" onClick={() => focusFeatureCard('portfolio')}>
                      <span className="hf-tape" aria-hidden="true" />
                      <div className="hf-head">
                        <span className="hf-icon"><i className="fa-solid fa-laptop-code" /></span>
                        <div className="hf-titles">
                          <span className="hf-title">Portfolio Builder</span>
                          <span className="hf-context">Pick a template or describe your design</span>
                        </div>
                      </div>
                      <div className="hf-visual">
                        <div className="hf-mini-browser">
                          <div className="hf-browser-dots" aria-hidden="true"><span /><span /><span /></div>
                          <div className="hf-browser-tiles">
                            <span className="hf-tile" />
                            <span className="hf-tile" />
                            <span className="hf-tile" />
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

      {/* 3. CONNECTED JOURNEY */}
      <section className="lp-journey-section landing-section-layer" id="connected-journey">
        <div className="container">
          <div className="section-header lp-reveal">
            <h2>One Connected Career Path</h2>
            <p className="section-subtitle">Create your profile, pick a roadmap, plan it week by week, build recommended projects, and turn them into a resume and portfolio.</p>
          </div>

          <div className="journey-pin-grid" id="journey-pin-grid">
            <div className="journey-steps-col">
              {journeySteps.map((step, idx) => (
                <div
                  key={step.kicker}
                  className={`journey-step-card${activeJourneyStep === idx ? ' is-active' : ''}`}
                  data-step={idx}
                  onClick={() => handleSelectJourneyStep(idx)}
                >
                  <div className="journey-step-kicker">{step.kicker}</div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="journey-center-rail" aria-hidden="true">
              <div className="journey-rail-line">
                <div className="journey-rail-fill" id="journey-rail-fill" style={{ height: `${((activeJourneyStep + 1) / 5) * 100}%` }} />
              </div>
              {[0, 1, 2, 3, 4].map(i => (
                <div key={i} className={`journey-rail-dot${i <= activeJourneyStep ? ' is-active' : ''}`} data-dot={i} />
              ))}
            </div>

            <div className="journey-stage-col">
              <div className="journey-visual-stage" id="journey-visual-stage">
                <div className={`journey-visual-panel${activeJourneyStep === 0 ? ' is-active' : ''}`} data-panel="0">
                  <div className="jv-node-row">
                    <div className="jv-node lit"><i className="fa-solid fa-circle-check" /> HTML, CSS &amp; Responsive Grid</div>
                    <div className="jv-node lit"><i className="fa-solid fa-circle-check" /> Modern JavaScript &amp; Async APIs</div>
                    <div className="jv-node"><i className="fa-regular fa-circle-dot" /> React State &amp; Routing</div>
                  </div>
                </div>
                <div className={`journey-visual-panel${activeJourneyStep === 1 ? ' is-active' : ''}`} data-panel="1">
                  <div className="jv-task"><span><i className="fa-solid fa-square-check" style={{ color: 'var(--accent)' }} /> Week 1: Semantic Layout</span><strong>Done</strong></div>
                  <div className="jv-task"><span><i className="fa-solid fa-square-check" style={{ color: 'var(--accent)' }} /> Week 2: REST API Integration</span><strong>Done</strong></div>
                  <div className="jv-task"><span><i className="fa-regular fa-square" /> Week 3: Auth &amp; Protected Routes</span><span>In Progress</span></div>
                </div>
                <div className={`journey-visual-panel${activeJourneyStep === 2 ? ' is-active' : ''}`} data-panel="2">
                  <div className="jv-resume-sheet">
                    <div className="journey-step-kicker">Recommended Project • Medium</div>
                    <h4 style={{ margin: '0.25rem 0 0.5rem' }}>Full-Stack Task &amp; API Tracker</h4>
                    <p style={{ margin: 0, color: 'var(--lp-muted)' }}>Built with Express, MongoDB, and JWT authentication — verified for your active roadmap.</p>
                  </div>
                </div>
                <div className={`journey-visual-panel${activeJourneyStep === 3 ? ' is-active' : ''}`} data-panel="3">
                  <div className="jv-resume-sheet">
                    <div className="journey-step-kicker">ATS Resume Sheet</div>
                    <h4 style={{ margin: '0.25rem 0 0.5rem' }}>Selected Projects</h4>
                    <p style={{ margin: 0, color: 'var(--lp-muted)' }}>• Full-Stack Task &amp; API Tracker — Engineered REST endpoints, JWT auth, and automated tests.</p>
                  </div>
                </div>
                <div className={`journey-visual-panel${activeJourneyStep === 4 ? ' is-active' : ''}`} data-panel="4">
                  <div className="jv-portfolio-page">
                    <div className="journey-step-kicker">Live Portfolio Page</div>
                    <h4 style={{ margin: '0.25rem 0 0.5rem' }}>Developer Showcase</h4>
                    <p style={{ margin: 0, color: 'var(--lp-muted)' }}>Interactive project cards, verified skills, and exportable HTML/CSS ready for recruiters.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURES BENTO GRID */}
      <section className="features-section landing-section-layer" id="features">
        <div className="container">
          <div className="section-header lp-reveal">
            <h2>Everything You Need for Career Growth</h2>
            <p className="section-subtitle">A unified platform replacing fragmented tools for resume building, roadmaps, project recommendations, and career planning.</p>
          </div>
          <div className="bento-grid">
            <div className={`feature-card bento-wide lp-bento-card${highlightedFeature === 'roadmaps' ? ' is-highlighted' : ''}`} id="feature-card-roadmaps">
              <div className="feature-icon"><i className="fa-solid fa-map-location-dot" /></div>
              <h3>Career Roadmaps</h3>
              <p>Explore structured learning levels for Full Stack, Backend, Data, Cloud/DevOps, and Cybersecurity tailored to your skills and background.</p>
            </div>
            <div className={`feature-card lp-bento-card${highlightedFeature === 'planner' ? ' is-highlighted' : ''}`} id="feature-card-planner">
              <div className="feature-icon"><i className="fa-solid fa-list-check" /></div>
              <h3>Learning Planner</h3>
              <p>Turn career roadmaps into actionable week-by-week todo tasks, set deadlines, track completion %, and prepare for interviews.</p>
            </div>
            <div className={`feature-card lp-bento-card${highlightedFeature === 'projects' ? ' is-highlighted' : ''}`} id="feature-card-projects">
              <div className="feature-icon"><i className="fa-solid fa-rocket" /></div>
              <h3>Project Recommendations</h3>
              <p>Get skill-matched project specifications designed to expand your capabilities and automatically feature on your profile upon completion.</p>
            </div>
            <div className={`feature-card lp-bento-card${highlightedFeature === 'resume' ? ' is-highlighted' : ''}`} id="feature-card-resume">
              <div className="feature-icon"><i className="fa-solid fa-file-invoice" /></div>
              <h3>Resume Builder</h3>
              <p>Generate clean, ATS-optimized software developer resumes powered by your profile data and customizable AI layout styles.</p>
            </div>
            <div className={`feature-card lp-bento-card${highlightedFeature === 'portfolio' ? ' is-highlighted' : ''}`} id="feature-card-portfolio">
              <div className="feature-icon"><i className="fa-solid fa-laptop-code" /></div>
              <h3>Portfolio Builder</h3>
              <p>Select modern portfolio templates or describe your custom design in natural language for AI-driven safe configuration rendering.</p>
            </div>
            <div className={`feature-card bento-wide lp-bento-card${highlightedFeature === 'ai' ? ' is-highlighted' : ''}`} id="feature-card-ai">
              <div className="feature-icon"><i className="fa-solid fa-robot" /></div>
              <h3>AI Career Assistant</h3>
              <p>Chat with a floating AI mentor aware of your active roadmap, completed skills, and learning goals for personalized career advice.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section className="faq-section landing-section-layer" id="faq">
        <div className="container">
          <div className="section-header lp-reveal">
            <h2>Frequently Asked Questions</h2>
            <p className="section-subtitle">Got questions? We've got answers.</p>
          </div>
          <div className="faq-accordion">
            {faqs.map((item, idx) => {
              const isOpen = activeFaqIndex === idx;
              return (
                <div key={item.q} className={`faq-item${isOpen ? ' active' : ''}`}>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen ? 'true' : 'false'}
                    onClick={() => setActiveFaqIndex(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <i className="fa-solid fa-chevron-down faq-icon" />
                  </button>
                  <div className="faq-answer">
                    <div className="faq-answer-inner">{item.a}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="final-cta-section landing-section-layer" id="final-cta">
        <div className="container">
          <div className="final-cta-card lp-reveal">
            <h2>Your path starts with one step.</h2>
            <button type="button" id="final-cta-btn" ref={finalCtaBtnRef} className="btn btn-primary btn-lg btn-marker-blue" onClick={() => openSignUp()}>
              <i className="fa-solid fa-rocket" /> Get Started
            </button>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="public-footer landing-section-layer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <a href="/" className="logo" style={{ marginBottom: '1rem', display: 'inline-flex' }} onClick={(e) => { e.preventDefault(); navigate('/'); }}>
                <i className="fa-solid fa-compass" /> Pathfolio<span>.</span>
              </a>
              <p style={{ fontSize: '0.95rem', maxWidth: '320px', color: 'var(--lp-muted)' }}>Empowering students and early-career developers to build meaningful software engineering careers.</p>
            </div>
            <div className="footer-col">
              <h5>Platform</h5>
              <ul className="footer-links">
                <li><a href="/#features" onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}>Features</a></li>
                <li><a href="/#connected-journey" onClick={(e) => { e.preventDefault(); scrollToSection('connected-journey'); }}>How It Works</a></li>
                <li><a href="/#faq" onClick={(e) => { e.preventDefault(); scrollToSection('faq'); }}>FAQ</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h5>Account</h5>
              <ul className="footer-links">
                <li><a href="/login" onClick={(e) => { e.preventDefault(); navigate('/login'); }}>Login</a></li>
                <li><a href="/register" onClick={(e) => { e.preventDefault(); navigate('/register'); }}>Sign Up</a></li>
              </ul>
            </div>
          </div>
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--lp-muted)' }}>
            &copy; {new Date().getFullYear()} Pathfolio. All rights reserved. Built for developers.
          </div>
        </div>
      </footer>
    </div>
  );
}
