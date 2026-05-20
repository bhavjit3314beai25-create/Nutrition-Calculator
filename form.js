/* ════════════════════════════════════════════════════
   form.js — NutriCalc Sign In / Sign Up Logic
   Handles: tab switching, form validation,
            password strength, UI feedback, toast
════════════════════════════════════════════════════ */


/* ────────────────────────────────────────
   1. APPLICATION STATE
──────────────────────────────────────── */

/**
 * Tracks which tab is currently active.
 * 'signin' | 'signup'
 */
let currentTab = 'signin';

/**
 * Toast timeout reference — used to clear
 * a running toast before showing a new one.
 */
let toastTimeout = null;


/* ────────────────────────────────────────
   2. UTILITY HELPERS
──────────────────────────────────────── */

/**
 * Find an element by its id — shorthand for
 * document.getElementById().
 * @param {string} id
 * @returns {HTMLElement}
 */
const $ = id => document.getElementById(id);


/**
 * Show a toast notification at the bottom-right.
 * @param {string} message  - Text to display
 * @param {string} iconClass - Font Awesome icon class (e.g. 'fa-check')
 */
function showToast(message, iconClass = 'fa-circle-info') {
  const toast    = $('toast');
  const toastMsg = $('toastMsg');
  const toastIcon= $('toastIcon');

  if (!toast || !toastMsg || !toastIcon) return;

  // Update content
  toastMsg.textContent = message;
  toastIcon.className  = `fa-solid ${iconClass}`;

  // Reset visibility states
  toast.hidden = false;

  // Clear existing timers to prevent overlapping overrides
  if (toastTimeout) clearTimeout(toastTimeout);

  // Auto-hide tracking loop
  toastTimeout = setTimeout(() => {
    toast.hidden = true;
  }, 4000);
}


/* ────────────────────────────────────────
   3. TAB NAVIGATION CORE MECHANICS
──────────────────────────────────────── */

/**
 * Switch operational interface modalities (Sign In vs Sign Up tabs).
 * @param {string} targetTab - 'signin' | 'signup'
 */
function switchTab(targetTab) {
  if (targetTab === currentTab) return;
  currentTab = targetTab;

  const btnSignIn  = $('tabSignIn');
  const btnSignUp  = $('tabSignUp');
  const panelSignIn = $('panelSignIn');
  const panelSignUp = $('panelSignUp');

  if (targetTab === 'signin') {
    // Buttons updating
    if (btnSignIn) {
      btnSignIn.classList.add('active');
      btnSignIn.setAttribute('aria-selected', 'true');
    }
    if (btnSignUp) {
      btnSignUp.classList.remove('active');
      btnSignUp.setAttribute('aria-selected', 'false');
    }

    // Paneling arrays toggling
    if (panelSignIn) {
      panelSignIn.classList.add('active');
      panelSignIn.hidden = false;
    }
    if (panelSignUp) {
      panelSignUp.classList.remove('active');
      panelSignUp.hidden = true;
    }
  } else {
    // Buttons updating
    if (btnSignUp) {
      btnSignUp.classList.add('active');
      btnSignUp.setAttribute('aria-selected', 'true');
    }
    if (btnSignIn) {
      btnSignIn.classList.remove('active');
      btnSignIn.setAttribute('aria-selected', 'false');
    }

    // Paneling arrays toggling
    if (panelSignUp) {
      panelSignUp.classList.add('active');
      panelSignUp.hidden = false;
    }
    if (panelSignIn) {
      panelSignIn.classList.remove('active');
      panelSignIn.hidden = true;
    }
  }

  // Clear errors silently on toggle execution frames
  clearAllValidationErrors();
}


/* ────────────────────────────────────────
   4. VALIDATION ARCHITECTURE CLEANERS
──────────────────────────────────────── */

/**
 * Remove error states from single input fields.
 * @param {string} inputId
 * @param {string} errId
 */
function resetFieldError(inputId, errId) {
  const field = $(inputId);
  const errMsg = $(errId);
  if (field) {
    const container = field.closest('.input-container');
    if (container) container.classList.remove('invalid');
  }
  if (errMsg) {
    errMsg.textContent = '';
  }
}

