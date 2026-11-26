/** Content Writing page: article editor, word count, preview and submit flow. */
(function () {
  'use strict';

  var E = window.Earnova;
  var W = E.config.writing;
  var icon = E.icon;

  var drafts = [];
  var coverUrl = null;
  var coverName = '';

  function isAllowed() {
    return E.session.hasAccess('writing');
  }

  function editorHtml() {
    var options = W.categories
      .map(function (c) {
        return '<option>' + E.esc(c) + '</option>';
      })
      .join('');

    return (
      '<div class="editor" id="editor">' +
      '<div class="form-grid form-grid--2">' +
      '<div class="field"><label class="field__label" for="a-title">Title<span class="field__req" aria-hidden="true">*</span></label>' +
      '<input class="input" id="a-title" maxlength="120"></div>' +
      '<div class="field"><label class="field__label" for="a-category">Category<span class="field__req" aria-hidden="true">*</span></label>' +
      '<select class="select" id="a-category">' + options + '</select></div></div>' +
      '<div class="field"><label class="field__label" for="a-body">Article content<span class="field__req" aria-hidden="true">*</span></label>' +
      '<textarea class="textarea" id="a-body" style="min-height:280px"></textarea>' +
      '<p class="field__hint">Write in your own words. Paste nothing you do not own.</p></div>' +
      '<div aria-live="polite"><div class="row row--between small"><span id="a-count"></span>' +
      '<span class="muted">Min ' + W.minWords + ' / Max ' + W.maxWords.toLocaleString('en-US') + '</span></div>' +
      '<div class="progress progress--warn" id="a-progress" style="margin-top:8px"><span style="--w:0%"></span></div></div>' +
      '<div class="field"><label class="field__label" for="a-cover">Cover image (optional)</label>' +
      '<input class="input" type="file" id="a-cover" accept="image/png,image/jpeg,image/webp">' +
      '<p class="field__hint">PNG, JPG or WebP, up to 2 MB.</p></div>' +
      '<div id="a-cover-preview"></div>' +
      '<div class="editor__bar"><p class="small muted">Payment is added only after the article is approved. Uploading alone earns nothing.</p>' +
      '<div class="editor__actions">' +
      '<button type="button" class="btn btn--outline" id="a-save">' + icon('save', 16) + 'Save draft</button>' +
      '<button type="button" class="btn btn--outline" id="a-preview">' + icon('eye', 16) + 'Preview</button>' +
      '<button type="button" class="btn btn--primary" id="a-submit">' + icon('send', 16) + 'Submit for review</button>' +
      '</div></div></div>'
    );
  }

  function lockedHtml() {
    return (
      '<div class="editor__locked">' + editorHtml() +
      '<div class="editor__overlay"><div>' + icon('lock', 26) +
      '<h3>' + (E.session.signedIn ? 'Content Writing access needed' : 'Account and access needed') + '</h3>' +
      '<p class="small muted">Create an Earnova account and unlock the relevant category to participate.</p>' +
      '<button type="button" class="btn btn--primary" id="a-gate">' + icon('pen-line', 16) + 'Write Article</button>' +
      '</div></div></div>'
    );
  }

  function stats() {
    var words = E.countWords(E.qs('#a-body').value);
    var state = words === 0 ? 'empty' : words < W.minWords ? 'short' : words > W.maxWords ? 'long' : 'ok';
    var pct = Math.min(100, Math.round((words / W.maxWords) * 100));

    return { words: words, pages: words / W.wordsPerPage, state: state, pct: pct };
  }

  function updateCount() {
    var s = stats();
    var bar = E.qs('#a-progress');

    E.qs('#a-count').innerHTML = '<strong>' + s.words.toLocaleString('en-US') + '</strong> words, about ' + s.pages.toFixed(1) + ' pages';
    bar.className = 'progress ' + (s.state === 'long' ? 'progress--danger' : s.state === 'ok' ? '' : 'progress--warn');
    bar.firstChild.style.setProperty('--w', s.pct + '%');
  }

  function problems() {
    var list = [];
    var s = stats();

    if (!E.qs('#a-title').value.trim()) {
      list.push('Add a title.');
    }
    if (s.state === 'short' || s.state === 'empty') {
      list.push('Write at least ' + W.minWords + ' words.');
    }
    if (s.state === 'long') {
      list.push('Shorten the article to ' + W.maxWords + ' words or fewer.');
    }
    return list;
  }

  function openPreview() {
    E.openModal({
      title: 'Preview',
      wide: true,
      html:
        '<article class="preview-article stack">' +
        (coverUrl ? '<img class="cover-preview" src="' + coverUrl + '" alt="">' : '') +
        '<span class="badge">' + E.esc(E.qs('#a-category').value) + '</span>' +
        '<h3>' + (E.esc(E.qs('#a-title').value) || 'Untitled') + '</h3>' +
        '<p>' + (E.esc(E.qs('#a-body').value) || 'Nothing written yet.') + '</p></article>'
    });
  }

  function openSubmit() {
    var s = stats();
    var modal = E.openModal({
      title: 'Submit for review?',
      html:
        '<p class="small">' + s.words.toLocaleString('en-US') + ' words, about ' + s.pages.toFixed(1) + ' pages. Payment applies only if approved.</p>' +
        '<label class="check"><input type="checkbox" id="agree"><span>This is my original work and follows the editorial rules.</span></label>' +
        '<div class="modal__foot"><button type="button" class="btn btn--outline" data-close>Cancel</button>' +
        '<button type="button" class="btn btn--primary" id="confirm" disabled>Confirm submission</button></div>'
    });
    var agree = E.qs('#agree', modal.body);
    var confirm = E.qs('#confirm', modal.body);

    agree.addEventListener('change', function () {
      confirm.disabled = !agree.checked;
    });
    confirm.addEventListener('click', function () {
      modal.close();
      E.toast('Article submissions are not connected to the editorial system yet, so nothing was sent.', 'info');
    });
  }

  function pickCover(file) {
    if (!file) {
      return;
    }
    if (!/^image\/(png|jpe?g|webp)$/.test(file.type) || file.size > 2 * 1024 * 1024) {
      E.toast('Cover must be a PNG, JPG or WebP image under 2 MB.', 'warning');
      return;
    }
    if (coverUrl) {
      URL.revokeObjectURL(coverUrl);
    }
    coverUrl = URL.createObjectURL(file);
    coverName = file.name;
    E.qs('#a-cover-preview').innerHTML = '<img class="cover-preview" src="' + coverUrl + '" alt="Cover preview: ' + E.esc(coverName) + '">';
  }

  function saveDraft() {
    var title = E.qs('#a-title').value.trim();

    if (!title) {
      E.toast('Add a title before saving a draft.', 'warning');
      return;
    }
    drafts.unshift({
      title: title,
      category: E.qs('#a-category').value,
      words: stats().words,
      updated: new Date().toISOString().slice(0, 10)
    });
    E.toast('Draft kept in this browser tab for now. It is not stored on a server yet.', 'info');
  }

  function wireEditor() {
    var allowed = isAllowed();

    function guard(fn) {
      return function () {
        if (allowed) {
          fn();
        } else {
          E.openAccessGate('writing');
        }
      };
    }

    E.qs('#a-body').addEventListener('input', updateCount);
    E.qs('#a-cover').addEventListener('change', function (event) {
      pickCover(event.target.files[0]);
    });
    E.qs('#a-save').addEventListener('click', guard(saveDraft));
    E.qs('#a-preview').addEventListener('click', guard(openPreview));
    E.qs('#a-submit').addEventListener('click', guard(function () {
      var list = problems();

      if (list.length) {
        E.toast(list[0], 'warning');
      } else {
        openSubmit();
      }
    }));

    var gate = E.qs('#a-gate');
    if (gate) {
      gate.addEventListener('click', function () {
        E.openAccessGate('writing');
      });
    }
    updateCount();
  }

  function articlesHtml() {
    if (!isAllowed()) {
      return E.emptyState(
        'Your articles appear here',
        'Drafts, submissions and review results are available to members with Content Writing access.',
        '<a class="btn btn--dark" href="unlock.html?plan=writing">Unlock Content Writing</a>',
        'file-pen'
      );
    }
    if (!drafts.length) {
      return E.emptyState('No articles yet', 'Drafts you save and articles you submit will be listed here with their review status.');
    }
    return (
      '<ul class="list">' +
      drafts.map(function (a) {
        return (
          '<li class="list__item"><div class="list__main"><strong>' + E.esc(a.title) + '</strong>' +
          '<span>' + E.esc(a.category) + ', ' + a.words.toLocaleString('en-US') + ' words, updated ' + E.formatDate(a.updated) + '</span></div>' +
          E.statusPill('Draft') + '</li>'
        );
      }).join('') + '</ul>'
    );
  }

  function renderRates() {
    var example = W.minWords / W.wordsPerPage;

    E.qs('#rate-box').innerHTML =
      '<h2 class="card__title">Stated rate</h2>' +
      '<p class="reward__amount" data-bdt="' + W.ratePerPage + '"></p>' +
      '<p class="small muted">per page. One page is ' + W.wordsPerPage + ' words, counted by the editor. Admin can change both values.</p>' +
      '<p class="small" style="margin-top:8px">Example: ' + W.minWords + ' words is ' + example + ' pages, <span data-bdt="' + example * W.ratePerPage + '"></span> if approved.</p>';

    E.qs('#rules-list').innerHTML = [
      'Original work only, written by you',
      'No plagiarism',
      'No unauthorised copyrighted material',
      'No harmful or misleading content',
      'Length between ' + W.minWords.toLocaleString('en-US') + ' and ' + W.maxWords.toLocaleString('en-US') + ' words (Admin configurable)'
    ].map(function (r) {
      return '<li>' + E.esc(r) + '</li>';
    }).join('');

    E.qs('#article-statuses').innerHTML = ['Draft', 'Submitted', 'Under Review', 'Approved', 'Rejected', 'Revision Requested']
      .map(E.statusPill)
      .join('');
  }

  function init() {
    var panel = E.qs('#cw-panel');
    var tabsHost = E.qs('#cw-tabs');
    var items = [
      { id: 'write', label: 'Write article' },
      { id: 'mine', label: 'My articles' }
    ];

    renderRates();

    E.renderTabs(tabsHost, items, 'write', 'Writing dashboard', 'cw', function (id) {
      panel.setAttribute('aria-labelledby', 'cw-tab-' + id);

      if (id === 'write') {
        panel.innerHTML = '<div class="card">' + (isAllowed() ? editorHtml() : lockedHtml()) + '</div>';
        wireEditor();
      } else {
        panel.innerHTML = articlesHtml();
      }
      E.applyMoney(document);
    });
  }

  E.onReady(init);
})();
