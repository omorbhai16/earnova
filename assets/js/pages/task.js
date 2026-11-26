/** Task detail page: full instructions, reward, and the start / submit flow. */
(function () {
  'use strict';

  var E = window.Earnova;
  var icon = E.icon;

  function list(items, tag) {
    return (
      '<' + tag + ' class="' + (tag === 'ol' ? 'ol' : 'ul') + '">' +
      items.map(function (i) {
        return '<li>' + E.esc(i) + '</li>';
      }).join('') +
      '</' + tag + '>'
    );
  }

  function renderActions(task, host) {
    var allowed = E.session.hasAccess(task.category);
    var status = allowed ? E.taskState[task.id] || null : null;
    var isWriting = task.category === 'writing';
    var html = '';

    if (!task.open && !status) {
      host.innerHTML = E.notice('info', 'This task is closed for new claims. Details remain visible for reference.');
      return;
    }

    if (allowed && status) {
      html += '<div class="row"><span class="small muted">Your status:</span>' + E.statusPill(status) + '</div>';
    }

    if (E.session.signedIn && !allowed) {
      html +=
        '<div class="locked"><h3>' + icon('lock', 18) + ' Locked for your account</h3>' +
        '<p class="small">This task needs ' + E.categoryLabel(task.category) + ' access. You can read everything here, ' +
        'but claiming and submitting are unavailable until the category is unlocked.</p>' +
        '<a class="btn btn--gold" href="unlock.html?plan=' + task.category + '">See unlock options</a></div>';
    } else if (isWriting && allowed) {
      html += '<a class="btn btn--primary btn--block" href="content-writing.html#editor">' + icon('pen-line', 18) + 'Write Article</a>';
    } else if (!status || status === 'In Progress') {
      var label = status === 'In Progress' ? 'Submit Work' : 'Start Task';

      html +=
        '<button type="button" class="btn btn--primary btn--lg btn--block" id="task-primary">' +
        icon(status === 'In Progress' ? 'send' : 'play', 18) + label + '</button>';
    } else {
      html += '<p class="small muted">This task is already ' + E.esc(status.toLowerCase()) + '. Review decisions follow the published criteria.</p>';
    }

    if (!E.session.signedIn) {
      html += '<p class="small muted">Guests can read this task but cannot start it. <a href="register.html">Create Account</a> to participate.</p>';
    }

    host.innerHTML = html;

    var primary = E.qs('#task-primary', host);
    if (primary) {
      primary.addEventListener('click', function () {
        onPrimary(task, host, allowed, status);
      });
    }
  }

  function onPrimary(task, host, allowed, status) {
    if (!allowed) {
      E.openAccessGate(task.category);
      return;
    }
    if (status === 'In Progress') {
      openSubmit(task, host);
      return;
    }
    E.taskState[task.id] = 'In Progress';
    E.toast('Task claims are not connected to the member system yet, so this was not recorded.', 'info');
    renderActions(task, host);
  }

  function openSubmit(task, host) {
    var modal = E.openModal({
      title: 'Submit your work',
      html:
        '<p class="small muted">Required format: ' + E.esc(task.submissionFormat) + '</p>' +
        '<div class="field"><label class="field__label" for="work">Your completed work<span class="field__req" aria-hidden="true">*</span></label>' +
        '<textarea class="textarea" id="work" aria-required="true"></textarea>' +
        '<p class="field__hint">Paste your answer in the requested format.</p>' +
        '<p class="field__error" id="work-error" role="alert" hidden></p></div>' +
        '<div class="modal__foot"><button type="button" class="btn btn--outline" data-close>Cancel</button>' +
        '<button type="button" class="btn btn--primary" id="review-btn">Review submission</button></div>'
    });

    E.qs('#review-btn', modal.body).addEventListener('click', function () {
      var work = E.qs('#work', modal.body).value;
      var error = E.qs('#work-error', modal.body);

      if (work.trim().length < 20) {
        error.textContent = 'Please describe your completed work in at least 20 characters.';
        error.hidden = false;
        return;
      }
      modal.close();
      openConfirm(task, host);
    });
  }

  function openConfirm(task, host) {
    var modal = E.openModal({
      title: 'Confirm submission',
      html:
        '<p class="small">Once submitted you cannot edit the work. Your reward is added only after it is approved against the review criteria.</p>' +
        '<label class="check"><input type="checkbox" id="agree"><span>This work is my own, follows the task rules and contains no passwords or private details.</span></label>' +
        '<div class="modal__foot"><button type="button" class="btn btn--outline" data-close>Cancel</button>' +
        '<button type="button" class="btn btn--primary" id="confirm-btn" disabled>Confirm submission</button></div>'
    });
    var agree = E.qs('#agree', modal.body);
    var confirm = E.qs('#confirm-btn', modal.body);

    agree.addEventListener('change', function () {
      confirm.disabled = !agree.checked;
    });
    confirm.addEventListener('click', function () {
      E.taskState[task.id] = 'Submitted';
      modal.close();
      E.toast('Submissions are not connected to the member system yet, so this was not sent for review.', 'info');
      renderActions(task, host);
    });
  }

  function init() {
    var id = new URLSearchParams(window.location.search).get('id');
    var task = E.findTask(id);
    var root = E.qs('#task-root');

    if (!task) {
      root.innerHTML =
        '<div class="container page-body">' +
        E.emptyState('Task not found', 'This task does not exist or is no longer listed.', '<a class="btn btn--primary" href="micro-task.html">Back to Micro Tasks</a>') +
        '</div>';
      return;
    }

    document.title = task.title + ' | Earnova';

    root.innerHTML =
      '<div class="page-head"><div class="container">' +
      '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="' + (task.category === 'writing' ? 'content-writing.html' : 'micro-task.html') + '">' + E.categoryLabel(task.category) + '</a>' + icon('chevron-right', 14) +
      '<span aria-current="page">' + E.esc(task.title) + '</span></nav>' +
      '<span class="eyebrow">' + E.esc(task.type) + '</span>' +
      '<h1>' + E.esc(task.title) + '</h1><p>' + E.esc(task.summary) + '</p></div></div>' +
      '<div class="container page-body"><div class="detail"><div class="stack">' +
      '<article class="card">' +
      '<section><h2>Instructions</h2>' + list(task.instructions, 'ol') + '</section>' +
      '<section><h2>Requirements</h2>' + list(task.requirements, 'ul') + '</section>' +
      '<section><h2>Submission format</h2><p>' + E.esc(task.submissionFormat) + '</p></section>' +
      '<section><h2>Evidence required</h2><p>' + E.esc(task.evidence) + '</p></section>' +
      '<section><h2>Review criteria</h2>' + list(task.reviewCriteria, 'ul') + '</section>' +
      '</article>' +
      E.notice('warn', 'The reward is added to your wallet only after the work is approved under the review criteria. Approval is not guaranteed. See the <a href="legal.html?doc=rules">Task Rules</a>.') +
      '</div>' +
      '<aside class="detail__side stack" aria-label="Task summary and actions">' +
      '<div class="card">' + E.rewardHtml(task) +
      '<dl class="facts" style="margin-top:16px">' +
      '<div><dt>Category</dt><dd>' + E.categoryLabel(task.category) + '</dd></div>' +
      (task.effort ? '<div><dt>Estimated effort</dt><dd>' + E.esc(task.effort) + '</dd></div>' : '') +
      (task.deadline ? '<div><dt>Deadline</dt><dd>' + E.formatDate(task.deadline) + '</dd></div>' : '') +
      '<div><dt>Eligibility</dt><dd style="max-width:60%">' + E.esc(task.eligibility) + '</dd></div></dl></div>' +
      '<div class="card" id="task-actions"></div>' +
      '</aside></div></div>';

    renderActions(task, E.qs('#task-actions'));
    E.applyMoney(root);
  }

  E.onReady(init);
})();