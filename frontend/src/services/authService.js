/**
 * @fileoverview Authentication service for admin panel
 * Handles login, logout, session management, and rate limiting
 */

const SESSION_STORAGE_KEY = 'admin_session';
const FAILED_ATTEMPTS_KEY = 'admin_failed_attempts';
const LOCKOUT_KEY = 'admin_lockout_until';
const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes
const LOCKOUT_DURATION_MS = 60 * 1000; // 60 seconds
const MAX_FAILED_ATTEMPTS = 3;

// Admin credentials (in production, this would be handled by backend)
const ADMIN_CREDENTIALS = {
  username: 'bhupesh',
  password: 'Password@123'
};

/**
 * Validates admin credentials
 * @param {string} username - Username to validate
 * @param {string} password - Password to validate
 * @returns {boolean} Whether credentials are valid
 */
export function validateCredentials(username, password) {
  return (
    username === ADMIN_CREDENTIALS.username &&
    password === ADMIN_CREDENTIALS.password
  );
}

/**
 * Gets current session from sessionStorage
 * @returns {import('../types/admin').AdminSession | null} Current session or null
 */
export function getCurrentSession() {
  try {
    const sessionData = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!sessionData) return null;

    const session = JSON.parse(sessionData);
    
    // Check if session has expired
    const now = new Date().toISOString();
    if (now > session.expiresAt) {
      clearSession();
      return null;
    }

    return session;
  } catch (error) {
    console.error('Error getting session:', error);
    return null;
  }
}

/**
 * Creates a new admin session
 * @param {string} username - Admin username
 * @returns {import('../types/admin').AdminSession} New session object
 */
export function createSession(username) {
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TIMEOUT_MS);

  const session = {
    isAuthenticated: true,
    sessionId: `SESSION-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    username,
    loginTimestamp: now.toISOString(),
    lastActivityTimestamp: now.toISOString(),
    expiresAt: expiresAt.toISOString()
  };

  try {
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch (error) {
    console.error('Error saving session:', error);
  }

  return session;
}

/**
 * Updates last activity timestamp to extend session
 */
export function updateActivity() {
  const session = getCurrentSession();
  if (!session) return;

  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TIMEOUT_MS);

  session.lastActivityTimestamp = now.toISOString();
  session.expiresAt = expiresAt.toISOString();

  try {
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch (error) {
    console.error('Error updating activity:', error);
  }
}

/**
 * Clears the current session
 */
export function clearSession() {
  try {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing session:', error);
  }
}

/**
 * Gets the number of failed login attempts
 * @returns {number} Number of failed attempts
 */
export function getFailedAttempts() {
  try {
    const attempts = localStorage.getItem(FAILED_ATTEMPTS_KEY);
    return attempts ? parseInt(attempts, 10) : 0;
  } catch (error) {
    console.error('Error getting failed attempts:', error);
    return 0;
  }
}

/**
 * Increments failed login attempts
 */
export function incrementFailedAttempts() {
  try {
    const attempts = getFailedAttempts() + 1;
    localStorage.setItem(FAILED_ATTEMPTS_KEY, attempts.toString());

    // Lock account if max attempts reached
    if (attempts >= MAX_FAILED_ATTEMPTS) {
      const lockoutUntil = Date.now() + LOCKOUT_DURATION_MS;
      localStorage.setItem(LOCKOUT_KEY, lockoutUntil.toString());
    }
  } catch (error) {
    console.error('Error incrementing failed attempts:', error);
  }
}

/**
 * Resets failed login attempts
 */
export function resetFailedAttempts() {
  try {
    localStorage.removeItem(FAILED_ATTEMPTS_KEY);
    localStorage.removeItem(LOCKOUT_KEY);
  } catch (error) {
    console.error('Error resetting failed attempts:', error);
  }
}

/**
 * Checks if account is currently locked out
 * @returns {boolean} Whether account is locked
 */
export function isLockedOut() {
  try {
    const lockoutUntil = localStorage.getItem(LOCKOUT_KEY);
    if (!lockoutUntil) return false;

    const lockoutTime = parseInt(lockoutUntil, 10);
    const now = Date.now();

    if (now < lockoutTime) {
      return true;
    }

    // Lockout period has passed, clear it
    resetFailedAttempts();
    return false;
  } catch (error) {
    console.error('Error checking lockout:', error);
    return false;
  }
}

/**
 * Gets remaining lockout time in seconds
 * @returns {number} Remaining seconds, or 0 if not locked
 */
export function getLockoutTimeRemaining() {
  try {
    const lockoutUntil = localStorage.getItem(LOCKOUT_KEY);
    if (!lockoutUntil) return 0;

    const lockoutTime = parseInt(lockoutUntil, 10);
    const now = Date.now();
    const remaining = Math.max(0, Math.ceil((lockoutTime - now) / 1000));

    return remaining;
  } catch (error) {
    console.error('Error getting lockout time:', error);
    return 0;
  }
}

/**
 * Attempts to log in with provided credentials
 * @param {string} username - Username
 * @param {string} password - Password
 * @returns {{success: boolean, error?: string, session?: import('../types/admin').AdminSession}} Login result
 */
export function login(username, password) {
  // Check if account is locked
  if (isLockedOut()) {
    const remainingSeconds = getLockoutTimeRemaining();
    return {
      success: false,
      error: `Too many failed attempts. Please try again in ${remainingSeconds} seconds.`
    };
  }

  // Validate credentials
  if (!validateCredentials(username, password)) {
    incrementFailedAttempts();
    const attempts = getFailedAttempts();
    const remainingAttempts = MAX_FAILED_ATTEMPTS - attempts;

    if (remainingAttempts > 0) {
      return {
        success: false,
        error: `Invalid credentials. ${remainingAttempts} attempt${remainingAttempts !== 1 ? 's' : ''} remaining.`
      };
    } else {
      return {
        success: false,
        error: `Too many failed attempts. Account locked for ${LOCKOUT_DURATION_MS / 1000} seconds.`
      };
    }
  }

  // Successful login
  resetFailedAttempts();
  const session = createSession(username);

  return {
    success: true,
    session
  };
}

/**
 * Logs out the current admin
 */
export function logout() {
  clearSession();
}

/**
 * Checks if user is currently authenticated
 * @returns {boolean} Whether user is authenticated
 */
export function isAuthenticated() {
  const session = getCurrentSession();
  return session !== null && session.isAuthenticated;
}

/**
 * Gets the current admin username
 * @returns {string | null} Username or null if not authenticated
 */
export function getCurrentUsername() {
  const session = getCurrentSession();
  return session ? session.username : null;
}
