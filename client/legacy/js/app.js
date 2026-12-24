/**
 * Main Pathfolio SPA Router & Application Shell Controller
 */
const app = {
  currentRoute: 'landing',
  routeParams: {},
  currentUser: null,
  _navSeq: 0,
  _userButtonMounted: false,
  clerkStatus: 'loading',
  clerkError: null,

  /** Races a promise against a timeout so Clerk/network calls never hang indefinitely */
  async _withTimeout(promise, ms, label = 'Operation') {
    let timerId;
    try {
      return await Promise.race([
        promise,
        new Promise((_, reject) => {
          timerId = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
        })
      ]);
    } finally {
      clearTimeout(timerId);
    }
  },

  /** Returns a Clerk appearance object that matches Pathfolio's current theme */
  getClerkAppearance() {
    const isPaper = document.body.classList.contains('theme-paper') || document.documentElement.getAttribute('data-theme-style') === 'paper';
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';

    if (isPaper) {
      return {
        layout: { socialButtonsVariant: 'blockButton', logoPlacement: 'none' },
        variables: {
          colorPrimary: '#171717',
          colorPrimaryHover: '#333333',
          colorBackground: '#FFFEFA',
          colorInputBackground: '#F8F5EE',
          colorInputText: '#171717',
          colorText: '#171717',
          colorTextSecondary: '#5C5852',
          colorNeutral: '#77736C',
          colorDanger: '#B3261E',
          colorSuccess: '#3B7A38',
          borderRadius: '12px',
          fontFamily: "'Patrick Hand', 'Gaegu', cursive",
          fontSize: '16px'
        },
        elements: {
          card: {
            background: '#FFFEFA',
            border: '2.5px solid #171717',
            boxShadow: '4px 6px 0px #171717',
            borderRadius: '16px'
          },
          headerTitle: {
            fontFamily: "'Patrick Hand', cursive",
            fontWeight: '700',
            fontSize: '1.6rem',
            color: '#171717'
          },
          formButtonPrimary: {
            background: '#171717',
            color: '#FFFEFA',
            border: '2px solid #171717',
            borderRadius: '10px',
            fontFamily: "'Patrick Hand', cursive",
            fontSize: '1.1rem',
            boxShadow: '2px 2px 0px #171717'
          },
          formFieldInput: {
            background: '#FFFEFA',
            border: '2px solid #171717',
            color: '#171717',
            borderRadius: '8px'
          }
        }
      };
    }

    return {
      layout: {
        socialButtonsVariant: 'blockButton',
        logoPlacement: 'none'
      },
      variables: {
        colorPrimary: '#6366f1',
        colorPrimaryHover: '#4f46e5',
        colorBackground: isDark ? '#151d30' : '#ffffff',
        colorInputBackground: isDark ? '#0f172a' : '#f8fafc',
        colorInputText: isDark ? '#f8fafc' : '#0f172a',
        colorText: isDark ? '#f8fafc' : '#0f172a',
        colorTextSecondary: isDark ? '#94a3b8' : '#475569',
        colorNeutral: isDark ? '#94a3b8' : '#475569',
        colorDanger: '#ef4444',
        colorSuccess: '#10b981',
        colorAlphaShade: isDark ? 'white' : 'black',
        borderRadius: '10px',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
        fontSize: '15px',
        spacingUnit: '0.95rem'
      },
      elements: {
        card: {
          background: isDark ? '#151d30' : '#ffffff',
          border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0',
          boxShadow: isDark ? '0 10px 25px rgba(0,0,0,0.5)' : '0 10px 25px rgba(0,0,0,0.12)',
          borderRadius: '16px'
        },
        headerTitle: {
          fontFamily: 'Outfit, sans-serif',
          fontWeight: '700',
          fontSize: '1.5rem',
          color: isDark ? '#f8fafc' : '#0f172a'
        },
        headerSubtitle: {
          color: isDark ? '#94a3b8' : '#475569'
        },
        formButtonPrimary: {
          background: '#6366f1',
          color: '#ffffff',
          borderRadius: '8px',
          fontWeight: '600',
          '&:hover': { background: '#4f46e5' }
        },
        formFieldInput: {
          background: isDark ? '#0f172a' : '#f8fafc',
          border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0',
          color: isDark ? '#f8fafc' : '#0f172a',
          borderRadius: '8px',
          '&:focus': { borderColor: '#6366f1' }
        },
        formFieldLabel: {
          color: isDark ? '#94a3b8' : '#475569',
          fontWeight: '500'
        },
        dividerRow: {
          '& > div': { borderColor: isDark ? 'rgba(255,255,255,0.1)' : '#e2e8f0' }
        },
        dividerText: {
          color: isDark ? '#64748b' : '#94a3b8'
        },
        footerActionText: {
          color: isDark ? '#94a3b8' : '#475569'
        },
        footerActionLink: {
          color: '#6366f1',
          '&:hover': { color: '#4f46e5' }
        },
        identityPreviewText: {
          color: isDark ? '#f8fafc' : '#0f172a'
        },
        otpCodeFieldInput: {
          background: isDark ? '#0f172a' : '#f8fafc',
          border: isDark ? '1px solid rgba(255,255,255,0.15)' : '1px solid #e2e8f0',
          color: isDark ? '#f8fafc' : '#0f172a'
        },
        socialButtonsBlockButton: {
          background: isDark ? '#1e2942' : '#f1f5f9',
          border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0',
          color: isDark ? '#f8fafc' : '#0f172a',
          borderRadius: '8px',
          '&:hover': { background: isDark ? '#263452' : '#e2e8f0' }
        },
        socialButtonsBlockButtonText: {
          color: isDark ? '#f8fafc' : '#0f172a',
          fontWeight: '500'
        }
      }
    };
  },

  async init() {
    // Initialize Theme System & Customs
    if (window.themeManager) {
      themeManager.init();
    }

    // Initialize Paper World Doodles
    if (window.paperDecorations) {
      paperDecorations.init();
    }

    const initialRoute = this.routeFromLocation();

    // Check legacy token immediately so UI renders without waiting for Clerk
    const token = API.getToken();
    if (token) {
      try {
        const data = await API.request('/auth/me');
        this.currentUser = data.user;
        this.currentRoute = (initialRoute.route === 'landing' || initialRoute.route === 'login' || initialRoute.route === 'register') ? 'dashboard' : initialRoute.route;
        this.routeParams = initialRoute.params;
      } catch (e) {
        API.removeToken();
        this.currentUser = null;
        this.currentRoute = (initialRoute.route === 'dashboard') ? 'landing' : initialRoute.route;
      }
    } else {
      this.currentRoute = (initialRoute.route === 'dashboard') ? 'landing' : initialRoute.route;
      this.routeParams = initialRoute.params;
    }

    this.updateShellUI();
    const navId = ++this._navSeq;
    await this.renderCurrentView(navId);

    // Initialize Clerk JS in the background without blocking initial UI
    this._clerkInitPromise = this.initClerk();
  },

  async initClerk() {
    this.clerkStatus = 'loading';
    this.clerkError = null;
    try {
      // Priority 1: key already set as global variable
      let publishableKey = window.CLERK_PUBLISHABLE_KEY;

      // Priority 2: read from the Clerk script tag's data attribute
      if (!publishableKey) {
        const clerkScript = document.querySelector('script[data-clerk-publishable-key]');
        if (clerkScript) {
          publishableKey = clerkScript.getAttribute('data-clerk-publishable-key');
        }
      }

      // Priority 3: fetch from backend /api/config
      if (!publishableKey) {
        try {
          const cfg = await this._withTimeout(
            fetch('/api/config').then(r => r.json()),
            5000,
            'Fetch /api/config'
          );
          publishableKey = cfg.clerkPublishableKey;
        } catch (e) {
          console.warn('Could not fetch Clerk publishable key from server:', e);
        }
      }

      if (!publishableKey) {
        this.clerkStatus = 'disabled';
        console.info('Clerk Publishable Key not configured; proceeding in standard mode.');
        this._refreshAuthStatusBanner();
        return;
      }

      // Load @clerk/ui@1 bundle required by @clerk/clerk-js 6 before loading Clerk
      const keyParts = String(publishableKey).split('_');
      const clerkDomain = keyParts[2] ? atob(keyParts[2]).slice(0, -1) : '';
      if (clerkDomain && !window.__internal_ClerkUICtor && !document.querySelector('script[data-pathfolio-clerk-ui]')) {
        await this._withTimeout(
          new Promise((resolve, reject) => {
            const uiScript = document.createElement('script');
            uiScript.src = `https://${clerkDomain}/npm/@clerk/ui@1/dist/ui.browser.js`;
            uiScript.crossOrigin = 'anonymous';
            uiScript.async = true;
            uiScript.setAttribute('data-pathfolio-clerk-ui', 'true');
            uiScript.onload = resolve;
            uiScript.onerror = () => reject(new Error('Failed to load @clerk/ui bundle'));
            document.head.appendChild(uiScript);
          }),
          10000,
          'Load Clerk UI script'
        );
      }

      // Dynamically inject local pinned Clerk JS bundle if not already present
      if (!window.Clerk && !window.ClerkJS && !document.querySelector('script[data-pathfolio-clerk]')) {
        await this._withTimeout(
          new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = '/clerk-js/clerk.browser.js';
            script.async = true;
            script.setAttribute('data-pathfolio-clerk', 'true');
            script.setAttribute('data-clerk-publishable-key', publishableKey);
            script.onload = resolve;
            script.onerror = () => reject(new Error('Failed to load local /clerk-js/clerk.browser.js'));
            document.head.appendChild(script);
          }),
          8000,
          'Load Clerk script'
        );
      }

      // Wait up to 6 seconds in background for the Clerk browser bundle script
      const waitForClerkGlobal = () => new Promise(resolve => {
        if (window.Clerk || window.ClerkJS) return resolve(true);
        let checks = 0;
        const interval = setInterval(() => {
          checks++;
          if (window.Clerk || window.ClerkJS) {
            clearInterval(interval);
            resolve(true);
          } else if (checks > 60) {
            clearInterval(interval);
            resolve(false);
          }
        }, 100);
      });

      const foundGlobal = await waitForClerkGlobal();
      if (!foundGlobal) {
        throw new Error('Clerk script timed out before loading.');
      }

      const clerkLoadOpts = {
        publishableKey,
        ui: { ClerkUI: window.__internal_ClerkUICtor }
      };

      if (window.Clerk) {
        if (!window.Clerk.loaded && typeof window.Clerk.load === 'function') {
          await this._withTimeout(window.Clerk.load(clerkLoadOpts), 10000, 'Clerk.load');
        }
      } else if (window.ClerkJS) {
        window.Clerk = new window.ClerkJS(publishableKey);
        await this._withTimeout(window.Clerk.load(clerkLoadOpts), 10000, 'ClerkJS.load');
      }

      this.clerkStatus = 'ready';

      if (window.Clerk && window.Clerk.user && (!this.currentUser || !this.currentUser.name || !this.currentUser.email)) {
        const clerkUser = window.Clerk.user;
        const primaryEmail = clerkUser.primaryEmailAddress ? clerkUser.primaryEmailAddress.emailAddress : '';
        const fullName = clerkUser.fullName || `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim() || 'User';
        const neededHydration = Boolean(this.currentUser && (!this.currentUser.name || !this.currentUser.email));

        this.currentUser = {
          id: clerkUser.id,
          name: fullName,
          email: primaryEmail,
          imageUrl: clerkUser.imageUrl
        };

        if (window.Clerk.session && typeof window.Clerk.session.getToken === 'function') {
          try {
            const token = await this._withTimeout(window.Clerk.session.getToken(), 5000, 'Clerk getToken');
            if (token) API.setToken(token);
          } catch (e) {
            console.warn('Error fetching Clerk token after load:', e);
          }
        }

        if (this.currentRoute === 'landing' || this.currentRoute === 'login' || this.currentRoute === 'register') {
          this.navigate('dashboard');
        } else {
          this.updateShellUI();
          if (neededHydration && this.currentRoute === 'dashboard') {
            this.renderCurrentView(++this._navSeq);
          }
        }
      } else if (this.currentRoute === 'login' || this.currentRoute === 'register') {
        this._refreshAuthStatusBanner();
      }

      if (window.Clerk && typeof window.Clerk.addListener === 'function') {
        window.Clerk.addListener(async ({ user, session }) => {
          try {
            if (user && session) {
              if (typeof session.getToken === 'function') {
                try {
                  const token = await this._withTimeout(session.getToken(), 5000, 'Clerk listener getToken');
                  if (token) API.setToken(token);
                } catch (tokenErr) {
                  console.warn('Clerk listener getToken error:', tokenErr);
                }
              }
              const fullName = user.fullName || `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'User';
              app.currentUser = {
                id: user.id,
                name: fullName,
                email: user.primaryEmailAddress ? user.primaryEmailAddress.emailAddress : '',
                imageUrl: user.imageUrl
              };
              if (app.currentRoute === 'landing' || app.currentRoute === 'login' || app.currentRoute === 'register') {
                app.navigate('dashboard');
              } else {
                app.updateShellUI();
              }
            } else {
              app._userButtonMounted = false;
              if (app.currentUser && app.currentUser.id && String(app.currentUser.id).startsWith('user_')) {
                API.removeToken();
                app.currentUser = null;
                app.navigate('landing');
              }
            }
          } catch (listenerErr) {
            console.error('Clerk addListener callback error:', listenerErr);
          }
        });
      }
    } catch (err) {
      this.clerkStatus = 'error';
      this.clerkError = err?.message || 'Clerk failed to load.';
      console.warn('Clerk initialization error:', err);
      this._refreshAuthStatusBanner();
    }
  },

  _getAuthStatusBannerHTML() {
    if (this.clerkStatus === 'loading') {
      return `<div id="clerk-status-banner" style="max-width: 440px; margin: 1rem auto 0; padding: 0.65rem 1rem; border-radius: 10px; background: var(--bg-card); border: 1px solid var(--border-color); color: var(--text-muted); font-size: 0.875rem; display: flex; align-items: center; gap: 0.6rem; justify-content: center;"><i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>Loading Clerk authentication...</span></div>`;
    }
    if (this.clerkStatus === 'error') {
      return `<div id="clerk-status-banner" style="max-width: 440px; margin: 1rem auto 0; padding: 0.65rem 1rem; border-radius: 10px; background: rgba(245, 158, 11, 0.12); border: 1px solid var(--warning); color: var(--text-main); font-size: 0.875rem; text-align: center;"><i class="fa-solid fa-circle-info" style="color: var(--warning);"></i> Clerk sign-in could not be loaded. Use email and password below.</div>`;
    }
    return '';
  },

  _refreshAuthStatusBanner() {
    const existing = document.getElementById('clerk-status-banner');
    if (existing) {
      existing.outerHTML = this._getAuthStatusBannerHTML();
    }
  },

  updateShellUI() {
    try {
      const publicHeader = document.getElementById('public-header');
      const appShell = document.getElementById('app-shell');
      const publicViewport = document.getElementById('public-viewport');
      const floatingAi = document.getElementById('floating-ai-container');

      const isAuthenticatedView = [
        'dashboard', 'profile', 'roadmaps', 'roadmap-detail', 'learning', 'projects', 'resume', 'portfolio'
      ].includes(this.currentRoute);

      if (isAuthenticatedView && this.currentUser) {
        document.body.classList.add('has-app-shell');
        if (publicHeader) publicHeader.style.display = 'none';
        if (publicViewport) publicViewport.style.display = 'none';
        if (appShell) appShell.style.display = 'flex';
        if (floatingAi) floatingAi.style.display = 'block';

        // Update Header user info
        const nameEl = document.getElementById('header-user-name');
        const avatarEl = document.getElementById('header-user-avatar');
        if (nameEl) nameEl.textContent = this.currentUser.name || 'User';
        if (avatarEl) {
          if (this.currentUser.imageUrl) {
            avatarEl.innerHTML = `<img src="${safeUrl(this.currentUser.imageUrl)}" alt="User Avatar" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
          } else {
            avatarEl.textContent = (this.currentUser.name || 'U').charAt(0).toUpperCase();
          }
        }

        // Mount Clerk UserButton once per session; never block navigation if it fails
        const clerkUserBtnContainer = document.getElementById('clerk-user-button');
        if (clerkUserBtnContainer && window.Clerk && window.Clerk.user && !this._userButtonMounted && typeof window.Clerk.mountUserButton === 'function') {
          try {
            clerkUserBtnContainer.innerHTML = '';
            window.Clerk.mountUserButton(clerkUserBtnContainer);
            this._userButtonMounted = true;
          } catch (mountErr) {
            console.error('Failed to mount Clerk UserButton:', mountErr);
          }
        }

        // Highlight active sidebar item
        document.querySelectorAll('.sidebar-item').forEach(item => item.classList.remove('active'));
        const activeNavId = this.currentRoute === 'roadmap-detail' ? 'nav-roadmaps' : `nav-${this.currentRoute}`;
        const activeNav = document.getElementById(activeNavId);
        if (activeNav) activeNav.classList.add('active');

        // Update Header title
        const titles = {
          dashboard: 'Dashboard Overview',
          profile: 'User Profile',
          roadmaps: 'Career Roadmaps Explorer',
          'roadmap-detail': 'Interactive Learning Journey',
          learning: 'Learning Planner',
          projects: 'Project Recommendations',
          resume: 'Resume Builder',
          portfolio: 'Portfolio Builder'
        };
        const headingEl = document.getElementById('page-title-heading');
        if (headingEl) headingEl.textContent = titles[this.currentRoute] || 'Dashboard';
      } else {
        document.body.classList.remove('has-app-shell');
        if (publicHeader) publicHeader.style.display = 'block';
        if (publicViewport) publicViewport.style.display = 'block';
        if (appShell) appShell.style.display = 'none';
        if (floatingAi) floatingAi.style.display = 'none';
      }
    } catch (err) {
      console.error('updateShellUI error:', err);
    }
  },

  renderLoader(message = 'Loading...') {
    return `
      <div class="view-loader" role="status" aria-live="polite">
        <div class="view-loader-spinner" aria-hidden="true"></div>
        <span>${message}</span>
      </div>
    `;
  },

  renderErrorState(err) {
    const safeMsg = (err && err.message ? String(err.message) : 'Failed to load this page.')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
    return `
      <div class="card view-error-card">
        <i class="fa-solid fa-triangle-exclamation" style="font-size: 2.5rem; color: var(--warning); margin-bottom: 0.75rem;"></i>
        <h3 style="margin-bottom: 0.5rem;">Something went wrong</h3>
        <p style="color: var(--text-muted); margin-bottom: 1.25rem;">${safeMsg}</p>
        <button type="button" class="btn btn-primary" onclick="app.retryCurrentView()">
          <i class="fa-solid fa-rotate-right"></i> Retry
        </button>
      </div>
    `;
  },

  retryCurrentView() {
    const navId = ++this._navSeq;
    this.renderCurrentView(navId);
  },

  _swapContentWithFade(container, html, navId) {
    if (!container || navId !== this._navSeq) return false;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    container.classList.remove('view-fade-in');
    container.innerHTML = html;
    if (!reducedMotion) {
      void container.offsetWidth;
      container.classList.add('view-fade-in');
    }
    return true;
  },

  _showRenderError(err, navId) {
    if (navId !== this._navSeq) return;
    const asyncAuthenticatedRoutes = [
      'dashboard', 'profile', 'roadmaps', 'roadmap-detail', 'learning', 'projects', 'resume', 'portfolio'
    ];
    const mainContent = document.getElementById('main-content');
    const publicViewport = document.getElementById('public-viewport');
    if (asyncAuthenticatedRoutes.includes(this.currentRoute) && mainContent) {
      this._swapContentWithFade(mainContent, this.renderErrorState(err), navId);
    } else if (publicViewport) {
      this._swapContentWithFade(publicViewport, this.renderErrorState(err), navId);
    }
  },

  async navigate(route, params = {}) {
    this.closeModal();
    const sidebar = document.getElementById('app-sidebar');
    if (sidebar) sidebar.classList.remove('active');
    const mobileNav = document.getElementById('public-nav-links');
    if (mobileNav) mobileNav.classList.remove('active');
    const navId = ++this._navSeq;
    this.currentRoute = route;
    this.routeParams = params;
    try {
      const url = this.urlForRoute(route, params);
      if (window.location.pathname !== url) window.history.pushState({ route, params }, '', url);
      this.updateShellUI();
    } catch (err) {
      console.error('Navigation shell/history error:', err);
    }
    try {
      await this.renderCurrentView(navId);
    } catch (err) {
      console.error('Navigation render error:', err);
      this._showRenderError(err, navId);
    } finally {
      if (navId === this._navSeq) {
        if (window.paperDecorations && typeof paperDecorations.applyPageDecorations === 'function') {
          try {
            paperDecorations.applyPageDecorations();
          } catch (e) {
            console.error('paperDecorations error:', e);
          }
        }
        const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    }
  },

  routeFromLocation() {
    const path = window.location.pathname.replace(/\/$/, '') || '/';
    const roadmapMatch = path.match(/^\/roadmaps\/([^/]+)$/);
    if (roadmapMatch) {
      return { route: 'roadmap-detail', params: { slug: decodeURIComponent(roadmapMatch[1]) } };
    }

    const validRoutes = [
      'dashboard', 'profile', 'roadmaps', 'learning', 'projects', 'resume', 'portfolio', 'login', 'register'
    ];
    const cleanRoute = path.replace(/^\//, '');
    if (validRoutes.includes(cleanRoute)) {
      const searchParams = new URLSearchParams(window.location.search);
      const roadmapParam = searchParams.get('roadmap');
      return { route: cleanRoute, params: roadmapParam ? { roadmap: roadmapParam } : {} };
    }

    return { route: 'landing', params: {} };
  },

  urlForRoute(route, params) {
    if (route === 'roadmap-detail' && params.slug) {
      return `/roadmaps/${encodeURIComponent(params.slug)}`;
    }
    if (route === 'projects' && params && params.roadmap) {
      return `/projects?roadmap=${encodeURIComponent(params.roadmap)}`;
    }
    if (route === 'landing') {
      return '/';
    }
    return `/${route}`;
  },

  async restoreHistoryRoute() {
    const navId = ++this._navSeq;
    const target = this.routeFromLocation();
    const nextRoute = this.currentUser && (target.route === 'landing' || target.route === 'login' || target.route === 'register') ? 'dashboard' : target.route;

    this.currentRoute = nextRoute;
    this.routeParams = target.params;
    try {
      this.updateShellUI();
    } catch (err) {
      console.error('restoreHistoryRoute shell error:', err);
    }
    try {
      await this.renderCurrentView(navId);
    } catch (err) {
      console.error('restoreHistoryRoute render error:', err);
      this._showRenderError(err, navId);
    } finally {
      if (navId === this._navSeq && window.paperDecorations && typeof paperDecorations.applyPageDecorations === 'function') {
        try {
          paperDecorations.applyPageDecorations();
        } catch (e) {
          console.error('paperDecorations error:', e);
        }
      }
    }
  },

  async renderCurrentView(navId = ++this._navSeq) {
    const publicViewport = document.getElementById('public-viewport');
    const mainContent = document.getElementById('main-content');

    if (this.currentRoute !== 'roadmap-detail') {
      try {
        if (window.RoadmapDetailView && typeof RoadmapDetailView.destroy === 'function') {
          RoadmapDetailView.destroy();
        }
      } catch (cleanupErr) {
        console.warn('RoadmapDetailView cleanup error:', cleanupErr);
      }
    }

    if (this.currentRoute !== 'landing') {
      try {
        if (window.LandingView && typeof LandingView.destroy === 'function') {
          LandingView.destroy();
        }
        if (window.paper3D && paper3D.activeInstances) {
          Object.keys(paper3D.activeInstances).forEach((key) => {
            if (paper3D.activeInstances[key] && typeof paper3D.activeInstances[key].destroy === 'function') {
              paper3D.activeInstances[key].destroy();
            }
            delete paper3D.activeInstances[key];
          });
        }
      } catch (cleanupErr) {
        console.warn('View cleanup error:', cleanupErr);
      }
    }

    const asyncAuthenticatedRoutes = [
      'dashboard', 'profile', 'roadmaps', 'roadmap-detail', 'learning', 'projects', 'resume', 'portfolio'
    ];

    if (asyncAuthenticatedRoutes.includes(this.currentRoute) && mainContent) {
      mainContent.classList.remove('view-fade-in');
      mainContent.innerHTML = this.renderLoader('Loading page...');
    }

    try {
      switch (this.currentRoute) {
        case 'landing':
          this._swapContentWithFade(publicViewport, LandingView.render(), navId);
          setTimeout(() => {
            if (navId === this._navSeq && this.currentRoute === 'landing' && typeof LandingView.initAnimations === 'function') {
              LandingView.initAnimations();
            }
          }, 30);
          break;
        case 'login':
          this._swapContentWithFade(publicViewport, this._getAuthStatusBannerHTML() + AuthView.renderLogin(), navId);
          break;
        case 'register':
          this._swapContentWithFade(publicViewport, this._getAuthStatusBannerHTML() + AuthView.renderRegister(), navId);
          break;
        case 'dashboard': {
          const html = await DashboardView.render();
          if (navId !== this._navSeq) return;
          this._swapContentWithFade(mainContent, html, navId);
          break;
        }
        case 'profile': {
          const html = await ProfileView.render();
          if (navId !== this._navSeq) return;
          this._swapContentWithFade(mainContent, html, navId);
          break;
        }
        case 'roadmaps': {
          const html = await RoadmapsView.render();
          if (navId !== this._navSeq) return;
          this._swapContentWithFade(mainContent, html, navId);
          break;
        }
        case 'roadmap-detail': {
          const html = await RoadmapDetailView.render(this.routeParams?.slug);
          if (navId !== this._navSeq) return;
          if (this._swapContentWithFade(mainContent, html, navId) && typeof RoadmapDetailView.afterRender === 'function') {
            RoadmapDetailView.afterRender();
          }
          break;
        }
        case 'learning': {
          const html = await LearningPlannerView.render();
          if (navId !== this._navSeq) return;
          this._swapContentWithFade(mainContent, html, navId);
          break;
        }
        case 'projects': {
          const html = await ProjectsView.render();
          if (navId !== this._navSeq) return;
          this._swapContentWithFade(mainContent, html, navId);
          break;
        }
        case 'resume': {
          const html = await ResumeBuilderView.render();
          if (navId !== this._navSeq) return;
          this._swapContentWithFade(mainContent, html, navId);
          break;
        }
        case 'portfolio': {
          const html = await PortfolioBuilderView.render();
          if (navId !== this._navSeq) return;
          this._swapContentWithFade(mainContent, html, navId);
          break;
        }
        default:
          this._swapContentWithFade(publicViewport, LandingView.render(), navId);
          setTimeout(() => {
            if (navId === this._navSeq && this.currentRoute === 'landing' && typeof LandingView.initAnimations === 'function') {
              LandingView.initAnimations();
            }
          }, 30);
      }
    } catch (err) {
      if (navId !== this._navSeq) return;
      console.error('View render error:', err);
      if (asyncAuthenticatedRoutes.includes(this.currentRoute) && mainContent) {
        this._swapContentWithFade(mainContent, this.renderErrorState(err), navId);
      } else if (publicViewport) {
        this._swapContentWithFade(publicViewport, this.renderErrorState(err), navId);
      }
      return;
    }

    if (navId !== this._navSeq) return;
    if (window.ModernSelect && typeof window.ModernSelect.upgradeAll === 'function') {
      try {
        window.ModernSelect.upgradeAll();
      } catch (selectErr) {
        console.warn('ModernSelect.upgradeAll error:', selectErr);
      }
    }
  },

  toggleSidebar() {
    const sidebar = document.getElementById('app-sidebar');
    sidebar.classList.toggle('active');
  },

  toggleThemeMode() {
    if (window.themeManager) {
      window.themeManager.toggleMode();
      if (window.CustomizeTheme && CustomizeTheme.isOpen) {
        CustomizeTheme.refresh();
      }
    }
  },

  openCustomizeTheme() {
    if (window.CustomizeTheme) {
      window.CustomizeTheme.open();
    }
  },

  toggleCustomizeTheme() {
    if (window.CustomizeTheme) {
      window.CustomizeTheme.toggle();
    }
  },

  toggleMobileNav() {
    const links = document.getElementById('public-nav-links');
    links.classList.toggle('active');
  },

  scrollToSection(sectionId) {
    if (this.currentRoute !== 'roadmap-detail') {
      try {
        if (window.RoadmapDetailView && typeof RoadmapDetailView.destroy === 'function') {
          RoadmapDetailView.destroy();
        }
      } catch (cleanupErr) {
        console.warn('RoadmapDetailView cleanup error:', cleanupErr);
      }
    }

    if (this.currentRoute !== 'landing') {
      this.navigate('landing').then(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      });
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  },

  async openSignIn(btnEl) {
    const origHtml = btnEl ? btnEl.innerHTML : null;
    if (btnEl && this.clerkStatus === 'loading') {
      btnEl.disabled = true;
      btnEl.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Loading Google...';
    }
    try {
      if (this.clerkStatus === 'loading' && this._clerkInitPromise) {
        await this._clerkInitPromise;
      }
      if (this.clerkStatus === 'ready' && window.Clerk && typeof window.Clerk.openSignIn === 'function') {
        window.Clerk.openSignIn({
          fallbackRedirectUrl: '/dashboard',
          appearance: this.getClerkAppearance()
        });
        return;
      }
      API.showToast('Google sign-in is unavailable. Please use email and password.', 'warning');
    } catch (err) {
      console.warn('Error opening Clerk sign in modal:', err);
      API.showToast('Google sign-in is unavailable. Please use email and password.', 'warning');
    } finally {
      if (btnEl && origHtml !== null) {
        btnEl.disabled = false;
        btnEl.innerHTML = origHtml;
      }
    }
  },

  async openSignUp(btnEl) {
    const origHtml = btnEl ? btnEl.innerHTML : null;
    if (btnEl && this.clerkStatus === 'loading') {
      btnEl.disabled = true;
      btnEl.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Loading Google...';
    }
    try {
      if (this.clerkStatus === 'loading' && this._clerkInitPromise) {
        await this._clerkInitPromise;
      }
      if (this.clerkStatus === 'ready' && window.Clerk && typeof window.Clerk.openSignUp === 'function') {
        window.Clerk.openSignUp({
          fallbackRedirectUrl: '/dashboard',
          appearance: this.getClerkAppearance()
        });
        return;
      }
      API.showToast('Google sign-in is unavailable. Please use email and password.', 'warning');
    } catch (err) {
      console.warn('Error opening Clerk sign up modal:', err);
      API.showToast('Google sign-in is unavailable. Please use email and password.', 'warning');
    } finally {
      if (btnEl && origHtml !== null) {
        btnEl.disabled = false;
        btnEl.innerHTML = origHtml;
      }
    }
  },

  async logout() {
    if (window.Clerk && window.Clerk.session && typeof window.Clerk.signOut === 'function') {
      try {
        await this._withTimeout(window.Clerk.signOut(), 5000, 'Clerk.signOut');
      } catch (e) {
        console.warn('Clerk signOut error:', e);
      }
    }
    this._userButtonMounted = false;
    const clerkUserBtnContainer = document.getElementById('clerk-user-button');
    if (clerkUserBtnContainer) clerkUserBtnContainer.innerHTML = '';
    API.removeToken();
    this.currentUser = null;
    API.showToast('Logged out successfully.');
    this.navigate('landing');
  },

  closeModal() {
    const modal = document.getElementById('modal-root');
    if (modal) modal.classList.remove('active');
  },

  toggleAiChat() {
    const chatWin = document.getElementById('ai-chat-window');
    chatWin.classList.toggle('active');
  },

  async sendAiMessage() {
    const input = document.getElementById('ai-chat-input');
    const msg = input.value.trim();
    if (!msg) return;

    const chatContainer = document.getElementById('ai-chat-messages');

    // Append User message
    const userBubble = document.createElement('div');
    userBubble.className = 'chat-bubble chat-bubble-user';
    userBubble.textContent = msg;
    chatContainer.appendChild(userBubble);

    input.value = '';
    chatContainer.scrollTop = chatContainer.scrollHeight;

    // Append AI Thinking indicator
    const aiBubble = document.createElement('div');
    aiBubble.className = 'chat-bubble chat-bubble-ai';
    aiBubble.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Thinking...';
    chatContainer.appendChild(aiBubble);
    chatContainer.scrollTop = chatContainer.scrollHeight;

    try {
      const res = await API.request('/ai/chat', {
        method: 'POST',
        body: JSON.stringify({ prompt: msg })
      });

      aiBubble.innerHTML = escapeHtml(res.reply).replace(/\n/g, '<br>');
    } catch (err) {
      aiBubble.textContent = 'Sorry, I encountered an error answering that request.';
    }

    chatContainer.scrollTop = chatContainer.scrollHeight;
  }
};

window.app = app;

// Initialize App when DOM is loaded
document.addEventListener('DOMContentLoaded', () => app.init());

// Handle browser navigation (back/forward)
window.addEventListener('popstate', () => app.restoreHistoryRoute());
