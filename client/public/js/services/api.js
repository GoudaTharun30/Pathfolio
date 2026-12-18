/**
 * Pathfolio API Service Wrapper
 */
const API = {
  getToken() {
    if (window.Clerk && window.Clerk.session) {
      // If clerk session token is cached synchronously
      return window.__clerkToken || localStorage.getItem('pathfolio_token');
    }
    return localStorage.getItem('pathfolio_token');
  },

  setToken(token) {
    window.__clerkToken = token;
    localStorage.setItem('pathfolio_token', token);
  },

  removeToken() {
    window.__clerkToken = null;
    localStorage.removeItem('pathfolio_token');
  },

  async request(endpoint, options = {}) {
    let token = this.getToken();
    if (window.Clerk && window.Clerk.session && typeof window.Clerk.session.getToken === 'function') {
      let tokenTimerId;
      try {
        const clerkToken = await Promise.race([
          window.Clerk.session.getToken(),
          new Promise((_, reject) => {
            tokenTimerId = setTimeout(() => reject(new Error('Clerk getToken timed out')), 5000);
          })
        ]);
        if (clerkToken) {
          token = clerkToken;
          window.__clerkToken = clerkToken;
        }
      } catch (e) {
        console.warn('Could not retrieve Clerk session token, using stored token:', e);
      } finally {
        clearTimeout(tokenTimerId);
      }
    }

    const headers = {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const controller = new AbortController();
    const fetchTimeoutId = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch('/api' + endpoint, {
        ...options,
        headers,
        signal: controller.signal
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (response.status === 401 && !endpoint.includes('/auth/')) {
          this.removeToken();
          if (window.app && typeof window.app.navigate === 'function') {
            window.app.currentUser = null;
            window.app._userButtonMounted = false;
            window.app.navigate('login');
          }
        }
        const err = new Error(data.error || 'API Request failed');
        err.status = response.status;
        throw err;
      }

      return data;
    } catch (error) {
      const finalError = error && error.name === 'AbortError'
        ? new Error('Request timed out. Please check your connection and try again.')
        : error;
      this.showToast(finalError.message, 'error');
      throw finalError;
    } finally {
      clearTimeout(fetchTimeoutId);
    }
  },

  showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-triangle-exclamation'}"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 4000);
  }
};
