/**
 * LEADERBOARD DATA
 * Edit this file to update the leaderboard. Nothing else needs to change.
 *
 * Each row has:
 *   name   - the member's display name (only list members who agreed to be shown)
 *   earned - approved earnings for that period, in BDT (taka)
 *
 * Rules:
 *   - WEEKLY list: you can add as many rows as you like (200, 500, 1000...).
 *     The list is cut into groups of 100 in the order you write them:
 *         rows 1-100    -> shown in week 1
 *         rows 101-200  -> shown in week 2
 *         rows 201-300  -> shown in week 3 ... and so on.
 *     Every week the page automatically switches to the next group of 100.
 *     When the last group has been shown it starts again from group 1.
 *     Inside a group, members are sorted by "earned" (highest first).
 *   - MONTHLY and ALL-TIME lists: sorted by "earned" and the top 100 are shown.
 *   - Use approved task and article rewards only. Never include membership fees.
 *   - Dollar amounts are converted on screen from BDT.
 *
 * Example row:   { name: 'Full Name', earned: 12500 },
 */
window.EARNOVA_LEADERBOARD = {
  /*
   * Weekly rotation settings.
   *   startDate - the first day of week 1 (YYYY-MM-DD). Group 1 is shown for the 7 days from this date,
   *               group 2 for the next 7 days, and so on. Dates follow Bangladesh time (UTC+6).
   *   perWeek   - how many members are shown each week.
   */
  settings: {
    startDate: '2026-11-21',
    perWeek: 100
  },

  weekly: [
  ],

  monthly: [
  ],

  allTime: [
  ]
};
