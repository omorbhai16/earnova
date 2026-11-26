/** Profile page: account overview, wallet, tasks, articles, transactions, withdrawals, notifications, support, settings. */
(function () {
  'use strict';

  var E = window.Earnova;
  var C = E.config;
  var icon = E.icon;

  var TABS = [
    { id: 'overview', label: 'Overview' },
    { id: 'wallet', label: 'Wallet' },
    { id: 'tasks', label: 'My Tasks' },
    { id: 'articles', label: 'My Articles' },
    { id: 'transactions', label: 'Transactions' },
    { id: 'withdraw', label: 'Withdraw' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'support', label: 'Support' },
    { id: 'settings', label: 'Settings' }
  ];

  /* Balances come from the wallet ledger on the server. Until then every figure is zero. */
  var WALLET = { available: 0, pending: 0, lifetime: 0 };

  function walletHtml() {
    return (
      '<div class="wallet-grid">' +
      '<div class="stat"><span class="stat__label">Available balance</span><span class="stat__value" data-bdt="' + WALLET.available + '"></span></div>' +
      '<div class="stat"><span class="stat__label">Pending balance</span><span class="stat__value" data-bdt="' + WALLET.pending + '"></span></div>' +
      '<div class="stat"><span class="stat__label">Lifetime approved</span><span class="stat__value" data-bdt="' + WALLET.lifetime + '"></span></div></div>'
    );
  }

  function tasksHtml() {
    var mine = Object.keys(E.taskState)
      .map(function (id) {
        return E.findTask(id);
      })
      .filter(function (t) {
        return t && E.session.hasAccess(t.category) && E.taskState[t.id];
      });

    if (!mine.length) {
      return E.emptyState('No tasks yet', 'Tasks you claim will be listed here with their review status.');
    }
    return (
      '<ul class="list">' +
      mine.map(function (t) {
        return (
          '<li class="list__item"><div class="list__main"><strong><a href="task.html?id=' + encodeURIComponent(t.id) + '">' + E.esc(t.title) + '</a></strong>' +
          '<span>Stated reward <span data-bdt="' + t.reward.amount + '"></span> ' + E.esc(t.reward.unit) + '</span></div>' +
          E.statusPill(E.taskState[t.id]) + '</li>'
        );
      }).join('') + '</ul>'
    );
  }

  function withdrawHtml() {
    var W = C.withdrawal;
    var options = W.methods.map(function (m) {
      return '<option>' + E.esc(m) + '</option>';
    }).join('');

    return (
      '<form class="stack" id="withdraw-form" novalidate>' +
      '<p class="small muted">Minimum <span data-bdt="' + W.minimum + '"></span> (Admin configurable). Supported methods: ' + E.esc(W.methods.join(', ')) + '. No payout time is promised.</p>' +
      '<div class="form-grid form-grid--2">' +
      '<div class="field"><label class="field__label" for="w-amount">Amount (<span id="w-unit"></span>)<span class="field__req" aria-hidden="true">*</span></label>' +
      '<input class="input" id="w-amount" inputmode="decimal"><p class="field__error" id="w-amount-error" role="alert" hidden></p></div>' +
      '<div class="field"><label class="field__label" for="w-method">Method</label><select class="select" id="w-method">' + options + '</select></div></div>' +
      '<div class="field"><label class="field__label" for="w-account">Account or wallet number<span class="field__req" aria-hidden="true">*</span></label>' +
      '<input class="input" id="w-account"><p class="field__hint">Never enter a PIN, OTP or password here.</p>' +
      '<p class="field__error" id="w-account-error" role="alert" hidden></p></div>' +
      '<div><button type="submit" class="btn btn--primary">Request withdrawal</button></div>' +
      '<div id="w-result"></div></form>'
    );
  }

  function wireWithdraw() {
    var form = E.qs('#withdraw-form');
    var unit = E.qs('#w-unit');

    function setUnit() {
      unit.textContent = E.getCurrency();
    }
    setUnit();

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var raw = Number(E.qs('#w-amount').value);
      var bdt = E.getCurrency() === 'USD' ? raw * C.currency.usdRate : raw;
      var amountError = E.qs('#w-amount-error');
      var accountError = E.qs('#w-account-error');
      var ok = true;

      amountError.hidden = true;
      accountError.hidden = true;

      if (!raw || bdt < C.withdrawal.minimum) {
        amountError.textContent = 'Enter at least ' + E.money(C.withdrawal.minimum) + '.';
        amountError.hidden = false;
        ok = false;
      }
      if (E.qs('#w-account').value.trim().length < 6) {
        accountError.textContent = 'Enter the account or wallet number for the method.';
        accountError.hidden = false;
        ok = false;
      }
      if (!ok) {
        return;
      }
      E.qs('#w-result').innerHTML = E.notice('info', 'Withdrawals are not switched on yet, so no request was created. Please contact support on WhatsApp.', 'info');
    });
    document.addEventListener('earnova:currency', setUnit);
  }

  function panelHtml(id) {
    switch (id) {
      case 'overview':
      case 'wallet':
        return walletHtml();
      case 'tasks':
        return tasksHtml();
      case 'articles':
        return E.emptyState('No articles yet', 'Drafts, submissions and review results will be listed here.');
      case 'transactions':
        return E.emptyState('No transactions yet', 'Membership verification records, approved rewards and withdrawals will appear here.');
      case 'withdraw':
        return withdrawHtml();
      case 'notifications':
        return E.emptyState('No notifications', 'You are all caught up.');
      case 'support':
        return (
          '<div class="stack"><a class="btn btn--primary" style="justify-self:start" href="' + C.support.whatsappBaseUrl + '" target="_blank" rel="noopener noreferrer">' +
          icon('message-circle', 18) + 'WhatsApp support</a><p class="small muted">' + E.esc(C.support.responseTimeLabel) + '</p><div id="p-faq"></div></div>'
        );
      default:
        return (
          '<div class="stack"><p class="small muted">Your password and access codes are never stored in the browser. Account changes are saved by the server once it is connected.</p>' +
          '<div><a class="btn btn--danger" href="index.html?preview=off">' + icon('log-out', 16) + 'Log out</a></div></div>'
        );
    }
  }

  function renderGuest(root) {
    root.innerHTML =
      '<div class="container page-body">' +
      E.emptyState(
        'Log in to see your profile',
        'Your wallet, tasks and articles are private to your account.',
        '<div class="row"><a class="btn btn--dark" href="login.html">Log in</a><a class="btn btn--outline" href="register.html">Create Account</a></div>',
        'user-round'
      ) + '</div>';
  }

  function init() {
    var root = E.qs('#profile-root');

    if (!E.session.signedIn) {
      renderGuest(root);
      return;
    }

    var access = E.session.access.map(function (c) {
      return '<span class="badge badge--emerald">' + E.categoryLabel(c) + ' access</span>';
    }).join('');

    root.innerHTML =
      '<div class="container page-body"><div class="stack">' +
      '<div class="card profile-head"><span class="avatar" aria-hidden="true">' + icon('user-round', 30) + '</span>' +
      '<div style="flex:1;min-width:200px"><h2 class="card__title">Your account</h2>' +
      '<div class="row" style="margin-top:8px">' + (access || '<span class="badge">No access unlocked</span>') + '</div></div>' +
      (E.session.access.length === 2 ? '' : '<a class="btn btn--gold" href="unlock.html">Unlock access</a>') + '</div>' +
      '<div id="pf-tabs"></div><div class="tabpanel" id="pf-panel" role="tabpanel" tabindex="0"></div></div></div>';

    var panel = E.qs('#pf-panel');

    E.renderTabs(E.qs('#pf-tabs'), TABS, 'overview', 'Profile sections', 'pf', function (id) {
      panel.setAttribute('aria-labelledby', 'pf-tab-' + id);
      panel.innerHTML = panelHtml(id);
      panel.style.animation = 'none';
      void panel.offsetWidth;
      panel.style.animation = '';

      if (id === 'withdraw') {
        wireWithdraw();
      }
      if (id === 'support') {
        E.renderAccordion(E.qs('#p-faq'), window.EARNOVA_FAQ);
      }
      E.applyMoney(panel);
    });
  }

  E.onReady(init);
})();