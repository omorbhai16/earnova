/** Unlock Access page: choose a plan, then see the manual payment steps. */
(function () {
  'use strict';

  var E = window.Earnova;
  var C = E.config;
  var icon = E.icon;

  var STEPS = [
    'Send the correct access fee to the official Nagad number shown above.',
    'Add the number to which you want to send the money to WhatsApp.',
    'Send the payment transaction ID (TrxID), a screenshot of the payment confirmation, your account email or phone, and the access category you selected.',
    'The support team checks the payment details manually.',
    'After verification, support sends the relevant 6-digit one-time access code.',
    'Enter the code during registration, or follow the account activation instructions support gives you.'
  ];

  var CHECKLIST = [
    'Transaction ID (TrxID)',
    'Screenshot of the payment confirmation',
    'Your account email or phone number',
    'The access category you selected'
  ];

  var STATUSES = [
    ['Awaiting verification', 'Your details have reached support and are waiting to be checked manually.', 'gold'],
    ['Verified', 'Support has matched your payment to the selected access category.', 'emerald'],
    ['Code issued', 'A one-time 6-digit access code has been sent to you on WhatsApp.', 'gold'],
    ['Rejected / More information required', 'Support could not match the payment, or needs extra details from you.', 'navy']
  ];

  function currentPlanId() {
    var raw = new URLSearchParams(window.location.search).get('plan');

    return C.plans.some(function (p) {
      return p.id === raw;
    })
      ? raw
      : 'full';
  }

  function renderPlans(selected) {
    E.qs('#plan-pick').innerHTML = C.plans
      .map(function (p) {
        return (
          '<label><input type="radio" name="plan" value="' + p.id + '"' + (p.id === selected ? ' checked' : '') + '>' +
          '<span class="plan-pick__name">' + E.esc(p.name) + '</span>' +
          '<span class="plan-pick__price" data-bdt="' + p.price + '"></span>' +
          '<span class="small muted">Lifetime access</span></label>'
        );
      })
      .join('');

    E.qsa('input[name="plan"]').forEach(function (input) {
      input.addEventListener('change', function () {
        history.replaceState(null, '', 'unlock.html?plan=' + input.value);
        renderPayment(input.value);
      });
    });
  }

  function renderPayment(planId) {
    var plan = E.getPlan(planId);
    var steps = STEPS.map(function (s) {
      return '<li>' + E.esc(s) + '</li>';
    }).join('');
    var checklist = CHECKLIST.map(function (c) {
      return '<li>' + icon('check', 16) + E.esc(c) + '</li>';
    }).join('');
    var statuses = STATUSES.map(function (s) {
      return '<div><span class="badge badge--' + s[2] + '">' + E.esc(s[0]) + '</span><p class="small muted">' + E.esc(s[1]) + '</p></div>';
    }).join('');

    E.qs('#payment').innerHTML =
      '<div class="pay">' +
      '<div class="pay__number"><div><small>Official Nagad number</small>' +
      '<div class="pay__digits">' + C.support.nagadNumber + '</div>' +
      '<span style="font-size:var(--fs-sm);color:#c9d3e3">Amount for ' + E.esc(plan.name) + ': <strong style="color:#fff" data-bdt="' + plan.price + '"></strong></span></div>' +
      '<button type="button" class="btn btn--gold" id="copy-number">' + icon('copy', 18) + '<span>Copy number</span></button></div>' +
      E.notice('info', 'Earnova does not take payments on this website. There is no card checkout. You send money from your own Nagad app, then contact support on WhatsApp so the payment can be checked by a person.', 'info') +
      '<div><h3 class="card__title">How to unlock access</h3><ol class="pay__steps">' + steps + '</ol></div>' +
      '<div class="grid grid--2">' +
      '<div class="card card--flat"><h3 class="card__title">Send these to support</h3><ul class="check-list small">' + checklist + '</ul>' +
      '<p class="muted small" style="margin-top:12px">' + E.esc(C.support.responseTimeLabel) + '</p></div>' +
      '<div class="card card--flat"><h3 class="card__title">WhatsApp message template</h3>' +
      '<pre class="pay__msg" style="margin:0;font-family:inherit">' + E.esc(E.messageTemplate(planId)) + '</pre>' +
      '<div style="margin-top:12px"><a class="btn btn--primary btn--block" href="' + E.whatsappLink(planId) + '" target="_blank" rel="noopener noreferrer" ' +
      'aria-label="Open WhatsApp support with a prefilled message (opens in a new tab)">' + icon('message-circle', 18) + 'Message support on WhatsApp</a></div></div></div>' +
      E.notice('danger', '<strong>Never share your password, OTP, PIN or banking credentials.</strong> Support will not ask for your Nagad PIN or any one-time code sent to you. Sending a screenshot alone does not mean your payment is verified.', 'shield-alert') +
      '<div><h3 class="card__title">What the status means</h3><div class="status-list">' + statuses + '</div></div></div>';

    E.applyMoney(E.qs('#payment'));

    E.qs('#copy-number').addEventListener('click', function () {
      var button = this;
      var label = E.qs('span', button);

      function done() {
        label.textContent = 'Copied';
        E.toast('Number copied. Paste it into your Nagad app yourself.', 'success');
        window.setTimeout(function () {
          label.textContent = 'Copy number';
        }, 2200);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(C.support.nagadNumber).then(done, function () {
          E.toast('Copy was blocked by the browser. Please select the number and copy it manually.', 'warning');
        });
      } else {
        E.toast('Copy is not available here. Please select the number and copy it manually.', 'warning');
      }
    });
  }

  function init() {
    var plan = currentPlanId();

    renderPlans(plan);
    renderPayment(plan);
    E.qs('#lifetime-note').innerHTML = E.notice('warn', E.esc(C.lifetimeNote));
  }

  E.onReady(init);
})();
