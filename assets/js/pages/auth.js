/**
 * Register, sign in, forgot password and account help screens.
 *
 * Security notes:
 *  - Passwords and access codes are never written to storage and are cleared after submit.
 *  - These checks only help people fix typos. The server must repeat every check.
 *  - Access codes are validated, consumed and linked to a category on the server only
 *    (future endpoint: POST /api/access-codes/redeem). No codes exist in this code.
 */
(function () {
  'use strict';

  var E = window.Earnova;
  var icon = E.icon;

  var CONTACT_RE = /^(?:[^\s@]+@[^\s@]+\.[^\s@]+|\+?\d[\d\s-]{7,14}\d)$/;

  var TITLES = {
    register: 'Create Account',
    login: 'Log in',
    forgot: 'Reset your password'
  };

  var INTROS = {
    register: 'You need a one-time 6-digit access code issued by support after manual payment verification.',
    login: 'Enter your email or phone and your password.',
    forgot: 'Enter your email or phone and we will explain the next step.'
  };

  var SUBMIT_LABELS = {
    register: 'Create Account',
    login: 'Log in',
    forgot: 'Send reset instructions'
  };

  /*
   * Messages shown after a valid form. The member database does not exist yet, so:
   *  - Log in always tells the visitor that no account exists.
   *  - Create Account treats every entered code as wrong (no codes exist in this code).
   * When the real server is connected, replace these with the server response.
   */
  var NO_ACCOUNT_MESSAGE = 'You have not created an account. Please <a href="register.html">create an account</a>.';
  var WRONG_CODE_MESSAGE = 'The code is incorrect. Please enter the correct code.';
  /* Trusted constant: it holds a link to the page where an Access code can be bought. */
  var MISSING_CODE_MESSAGE =
    '<span>Please enter the Access code. Do not have one? ' +
    '<a href="unlock.html" style="color:inherit;text-decoration:underline">Buy an Access code</a>.</span>';

  /* Only used by the Forgot password page. */
  var NOT_CONNECTED = {
    forgot: 'Password reset is not switched on yet, so no message was sent. Please contact support on WhatsApp for help.'
  };

  function field(id, label, control, hint, required) {
    return (
      '<div class="field"><label class="field__label" for="' + id + '">' + label +
      (required ? '<span class="field__req" aria-hidden="true">*</span>' : '') + '</label>' + control +
      (hint ? '<p class="field__hint">' + hint + '</p>' : '') +
      '<p class="field__error" id="' + id + '-error" role="alert" hidden></p></div>'
    );
  }

  function passwordControl(id, autocomplete) {
    return (
      '<div class="input-wrap"><input class="input" type="password" id="' + id + '" autocomplete="' + autocomplete + '" aria-required="true">' +
      '<button type="button" class="icon-btn input-wrap__btn" data-toggle="' + id + '" aria-label="Show password">' + icon('eye', 18) + '</button></div>'
    );
  }

  function strength(password) {
    var score = 0;

    if (password.length >= 8) {
      score++;
    }
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) {
      score++;
    }
    if (/\d/.test(password)) {
      score++;
    }
    if (/[^A-Za-z0-9]/.test(password)) {
      score++;
    }
    return score;
  }

  function buildForm(mode) {
    var html = '<div><h1>' + TITLES[mode] + '</h1><p class="muted small">' + INTROS[mode] + '</p></div>';

    if (mode === 'register') {
      html +=
        '<div class="form-grid form-grid--2">' +
        field('first', 'First name', '<input class="input" id="first" autocomplete="given-name" aria-required="true">', '', true) +
        field('last', 'Last name', '<input class="input" id="last" autocomplete="family-name" aria-required="true">', '', true) +
        '</div>';
    }

    html += field('contact', 'Email address or phone number', '<input class="input" id="contact" autocomplete="username" aria-required="true">', '', true);

    if (mode === 'register' || mode === 'login') {
      html += field(
        'pw',
        'Password',
        passwordControl('pw', mode === 'login' ? 'current-password' : 'new-password'),
        mode === 'register' ? 'At least 8 characters. Never reuse your Nagad PIN.' : '',
        true
      );
    }

    if (mode === 'register') {
      html +=
        '<div class="pw-meter" aria-hidden="true"><span></span><span></span><span></span><span></span></div>' +
        field('pw2', 'Confirm password', passwordControl('pw2', 'new-password'), '', true) +
        field(
          'code',
          '6-digit access code',
          '<input class="input code-input" id="code" inputmode="numeric" maxlength="6" autocomplete="off" aria-required="true">',
          'Issued by support. It can be used once.',
          true
        ) +
        '<div><label class="check"><input type="checkbox" id="consent"><span>I have read the <a href="legal.html?doc=privacy">Privacy Policy</a> and <a href="legal.html?doc=terms">Terms</a>.</span></label>' +
        '<p class="field__error" id="consent-error" role="alert" hidden style="margin-top:6px"></p></div>';
    }

    html += '<button type="submit" class="btn btn--primary btn--lg btn--block" id="submit-btn">' + SUBMIT_LABELS[mode] + '</button>';
    html += '<div id="result"></div>';

    html += '<div class="auth__links">';
    if (mode !== 'login') {
      html += '<a href="login.html">Have an account? Log in</a>';
    }
    if (mode !== 'register') {
      html += '<a href="register.html">Create Account</a>';
    }
    if (mode !== 'forgot') {
      html += '<a href="forgot-password.html">Forgot password?</a>';
    }
    html += '<a href="account-help.html">Account help</a></div>';

    return html;
  }

  function aside() {
    return (
      '<div class="stack"><div class="card">' +
      '<h2 class="card__title">' + icon('shield-check', 18) + ' Before you create an account</h2>' +
      '<ul class="check-list small">' +
      '<li>' + icon('check', 16) + 'The 6-digit access code comes from support only after manual payment verification.</li>' +
      '<li>' + icon('check', 16) + 'Each code is single-use and tied to the category you purchased.</li>' +
      '<li>' + icon('check', 16) + 'Never share your password, PIN or OTP with anyone, including support.</li>' +
      '</ul><div style="margin-top:16px"><a class="btn btn--outline" href="unlock.html">Payment instructions</a></div></div>' +
      E.notice('info', 'These checks only help you fix typos. Every rule, including code validity, is enforced again on the server.', 'info') +
      '</div>'
    );
  }

  function showError(id, message) {
    var el = document.getElementById(id + '-error');
    var input = document.getElementById(id);

    if (!el) {
      return;
    }
    if (message && message.indexOf('<a ') !== -1) {
      /* Only our own constant messages contain a link. Typed values are never put here. */
      el.innerHTML = message;
    } else {
      el.textContent = message;
    }
    el.hidden = !message;
    if (input) {
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
  }

  function validate(mode) {
    var errors = {};
    var value = function (id) {
      var el = document.getElementById(id);
      return el ? el.value : '';
    };

    if (mode === 'register') {
      if (!value('first').trim()) {
        errors.first = 'Enter your first name.';
      }
      if (!value('last').trim()) {
        errors.last = 'Enter your last name.';
      }
    }

    if (!CONTACT_RE.test(value('contact').trim())) {
      errors.contact = 'Enter a valid email address or phone number.';
    }

    if (mode === 'login' && !value('pw')) {
      errors.pw = 'Enter your password.';
    }

    if (mode === 'register') {
      if (value('pw').length < 8) {
        errors.pw = 'Use at least 8 characters.';
      }
      if (value('pw2') !== value('pw')) {
        errors.pw2 = 'Passwords do not match.';
      }
      if (!value('code')) {
        errors.code = MISSING_CODE_MESSAGE;
      } else if (!/^\d{6}$/.test(value('code'))) {
        errors.code = WRONG_CODE_MESSAGE;
      }
      if (!document.getElementById('consent').checked) {
        errors.consent = 'Please accept the Privacy Policy to continue.';
      }
    }
    return errors;
  }

  function initForm(mode) {
    var root = E.qs('#auth-root');

    root.innerHTML =
      '<form class="card auth__card stack" id="auth-form" novalidate>' + buildForm(mode) + '</form>' +
      (mode === 'register' ? aside() : '');

    var form = E.qs('#auth-form');

    E.qsa('[data-toggle]', form).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var input = document.getElementById(btn.getAttribute('data-toggle'));
        var show = input.type === 'password';

        input.type = show ? 'text' : 'password';
        btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        btn.innerHTML = icon(show ? 'eye-off' : 'eye', 18);
      });
    });

    var codeInput = document.getElementById('code');
    if (codeInput) {
      codeInput.addEventListener('input', function () {
        codeInput.value = codeInput.value.replace(/\D/g, '');
      });
    }

    var pwInput = document.getElementById('pw');
    if (mode === 'register') {
      pwInput.addEventListener('input', function () {
        var bars = E.qsa('.pw-meter span', form);
        var score = strength(pwInput.value);

        bars.forEach(function (bar, i) {
          bar.className = i < score ? 'on' : '';
        });
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var errors = validate(mode);
      var ids = ['first', 'last', 'contact', 'pw', 'pw2', 'code', 'consent'];

      ids.forEach(function (id) {
        showError(id, errors[id] || '');
      });
      E.qs('#result').innerHTML = '';

      if (Object.keys(errors).length) {
        return;
      }

      if (mode === 'register') {
        /* Every well-formed code is wrong until the server can check real codes. */
        showError('code', WRONG_CODE_MESSAGE);
      } else if (mode === 'login') {
        E.qs('#result').innerHTML = E.notice('danger', NO_ACCOUNT_MESSAGE, 'info');
      } else {
        E.qs('#result').innerHTML = E.notice('info', NOT_CONNECTED[mode], 'info');
      }

      /* Secrets are cleared straight away and never stored. */
      ['pw', 'pw2', 'code'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) {
          el.value = '';
        }
      });
    });
  }

  function initHelp() {
    var items = [
      ['I have not received my access code', 'Support sends it only after your payment is verified manually. Check your status on WhatsApp.', 'unlock.html'],
      ['My code does not work', 'Codes are single-use. Contact support with the email or phone you registered with.', 'support.html'],
      ['I forgot my password', 'Request a reset on the reset page.', 'forgot-password.html'],
      ['I cannot log in', 'Check your email or phone for typos, then try again or contact support.', 'login.html']
    ];

    E.qs('#auth-root').innerHTML =
      '<div class="card auth__card stack"><h1>Account help</h1><ul class="list">' +
      items.map(function (i) {
        return (
          '<li class="list__item"><div class="list__main"><strong>' + E.esc(i[0]) + '</strong><span>' + E.esc(i[1]) + '</span></div>' +
          '<a class="btn btn--outline btn--sm" href="' + i[2] + '">Open</a></li>'
        );
      }).join('') + '</ul></div>';
  }

  function init() {
    var mode = document.body.getAttribute('data-mode');

    if (mode === 'help') {
      initHelp();
    } else {
      initForm(mode);
    }
  }

  E.onReady(init);
})();