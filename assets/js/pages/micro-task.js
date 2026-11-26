/** Micro Task page: listing filtered by the member's own status. */
(function () {
  'use strict';

  var E = window.Earnova;
  var PAGE = 24; /* cards shown at a time */

  function init() {
    /* E.microList is reshuffled on every load or refresh, so new micro task cards come first each visit. */
    var micro = E.microList;
    var panel = E.qs('#mt-panel');
    var host = E.qs('#mt-tabs');

    var tabs = [
      { id: 'all', label: 'All micro tasks', count: micro.length },
      { id: 'In Progress', label: 'In Progress' },
      { id: 'Submitted', label: 'Submitted' },
      { id: 'Under Review', label: 'Under Review' },
      { id: 'Approved', label: 'Approved' },
      { id: 'Rejected', label: 'Rejected' }
    ];

    function show(tab, limit) {
      var shown = limit || PAGE;
      var list = micro;

      if (tab !== 'all') {
        var mine = E.session.hasAccess('micro')
          ? Object.keys(E.taskState)
              .filter(function (id) {
                return E.taskState[id] === tab;
              })
              .map(function (id) {
                return E.findTask(id);
              })
              .filter(function (t) {
                return t && t.category === 'micro';
              })
          : [];

        list = {
          length: mine.length,
          slice: function (from, to) {
            return mine.slice(from, to);
          }
        };
      }

      panel.setAttribute('aria-labelledby', 'mt-tab-' + tab);

      if (!list.length) {
        var action = E.session.hasAccess('micro')
          ? ''
          : '<a class="btn btn--dark" href="unlock.html?plan=micro">Unlock Micro Task access</a>';

        panel.innerHTML = E.emptyState(
          tab === 'all' ? 'No micro tasks listed' : 'Nothing ' + tab.toLowerCase() + ' yet',
          E.session.hasAccess('micro')
            ? 'When you claim and submit tasks they will be listed under their status.'
            : 'Your personal task statuses show here once your account has Micro Task access.',
          action
        );
        return;
      }

      panel.innerHTML =
        '<div class="task-grid">' +
        list
          .slice(0, shown)
          .map(function (t, i) {
            return E.taskCard(t, i);
          })
          .join('') +
        '</div>' +
        (list.length > shown
          ? '<div class="more-wrap"><button type="button" class="btn btn--outline" id="show-more">Show more (' +
            (list.length - shown).toLocaleString('en-US') + ' remaining)</button></div>'
          : '');
      E.applyMoney(panel);
      E.observeReveal(panel);

      var more = E.qs('#show-more');

      if (more) {
        more.addEventListener('click', function () {
          show(tab, shown + PAGE);
        });
      }
    }

    E.renderTabs(host, tabs, 'all', 'Filter micro tasks by your status', 'mt', show);

    /* Status guide. */
    var legend = [
      ['Available', 'Open for eligible members to claim.'],
      ['In Progress', 'You claimed the task and are working on it.'],
      ['Submitted', 'Your work was sent and is waiting in the queue.'],
      ['Under Review', 'A reviewer is checking it against the criteria.'],
      ['Approved', 'It met the criteria. The stated reward is added to your wallet.'],
      ['Rejected', 'It did not meet the criteria. The reason is shown to you.']
    ];

    E.qs('#status-guide').innerHTML = legend
      .map(function (item) {
        return '<div class="legend__item">' + E.statusPill(item[0]) + '<p>' + E.esc(item[1]) + '</p></div>';
      })
      .join('');
  }

  E.onReady(init);
})();
