/**
 * EARNOVA SETTINGS
 * Everything an admin may want to change lives in this one file.
 * Never put access codes, passwords or secret keys here: this file is public.
 */
window.EARNOVA = {
  brand: {
    name: 'Earnova',
    tagline: 'Work Smart. Earn Better.'
  },

  /* Official support details. */
  support: {
    nagadNumber: '+8801826747518',
    whatsappNumber: '8801826747518',
    whatsappBaseUrl: 'https://wa.me/8801826747518',
    responseTimeLabel: 'Support response time: to be configured by Admin'
  },

  /* Access plans. Prices are in BDT (taka). USD is calculated from currency.usdRate. */
  plans: [
    {
      id: 'micro',
      name: 'Micro Task Access',
      price: 2500,
      categories: ['micro'],
      description: 'Lifetime access to the Micro Task category.',
      includes: [
        'Claim and submit eligible micro tasks',
        'Track review status of every submission',
        'Wallet and withdrawal request tools'
      ]
    },
    {
      id: 'writing',
      name: 'Content Writing Access',
      price: 2500,
      categories: ['writing'],
      description: 'Lifetime access to the Content Writing category.',
      includes: [
        'Write, save drafts and submit articles for review',
        'Track editorial review and revision requests',
        'Wallet and withdrawal request tools'
      ]
    },
    {
      id: 'full',
      name: 'Full Access',
      price: 4500,
      categories: ['micro', 'writing'],
      description: 'Lifetime access to both categories for one combined fee.',
      includes: [
        'Everything in Micro Task Access',
        'Everything in Content Writing Access',
        'One 6-digit access code for both categories'
      ]
    }
  ],

  lifetimeNote:
    'Lifetime access means access to the relevant category for the lifetime of the service, subject to the published Terms and Task Rules. It does not guarantee any amount of income, minimum number of tasks, or return.',

  /*
   * Currencies. All prices and rewards are stored in BDT.
   * usdRate = how many BDT equal 1 USD. Update it whenever you want the dollar view to change.
   */
  currency: {
    default: 'BDT',
    usdRate: 122
  },

  /* Content Writing rules. */
  writing: {
    wordsPerPage: 300,
    ratePerPage: 60,
    minWords: 600,
    maxWords: 3000,
    categories: ['Stories', 'Educational', 'Travel', 'Technology', 'Entertainment', 'General Articles']
  },

  /* Withdrawals. */
  withdrawal: {
    minimum: 500,
    methods: ['Nagad', 'bKash', 'Bank transfer']
  },

  /*
   * DEMO SWITCH. While enabled is true the site is a demo website:
   *   - the navigation bar shows a "Demo Website" label next to Unlock Access
   *   - the sample leaderboard, the sample tasks and the sample live counter are active
   * Set enabled to false for the real launch. The label and ALL sample content then switch off together.
   */
  demo: {
    enabled: true,

    /*
     * Demo task counts (used only while enabled is true).
     * microTotal    = how many Micro Task tasks exist in total (shown on the Micro Task page).
     * writingTotal  = how many Content Writing tasks exist in total.
     * The "Show more (N remaining)" button shows these totals minus the 24 cards already on screen.
     */
    microTotal: 795361,
    writingTotal: 364
  },

  /*
   * Live counter ("Live Working N People").
   * With an endpoint it shows the real number: set endpoint to a URL on your server that returns
   * JSON like { "active": 1234 }.
   * Without an endpoint it runs a sample count, only while demo.enabled is true:
   * it stays between min and max and every refreshSeconds it moves up or down by a random 5 to 20.
   */
  liveCount: {
    endpoint: '',
    refreshSeconds: 10,
    sample: {
      min: 750,
      max: 5876,
      stepMin: 5,
      stepMax: 20
    }
  },

  /* Only add links the client has supplied. */
  socialLinks: []
};
