/** Home page: hero task card, featured tasks, pricing and FAQ. */
(function () {
  'use strict';

  var E = window.Earnova;

  function render() {
    var tasks = E.freshTasks; /* new random order on every visit */
    var microFirst = E.microList.at(0);

    /* Hero panel: the first task in the catalogue shows how a task is presented. */
    var panel = E.qs('#hero-task');
    if (panel && (microFirst || tasks.length)) {
      var t = microFirst || tasks[0];

      panel.innerHTML =
        '<div class="row row--between"><span class="badge badge--navy">' + E.categoryLabel(t.category) + '</span>' +
        E.statusPill(E.taskStatus(t)) + '</div>' +
        '<h3>' + E.esc(t.title) + '</h3>' +
        '<p>' + E.esc(t.summary) + '</p>' +
        '<div class="mini-task__foot"><div class="reward"><span class="reward__label">Stated reward</span>' +
        '<span class="reward__amount" data-bdt="' + t.reward.amount + '"></span>' +
        '<span class="reward__unit">' + E.esc(t.reward.unit) + ', paid only after approval</span></div>' +
        E.icon('eye', 20) + '</div>';
    }

    /* Featured tasks: two micro tasks and one writing task that are open. */
    var featured = [];
    var micro = [];
    var k;

    for (k = 0; k < E.microList.length && micro.length < 2; k += 1) {
      if (E.microList.at(k).open) {
        micro.push(E.microList.at(k));
      }
    }

    var writing = tasks.filter(function (x) {
      return x.category === 'writing' && x.open;
    });

    featured = micro.slice(0, 2).concat(writing.slice(0, 1));

    var grid = E.qs('#featured-tasks');
    if (grid) {
      grid.innerHTML = featured
        .map(function (task, i) {
          return E.taskCard(task, i);
        })
        .join('');
    }

    E.renderPricing(E.qs('#pricing-grid'));
    E.renderAccordion(E.qs('#faq-list'), window.EARNOVA_FAQ);
    E.applyMoney(document);
    E.observeReveal(document);
  }

  E.onReady(render);
})();
