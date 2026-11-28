/**
 * SAMPLE TASKS FOR THE DEMO WEBSITE.
 *
 * Micro Task sample tasks (hundreds of thousands) are NOT built all at once: each task is made on demand from
 * its number, so the site stays fast. The same number always gives the same task, so links keep working.
 * Content Writing sample tasks are few and are built up front.
 *
 * They are used ONLY while config.js > demo.enabled is true.
 * TO GO LIVE: set demo.enabled to false in config.js and put your real tasks in tasks.js.
 */
(function () {
  'use strict';

  var CFG = window.EARNOVA;

  if (!CFG || !CFG.demo || CFG.demo.enabled !== true) {
    return;
  }

  /* Counts come from config.js > demo (microTotal / writingTotal include the real tasks in tasks.js). */
  var realTasks = window.EARNOVA_TASKS || [];
  var realMicro = realTasks.filter(function (x) { return x.category === 'micro'; }).length;
  var realWriting = realTasks.filter(function (x) { return x.category === 'writing'; }).length;
  var MICRO_COUNT = Math.max(0, (CFG.demo.microTotal || 1208) - realMicro);
  var WRITING_COUNT = Math.max(0, (CFG.demo.writingTotal || 364) - realWriting);

  /* A small random generator that starts fresh for every task number (so any task can be rebuilt alone). */
  var rnd;

  function seedFor(kind, index) {
    var a = (index * 2654435761 + kind * 40503 + 20261126) >>> 0;

    rnd = function () {
      a = (a + 0x6d2b79f5) >>> 0;
      var t = a;

      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function int(a, b) {
    return a + Math.floor(rnd() * (b - a + 1));
  }

  function pick(list) {
    return list[Math.floor(rnd() * list.length)];
  }

  function fill(text, vars) {
    return text.replace(/\{(\w+)\}/g, function (_, key) {
      return vars[key];
    });
  }

  function pad(n, size) {
    var s = String(n);

    while (s.length < size) {
      s = '0' + s;
    }
    return s;
  }

  /*
   * DEADLINES NEVER RUN OUT.
   * Every deadline moves forward by one day, every day (Bangladesh time). A task whose deadline is
   * 10 Dec on 29 Nov 2026 shows 11 Dec on 30 Nov, 12 Dec on 1 Dec, and so on: the number of days left
   * always stays the same, so no task ever expires.
   * ANCHOR is the day the deadlines below were set (29 Nov 2026). Nothing else needs to be changed.
   */
  var DAY_MS = 86400000;
  var ANCHOR = Date.UTC(2026, 10, 29);

  function daysPassed() {
    var now = new Date(Date.now() + 6 * 60 * 60 * 1000); /* Bangladesh time, UTC+6 */
    var today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());

    return Math.max(0, Math.round((today - ANCHOR) / DAY_MS));
  }

  var DAYS_PASSED = daysPassed();

  function isoDate(ms) {
    var d = new Date(ms);

    return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1, 2) + '-' + pad(d.getUTCDate(), 2);
  }

  /** A fixed deadline written as YYYY-MM-DD, moved forward by the days that have passed since ANCHOR. */
  function rolled(iso) {
    var p = String(iso).split('-');

    return isoDate(Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2])) + DAYS_PASSED * DAY_MS);
  }

  /** A sample deadline 6 to 121 days from today (on 29 Nov 2026 that is 5 Dec 2026 to 30 Mar 2027). */
  function futureDate() {
    return isoDate(ANCHOR + (6 + int(0, 115) + DAYS_PASSED) * DAY_MS);
  }

  /* The few tasks written by hand in tasks.js get the same moving deadlines while the demo is on. */
  realTasks.forEach(function (task) {
    if (task.deadline) {
      task.deadline = rolled(task.deadline);
    }
  });

  var MICRO_ELIGIBILITY = 'Open to registered members with Micro Task Access. One submission per member per task.';
  var WRITING_ELIGIBILITY = 'Open to registered members with Content Writing Access. Original first-hand writing only.';

  /* ---------------------------------------------------------------------- */
  /* Micro task templates. {s} = subject, {n} = amount of items, {m} = minutes */
  /* ---------------------------------------------------------------------- */

  var MICRO = [
    {
      type: 'Image categorization',
      subjects: ['street scenes', 'food photos', 'product photos', 'household items', 'vehicles', 'plants and flowers', 'clothing items', 'building exteriors', 'farm animals', 'kitchen tools'],
      counts: [20, 30, 40, 50, 60],
      title: 'Categorize {n} images of {s}',
      summary: 'Sort {n} supplied images of {s} into the categories defined in the written guide.',
      reward: [30, 55],
      effort: [12, 30],
      requirements: ['Read the category guide before starting', 'Work from the supplied image set only'],
      steps: ['Read the one-page category guide.', 'Open the image set and assign each image to exactly one category.', 'If an image fits no category, mark it "Unclear" and add a short note.', 'Review your answers once before submitting.'],
      format: 'A completed category sheet with one row per image.',
      evidence: 'The image number and the category you chose for each row.',
      criteria: ['Categories match the written guide', 'No image is left blank', 'Notes are given for unclear images']
    },
    {
      type: 'Subtitle checking',
      subjects: ['a cooking show clip', 'a news bulletin clip', 'a documentary clip', 'a short drama clip', 'a product demo clip', 'a travel vlog clip', 'a science explainer clip'],
      counts: [2, 3, 4, 5],
      title: 'Check English subtitles for {s}',
      summary: 'Compare supplied English subtitles with a {n}-minute licensed clip ({s}) and flag timing or wording errors.',
      reward: [35, 60],
      effort: [10, 25],
      requirements: ['Comfortable reading and listening to English', 'Headphones or a quiet place', 'A device that can play a short video clip'],
      steps: ['Open the supplied clip and subtitle file.', 'Play the clip while reading the subtitles.', 'List every line where the wording is wrong or the timing is clearly off.', 'For each issue write the timestamp, the current text and your suggested correction.'],
      format: 'A plain-text list: timestamp, current text, suggested correction.',
      evidence: 'The timestamp of each issue.',
      criteria: ['Issues are real and correctly located', 'Corrections are accurate and in your own words', 'List follows the requested format']
    },
    {
      type: 'Transcription review',
      subjects: ['an interview', 'a classroom lecture', 'a podcast excerpt', 'a radio segment', 'a meeting recording shared with consent'],
      counts: [3, 4, 5, 6, 8],
      title: 'Review the transcript of {s}',
      summary: 'Listen to {n} minutes of {s} and correct mistakes in the supplied machine-made transcript.',
      reward: [40, 70],
      effort: [15, 35],
      requirements: ['Good listening skills', 'Headphones', 'Careful spelling'],
      steps: ['Play the audio from the start.', 'Read the transcript as you listen.', 'Correct wrong words, names and punctuation.', 'Mark any part you cannot understand with [unclear].'],
      format: 'The corrected transcript as plain text.',
      evidence: 'Mark [unclear] where the audio cannot be understood. No other proof is needed.',
      criteria: ['Words match the audio', 'Names and numbers are correct', 'Unclear parts are marked, not guessed']
    },
    {
      type: 'Survey with consent',
      subjects: ['mobile payment habits', 'online learning', 'daily commuting', 'shopping preferences', 'health app use', 'public transport', 'streaming services', 'food delivery'],
      counts: [8, 10, 12, 15],
      title: 'Short survey: {s}',
      summary: 'Answer {n} questions about {s}. Taking part is voluntary and answers are used only in combined form.',
      reward: [20, 35],
      effort: [5, 12],
      requirements: ['Answer honestly from your own experience', 'You may skip any question you do not want to answer'],
      steps: ['Read the consent note.', 'Answer each question in your own words or pick the closest option.', 'Check that you have not included personal contact details.', 'Submit the form.'],
      format: 'The completed online form.',
      evidence: 'No proof is needed. Do not include passwords, phone numbers or ID numbers.',
      criteria: ['All required questions are answered', 'Answers are thoughtful and consistent', 'No personal data is included']
    },
    {
      type: 'Website usability testing',
      subjects: ['a grocery store website', 'a travel booking site', 'a news portal', 'a library catalogue', 'a bill payment page', 'a job board', 'a recipe site'],
      counts: [3, 4, 5],
      title: 'Usability test of {s}',
      summary: 'Try {n} everyday actions on a test version of {s} and report anything confusing.',
      reward: [60, 100],
      effort: [20, 40],
      requirements: ['A phone or computer with internet', 'Willingness to describe problems clearly'],
      steps: ['Open the test link supplied with the task.', 'Complete each listed action while noting where you hesitate.', 'Write what you expected and what actually happened.', 'Rate how easy each action felt from 1 to 5.'],
      format: 'A short written report with one paragraph per action and a rating.',
      evidence: 'Describe the screen where the problem happened. Screenshots are optional and must not show personal data.',
      criteria: ['Every action is covered', 'Problems are specific and repeatable', 'Ratings are explained']
    },
    {
      type: 'Data labeling',
      subjects: ['product reviews', 'support messages', 'short news headlines', 'social posts', 'search queries', 'app feedback comments'],
      counts: [30, 40, 50, 60, 80],
      title: 'Label {n} {s}',
      summary: 'Read {n} short {s} and assign each one a label from the supplied list.',
      reward: [25, 45],
      effort: [10, 25],
      requirements: ['Reading comfort in the task language', 'Attention to the label guide'],
      steps: ['Read the label guide and its examples.', 'Label each item with exactly one label.', 'Use "Not sure" only when the guide gives no answer.', 'Re-check a few items before submitting.'],
      format: 'A sheet with the item number and the chosen label.',
      evidence: 'None needed beyond the completed sheet.',
      criteria: ['Labels follow the guide', 'Answers are consistent', 'Sheet is complete']
    },
    {
      type: 'Proofreading',
      subjects: ['a product description', 'a company newsletter', 'a help-centre article', 'a short blog post', 'a website About page', 'a school notice', 'a user guide page'],
      counts: [250, 300, 400, 500, 600],
      title: 'Proofread {s}',
      summary: 'Fix spelling, grammar and punctuation in {s} of about {n} words without changing its meaning.',
      reward: [35, 60],
      effort: [10, 25],
      requirements: ['Strong English or Bangla spelling and grammar', 'Do not rewrite the meaning'],
      steps: ['Read the text once for meaning.', 'Correct every spelling, grammar and punctuation error.', 'Keep the author\'s tone.', 'List the changes you made.'],
      format: 'The corrected text plus a short list of changes.',
      evidence: 'The list of changes is the evidence.',
      criteria: ['Errors are fixed', 'Meaning is unchanged', 'No new errors are added']
    },
    {
      type: 'Content feedback',
      subjects: ['a landing page draft', 'a short video script', 'a poster design', 'an app onboarding flow', 'an email campaign', 'a menu card layout'],
      counts: [3, 4, 5],
      title: 'Give feedback on {s}',
      summary: 'Review {s} and answer {n} guided questions about clarity and usefulness.',
      reward: [30, 50],
      effort: [8, 20],
      requirements: ['Honest and constructive feedback', 'No copying from other sources'],
      steps: ['Open the supplied material.', 'Answer each guided question in two to four sentences.', 'Suggest one concrete improvement.', 'Submit your feedback.'],
      format: 'Written answers, one block per question.',
      evidence: 'None required.',
      criteria: ['Feedback is specific', 'Suggestions are practical', 'Tone is respectful']
    },
    {
      type: 'Audio clip tagging',
      subjects: ['street sounds', 'kitchen sounds', 'nature sounds', 'office sounds', 'market sounds', 'music instruments'],
      counts: [15, 20, 30, 40],
      title: 'Tag {n} audio clips of {s}',
      summary: 'Listen to {n} short clips of {s} and choose the tags that describe each one.',
      reward: [30, 50],
      effort: [10, 25],
      requirements: ['Headphones', 'A quiet place'],
      steps: ['Open the clip list.', 'Play each clip and pick all tags that apply.', 'Mark clips with no clear sound as "Silent".', 'Submit the tag sheet.'],
      format: 'A sheet with the clip number and the chosen tags.',
      evidence: 'None needed beyond the tag sheet.',
      criteria: ['Tags match the sound', 'No clip is skipped', 'Tags come from the supplied list']
    },
    {
      type: 'Translation check',
      subjects: ['app menu labels', 'product titles', 'help-centre sentences', 'short notices', 'form field labels'],
      counts: [20, 30, 40, 50],
      title: 'Check English-Bangla translation of {s}',
      summary: 'Compare {n} English phrases ({s}) with their Bangla versions and correct any that are wrong or unnatural.',
      reward: [40, 70],
      effort: [12, 30],
      requirements: ['Fluent in both Bangla and English', 'Natural, simple wording'],
      steps: ['Read each English phrase and its Bangla version.', 'Mark it Correct or Needs change.', 'For every change write your improved Bangla.', 'Keep names and numbers unchanged.'],
      format: 'A sheet with the phrase number, your verdict and your suggested text.',
      evidence: 'Your suggested text is the evidence.',
      criteria: ['Verdicts are right', 'Suggested text is natural and accurate', 'Names and numbers are unchanged']
    },
    {
      type: 'Sample receipt data entry',
      subjects: ['grocery receipts', 'pharmacy receipts', 'restaurant bills', 'stationery receipts', 'electronics invoices'],
      counts: [10, 15, 20, 25],
      title: 'Type data from {n} sample {s}',
      summary: 'Read {n} supplied sample {s} and type the date, shop name and total into a sheet.',
      reward: [25, 45],
      effort: [10, 25],
      requirements: ['Accurate typing', 'Care with numbers'],
      steps: ['Open the sample images.', 'Type the date, shop name and total for each one.', 'Write "Unreadable" if a field cannot be read.', 'Check totals once before submitting.'],
      format: 'A sheet with one row per receipt.',
      evidence: 'The sample receipt number in each row.',
      criteria: ['Numbers are correct', 'Dates use the requested format', 'No row is missing']
    },
    {
      type: 'Search result rating',
      subjects: ['recipe searches', 'travel searches', 'health information searches', 'shopping searches', 'learning searches'],
      counts: [10, 15, 20],
      title: 'Rate results for {n} {s}',
      summary: 'For {n} {s}, rate how well each supplied result answers the question.',
      reward: [30, 55],
      effort: [10, 25],
      requirements: ['Read the rating guide', 'Judge by usefulness, not by brand'],
      steps: ['Read the search and its result list.', 'Rate each result from 1 to 5 using the guide.', 'Add a one-line reason for ratings of 1 or 5.', 'Submit the sheet.'],
      format: 'A sheet with the search number, the result number and a rating.',
      evidence: 'A short reason for the lowest and highest ratings.',
      criteria: ['Ratings follow the guide', 'Reasons are clear', 'No result is skipped']
    },
    {
      type: 'Spreadsheet cleanup',
      subjects: ['a contact list', 'a product price list', 'a class attendance sheet', 'an event guest list', 'a stock count sheet'],
      counts: [100, 150, 200, 300],
      title: 'Clean up {s}',
      summary: 'Fix spacing, duplicates and format problems in {s} of about {n} rows.',
      reward: [40, 75],
      effort: [15, 35],
      requirements: ['Basic spreadsheet skills', 'Care not to delete real data'],
      steps: ['Open the supplied sheet.', 'Remove obvious duplicates and extra spaces.', 'Make dates and numbers follow one format.', 'Write what you changed in the notes tab.'],
      format: 'The cleaned sheet with a notes tab.',
      evidence: 'The notes tab listing your changes.',
      criteria: ['Duplicates are removed', 'Formats are consistent', 'No real data is lost']
    },
    {
      type: 'Address format check',
      subjects: ['sample delivery addresses', 'sample school addresses', 'sample shop addresses'],
      counts: [30, 40, 50, 60],
      title: 'Check the format of {n} {s}',
      summary: 'Read {n} {s} and mark whether each follows the standard format, fixing the ones that do not.',
      reward: [25, 40],
      effort: [10, 20],
      requirements: ['Knowledge of local address style', 'Attention to detail'],
      steps: ['Read the format guide.', 'Check each address against it.', 'Rewrite addresses that do not follow the guide.', 'Submit the sheet.'],
      format: 'A sheet with the address number, a verdict and the corrected address.',
      evidence: 'The corrected address is the evidence.',
      criteria: ['Verdicts are right', 'Corrections follow the guide', 'No real personal data is added']
    },
    {
      type: 'App review classification',
      subjects: ['shopping app reviews', 'banking app reviews', 'learning app reviews', 'game app reviews', 'travel app reviews'],
      counts: [25, 40, 50, 60],
      title: 'Classify {n} {s}',
      summary: 'Read {n} public {s} and mark each as bug report, feature request, praise or other.',
      reward: [25, 45],
      effort: [10, 25],
      requirements: ['Reading comfort in English', 'Consistent judgement'],
      steps: ['Read the class definitions.', 'Choose one class for each review.', 'Use "Other" only when none fits.', 'Submit the sheet.'],
      format: 'A sheet with the review number and the chosen class.',
      evidence: 'None needed beyond the completed sheet.',
      criteria: ['Classes follow the definitions', 'Answers are consistent', 'Sheet is complete']
    },
    {
      type: 'Caption review',
      subjects: ['travel photos', 'food photos', 'sports photos', 'festival photos', 'nature photos'],
      counts: [15, 20, 25, 30],
      title: 'Review captions of {n} {s}',
      summary: 'Check whether the supplied captions correctly describe {n} {s} and improve the weak ones.',
      reward: [30, 50],
      effort: [10, 25],
      requirements: ['Clear, plain writing', 'Describe only what is visible'],
      steps: ['Look at each photo and read its caption.', 'Mark the caption Good or Weak.', 'Rewrite weak captions in one sentence.', 'Submit the sheet.'],
      format: 'A sheet with the photo number, a verdict and your rewritten caption.',
      evidence: 'Your rewritten caption is the evidence.',
      criteria: ['Captions are accurate', 'Writing is clear', 'Nothing unseen is invented']
    }
  ];

  /* ---------------------------------------------------------------------- */
  /* Content writing templates                                                */
  /* ---------------------------------------------------------------------- */

  var WRITING = [
    {
      type: 'Travel article',
      label: 'Travel',
      subjects: ['a weekend in a river town', 'a day trip by train', 'a budget trip to a hill district', 'a first visit to a historic city', 'a village homestay', 'a beach town in the off season', 'a forest walk for beginners', 'a food trail through an old market'],
      summary: 'Write an original, practical guide to {s}. Between {lo} and {hi} words.',
      requirements: ['Original work written by you', 'Based on places you have visited or researched from credible sources'],
      steps: ['Pick the place and describe a realistic plan.', 'Include practical details: getting there, where to eat, what to see.', 'Avoid exaggerated claims and unverifiable superlatives.', 'Proofread before you submit for review.'],
      criteria: ['Original and plagiarism-free', 'Accurate and useful to a traveller', 'Clear structure and readable language']
    },
    {
      type: 'Educational article',
      label: 'Educational',
      subjects: ['how rainfall forms', 'study habits that work', 'how to read a bank statement', 'basic first aid at home', 'how vaccines are tested', 'tips for learning a language', 'how solar panels work', 'the basics of saving money'],
      summary: 'Explain {s} in clear, simple language for a general reader. Between {lo} and {hi} words.',
      requirements: ['Original work written by you', 'Facts must come from credible sources', 'No medical or financial promises'],
      steps: ['Outline the main points before writing.', 'Explain terms in simple words and give examples.', 'List the sources you used.', 'Proofread before you submit for review.'],
      criteria: ['Original and plagiarism-free', 'Facts are accurate', 'Explanations are clear for beginners']
    },
    {
      type: 'Technology article',
      label: 'Technology',
      subjects: ['how to keep your phone secure', 'what cloud storage means', 'a beginner\'s guide to video calls', 'how to spot a phishing message', 'choosing a laptop for study', 'how mobile payments work', 'what an AI assistant can and cannot do', 'how to back up your photos'],
      summary: 'Write a helpful, jargon-free article about {s}. Between {lo} and {hi} words.',
      requirements: ['Original work written by you', 'Explain terms in plain language', 'No hype or unverifiable claims'],
      steps: ['Decide who the reader is.', 'Explain the idea step by step with simple examples.', 'Add a short checklist at the end.', 'Proofread before you submit for review.'],
      criteria: ['Original and plagiarism-free', 'Technically accurate', 'Easy to follow']
    },
    {
      type: 'Short story',
      label: 'Story',
      subjects: ['a ferry that always arrives late', 'a letter found in an old book', 'a shopkeeper and a stray cat', 'the last bus of the night', 'a school reunion after twenty years', 'a monsoon that changes a plan', 'a recipe passed down in a family', 'a lost umbrella that returns'],
      summary: 'Write an original short story built around {s}. Between {lo} and {hi} words.',
      requirements: ['Original work written by you', 'Suitable for a general audience', 'No copied characters or plots'],
      steps: ['Plan a beginning, a turning point and an ending.', 'Keep one main character.', 'Show feelings through actions and dialogue.', 'Proofread before you submit for review.'],
      criteria: ['Original and plagiarism-free', 'Clear beginning, middle and end', 'Suitable for all readers']
    },
    {
      type: 'Entertainment article',
      label: 'Entertainment',
      subjects: ['why people love long-running TV dramas', 'how folk music keeps changing', 'a beginner\'s guide to board games', 'what makes a good family movie night', 'the story behind a popular festival', 'how local theatre groups work'],
      summary: 'Write an engaging, fact-based article about {s}. Between {lo} and {hi} words.',
      requirements: ['Original work written by you', 'No rumours or personal attacks', 'Quote no more than a short phrase from any source'],
      steps: ['Choose a clear angle.', 'Support points with facts or examples.', 'Keep a friendly, respectful tone.', 'Proofread before you submit for review.'],
      criteria: ['Original and plagiarism-free', 'Fact-based and respectful', 'Engaging and well structured']
    },
    {
      type: 'General article',
      label: 'General',
      subjects: ['simple habits for a calmer morning', 'how to plan a small family budget', 'a guide to keeping a kitchen garden', 'how to prepare for a job interview', 'why walking is good for you', 'how to make a good study timetable', 'tips for a low-cost home makeover', 'how neighbours can help each other'],
      summary: 'Write an original, useful article on {s}. Between {lo} and {hi} words.',
      requirements: ['Original work written by you', 'Practical and honest advice', 'No exaggerated promises'],
      steps: ['List three to five main points.', 'Give an example for each point.', 'End with a short summary.', 'Proofread before you submit for review.'],
      criteria: ['Original and plagiarism-free', 'Useful and accurate', 'Clear structure and readable language']
    }
  ];

  var ratePerPage = (CFG.writing && CFG.writing.ratePerPage) || 60;
  var minWords = (CFG.writing && CFG.writing.minWords) || 600;
  var maxWords = (CFG.writing && CFG.writing.maxWords) || 3000;

  /** Micro task number i (1 to MICRO_COUNT). */
  function makeMicro(i) {
    seedFor(1, i);

    var t = MICRO[(i - 1) % MICRO.length];
    var n = pick(t.counts);
    var s = pick(t.subjects);
    var m = int(t.effort[0], t.effort[1]);
    var vars = { s: s, n: n, m: m };
    var set = Math.floor((i - 1) / MICRO.length) + 1;

    var task = {
      id: 'mt-' + pad(i, 4),
      title: fill(t.title, vars) + ' (Set ' + set.toLocaleString('en-US') + ')',
      category: 'micro',
      type: t.type,
      reward: { amount: Math.round(int(t.reward[0], t.reward[1]) / 5) * 5, unit: 'per task' },
      summary: fill(t.summary, vars),
      effort: 'About ' + m + ' minutes',
      eligibility: MICRO_ELIGIBILITY,
      requirements: t.requirements,
      instructions: t.steps,
      submissionFormat: t.format,
      evidence: t.evidence,
      reviewCriteria: t.criteria,
      open: rnd() < 0.92
    };

    if (rnd() < 0.4) {
      task.deadline = futureDate();
    }
    return task;
  }

  /** Content Writing sample task number i. */
  function makeWriting(i) {
    seedFor(2, i);

    var w = WRITING[(i - 1) % WRITING.length];
    var lo = pick([600, 800, 900, 1000, 1200, 1500]);
    var hi = Math.min(maxWords, lo + pick([300, 500, 600, 900]));
    var subject = pick(w.subjects);
    var set = Math.floor((i - 1) / WRITING.length) + 1;

    lo = Math.max(minWords, lo);

    var article = {
      id: 'cw-' + pad(i, 4),
      title: w.label + ': ' + subject + ' (No. ' + set + ')',
      category: 'writing',
      type: w.type,
      reward: { amount: ratePerPage, unit: 'per 300-word page' },
      summary: fill(w.summary, { s: subject, lo: lo.toLocaleString('en-US'), hi: hi.toLocaleString('en-US') }),
      effort: 'Varies by writer',
      eligibility: WRITING_ELIGIBILITY,
      requirements: w.requirements.concat(['Between ' + lo.toLocaleString('en-US') + ' and ' + hi.toLocaleString('en-US') + ' words']),
      instructions: w.steps,
      submissionFormat: 'Submit through the article editor in Content Writing.',
      evidence: 'List any sources you consulted. Do not copy text from them.',
      reviewCriteria: w.criteria.concat(['Within the word limit']),
      open: rnd() < 0.92
    };

    if (rnd() < 0.4) {
      article.deadline = futureDate();
    }
    return article;
  }

  var out = [];
  var i;

  for (i = 1; i <= WRITING_COUNT; i += 1) {
    out.push(makeWriting(i));
  }

  window.EARNOVA_TASKS = realTasks.concat(out);

  /* Micro tasks are built one at a time when a page needs them (see Earnova.microList in app.js). */
  window.EARNOVA_DEMO_MICRO = { count: MICRO_COUNT, make: makeMicro };
})();
