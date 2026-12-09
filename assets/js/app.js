/**
 * EARNOVA CORE
 * Shared helpers used by every page: currency, header, footer, modal, toast, tabs and so on.
 * Loaded after config.js and icons.js. Page scripts in assets/js/pages/ build on top of this.
 */
(function () {
  'use strict';

  var C = window.EARNOVA;
  var icon = window.EarnovaIcon;
  var E = (window.Earnova = {});

  E.config = C;
  E.icon = icon;

  /* ------------------------------------------------------------------ */
  /* Small utilities                                                     */
  /* ------------------------------------------------------------------ */

  E.esc = function (value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  E.qs = function (selector, root) {
    return (root || document).querySelector(selector);
  };

  E.qsa = function (selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  };

  E.onReady = function (fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  };

  E.prefersReducedMotion = function () {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  };

  E.countWords = function (text) {
    var t = text.trim();
    return t ? t.split(/\s+/).length : 0;
  };

  E.formatDate = function (iso) {
    var d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  E.safeStorage = {
    get: function (key) {
      try {
        return window.localStorage.getItem(key);
      } catch (e) {
        return null;
      }
    },
    set: function (key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch (e) {
        /* Storage can be blocked. The site still works without it. */
      }
    }
  };

  /* ------------------------------------------------------------------ */
  /* Currency: BDT (taka) and USD (dollar)                               */
  /* ------------------------------------------------------------------ */

  var CURRENCY_KEY = 'earnova-currency';
  var currentCurrency = E.safeStorage.get(CURRENCY_KEY) === 'USD' ? 'USD' : C.currency.default;

  E.getCurrency = function () {
    return currentCurrency;
  };

  /** Formats an amount that is stored in BDT using the visitor's chosen currency. */
  E.money = function (bdt) {
    if (currentCurrency === 'USD') {
      var usd = bdt / C.currency.usdRate;
      return '$' + usd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    return '৳' + bdt.toLocaleString('en-US', { maximumFractionDigits: 2 });
  };

  /** Updates every element that carries a data-bdt attribute. */
  E.applyMoney = function (root) {
    E.qsa('[data-bdt]', root).forEach(function (el) {
      el.textContent = E.money(Number(el.getAttribute('data-bdt')));
    });
  };

  E.setCurrency = function (code) {
    currentCurrency = code === 'USD' ? 'USD' : 'BDT';
    E.safeStorage.set(CURRENCY_KEY, currentCurrency);
    E.qsa('.currency-select').forEach(function (select) {
      select.value = currentCurrency;
    });
    E.applyMoney(document);
    document.dispatchEvent(new CustomEvent('earnova:currency', { detail: currentCurrency }));
  };

  /* ------------------------------------------------------------------ */
  /* Member preview (until a real sign-in exists)                        */
  /* ------------------------------------------------------------------ */

  /*
   * There is no sign-in system yet, so every visitor is a guest.
   * Developers can open any page with ?preview=member, micro, writing or full
   * to check the signed-in screens. ?preview=off returns to guest mode.
   */
  var PREVIEW_KEY = 'earnova-preview';
  var DEMO_PROFILE_KEY = 'earnova-demo-profile';

  /*
   * DEMO ACCOUNT (temporary, no database).
   * auth.js saves the name and contact of a demo sign-up here (sessionStorage only: it is cleared when the
   * tab is closed or on log out; never a password or code). It is read ONLY while config.js > demo.enabled is true.
   */
  E.demoProfile = (function () {
    if (!(C.demo && C.demo.enabled === true)) {
      return null;
    }
    try {
      return JSON.parse(window.sessionStorage.getItem(DEMO_PROFILE_KEY) || 'null');
    } catch (e) {
      return null;
    }
  })();

  E.setDemoProfile = function (profile) {
    try {
      window.sessionStorage.setItem(DEMO_PROFILE_KEY, JSON.stringify(profile));
      window.sessionStorage.setItem(PREVIEW_KEY, 'full');
    } catch (e) {
      /* Ignore blocked storage. */
    }
  };

  (function readPreview() {
    var param = new URLSearchParams(window.location.search).get('preview');

    try {
      if (param === 'off') {
        window.sessionStorage.removeItem(PREVIEW_KEY);
        window.sessionStorage.removeItem(DEMO_PROFILE_KEY);
      } else if (['member', 'micro', 'writing', 'full'].indexOf(param) !== -1) {
        window.sessionStorage.setItem(PREVIEW_KEY, param);
      }
    } catch (e) {
      /* Ignore blocked storage. */
    }
  })();

  var previewMode = (function () {
    try {
      return window.sessionStorage.getItem(PREVIEW_KEY) || 'guest';
    } catch (e) {
      return 'guest';
    }
  })();

  E.session = {
    signedIn: previewMode !== 'guest',
    access:
      previewMode === 'micro' ? ['micro'] : previewMode === 'writing' ? ['writing'] : previewMode === 'full' ? ['micro', 'writing'] : [],
    hasAccess: function (category) {
      return E.session.access.indexOf(category) !== -1;
    }
  };

  /** In-memory task states for the current page visit only. */
  E.taskState = {};

  /* ------------------------------------------------------------------ */
  /* Plans, tasks and shared markup helpers                              */
  /* ------------------------------------------------------------------ */

  E.plans = C.plans;
  E.tasks = window.EARNOVA_TASKS || [];

  /**
   * Fresh order on every visit: a new random shuffle is made each time a page loads or is refreshed,
   * so visitors see different task cards first. Within one page view the order stays stable
   * (typing in search or changing a filter does not reshuffle). Task ids never change, so links keep working.
   */
  E.shuffle = function (list) {
    var out = list.slice();
    var i;
    var j;
    var tmp;

    for (i = out.length - 1; i > 0; i -= 1) {
      j = Math.floor(Math.random() * (i + 1));
      tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  };

  E.freshTasks = E.shuffle(E.tasks);

  /**
   * Micro Task list. Sample micro tasks are very many, so they are made one at a time when needed
   * (see data/tasks-demo.js). The order is a new random shuffle on every visit, like freshTasks.
   * E.microList.length = how many micro tasks exist; E.microList.at(k) = the k-th card in this visit's order.
   */
  E.microList = (function () {
    var real = E.tasks.filter(function (t) {
      return t.category === 'micro';
    });
    var demo = window.EARNOVA_DEMO_MICRO || { count: 0, make: null };
    var total = real.length + demo.count;
    var order = typeof Uint32Array === 'function' ? new Uint32Array(total) : new Array(total);
    var cache = {};
    var i;
    var j;
    var tmp;

    for (i = 0; i < total; i += 1) {
      order[i] = i;
    }
    for (i = total - 1; i > 0; i -= 1) {
      j = Math.floor(Math.random() * (i + 1));
      tmp = order[i];
      order[i] = order[j];
      order[j] = tmp;
    }

    function build(index) {
      if (index < real.length) {
        return real[index];
      }
      if (!cache[index]) {
        cache[index] = demo.make(index - real.length + 1);
      }
      return cache[index];
    }

    return {
      length: total,
      at: function (k) {
        return k >= 0 && k < total ? build(order[k]) : null;
      },
      slice: function (from, to) {
        var out = [];
        var k;

        for (k = from; k < Math.min(to, total); k += 1) {
          out.push(build(order[k]));
        }
        return out;
      },
      byNumber: function (n) {
        return n >= 1 && n <= demo.count ? demo.make(n) : null;
      }
    };
  })();

  /** Find any task by its id (real tasks, writing samples, or a sample micro task made on demand). */
  E.findTask = function (id) {
    var found = E.tasks.filter(function (t) {
      return t.id === id;
    })[0];
    var m = /^mt-(\d+)$/.exec(String(id || ''));

    if (found) {
      return found;
    }
    return m ? E.microList.byNumber(parseInt(m[1], 10)) : null;
  };

  E.getPlan = function (id) {
    return C.plans.filter(function (p) {
      return p.id === id;
    })[0] || C.plans[0];
  };

  E.categoryLabel = function (category) {
    return category === 'micro' ? 'Micro Task' : 'Content Writing';
  };

  var PILLS = {
    Available: ['available', 'circle-dot'],
    'In Progress': ['progress', 'clock-3'],
    Submitted: ['submitted', 'send'],
    'Under Review': ['review', 'search'],
    Approved: ['approved', 'circle-check'],
    Rejected: ['rejected', 'circle-x'],
    Closed: ['closed', 'lock'],
    Draft: ['draft', 'file-pen'],
    'Revision Requested': ['revision', 'rotate-ccw']
  };

  /** Status is always shown with text and an icon, never colour alone. */
  E.statusPill = function (status) {
    var p = PILLS[status] || ['submitted', 'circle-dot'];
    return '<span class="pill pill--' + p[0] + '">' + icon(p[1], 14) + E.esc(status) + '</span>';
  };

  E.notice = function (tone, html, iconName) {
    return (
      '<div class="notice notice--' + tone + '"' + (tone === 'danger' ? ' role="alert"' : '') + '>' +
      (iconName ? icon(iconName, 18) : '') +
      '<div>' + html + '</div></div>'
    );
  };

  E.emptyState = function (title, text, actionHtml, iconName) {
    return (
      '<div class="state"><span class="state__icon">' + icon(iconName || 'inbox', 26) + '</span>' +
      '<h3>' + E.esc(title) + '</h3>' +
      (text ? '<p>' + E.esc(text) + '</p>' : '') +
      (actionHtml || '') +
      '</div>'
    );
  };

  E.taskStatus = function (task) {
    if (!E.session.hasAccess(task.category)) {
      return task.open ? 'Available' : 'Closed';
    }
    return E.taskState[task.id] || (task.open ? 'Available' : 'Closed');
  };

  E.rewardHtml = function (task) {
    return (
      '<div class="reward"><span class="reward__label">Stated reward</span>' +
      '<span class="reward__amount" data-bdt="' + task.reward.amount + '"></span>' +
      '<span class="reward__unit">' + E.esc(task.reward.unit) + '</span></div>'
    );
  };

  E.taskCard = function (task, index) {
    var locked = E.session.signedIn && !E.session.hasAccess(task.category);
    var meta = '';

    if (task.effort) {
      meta += '<li>' + icon('clock', 14) + E.esc(task.effort) + '</li>';
    }
    if (task.deadline) {
      meta += '<li>' + icon('calendar-clock', 14) + 'Deadline ' + E.formatDate(task.deadline) + '</li>';
    }
    meta += '<li>' + icon('arrow-right', 14) + task.requirements.length + ' requirements listed</li>';
    if (locked) {
      meta += '<li>' + icon('lock', 14) + 'Locked for your account. Details stay readable.</li>';
    }

    return (
      '<div class="reveal" style="--d:' + (index % 6) + '">' +
      '<article class="card card--hover task-card">' +
      '<div class="task-card__top">' +
      '<span class="badge badge--navy">' + E.categoryLabel(task.category) + '</span>' +
      E.statusPill(E.taskStatus(task)) +
      '</div>' +
      '<div><h3><a href="task.html?id=' + encodeURIComponent(task.id) + '">' + E.esc(task.title) + '</a></h3>' +
      '<p class="task-card__summary" style="margin-top:6px">' + E.esc(task.summary) + '</p></div>' +
      '<ul class="task-card__meta">' + meta + '</ul>' +
      '<div class="task-card__foot">' + E.rewardHtml(task) + '</div>' +
      '</article></div>'
    );
  };

  E.messageTemplate = function (planId) {
    var plan = E.getPlan(planId);

    return [
      'Hello Earnova Support, I have made a membership payment.',
      'Name:',
      'Registered email/phone:',
      'Selected access: ' + plan.name,
      'Payment amount: ৳' + plan.price.toLocaleString('en-US'),
      'TrxID:',
      'I have attached the payment screenshot. Please verify my payment and guide me about my access code.'
    ].join('\n');
  };

  E.whatsappLink = function (planId) {
    return C.support.whatsappBaseUrl + '?text=' + encodeURIComponent(E.messageTemplate(planId));
  };

  /* ------------------------------------------------------------------ */
  /* Reveal on scroll                                                    */
  /* ------------------------------------------------------------------ */

  var revealObserver = null;

  E.observeReveal = function (root) {
    var items = E.qsa('.reveal:not(.is-in)', root);

    if (E.prefersReducedMotion() || !('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        el.classList.add('is-in');
      });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
    }

    items.forEach(function (el) {
      revealObserver.observe(el);
    });

    /* Safety net: content is never left hidden. */
    window.setTimeout(function () {
      items.forEach(function (el) {
        el.classList.add('is-in');
      });
    }, 2500);
  };

  /* ------------------------------------------------------------------ */
  /* Toast                                                               */
  /* ------------------------------------------------------------------ */

  E.toast = function (message, tone) {
    var region = E.qs('.toast-region');

    if (!region) {
      region = document.createElement('div');
      region.className = 'toast-region';
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      document.body.appendChild(region);
    }

    var iconName = tone === 'success' ? 'circle-check' : tone === 'warning' ? 'triangle-alert' : 'info';
    var el = document.createElement('div');

    el.className = 'toast toast--' + (tone || 'info');
    el.innerHTML =
      icon(iconName, 18) + '<p>' + E.esc(message) + '</p>' +
      '<button type="button" class="icon-btn" aria-label="Dismiss message">' + icon('x', 16) + '</button>';

    function dismiss() {
      if (el.parentNode) {
        el.parentNode.removeChild(el);
      }
    }

    el.querySelector('button').addEventListener('click', dismiss);
    region.appendChild(el);
    window.setTimeout(dismiss, 5200);
  };

  /* ------------------------------------------------------------------ */
  /* Modal (focus is trapped, Escape closes, focus returns on close)     */
  /* ------------------------------------------------------------------ */

  var FOCUSABLE = 'a[href], button:not([disabled]), textarea, input:not([disabled]), select, [tabindex]:not([tabindex="-1"])';

  /**
   * options: { title, html, wide }
   * Returns { el, body, close }. Use body.querySelector to wire up buttons.
   */
  E.openModal = function (options) {
    var previous = document.activeElement;
    var root = document.createElement('div');
    var titleId = 'modal-title-' + Date.now();

    root.className = 'modal-root';
    root.innerHTML =
      '<div class="modal' + (options.wide ? ' modal--wide' : '') + '" role="dialog" aria-modal="true" aria-labelledby="' + titleId + '" tabindex="-1">' +
      '<div class="modal__head"><h2 class="modal__title" id="' + titleId + '">' + E.esc(options.title) + '</h2>' +
      '<button type="button" class="icon-btn" data-close aria-label="Close dialog">' + icon('x', 20) + '</button></div>' +
      '<div class="modal__body">' + options.html + '</div></div>';

    document.body.appendChild(root);
    document.body.style.overflow = 'hidden';

    var panel = root.querySelector('.modal');

    function close() {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      if (root.parentNode) {
        root.parentNode.removeChild(root);
      }
      if (previous && previous.focus) {
        previous.focus();
      }
    }

    function onKey(event) {
      if (event.key === 'Escape') {
        close();
        return;
      }
      if (event.key !== 'Tab') {
        return;
      }
      var nodes = E.qsa(FOCUSABLE, panel);
      if (!nodes.length) {
        return;
      }
      var first = nodes[0];
      var last = nodes[nodes.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKey);
    root.addEventListener('mousedown', function (event) {
      if (event.target === root) {
        close();
      }
    });
    E.qsa('[data-close]', root).forEach(function (btn) {
      btn.addEventListener('click', close);
    });

    window.requestAnimationFrame(function () {
      root.classList.add('is-open');
      var first = panel.querySelector(FOCUSABLE);
      (first || panel).focus();
    });

    E.applyMoney(root);

    return { el: root, body: root.querySelector('.modal__body'), close: close };
  };

  /** Modal shown when a guest, or a member without the category, tries to participate. */
  E.openAccessGate = function (category) {
    var label = E.categoryLabel(category);
    var signedIn = E.session.signedIn;
    var plans = C.plans.filter(function (p) {
      return p.categories.indexOf(category) !== -1;
    });

    var list = plans
      .map(function (p) {
        return (
          '<li class="list__item"><div class="list__main"><strong>' + E.esc(p.name) + '</strong>' +
          '<span>Lifetime access, one-time fee</span></div><strong data-bdt="' + p.price + '"></strong></li>'
        );
      })
      .join('');

    var guestButtons = signedIn
      ? ''
      : '<a class="btn btn--outline" href="login.html">' + icon('log-in', 18) + 'Log in</a>' +
        '<a class="btn btn--outline" href="register.html">' + icon('user-plus', 18) + 'Create Account</a>';

    E.openModal({
      title: signedIn ? 'Unlock ' + label + ' access' : 'Account and access needed',
      html:
        '<p>' +
        (signedIn
          ? 'Your account does not have ' + label + ' access yet. Unlock it to participate.'
          : 'Create an Earnova account and unlock the relevant category to participate.') +
        '</p>' +
        '<p class="muted small">You can keep reading every task, reward and rule without an account.</p>' +
        '<ul class="list">' + list + '</ul>' +
        '<div class="modal__foot">' + guestButtons +
        '<a class="btn btn--primary" href="unlock.html?plan=' + (category === 'micro' ? 'micro' : 'writing') + '">' +
        icon('key-round', 18) + 'Payment instructions</a></div>'
    });
  };

  /* ------------------------------------------------------------------ */
  /* Tabs (keyboard accessible)                                          */
  /* ------------------------------------------------------------------ */

  /**
   * Renders tabs into `host`. items: [{ id, label, count? }]
   * The caller shows the matching panel inside onChange.
   */
  E.renderTabs = function (host, items, activeId, label, idPrefix, onChange) {
    function draw(active) {
      host.innerHTML =
        '<div class="tabs" role="tablist" aria-label="' + E.esc(label) + '">' +
        items
          .map(function (t) {
            return (
              '<button type="button" role="tab" class="tab" id="' + idPrefix + '-tab-' + t.id + '" ' +
              'aria-selected="' + (active === t.id) + '" aria-controls="' + idPrefix + '-panel" ' +
              'tabindex="' + (active === t.id ? 0 : -1) + '" data-tab="' + t.id + '">' +
              E.esc(t.label) +
              (typeof t.count === 'number' ? '<span class="tab__count">' + t.count + '</span>' : '') +
              '</button>'
            );
          })
          .join('') +
        '</div>';

      var buttons = E.qsa('[data-tab]', host);

      buttons.forEach(function (btn, index) {
        btn.addEventListener('click', function () {
          select(btn.getAttribute('data-tab'), false);
        });
        btn.addEventListener('keydown', function (event) {
          var next = index;

          if (event.key === 'ArrowRight') {
            next = (index + 1) % items.length;
          } else if (event.key === 'ArrowLeft') {
            next = (index - 1 + items.length) % items.length;
          } else if (event.key === 'Home') {
            next = 0;
          } else if (event.key === 'End') {
            next = items.length - 1;
          } else {
            return;
          }
          event.preventDefault();
          select(items[next].id, true);
        });
      });
    }

    function select(id, focus) {
      draw(id);
      if (focus) {
        host.querySelector('[data-tab="' + id + '"]').focus();
      }
      onChange(id);
    }

    draw(activeId);
    onChange(activeId);
  };

  /* ------------------------------------------------------------------ */
  /* Accordion                                                           */
  /* ------------------------------------------------------------------ */

  E.renderAccordion = function (host, items) {
    host.className = 'accordion';
    host.innerHTML = items
      .map(function (item, i) {
        var open = i === 0;
        return (
          '<div class="acc-item"><h3><button type="button" class="acc-btn" aria-expanded="' + open + '" ' +
          'aria-controls="acc-p' + i + '" id="acc-b' + i + '">' + E.esc(item.q) + icon('chevron-down', 20) + '</button></h3>' +
          '<div class="acc-panel" data-open="' + open + '" id="acc-p' + i + '" role="region" aria-labelledby="acc-b' + i + '">' +
          '<div><p>' + E.esc(item.a) + '</p></div></div></div>'
        );
      })
      .join('');

    E.qsa('.acc-btn', host).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var panel = document.getElementById(btn.getAttribute('aria-controls'));
        var open = btn.getAttribute('aria-expanded') === 'true';

        btn.setAttribute('aria-expanded', String(!open));
        panel.setAttribute('data-open', String(!open));
      });
    });
  };

  /* ------------------------------------------------------------------ */
  /* Pricing cards                                                       */
  /* ------------------------------------------------------------------ */

  E.renderPricing = function (host) {
    host.innerHTML = C.plans
      .map(function (plan, i) {
        var highlight = plan.id === 'full';
        var includes = plan.includes
          .map(function (line) {
            return '<li>' + icon('check', 16) + E.esc(line) + '</li>';
          })
          .join('');

        return (
          '<div class="reveal" style="--d:' + i + '"><article class="card card--hover price-card' + (highlight ? ' card--gold' : '') + '" style="height:100%">' +
          (highlight ? '<span class="price-card__flag"><span class="badge badge--gold">Both categories, one fee</span></span>' : '') +
          '<div><h3 class="card__title">' + E.esc(plan.name) + '</h3><p class="muted small">' + E.esc(plan.description) + '</p></div>' +
          '<p class="price-card__price"><span data-bdt="' + plan.price + '"></span> <small>one-time, lifetime access</small></p>' +
          '<ul class="check-list small">' + includes + '</ul>' +
          '<a class="btn ' + (highlight ? 'btn--gold' : 'btn--dark') + ' btn--block" href="unlock.html?plan=' + plan.id + '">How to unlock ' + E.esc(plan.name) + '</a>' +
          '</article></div>'
        );
      })
      .join('');
  };

  /* ------------------------------------------------------------------ */
  /* Header, footer and live counter                                     */
  /* ------------------------------------------------------------------ */

  var NAV = [
    { label: 'Home', href: 'index.html', page: 'home', icon: 'house' },
    { label: 'About', href: 'about.html', page: 'about', icon: 'info' },
    { label: 'Micro Task', href: 'micro-task.html', page: 'micro-task', icon: 'zap' },
    { label: 'Content Writing', href: 'content-writing.html', page: 'content-writing', icon: 'book-open-text' },
    { label: 'Leaderboard', href: 'leaderboard.html', page: 'leaderboard', icon: 'trophy' },
    { label: 'Profile', href: 'profile.html', page: 'profile', icon: 'user-round' }
  ];

  var FOOTER_LINKS = [
    { label: 'About', href: 'about.html' },
    { label: 'Terms', href: 'legal.html?doc=terms' },
    { label: 'Privacy', href: 'legal.html?doc=privacy' },
    { label: 'Refund Policy', href: 'legal.html?doc=refund' },
    { label: 'Task Rules', href: 'legal.html?doc=rules' },
    { label: 'Support', href: 'support.html' }
  ];

  function logoHtml(link) {
    var img =
      '<img class="brand__img" src="assets/brand/earnova-logo-360.webp" ' +
      'srcset="assets/brand/earnova-logo-360.webp 360w, assets/brand/earnova-logo-720.webp 720w" sizes="120px" ' +
      'width="720" height="467" alt="Earnova" decoding="async">';

    return link ? '<a href="index.html" class="brand" aria-label="Earnova home">' + img + '</a>' : img;
  }

  function currencySelect(id) {
    return (
      '<label class="currency"><span class="sr-only">Currency</span>' + icon('globe', 16) +
      '<select class="currency-select" id="' + id + '" aria-label="Currency">' +
      '<option value="BDT">৳ BDT</option><option value="USD">$ USD</option></select></label>'
    );
  }

  /** "Demo Website" label next to Unlock Access. Shown only while config.js > demo.enabled is true. */
  function demoBadge() {
    return C.demo && C.demo.enabled === true ? '<span class="demo-badge"></span>' : '';
  }

  function buildHeader(activePage) {
    var host = document.getElementById('site-header');
    if (!host) {
      return;
    }

    var desktopLinks = NAV.map(function (n) {
      return '<a class="nav-link' + (n.page === activePage ? ' active' : '') + '" href="' + n.href + '"' +
        (n.page === activePage ? ' aria-current="page"' : '') + '>' + n.label + '</a>';
    }).join('');

    var drawerLinks = NAV.map(function (n) {
      return '<li><a class="drawer__link' + (n.page === activePage ? ' active' : '') + '" href="' + n.href + '">' +
        icon(n.icon, 20) + n.label + '</a></li>';
    }).join('');

    var signIn = E.session.signedIn ? '' : '<a class="btn btn--ghost btn--sm hide-sm" href="login.html">Log in</a>';

    host.innerHTML =
      '<header class="site-header"><div class="container site-header__inner">' +
      logoHtml(true) +
      '<nav class="desktop-nav" aria-label="Primary">' + desktopLinks + '</nav>' +
      '<div class="site-header__actions">' + currencySelect('currency-desktop') + signIn + demoBadge() +
      '<a class="btn btn--dark btn--sm hide-xs" href="unlock.html">' + icon('key-round', 16) + 'Unlock Access</a>' +
      '<button type="button" class="icon-btn menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-drawer">' +
      icon('menu', 24) + '</button></div></div></header>';

    var toggle = document.getElementById('menu-toggle');

    toggle.addEventListener('click', function () {
      openDrawer(drawerLinks, toggle);
    });
  }

  function openDrawer(drawerLinks, toggle) {
    var root = document.createElement('div');

    root.className = 'drawer-root';
    root.innerHTML =
      '<div class="drawer" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Main menu">' +
      '<div class="drawer__head">' + logoHtml(false) +
      '<button type="button" class="icon-btn" data-close aria-label="Close menu">' + icon('x', 24) + '</button></div>' +
      currencySelect('currency-drawer') +
      '<nav aria-label="Primary mobile"><ul class="drawer__list">' + drawerLinks + '</ul></nav>' +
      '<div class="drawer__foot">' + demoBadge() + '<a class="btn btn--primary btn--block" href="unlock.html">' + icon('key-round', 18) + 'Unlock Access</a>' +
      (E.session.signedIn ? '' : '<a class="btn btn--outline btn--block" href="login.html">' + icon('log-in', 18) + 'Log in</a>') +
      '</div></div>';

    document.body.appendChild(root);
    document.body.style.overflow = 'hidden';
    toggle.setAttribute('aria-expanded', 'true');
    bindCurrencySelects();
    E.qsa('.currency-select').forEach(function (s) {
      s.value = currentCurrency;
    });

    var drawer = root.querySelector('.drawer');

    function close() {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      toggle.setAttribute('aria-expanded', 'false');
      root.parentNode.removeChild(root);
      toggle.focus();
    }

    function onKey(event) {
      if (event.key === 'Escape') {
        close();
        return;
      }
      if (event.key !== 'Tab') {
        return;
      }
      var nodes = E.qsa(FOCUSABLE, drawer);
      var first = nodes[0];
      var last = nodes[nodes.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKey);
    root.addEventListener('mousedown', function (event) {
      if (event.target === root) {
        close();
      }
    });
    root.querySelector('[data-close]').addEventListener('click', close);
    root.querySelector(FOCUSABLE).focus();
  }

  function bindCurrencySelects() {
    E.qsa('.currency-select').forEach(function (select) {
      if (select.getAttribute('data-bound')) {
        return;
      }
      select.setAttribute('data-bound', 'true');
      select.value = currentCurrency;
      select.addEventListener('change', function () {
        E.setCurrency(select.value);
      });
    });
  }

  function buildFooter() {
    var host = document.getElementById('site-footer');
    if (!host) {
      return;
    }

    var links = FOOTER_LINKS.map(function (l) {
      return '<li><a href="' + l.href + '">' + l.label + '</a></li>';
    }).join('');

    var social = C.socialLinks
      .map(function (s) {
        return '<li><a href="' + E.esc(s.href) + '" target="_blank" rel="noopener noreferrer">' + E.esc(s.label) + '</a></li>';
      })
      .join('');

    host.innerHTML =
      '<footer class="site-footer"><div class="container site-footer__grid">' +
      '<div class="site-footer__brand"><div class="site-footer__logo">' + logoHtml(true) + '</div>' +
      '<p class="site-footer__tag">' + C.brand.tagline + '</p>' +
      '<p class="site-footer__small">Rewards shown on Earnova are stated task rates, not guaranteed income. Approval and availability depend on the published task rules.</p></div>' +
      '<nav aria-label="Footer"><h2 class="site-footer__h">Company and policies</h2><ul class="site-footer__list">' + links + '</ul></nav>' +
      '<div><h2 class="site-footer__h">Contact</h2><ul class="site-footer__list">' +
      '<li><a href="' + C.support.whatsappBaseUrl + '" target="_blank" rel="noopener noreferrer">' + icon('message-circle', 16) + 'WhatsApp support</a></li>' +
      social + '</ul>' +
      '<p class="site-footer__small" style="margin-top:12px">Support will never ask for your password, PIN or OTP.</p></div></div>' +
      '<div class="container site-footer__bar"><p>&copy; ' + new Date().getFullYear() + ' ' + C.brand.name + '. All rights reserved.</p></div></footer>';
  }

  /**
   * Live counter.
   * With an endpoint it shows the real number from the server.
   * With no endpoint it runs a sample count while config.js > demo.enabled is true.
   * Otherwise the counter is not drawn at all.
   */
  function buildLiveCounter() {
    var endpoint = C.liveCount.endpoint;
    var useSample = !endpoint && C.demo && C.demo.enabled === true;

    if (!endpoint && !useSample) {
      return;
    }

    var box = document.createElement('div');

    box.className = 'live-counter';
    box.innerHTML =
      '<span class="live-counter__dot" aria-hidden="true"></span>' +
      '<span>Live Working <strong id="live-count">0</strong> People</span>';
    box.hidden = true;
    document.body.appendChild(box);

    var numberEl = box.querySelector('#live-count');
    var every = Math.max(5, C.liveCount.refreshSeconds) * 1000;

    function show(n) {
      numberEl.textContent = n.toLocaleString('en-US');
      box.hidden = false;
    }

    if (useSample) {
      /*
       * DEMO USER COUNTER (sample number, not real users).
       * Every refreshSeconds (10 s) the number moves by STEP_MIN to STEP_MAX. It drifts up for a
       * while, then down for a while, with an occasional step the other way, and turns around
       * slowly near min and max. It never jumps.
       * Nothing is random or saved: the steps come from a fixed formula and the clock only, so every
       * device that opens the site at the same moment shows the same number.
       */
      var cfg = C.liveCount.sample || {};
      var lo = Number(cfg.min) || 750;
      var hi = Number(cfg.max) || 5876;
      var STEP_MIN = 5;      /* Smallest move per refresh. */
      var STEP_MAX = 15;     /* Largest move per refresh. */
      var WALK_LENGTH = 4000; /* Refreshes in one prepared walk (about 11 hours). */

      /* Same "random" number for the same input on every device (0 to 1). */
      function seeded(n) {
        var x = (n + 0x6d2b79f5) | 0;

        x = Math.imul(x ^ (x >>> 15), x | 1);
        x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
        return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
      }

      /* Prepared walk: the number after each refresh. */
      var walk = [lo + Math.round((hi - lo) * 0.3)];
      var trend = 1;        /* 1 = drifting up, -1 = drifting down. */
      var trendLeft = 250;  /* Refreshes left before the trend may change. */

      for (var i = 1; i < WALK_LENGTH; i++) {
        var cur = walk[i - 1];

        if (trendLeft <= 0) {
          /* Usually keeps its way for another stretch, sometimes turns around. */
          trend = seeded(i * 7 + 1) < 0.4 ? -trend : trend;
          trendLeft = 150 + Math.floor(seeded(i * 7 + 2) * 350);
        }
        trendLeft--;

        var dir = seeded(i * 7 + 3) < 0.15 ? -trend : trend; /* An occasional step against the trend. */
        var move = STEP_MIN + Math.floor(seeded(i * 7 + 4) * (STEP_MAX - STEP_MIN + 1));

        if (cur + dir * move > hi || cur + dir * move < lo) {
          dir = -dir;      /* Near an edge: step back inwards, still a small step. */
          trend = dir;     /* ...and the drift turns around with it. */
          trendLeft = 150 + Math.floor(seeded(i * 7 + 5) * 350);
        }
        walk.push(cur + dir * move);
      }

      /* Played forwards then backwards, so the end of the walk joins the start without a jump. */
      function demoNumber() {
        var slot = Math.floor(Date.now() / every);
        var period = 2 * (walk.length - 1);
        var at = slot % period;

        return walk[at < walk.length ? at : period - at];
      }

      box.querySelector('span:last-child').innerHTML = 'Live Working: <strong id="live-count">0</strong>';
      numberEl = box.querySelector('#live-count');
      show(demoNumber());
      window.setInterval(function () {
        show(demoNumber());
      }, every);
      return;
    }

    function refresh() {
      fetch(endpoint, { cache: 'no-store' })
        .then(function (res) {
          return res.json();
        })
        .then(function (data) {
          if (typeof data.active === 'number' && data.active >= 0) {
            show(data.active);
          }
        })
        .catch(function () {
          /* Keep the last known number. If there never was one, the counter stays hidden. */
        });
    }

    refresh();
    window.setInterval(refresh, every);
  }

  /** Replaces <i data-icon="name" data-size="24"></i> placeholders with inline SVG icons. */
  function hydrateIcons(root) {
    E.qsa('[data-icon]', root).forEach(function (el) {
      el.outerHTML = icon(el.getAttribute('data-icon'), Number(el.getAttribute('data-size')) || 20);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Start                                                               */
  /* ------------------------------------------------------------------ */

  E.onReady(function () {
    buildHeader(document.body.getAttribute('data-page'));
    buildFooter();
    bindCurrencySelects();
    buildLiveCounter();
    hydrateIcons(document);
    E.applyMoney(document);
    E.observeReveal(document);
  });
})();
