/**
 * Pathfolio API Service Wrapper (ES Module)
 */
let _toastHandler = null;
let _unauthorizedHandler = null;

export function registerApiHandlers({ onToast, onUnauthorized }) {
  _toastHandler = onToast || null;
  _unauthorizedHandler = onUnauthorized || null;
}

export const API = {
  getToken() {
    if (window.Clerk && window.Clerk.session) {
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

    const isAiEndpoint = endpoint.startsWith('/ai/')
      || endpoint.includes('/ai-customize')
      || endpoint.includes('/ats-optimize');
    const timeoutMs = isAiEndpoint ? 60000 : 20000;

    const controller = new AbortController();
    const fetchTimeoutId = setTimeout(() => controller.abort(), timeoutMs);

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
          if (_unauthorizedHandler) _unauthorizedHandler();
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
    if (_toastHandler) {
      _toastHandler(message, type);
    }
  }
};

export default API;
