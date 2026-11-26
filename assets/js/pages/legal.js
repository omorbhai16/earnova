/**
 * Terms, Privacy, Refund Policy and Task Rules.
 * Edit the text below. Each document is a list of sections, and each section is a list of paragraphs.
 */
(function () {
  'use strict';

  var E = window.Earnova;

  var DOCS = {
    terms: {
      title: 'Terms',
      sections: [
        { heading: 'Access', items: ['Access is per category and lasts for the lifetime of the service, subject to these Terms and the Task Rules.', 'Access does not guarantee income, a minimum number of tasks or any return.'] },
        { heading: 'Accounts', items: ['Keep your login private. Support never asks for your password, PIN or OTP.', 'One-time access codes are issued only after manual payment verification and can be used once.'] },
        { heading: 'Conduct', items: ['Do not submit plagiarised, misleading or harmful content.', 'Do not attempt fake engagement, spam or review manipulation.'] }
      ]
    },
    privacy: {
      title: 'Privacy',
      sections: [
        { heading: 'What we collect', items: ['Account details you provide, such as name, and email or phone.', 'Payment proof you send to support on WhatsApp, used only to verify your payment.'] },
        { heading: 'How it is used', items: ['To run your account, review submissions and answer support requests.', 'Your display name appears on the leaderboard only if you choose that.'] },
        { heading: 'Your choices', items: ['You can ask support about your data and about closing your account.'] }
      ]
    },
    refund: {
      title: 'Refund Policy',
      sections: [
        { heading: 'Access fees', items: ['Refund terms for access fees will be published here.', 'Contact support with your TrxID for any payment problem.'] }
      ]
    },
    rules: {
      title: 'Task Rules',
      sections: [
        { heading: 'Rewards', items: ['Rewards are stated task rates and are added only after approval.', 'Task availability can change and is not guaranteed.'] },
        { heading: 'Review', items: ['Work is judged against the review criteria shown on each task.', 'Articles must be original, with no unauthorised copyrighted material.'] },
        { heading: 'Not allowed', items: ["Fake likes, comments or shares, review manipulation, spam, or breaking another platform's rules."] }
      ]
    }
  };

  E.onReady(function () {
    var key = new URLSearchParams(window.location.search).get('doc');
    var doc = DOCS[key] || DOCS.terms;

    document.title = doc.title + ' | Earnova';
    E.qs('#legal-title').textContent = doc.title;

    E.qs('#legal-body').innerHTML = doc.sections
      .map(function (section) {
        return (
          '<section><h2>' + E.esc(section.heading) + '</h2><ul>' +
          section.items.map(function (item) {
            return '<li>' + E.esc(item) + '</li>';
          }).join('') + '</ul></section>'
        );
      })
      .join('');
  });
})();
