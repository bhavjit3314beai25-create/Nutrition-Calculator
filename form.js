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
    btnSignIn.classList.add('active');
    btnSignIn.setAttribute('aria-selected', 'true');
    btnSignUp.classList.remove('active');
    btnSignUp.setAttribute('aria-selected', 'false');

    // Paneling arrays toggling
    panelSignIn.classList.add('active');
    panelSignIn.hidden = false;
    panelSignUp.classList.remove('active');
    panelSignUp.hidden = true;
  } else {
    // Buttons updating
    btnSignUp.classList.add('active');
    btnSignUp.setAttribute('aria-selected', 'true');
    btnSignIn.classList.remove('active');
    btnSignIn.setAttribute('aria-selected', 'false');

    // Paneling arrays toggling
    panelSignUp.classList.add('active');
    panelSignUp.hidden = false;
    panelSignIn.classList.remove('active');
    panelSignIn.hidden = true;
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
    field.closest('.input-container').classList.remove('invalid');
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
      node.closest('.input-container').classList.remove('invalid');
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
 * Handles validation and mock parsing operations for the SignIn process.
 * @param {Event} event
 */
function handleSignInSubmit(event) {
  event.preventDefault();
  clearAllValidationErrors();

  const email = $('siEmail').value.trim();
  const pass  = $('siPassword').value;
  let hasErrors = false;

  // Validation routines
  if (!email) {
    setFieldInvalidState('siEmail', 'siEmailErr', 'Email field parameters are mandatory.');
    hasErrors = true;
  } else if (!validateEmailSchema(email)) {
    setFieldInvalidState('siEmail', 'siEmailErr', 'Email syntax schema verification rejected.');
    hasErrors = true;
  }

  if (!pass) {
    setFieldInvalidState('siPassword', 'siPasswordErr', 'Security password token key empty.');
    hasErrors = true;
  } else if (pass.length < 6) {
    setFieldInvalidState('siPassword', 'siPasswordErr', 'Credentials fail compliance length criteria.');
    hasErrors = true;
  }

  if (hasErrors) {
    showToast('Authentication failure. Review flag warnings.', 'fa-triangle-exclamation');
    return;
  }

  // Success execution routine sequences instantiating
  triggerSuccessAnimationSequence('Signed In!', 'Synchronizing metabolic profile loops…');
}


/* ────────────────────────────────────────
   7. SIGN UP SUBMISSION ARRAYS
──────────────────────────────────────── */

/**
 * Processes account generation tracking entries securely.
 * @param {Event} event
 */
function handleSignUpSubmit(event) {
  event.preventDefault();
  clearAllValidationErrors();

  const name  = $('suName').value.trim();
  const email = $('suEmail').value.trim();
  const pass  = $('suPassword').value;
  const terms = $('suTerms').checked;
  let hasErrors = false;

  // Evaluation processing logic
  if (name && name.length < 2) {
    setFieldInvalidState('suName', 'suNameErr', 'Nomenclature identity too short.');
    hasErrors = true;
  }

  if (!email) {
    setFieldInvalidState('suEmail', 'suEmailErr', 'Registration vector email field is blank.');
    hasErrors = true;
  } else if (!validateEmailSchema(email)) {
    setFieldInvalidState('suEmail', 'suEmailErr', 'E-mail input structure parsing fault.');
    hasErrors = true;
  }

  if (!pass) {
    setFieldInvalidState('suPassword', 'suPasswordErr', 'Access password key entry is essential.');
    hasErrors = true;
  } else if (pass.length < 8) {
    setFieldInvalidState('suPassword', 'suPasswordErr', 'Complexity guidelines require minimum 8 characters.');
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

  // If validated, trigger onboarding sequences
  triggerSuccessAnimationSequence('Account Created!', 'Instantiating local sandbox ledger nodes…');
}


/* ────────────────────────────────────────
   8. COMPLIANCE ERROR VISUAL TRIGGERS
──────────────────────────────────────── */

/**
 * Applies CSS flag tracking adjustments onto layout nodes.
 */
function setFieldInvalidState(inputId, errId, message) {
  const inputEl = $(inputId);
  const errEl   = $(errId);
  if (inputEl) {
    inputEl.closest('.input-container').classList.add('invalid');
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
    btn.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
    btn.setAttribute('aria-label', 'Mask text credentials input values');
  } else {
    field.type = 'password';
    btn.innerHTML = '<i class="fa-solid fa-eye"></i>';
    btn.setAttribute('aria-label', 'Reveal clear text credentials input values');
  }
}


/* ────────────────────────────────────────
   10. LIVE STRENGTH METER CALCULATION
──────────────────────────────────────── */

/**
 * Calculates security bitwise entropy scoring blocks in real-time.
 * @param {string} pass
 */
function checkPasswordStrengthLive(pass) {
  const fill  = $('strengthFill');
  const label = $('strengthLabel');
  if (!fill || !label) return;

  if (!pass) {
    fill.style.width  = '0%';
    label.textContent = 'Enter a password';
    label.style.color = '';
    return;
  }

  let ratingScore = 0;
  if (pass.length >= 8)  ratingScore++;
  if (pass.length >= 12) ratingScore++;
  if (/[A-Z]/.test(pass)) ratingScore++;
  if (/[0-9]/.test(pass)) ratingScore++;
  if (/[^A-Za-z0-9]/.test(pass)) ratingScore++;

  // Convert metrics directly to styling modifications
  switch (ratingScore) {
    case 0:
    case 1:
      fill.style.width = '20%';
      fill.style.backgroundColor = 'var(--danger)';
      label.textContent = 'Weak Security Matrix';
      label.style.color = 'var(--danger)';
      break;
    case 2:
    case 3:
      fill.style.width = '55%';
      fill.style.backgroundColor = '#f59e0b'; // Amber warning token
      label.textContent = 'Medium Integrity';
      label.style.color = '#f59e0b';
      break;
    case 4:
    case 5:
    default:
      fill.style.width = '100%';
      fill.style.backgroundColor = 'var(--success)';
      label.textContent = 'High Complexity Vector verified';
      label.style.color = 'var(--success)';
      break;
  }
}


/* ────────────────────────────────────────
   11. STRUCTURAL REDIRECT SEQUENCES OVERLAYS
──────────────────────────────────────── */

/**
 * Simulates progressive channel syncing loading actions prior to index redirect.
 */
function triggerSuccessAnimationSequence(title, subtitle) {
  const overlay = $('successOverlay');
  const fill    = $('successProgressFill');
  
  $('successTitle').textContent = title;
  $('successMsg').textContent   = subtitle;

  overlay.hidden = false;
  let progressStepWidth = 0;

  const intervalTimer = setInterval(() => {
    progressStepWidth += 4;
    if (fill) fill.style.width = `${progressStepWidth}%`;

    if (progressStepWidth >= 100) {
      clearInterval(intervalTimer);
      // Escape tracking context towards main home node matrix framework anchor
      window.location.href = 'index.html';
    }
  }, 80);
}


/* ────────────────────────────────────────
   12. OAUTH FEDERATION LOG CHANNELS
──────────────────────────────────────── */

/**
 * Emulates validation pipelines from third-party authority systems.
 * @param {string} frameworkName
 */
function handleOauthPipeline(frameworkName) {
  showToast(`Contacting secure token matrix channel for ${frameworkName} sync…`, 'fa-key');
  setTimeout(() => {
    triggerSuccessAnimationSequence(`${frameworkName} Verified`, 'Fetching structural configuration metrics from safe profile clusters…');
  }, 1500);
}


/* ────────────────────────────────────────
   13. ALTERNATIVE RECOVERY TRIGGERS
──────────────────────────────────────── */

/**
 * Emulates credentials retrieval steps.
 */
function triggerPasswordReset() {
  const emailInput = $('siEmail').value.trim();
  if (!emailInput) {
    showToast('Input your current email identification node parameters first.', 'fa-circle-info');
    setFieldInvalidState('siEmail', 'siEmailErr', 'Recovery procedures require an explicit identification address targeting input.');
    return;
  }
  
  resetFieldError('siEmail', 'siEmailErr');
  showToast(`Recovery keys dispatched towards tracking node: ${emailInput}`, 'fa-paper-plane');
}


/* ────────────────────────────────────────
   14. LIVE COUNTER INTERVAL MECHANICS
──────────────────────────────────────── */

/**
 * Simulates real-time system loading state trends to reinforce premium live UI perception.
 */
function initLiveCounterTicker() {
  const counterNode = $('liveCounter');
  if (!counterNode) return;

  let trackingVal = 142840;
  setInterval(() => {
    const deltaIncrement = Math.floor(Math.random() * 6) + 1;
    trackingVal += deltaIncrement;
    counterNode.textContent = trackingVal.toLocaleString();
  }, 4000);
}


/* ────────────────────────────────────────
   15. CLEAN INPUT STATIONS LISTENERS
──────────────────────────────────────── */

/**
 * Registers immediate reset operations to strip error messages interactively.
 */
function initInputFormListeners() {
  const siEmail = $('siEmail');
  if (siEmail) siEmail.addEventListener('input', () => resetFieldError('siEmail', 'siEmailErr'));

  const siPass = $('siPassword');
  if (siPass) siPass.addEventListener('input', () => resetFieldError('siPassword', 'siPasswordErr'));

  const suName = $('suName');
  if (suName) suName.addEventListener('input', () => resetFieldError('suName', 'suNameErr'));

  const suEmail = $('suEmail');
  if (suEmail) suEmail.addEventListener('input', () => resetFieldError('suEmail', 'suEmailErr'));

  const suPass = $('suPassword');
  if (suPass) suPass.addEventListener('input', () => resetFieldError('suPassword', 'suPasswordErr'));

  const suTerms = $('suTerms');
  if (suTerms) suTerms.addEventListener('change', () => resetFieldError('suTerms', 'suTermsErr'));
}

/**
 * Flushes sign-up records state to base initialization configuration models.
 */
function resetSignUpContainer() {
  $('formSignUp').reset();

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
   16. KEYBOARD ACCESSIBILITY
──────────────────────────────────────── */

/**
 * Allow Tab + Enter/Space to switch tabs,\n * matching native tablist behaviour.\n */
function initTabKeyboard() {
  [$('tabSignIn'), $('tabSignUp')].forEach(btn => {
    if (!btn) return;
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        switchTab('signup');
        $('tabSignUp').focus();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        switchTab('signin');
        $('tabSignIn').focus();
      }
    });
  });
}


/* ────────────────────────────────────────
   17. INIT — runs when page is ready
──────────────────────────────────────── */

/**
 * Entry point. Called when DOM is fully loaded.
 * Wires up all live validation and keyboard navigation.
 */
document.addEventListener('DOMContentLoaded', () => {
  initLiveCounterTicker();
  initInputFormListeners();
  initTabKeyboard();
});