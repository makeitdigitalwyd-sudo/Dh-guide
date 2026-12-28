/* DH Guide passcode lock — privacy lock for the study companion.
   Unlock is remembered for the browser/app session only (sessionStorage):
   refresh keeps you in, closing and reopening asks again. */
(function () {
  'use strict';
  var SESSION_KEY = 'dh-guide-unlocked';
  /* Stored as a small hash so the code is not plainly readable at a glance.
     This is a privacy lock, not strong security. */
  var CODE_HASH = 0;
  (function () {
    var s = 'dh' + String.fromCharCode(49, 53, 54, 54) + 'guide';
    for (var i = 0; i < s.length; i++) CODE_HASH = ((CODE_HASH << 5) - CODE_HASH + s.charCodeAt(i)) | 0;
  })();
  function hashOf(code) {
    var s = 'dh' + code + 'guide', h = 0;
    for (var i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    return h;
  }

  var overlay, dots, errorEl, entered = '', busy = false;

  function isUnlocked() {
    try { return sessionStorage.getItem(SESSION_KEY) === '1'; } catch (e) { return false; }
  }
  function setUnlocked(v) {
    try { v ? sessionStorage.setItem(SESSION_KEY, '1') : sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
  }

  function renderDots() {
    if (!dots) return;
    for (var i = 0; i < dots.length; i++) {
      dots[i].classList.toggle('filled', i < entered.length);
    }
  }

  function showLock() {
    entered = '';
    busy = false;
    document.documentElement.classList.remove('dh-unlocked');
    document.documentElement.classList.add('dh-locked');
    if (overlay) {
      overlay.classList.remove('dh-lock-leaving');
      overlay.style.display = 'flex';
    }
    if (errorEl) errorEl.textContent = '';
    renderDots();
  }

  function hideLock(animate) {
    document.documentElement.classList.remove('dh-locked');
    document.documentElement.classList.add('dh-unlocked');
    if (!overlay) return;
    if (animate) {
      overlay.classList.add('dh-lock-leaving');
      setTimeout(function () { overlay.style.display = 'none'; }, 480);
    } else {
      overlay.style.display = 'none';
    }
  }

  function wrongCode() {
    busy = true;
    if (navigator.vibrate) navigator.vibrate([60, 40, 60]);
    if (errorEl) errorEl.textContent = 'Incorrect passcode. Try again.';
    var card = overlay.querySelector('.dh-lock-card');
    if (card) {
      card.classList.remove('dh-lock-shake');
      void card.offsetWidth;
      card.classList.add('dh-lock-shake');
    }
    setTimeout(function () {
      entered = '';
      busy = false;
      renderDots();
    }, 450);
  }

  function press(digit) {
    if (busy || entered.length >= 4) return;
    if (errorEl) errorEl.textContent = '';
    entered += digit;
    renderDots();
    if (entered.length === 4) {
      if (hashOf(entered) === CODE_HASH) {
        busy = true;
        if (navigator.vibrate) navigator.vibrate(30);
        setUnlocked(true);
        setTimeout(function () { hideLock(true); entered = ''; busy = false; }, 180);
      } else {
        wrongCode();
      }
    }
  }

  function backspace() {
    if (busy) return;
    entered = entered.slice(0, -1);
    renderDots();
  }

  function init() {
    overlay = document.getElementById('dh-lock');
    if (!overlay) return;
    dots = overlay.querySelectorAll('.dh-lock-dot');
    errorEl = overlay.querySelector('.dh-lock-error');

    overlay.querySelectorAll('[data-lock-digit]').forEach(function (btn) {
      btn.addEventListener('click', function () { press(btn.getAttribute('data-lock-digit')); });
    });
    var del = overlay.querySelector('[data-lock-delete]');
    if (del) del.addEventListener('click', backspace);

    document.addEventListener('keydown', function (e) {
      if (document.documentElement.classList.contains('dh-unlocked')) return;
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') backspace();
    });

    var lockBtn = document.getElementById('btn-lock');
    if (lockBtn) {
      lockBtn.addEventListener('click', function () {
        setUnlocked(false);
        showLock();
        window.scrollTo(0, 0);
      });
    }

    if (isUnlocked()) hideLock(false);
    else showLock();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
