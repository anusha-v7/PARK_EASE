/* ==========================================================================
   ParkEase — Centralized API Configuration & HTTP Client
   Backend: Supabase (PostgreSQL) via REST + Auth endpoints.
   The public anon key is safe for static frontend use; row access is
   controlled by database-level security policies.
   ========================================================================== */

(function (global) {
  'use strict';

  const API_CONFIG = {
    BACKEND: 'supabase',
    SUPABASE_URL: 'https://crenoelrgepaqglzybnl.supabase.co',
    SUPABASE_ANON_KEY:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNyZW5vZWxyZ2VwYXFnbHp5Ym5sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczNDUwMzIsImV4cCI6MjExMjkyMTAzMn0.-V1i2HN-YNl9Nb1m0oE5eiJPsjzzLCKyAXgaTndyvxA',
    TIMEOUT_MS: 15000
  };

  const STORAGE_KEYS = {
    RESERVED_SLOTS: 'parkease_demo_reserved_slots_v1',
    BOOKINGS: 'parkease_demo_bookings_v1',
    PAYMENTS: 'parkease_demo_payments_v1',
    VEHICLES: 'parkease_demo_vehicles_v1',
    SESSION: 'parkease_demo_session_v1',
    USERS: 'parkease_demo_users_v1',
    PREFERENCES: 'parkease_demo_preferences_v1',
    SB_SESSION: 'parkease_sb_session_v1'
  };

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  function removeStorage(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      // Ignore
    }
  }

  function emitStateChange(detail = {}) {
    try {
      if (typeof global.CustomEvent === 'function' && typeof global.dispatchEvent === 'function') {
        global.dispatchEvent(new global.CustomEvent('parkease:bookings-changed', { detail }));
      }
    } catch (e) {
      // Ignore in non-DOM test runners
    }
  }

  function getSbSession() {
    return readStorage(STORAGE_KEYS.SB_SESSION, null);
  }

  function setSbSession(session) {
    if (session) {
      writeStorage(STORAGE_KEYS.SB_SESSION, session);
    } else {
      removeStorage(STORAGE_KEYS.SB_SESSION);
    }
  }

  async function sbFetch(path, options = {}) {
    const { method = 'GET', body, token, preferReturn = false } = options;
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT_MS) : null;

    const headers = {
      apikey: API_CONFIG.SUPABASE_ANON_KEY,
      'Content-Type': 'application/json'
    };
    headers.Authorization = `Bearer ${token || API_CONFIG.SUPABASE_ANON_KEY}`;
    if (preferReturn) headers.Prefer = 'return=representation';

    try {
      const response = await fetch(`${API_CONFIG.SUPABASE_URL}${path}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller ? controller.signal : undefined
      });

      if (!response.ok) {
        let message = `Request failed (${response.status})`;
        try {
          const err = await response.json();
          if (err && err.message) message = err.message;
          else if (err && err.error_description) message = err.error_description;
          else if (err && err.error) message = typeof err.error === 'string' ? err.error : message;
        } catch (e) {
          // Keep default message
        }
        const error = new Error(message);
        error.status = response.status;
        throw error;
      }

      if (response.status === 204) return null;
      const text = await response.text();
      return text ? JSON.parse(text) : null;
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }

  /** Refresh the Supabase auth session token if it is close to expiry. */
  async function ensureFreshToken() {
    const session = getSbSession();
    if (!session) return null;
    const expiresMs = (session.expires_at || 0) * 1000;
    if (expiresMs - Date.now() > 60 * 1000) return session.access_token;

    try {
      const refreshed = await sbFetch('/auth/v1/token?grant_type=refresh_token', {
        method: 'POST',
        body: { refresh_token: session.refresh_token }
      });
      const next = {
        access_token: refreshed.access_token,
        refresh_token: refreshed.refresh_token,
        expires_at: refreshed.expires_at,
        user: refreshed.user || session.user
      };
      setSbSession(next);
      return next.access_token;
    } catch (e) {
      setSbSession(null);
      removeStorage(STORAGE_KEYS.SESSION);
      return null;
    }
  }

  /** Call a Postgres function (RPC) with the signed-in user's token. */
  async function sbRpc(fnName, params) {
    const token = await ensureFreshToken();
    return sbFetch(`/rest/v1/rpc/${fnName}`, {
      method: 'POST',
      body: params,
      token
    });
  }

  /** Query table rows through the REST Data API. */
  async function sbQuery(path) {
    return sbFetch(path);
  }

  global.ParkEaseCoreAPI = {
    API_CONFIG,
    STORAGE_KEYS,
    readStorage,
    writeStorage,
    removeStorage,
    emitStateChange,
    getSbSession,
    setSbSession,
    ensureFreshToken,
    sbFetch,
    sbRpc,
    sbQuery
  };
})(window);
