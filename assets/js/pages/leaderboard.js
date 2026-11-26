/**
 * Leaderboard page.
 * Names and earnings come from assets/js/data/leaderboard.js.
 * Weekly tab: the list is cut into groups of 100 and a new group is shown every week.
 * Monthly and all-time tabs: the top 100 rows are shown.
 * The first ten ranks get a special design: gold, silver and bronze for 1 to 3, a navy badge for 4 to 10.
 */
(function () {
  'use strict';

  var E = window.Earnova;
  var LIMIT = 100;

  var PERIODS = [
    { id: 'weekly', label: 'Weekly' },
    { id: 'monthly', label: 'Monthly' },
    { id: 'allTime', label: 'All-time' }
  ];

  var DAY = 24 * 60 * 60 * 1000;
  var BD_OFFSET = 6 * 60 * 60 * 1000; /* Bangladesh time, UTC+6 */
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function validRows(period) {
    var rows = (window.EARNOVA_LEADERBOARD && window.EARNOVA_LEADERBOARD[period]) || [];

    return rows.filter(function (r) {
      return r && r.name && typeof r.earned === 'number';
    });
  }

  function byEarned(a, b) {
    return b.earned - a.earned;
  }

  function settings() {
    var s = (window.EARNOVA_LEADERBOARD && window.EARNOVA_LEADERBOARD.settings) || {};
    var parts = String(s.startDate || '').split('-');
    var start = Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));

    if (isNaN(start)) {
      start = Date.UTC(2026, 0, 1);
    }

    return { start: start, perWeek: Math.max(1, Number(s.perWeek) || LIMIT) };
  }

  /** Week number (0 = first week) in Bangladesh time. Add ?week=3 to the page address to preview week 3. */
  function weekIndex(start) {
    var forced = parseInt(new URLSearchParams(window.location.search).get('week'), 10);

    if (forced > 0) {
      return forced - 1;
    }

    return Math.max(0, Math.floor((Date.now() + BD_OFFSET - start) / (7 * DAY)));
  }

  function dayLabel(ms) {
    var d = new Date(ms);

    return d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()];
  }

  /**
   * Weekly rows: group number = (weeks since startDate) mod (number of groups).
   * Returns the 100 rows of the current group, sorted by earnings, plus info for the heading.
   */
  function weeklyView() {
    var cfg = settings();
    var all = validRows('weekly');
    var groups = Math.max(1, Math.ceil(all.length / cfg.perWeek));
    var week = weekIndex(cfg.start);
    var group = week % groups;
    var from = cfg.start + week * 7 * DAY;

    return {
      rows: all.slice(group * cfg.perWeek, (group + 1) * cfg.perWeek).sort(byEarned),
      groups: groups,
      group: group + 1,
      label: dayLabel(from) + ' - ' + dayLabel(from + 6 * DAY)
    };
  }

  function topRows(period) {
    return validRows(period).sort(byEarned).slice(0, LIMIT);
  }

  function rankBadge(rank) {
    if (rank <= 3) {
      var tier = ['gold', 'silver', 'bronze'][rank - 1];

      return (
        '<span class="board__rank board__medal board__medal--' + tier + '" aria-label="Rank ' + rank + '">' +
        (rank === 1 ? E.icon('crown', 22) : '') + rank + '</span>'
      );
    }
    return '<span class="board__rank" aria-label="Rank ' + rank + '">' + rank + '</span>';
  }

  function rowHtml(row, rank, max) {
    var cls = 'board__row';

    if (rank <= 3) {
      cls += ' board__row--top3 board__row--' + ['gold', 'silver', 'bronze'][rank - 1];
    } else if (rank <= 10) {
      cls += ' board__row--top10';
    }

    return (
      '<li class="' + cls + '">' + rankBadge(rank) +
      '<div><div class="board__name">' + E.esc(row.name) + '</div>' +
      '<div class="progress board__bar" aria-hidden="true"><span style="--w:' + (max ? Math.round((row.earned / max) * 100) : 0) + '%"></span></div></div>' +
      '<div class="board__val" data-bdt="' + row.earned + '"></div></li>'
    );
  }

  function render(period, panel) {
    var view = period === 'weekly' ? weeklyView() : null;
    var rows = view ? view.rows : topRows(period);

    if (!rows.length) {
      panel.innerHTML = E.emptyState(
        'No rankings yet',
        'Members appear here once approved earnings are recorded for this period.',
        '',
        'trophy'
      );
      return;
    }

    var max = rows[0].earned;
    var html = '';

    if (view) {
      html +=
        '<p class="board__week"><strong>This week: ' + view.label + '</strong>' +
        (view.groups > 1 ? '<span>Group ' + view.group + ' of ' + view.groups + '</span>' : '') + '</p>';
    }

    html += '<ol class="board">';

    rows.forEach(function (row, i) {
      html += rowHtml(row, i + 1, max);
    });

    panel.innerHTML = html + '</ol>';
    E.applyMoney(panel);
  }

  function init() {
    var panel = E.qs('#lb-panel');


    E.renderTabs(E.qs('#lb-tabs'), PERIODS, 'weekly', 'Leaderboard period', 'lb', function (id) {
      panel.setAttribute('aria-labelledby', 'lb-tab-' + id);
      render(id, panel);
    });
  }

  E.onReady(init);
})();
