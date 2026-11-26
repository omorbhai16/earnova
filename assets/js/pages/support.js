/** Support page: WhatsApp link and FAQ. */
(function () {
  'use strict';

  var E = window.Earnova;

  E.onReady(function () {
    E.qs('#wa-link').href = E.whatsappLink('full');
    E.qs('#response-time').textContent = E.config.support.responseTimeLabel;
    E.renderAccordion(E.qs('#faq-list'), window.EARNOVA_FAQ);
  });
})();
