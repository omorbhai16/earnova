/**
 * Task catalogue. Replace with live data from your backend (GET /api/tasks).
 * Rewards are stated in BDT and are converted on screen when a visitor picks USD.
 */
window.EARNOVA_TASKS = [
  {
    "id": "subtitle-accuracy-check",
    "title": "Subtitle accuracy check",
    "category": "micro",
    "type": "Subtitle checking",
    "reward": {
      "amount": 40,
      "unit": "per task"
    },
    "summary": "Compare supplied English subtitles with a short licensed clip and flag timing or wording errors.",
    "effort": "About 15 minutes",
    "deadline": "2026-12-20",
    "eligibility": "Open to registered members with Micro Task Access. One submission per member per task.",
    "requirements": [
      "Comfortable reading and listening to English",
      "Headphones or a quiet place",
      "A device that can play a short video clip"
    ],
    "instructions": [
      "Open the supplied clip and subtitle file.",
      "Play the clip while reading the subtitles.",
      "List every line where the wording is wrong or the timing is clearly off.",
      "For each issue write the timestamp, the current text, and your suggested correction."
    ],
    "submissionFormat": "A plain-text list: timestamp, current text, suggested correction.",
    "evidence": "The timestamp of each issue. No screenshots of other platforms are required.",
    "reviewCriteria": [
      "Issues are real and correctly located",
      "Corrections are accurate and in your own words",
      "List follows the requested format"
    ],
    "open": true
  },
  {
    "id": "image-categorization-batch",
    "title": "Image categorization batch",
    "category": "micro",
    "type": "Image categorization",
    "reward": {
      "amount": 35,
      "unit": "per task"
    },
    "summary": "Sort a batch of 40 supplied images into five defined categories following the written guide.",
    "effort": "About 20 minutes",
    "eligibility": "Open to registered members with Micro Task Access. One submission per member per task.",
    "requirements": [
      "Read the category guide before starting",
      "Work from the supplied image set only"
    ],
    "instructions": [
      "Read the one-page category guide.",
      "Open the image set and assign each image to exactly one category.",
      "If an image fits no category, mark it as \"Unclear\" and add a short note.",
      "Review your answers once before submitting."
    ],
    "submissionFormat": "A completed category sheet with 40 rows.",
    "evidence": "The completed sheet. Notes are required only for \"Unclear\" images.",
    "reviewCriteria": [
      "Agreement with the reference answers above the published threshold",
      "All 40 rows completed",
      "Notes supplied for unclear images"
    ],
    "open": true
  },
  {
    "id": "transcription-review",
    "title": "Transcription review",
    "category": "micro",
    "type": "Transcription review",
    "reward": {
      "amount": 50,
      "unit": "per task"
    },
    "summary": "Listen to a two-minute audio clip and correct mistakes in the supplied draft transcript.",
    "effort": "About 20 minutes",
    "deadline": "2026-12-15",
    "eligibility": "Open to registered members with Micro Task Access. One submission per member per task.",
    "requirements": [
      "Careful listening and attention to spelling",
      "Ability to follow the style guide for punctuation"
    ],
    "instructions": [
      "Listen to the audio clip at least once without editing.",
      "Read the draft transcript and mark every wrong or missing word.",
      "Return the corrected transcript and a short list of unclear passages."
    ],
    "submissionFormat": "The corrected transcript as plain text.",
    "evidence": "A list of the passages you changed.",
    "reviewCriteria": [
      "Word accuracy against the reference transcript",
      "Style guide followed",
      "Unclear passages flagged honestly rather than guessed"
    ],
    "open": true
  },
  {
    "id": "learning-habits-survey",
    "title": "Online learning habits survey",
    "category": "micro",
    "type": "Survey with consent",
    "reward": {
      "amount": 25,
      "unit": "per task"
    },
    "summary": "Answer a short voluntary survey about how you study online. Responses are used in aggregate only.",
    "effort": "About 8 minutes",
    "eligibility": "Open to registered members with Micro Task Access aged 18 or over. Participation is voluntary.",
    "requirements": [
      "Read and accept the consent notice",
      "Answer honestly; there are no right or wrong answers"
    ],
    "instructions": [
      "Read the consent notice. You may stop at any time.",
      "Answer all 12 questions.",
      "Submit the completion code shown at the end of the survey."
    ],
    "submissionFormat": "The completion code shown at the end of the survey.",
    "evidence": "Completion code only. We do not ask for personal details.",
    "reviewCriteria": [
      "Completion code is valid",
      "Responses are complete and not obviously random"
    ],
    "open": true
  },
  {
    "id": "prototype-usability-test",
    "title": "Prototype usability test",
    "category": "micro",
    "type": "Website usability testing",
    "reward": {
      "amount": 75,
      "unit": "per task"
    },
    "summary": "Work through a test website prototype and report three usability problems you found.",
    "effort": "About 30 minutes",
    "deadline": "2026-12-30",
    "eligibility": "Open to registered members with Micro Task Access. One submission per member per task.",
    "requirements": [
      "A phone or computer with a modern browser",
      "Ability to describe problems clearly in writing"
    ],
    "instructions": [
      "Open the supplied prototype link.",
      "Complete the five scenarios listed in the brief.",
      "Note where you hesitated, made a mistake or felt confused.",
      "Write up three problems with a suggested improvement for each."
    ],
    "submissionFormat": "A short written report: problem, where it happened, suggested improvement.",
    "evidence": "A short description of what you tried. Screenshots of the prototype are optional.",
    "reviewCriteria": [
      "Problems are specific and reproducible",
      "Suggestions are practical",
      "Report is clear and original"
    ],
    "open": true
  },
  {
    "id": "sentiment-labeling",
    "title": "Text sentiment labeling",
    "category": "micro",
    "type": "Data labeling",
    "reward": {
      "amount": 30,
      "unit": "per task"
    },
    "summary": "Label 30 short neutral text snippets as positive, neutral or negative following the labeling guide.",
    "effort": "About 15 minutes",
    "eligibility": "Open to registered members with Micro Task Access. One submission per member per task.",
    "requirements": [
      "Read the labeling guide first",
      "Label each snippet independently"
    ],
    "instructions": [
      "Read the labeling guide and its examples.",
      "Label each of the 30 snippets.",
      "Use \"Unsure\" only when the guide gives no answer."
    ],
    "submissionFormat": "A completed label sheet with 30 rows.",
    "evidence": "The completed sheet.",
    "reviewCriteria": [
      "Agreement with reference labels",
      "All rows completed"
    ],
    "open": true
  },
  {
    "id": "short-passage-proofreading",
    "title": "Short passage proofreading",
    "category": "micro",
    "type": "Proofreading",
    "reward": {
      "amount": 45,
      "unit": "per task"
    },
    "summary": "Proofread a 250-word passage for spelling, grammar and punctuation and return a clean copy.",
    "effort": "About 15 minutes",
    "deadline": "2026-12-18",
    "eligibility": "Open to registered members with Micro Task Access. One submission per member per task.",
    "requirements": [
      "Strong English spelling and grammar",
      "Do not rewrite the meaning"
    ],
    "instructions": [
      "Read the passage once all the way through.",
      "Correct spelling, grammar and punctuation errors only.",
      "Return the clean copy and a short list of the changes you made."
    ],
    "submissionFormat": "Clean corrected text plus a change list.",
    "evidence": "The change list.",
    "reviewCriteria": [
      "Errors found and fixed",
      "No new errors introduced",
      "Meaning and voice preserved"
    ],
    "open": true
  },
  {
    "id": "article-feedback-form",
    "title": "Article feedback form",
    "category": "micro",
    "type": "Content feedback",
    "reward": {
      "amount": 30,
      "unit": "per task"
    },
    "summary": "Read a short article and complete a structured feedback form on clarity and structure.",
    "effort": "About 10 minutes",
    "eligibility": "Open to registered members with Micro Task Access. One submission per member per task.",
    "requirements": [
      "Read the whole article before answering"
    ],
    "instructions": [
      "Read the article.",
      "Rate clarity, structure and usefulness using the form.",
      "Add one specific suggestion for improvement."
    ],
    "submissionFormat": "The completed feedback form.",
    "evidence": "The completed form.",
    "reviewCriteria": [
      "Feedback is specific and constructive",
      "Form is complete"
    ],
    "open": false
  },
  {
    "id": "travel-weekend-guide",
    "title": "Travel: a weekend in a river town",
    "category": "writing",
    "type": "Travel article",
    "reward": {
      "amount": 60,
      "unit": "per 300-word page"
    },
    "summary": "Write an original, practical weekend guide to a river town you know well. Between 900 and 1,500 words.",
    "effort": "Varies by writer",
    "deadline": "2027-01-10",
    "eligibility": "Open to registered members with Content Writing Access. Original first-hand writing only.",
    "requirements": [
      "Original work written by you",
      "Based on places you have actually visited or researched from credible sources",
      "Between 900 and 1,500 words"
    ],
    "instructions": [
      "Pick a river town and describe a realistic two-day plan.",
      "Include practical details: getting there, where to eat, what to see.",
      "Avoid exaggerated claims and unverifiable superlatives.",
      "Proofread before you submit for review."
    ],
    "submissionFormat": "Submit through the article editor in Content Writing.",
    "evidence": "List any sources you consulted. Do not copy text from them.",
    "reviewCriteria": [
      "Original and plagiarism-free",
      "Accurate and useful to a traveller",
      "Clear structure and readable language",
      "Within the word limit"
    ],
    "open": true
  },
  {
    "id": "explainer-compound-interest",
    "title": "Educational: compound interest explained",
    "category": "writing",
    "type": "Educational article",
    "reward": {
      "amount": 60,
      "unit": "per 300-word page"
    },
    "summary": "Explain compound interest to a beginner using one worked example. Between 900 and 1,500 words.",
    "effort": "Varies by writer",
    "eligibility": "Open to registered members with Content Writing Access.",
    "requirements": [
      "Plain language suitable for a beginner",
      "Correct arithmetic in every example",
      "No investment advice or promises of returns"
    ],
    "instructions": [
      "Define compound interest in your own words.",
      "Show one simple worked example with the calculation step by step.",
      "Explain the difference from simple interest.",
      "Close with a short summary."
    ],
    "submissionFormat": "Submit through the article editor in Content Writing.",
    "evidence": "Show your calculation clearly in the article.",
    "reviewCriteria": [
      "Factually correct",
      "Beginner friendly",
      "Original wording",
      "No advice or guaranteed-return language"
    ],
    "open": true
  },
  {
    "id": "tech-password-managers",
    "title": "Technology: a guide to password managers",
    "category": "writing",
    "type": "Technology article",
    "reward": {
      "amount": 60,
      "unit": "per 300-word page"
    },
    "summary": "Write a plain-language guide to what a password manager does and how to start using one safely.",
    "effort": "Varies by writer",
    "deadline": "2027-01-05",
    "eligibility": "Open to registered members with Content Writing Access.",
    "requirements": [
      "Do not endorse a specific paid product",
      "Do not ask readers to share any credentials",
      "Between 700 and 1,200 words"
    ],
    "instructions": [
      "Explain the problem with reused passwords.",
      "Describe how a password manager works in general terms.",
      "Give a short checklist for getting started."
    ],
    "submissionFormat": "Submit through the article editor in Content Writing.",
    "evidence": "List the sources you used for security recommendations.",
    "reviewCriteria": [
      "Accurate security guidance",
      "Neutral tone, no product promotion",
      "Original and clearly written"
    ],
    "open": true
  },
  {
    "id": "story-late-letter",
    "title": "Stories: the letter that arrived late",
    "category": "writing",
    "type": "Short story",
    "reward": {
      "amount": 60,
      "unit": "per 300-word page"
    },
    "summary": "Write an original short story that begins with a letter arriving many years after it was sent.",
    "effort": "Varies by writer",
    "eligibility": "Open to registered members with Content Writing Access.",
    "requirements": [
      "Entirely your own fiction",
      "No real private individuals as characters",
      "Between 1,000 and 2,000 words"
    ],
    "instructions": [
      "Start with the late-arriving letter as the opening scene.",
      "Develop at least one character with a clear change.",
      "End with a resolution, open or closed."
    ],
    "submissionFormat": "Submit through the article editor in Content Writing.",
    "evidence": "None required beyond the story itself.",
    "reviewCriteria": [
      "Original, no copied passages",
      "Clear narrative and consistent voice",
      "Suitable for a general audience"
    ],
    "open": true
  }
];