/**
 * Erases structural error warning arrays completely from active containers.
 */
function clearAllValidationErrors() {
  const fields = ['siEmail', 'siPassword', 'suName', 'suEmail', 'suPassword', 'suTerms'];
  fields.forEach(f => {
    const node = $(f);
    if (node) {
      const container = node.closest('.input-container');
      if (container) container.classList.remove('invalid');
    }
  });

  const errors = ['siEmailErr', 'siPasswordErr', 'suNameErr', 'suEmailErr', 'suPasswordErr', 'suTermsErr'];
  errors.forEach(e => {
    const node = $(e);
    if (node) node.textContent = '';
  });
}


/* ────────────────────────────────────────
   5. EMAIL SCHEMA COMPLIANCE CHECKS
──────────────────────────────────────── */

/**
 * Test structural validation regex rules against standard specifications.
 * @param {string} email
 * @returns {boolean}
 */
function validateEmailSchema(email) {
  const schema = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return schema.test(email);
}


/* ────────────────────────────────────────
   6. SIGN IN SUBMISSION EXECUTION
──────────────────────────────────────── */

/**
 * Handles validation and account matching against localStorage data rows.
 * @param {Event} event
 */
function handleSignInSubmit(event) {
  event.preventDefault();
  clearAllValidationErrors();

  const email = $('siEmail').value.trim();
  const password = $('siPassword').value;

  let hasErrors = false;

  if (!email) {
    setFieldInvalidState('siEmail', 'siEmailErr', 'Email field reference required.');
    hasErrors = true;
  } else if (!validateEmailSchema(email)) {
    setFieldInvalidState('siEmail', 'siEmailErr', 'Malformed email signature layout.');
    hasErrors = true;
  }

  if (!password) {
    setFieldInvalidState('siPassword', 'siPasswordErr', 'Cryptographic access keyphrase required.');
    hasErrors = true;
  }

  if (hasErrors) return;

  // Retrieve existing users database cache matrix
  const users = JSON.parse(localStorage.getItem('nutricalc_users') || '[]');
  const matchUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (!matchUser || matchUser.password !== password) {
    showToast('Invalid credential schema provided to ledger verification nodes.', 'fa-shield-halved');
    setFieldInvalidState('siEmail', 'siEmailErr', 'Invalid credentials profile signature.');
    setFieldInvalidState('siPassword', 'siPasswordErr', 'Invalid credentials profile signature.');
    return;
  }

  // Establish live session context configurations
  const sessionUser = {
    username: matchUser.username,
    email: matchUser.email,
    createdAt: matchUser.createdAt
  };

  localStorage.setItem('nutricalc_currentUser', JSON.stringify(sessionUser));

  triggerSuccessAnimationSequence('Welcome Back', 'Redirecting to your dashboard…', () => {
    window.location.href = 'index.html';
  });
}


/* ────────────────────────────────────────
   7. SIGN UP SUBMISSION PIPELINE
──────────────────────────────────────── */

/**
 * Handles profile ledger structural initialization and serialization constraints.
 * @param {Event} event
 */
function handleSignUpSubmit(event) {
  event.preventDefault();
  clearAllValidationErrors();

  const username = $('suName').value.trim();
  const email = $('suEmail').value.trim();
  const password = $('suPassword').value;
  const terms = $('suTerms').checked;

  let hasErrors = false;

  if (!username) {
    setFieldInvalidState('suName', 'suNameErr', 'User identity parameter required.');
    hasErrors = true;
  }

  if (!email) {
    setFieldInvalidState('suEmail', 'suEmailErr', 'Target communication node address requested.');
    hasErrors = true;
  } else if (!validateEmailSchema(email)) {
    setFieldInvalidState('suEmail', 'suEmailErr', 'Email does not conform to address schemas.');
    hasErrors = true;
  }

  if (!password) {
    setFieldInvalidState('suPassword', 'suPasswordErr', 'Secure pass phrase required.');
    hasErrors = true;
  } else if (password.length < 6) {
    setFieldInvalidState('suPassword', 'suPasswordErr', 'Length underflow: 6 character minimum limit.');
    hasErrors = true;
  }

  if (!terms) {
    setFieldInvalidState('suTerms', 'suTermsErr', 'Endorsement confirmation required.');
    hasErrors = true;
  }

  if (hasErrors) {
    showToast('Registration validation errors encountered.', 'fa-shield-halved');
    return;
  }

  // Prevent duplicate email registrations
  const users = JSON.parse(localStorage.getItem('nutricalc_users') || '[]');
  const emailExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());

  if (emailExists) {
    setFieldInvalidState('suEmail', 'suEmailErr', 'Profile vector signature already linked to ledger.');
    showToast('An account with this email address reference already exists.', 'fa-triangle-exclamation');
    return;
  }

  // Create registration object mapping payload
  const newUserRecord = {
    username: username,
    email: email,
    password: password,
    createdAt: new Date().toISOString()
  };

  users.push(newUserRecord);
  localStorage.setItem('nutricalc_users', JSON.stringify(users));

  triggerSuccessAnimationSequence('Account Created Successfully', 'Profile linked successfully. Switching to sign in…', () => {
    resetSignUpContainer();
  });
}


/* ────────────────────────────────────────
   8. COMPLIANCE ERROR VISUAL TRIGGERS
──────────────────────────────────────── */

/**
 * Applies CSS flag tracking adjustments onto layout nodes.
 */
function setFieldInvalidState(inputId, errId, message) {
  const inputEl = $(inputId);
  const errEl = $(errId);
  if (inputEl) {
    const container = inputEl.closest('.input-container');
    if (container) container.classList.add('invalid');
  }
  if (errEl) {
    errEl.textContent = message;
  }
}


/* ────────────────────────────────────────
   9. PASSWORD VISIBILITY TOGGLING LOGIC
──────────────────────────────────────── */

/**
 * Toggle field masking layout types natively.
 * @param {string} fieldId
 * @param {HTMLButtonElement} btn
 */
function togglePasswordVisibility(fieldId, btn) {
  const field = $(fieldId);
  if (!field) return;

  if (field.type === 'password') {
    field.type = 'text';
    btn.innerHTML = '<i class="fa-solid fa-eye-slash" aria-hidden="true"></i>';
  } else {
    field.type = 'password';
    btn.innerHTML = '<i class="fa-solid fa-eye" aria-hidden="true"></i>';
  }
}


/* ────────────────────────────────────────
   10. REALTIME PASSWORD COMPLEXITY GAUGES
──────────────────────────────────────── */

/**
 * Measures structural strength properties to map interactive tracker meters.
 * @param {string} val
 */
function evaluatePasswordStrengthStrengthMetric(val) {
  const fill  = $('strengthFill');
  const label = $('strengthLabel');

  if (!fill || !label) return;

  if (!val) {
    fill.className = 'strength-fill';
    fill.style.width = '0%';
    label.textContent = 'Enter a password';
    label.style.color = '';
    return;
  }

  let score = 0;
  if (val.length >= 6) score++;
  if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
  if (/[0-9]/.test(val) || /[^A-Za-z0-9]/.test(val)) score++;

  if (score <= 1) {
    fill.className = 'strength-fill weak';
    label.textContent = 'Weak';
    label.style.color = 'var(--danger)';
  } else if (score === 2) {
    fill.className = 'strength-fill medium';
    label.textContent = 'Medium Complexity';
    label.style.color = '#fbbf24';
  } else {
    fill.className = 'strength-fill strong';
    label.textContent = 'Cryptographic Stronghold';
    label.style.color = 'var(--success)';
  }
}


/* ────────────────────────────────────────
   11. SUCCESS POPUP OVERLAY ANIMATIONS
──────────────────────────────────────── */

/**
 * Animates the custom cyber verification modal profile layer smoothly.
 * @param {string} headingTitle
 * @param {string} bodyNarrativeText
 * @param {Function} completionCallback
 */
function triggerSuccessAnimationSequence(headingTitle, bodyNarrativeText, completionCallback) {
  const overlay = $('successOverlay');
  const title   = $('successTitle');
  const msg     = $('successMsg');
  const fill    = $('successProgressFill');

  if (!overlay) {
    if (completionCallback) completionCallback();
    return;
  }

  if (title) title.textContent = headingTitle;
  if (msg) msg.textContent = bodyNarrativeText;
  if (fill) fill.style.width = '0%';

  overlay.hidden = false;

  let progressStepWidth = 0;
  const intervalTimer = setInterval(() => {
    progressStepWidth += 4;
    if (fill) fill.style.width = `${progressStepWidth}%`;

    if (progressStepWidth >= 100) {
      clearInterval(intervalTimer);
      overlay.hidden = true;
      if (completionCallback) completionCallback();
    }
  }, 40);
}


/* ────────────────────────────────────────
   12. OAUTH FEDERATION LOG CHANNELS
──────────────────────────────────────── */

/**
 * Emulates validation pipelines from third-party authority systems.
 * @param {string} frameworkName
 */
function handleOauthPipeline(frameworkName) {
  triggerSuccessAnimationSequence('Authentication Successful', `Profile parameters loaded from active ${frameworkName} session arrays.`, () => {
    const authUser = {
      username: `OAuth_${frameworkName}_User`,
      email: `${frameworkName.toLowerCase()}@oauth.sandbox.local`,
      createdAt: new Date().toISOString()
    };
    localStorage.setItem('nutricalc_currentUser', JSON.stringify(authUser));
    window.location.href = 'index.html';
  });
}


/* ────────────────────────────────────────
   13. BRAND INTERFACE LIVE MOCK DATA EMULATOR
──────────────────────────────────────── */

/**
 * Generates organic looking background data updates.
 */
function startLiveTelemetrySimulationLoop() {
  const node = $('liveCounter');
  if (!node) return;

  setInterval(() => {
    try {
      let baselineCurrentIntValue = parseInt(node.textContent.replace(/,/g, ''), 10);
      baselineCurrentIntValue += Math.floor(Math.random() * 4) + 1;
      node.textContent = baselineCurrentIntValue.toLocaleString();
    } catch(err) {}
  }, 3500);
}


/* ────────────────────────────────────────
   14. SYSTEM ARCHITECTURE CLEANERS
──────────────────────────────────────── */

/**
 * Restores initial structure allocations for registration configuration models.
 */
function resetSignUpContainer() {
  const signUpForm = $('formSignUp');
  if (signUpForm) signUpForm.reset();

  // Reset password strength meter
  const fill  = $('strengthFill');
  const label = $('strengthLabel');
  if (fill && label) {
    fill.className    = 'strength-fill';
    fill.style.width  = '0%';
    label.textContent = 'Enter a password';
    label.style.color = '';
  }

  // Switch back to sign-in tab
  switchTab('signin');
}


/* ────────────────────────────────────────
   15. KEYBOARD ACCESSIBILITY
──────────────────────────────────────── */

/**
 * Allow Tab + Enter/Space to switch tabs,
 * matching native tablist behaviour.
 */
function initTabKeyboard() {
  const tSignIn = $('tabSignIn');
  const tSignUp = $('tabSignUp');
  
  [tSignIn, tSignUp].forEach(btn => {
    if (!btn) return;
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        switchTab('signup');
        const sUp = $('tabSignUp');
        if (sUp) sUp.focus();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        switchTab('signin');
        const sIn = $('tabSignIn');
        if (sIn) sIn.focus();
      }
    });
  });
}


/* ────────────────────────────────────────
   16. INIT — runs when page is ready
──────────────────────────────────────── */

/**
 * Entry point bootstrap compilation run.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Wire accessibility frameworks
  initTabKeyboard();

  // Begin background telemetry pulses
  startLiveTelemetrySimulationLoop();

  // Attach dynamic real-time correction handlers
  const siE = $('siEmail'); if (siE) siE.addEventListener('input', () => resetFieldError('siEmail', 'siEmailErr'));
  const siP = $('siPassword'); if (siP) siP.addEventListener('input', () => resetFieldError('siPassword', 'siPasswordErr'));
  const suN = $('suName'); if (suN) suN.addEventListener('input', () => resetFieldError('suName', 'suNameErr'));
  const suE = $('suEmail'); if (suE) suE.addEventListener('input', () => resetFieldError('suEmail', 'suEmailErr'));
  const suP = $('suPassword'); if (suP) suP.addEventListener('input', () => resetFieldError('suPassword', 'suPasswordErr'));
});
