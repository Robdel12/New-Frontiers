import { apps } from './apps.js'
import { podcasts, talks } from './talks.js'

export let categories = {
  work: 'Work',
  talks: 'Talks',
  'open-source': 'Open source',
  writing: 'Writing',
  community: 'Community',
  podcasts: 'Podcasts',
  racing: 'Racing',
}

let oldSite = 'https://robdel12.github.io/'
let github = 'https://github.com/Robdel12/'

let work = [
  {
    date: '2026',
    title: 'Stubborn Mule Software',
    summary:
      'I run a one-person software shop. I build my own apps and help teams use coding agents.',
    href: 'https://stubbornmule.software/',
  },
  {
    date: '2025-06',
    title: 'Joined Great Question',
    href: 'https://greatquestion.co/',
    summary:
      'I worked on how research teams control who can see a participant’s personal information.',
  },
  {
    date: '2022-11',
    title: 'Joined Enspire',
    summary:
      'I led front-end development for our customer apps and the tools we used in-house.',
    href: '/work/#enspire',
  },
  {
    date: '2018-10',
    title: 'Joined Percy',
    summary:
      'I led the SDK and support work at Percy. Sometimes I got to fix the exact bug someone had just emailed me about.',
    href: '/work/#percy',
  },
  {
    date: '2018-03',
    title: 'Back at Frontside',
    summary:
      'I worked on BigTest, a way to test JavaScript apps in the browser, and got to show it off at JSConf.',
    href: '/work/#frontside',
  },
  {
    date: '2017-04',
    title: 'Making Visa Checkout accessible',
    summary:
      'I brought Visa Checkout up to WCAG 2.0 AA on iOS, Android, and the web. That helped us keep a contract with a major bank.',
    href: '/work/visa-checkout/',
  },
  {
    date: '2015-04',
    title: 'Joined Frontside',
    summary:
      'I moved from Orlando to Austin and went to work on Ember apps and open source.',
    href: '/work/#frontside',
  },
  {
    date: '2013-06-10',
    title: 'Joined IZEA',
    summary:
      'I wrote Sass, CoffeeScript, and a bunch of Rails helpers at IZEA in Orlando.',
    href: oldSite,
  },
  {
    date: '2012-12-20',
    title: 'My first responsive client site',
    summary:
      'I shipped a site for COCAD Haiti that worked on phones, too. That was a pretty big deal in 2012.',
    href: oldSite,
  },
  {
    date: '2012-07-17',
    title: 'My first full-time web development job',
    summary:
      'ThreeTwelve Creative hired me out of high school. One of my first projects was a Rails CMS for Mission of Hope Haiti.',
    href: oldSite,
  },
  {
    date: '2012-06',
    title: 'Best of Show at Digital Lee',
    summary:
      'I entered my website in our county’s digital design competition my senior year of high school. It won.',
    href: oldSite,
  },
  {
    date: '2012-01',
    title: 'Interning at ThreeTwelve Creative',
    summary:
      'Natalie and David let me come in and learn how they built websites for clients.',
    href: oldSite,
  },
  {
    date: '2010-04',
    title: 'I hand-coded my first website',
    summary: 'With a whole lot of help from Google and Nettuts+.',
    href: oldSite,
  },
]

let projects = [
  {
    date: '2026-11-23',
    title: 'Review Relay',
    summary:
      'I kept checking GitHub to see if anybody had reviewed my PR. Now the comments come straight to the Claude Code or Codex session I was working in.',
    href: github + 'review-relay',
  },
  {
    date: '2026-11-21',
    title: 'Unbleep',
    summary:
      'A little Mac app that swaps the clean versions of songs in Apple Music for the explicit ones.',
    href: github + 'unbleep',
  },
  {
    date: '2026-11-20',
    title: 'GitHub Inbox Reviews',
    summary:
      'I wanted to see which PRs I’d already reviewed in my GitHub inbox, so I wrote a Firefox extension.',
    href: github + 'github-inbox-reviews',
  },
  {
    date: '2026-10-28',
    title: 'Dyno',
    summary:
      'I wanted to run and debug my Interactor.js tests right in the browser. With Dyno I can open a URL and do both.',
    href: github + 'dyno',
  },
  {
    date: '2026-06-11',
    title: 'Cricket',
    summary:
      'A small library for defining what a Node API expects and what it sends back.',
    href: github + 'cricket',
  },
  {
    date: '2024-08-10',
    title: 'Ghost Digest',
    summary:
      'I wrote a GitHub Action to email a roundup of new posts from Ghost.',
    href: github + 'ghost-digest',
  },
  {
    date: '2024-08-08',
    title: 'RSS Checker',
    summary: 'A GitHub Action that emails you when a feed has a new post.',
    href: github + 'rss-checker',
  },
  {
    date: '2022-11-01',
    title: 'Getting a build URL out of the Percy CLI',
    summary:
      'I made the Percy build URL available to your tests so you could link straight to the review.',
    href: 'https://github.com/percy/cli/pull/1115',
  },
  {
    date: '2022-10-19',
    title: 'Debugging failed page loads in Percy',
    summary:
      'I added network logs to navigation errors so you could see what the browser was trying to load.',
    href: 'https://github.com/percy/cli/pull/1105',
  },
  {
    date: '2018-10-26',
    title: 'Testing TodoMVC in React and Ember',
    summary:
      'I wrote tests for the same todo app in React and Ember so you could compare them side by side.',
    href: 'https://github.com/bigtestjs/examples/pull/5',
  },
  {
    date: '2018-10-04',
    title: 'Keyboard focus in BigTest',
    summary:
      'I fixed a bug in BigTest’s focus helper. Turns out it helps to actually focus the element.',
    href: 'https://github.com/bigtestjs/interactor/pull/44',
  },
  {
    date: '2016-01-24',
    title: 'Announcing route changes in Ember',
    summary:
      'I hooked a11y-announcer into the Ember router so screen readers could announce page changes without a mixin in every app.',
    href: 'https://github.com/ember-a11y/a11y-announcer/pull/2',
  },
  {
    date: '2015-06-11',
    title: 'Maintaining emberx-select',
    summary:
      'I started helping out with emberx-select by writing a test helper for picking an option.',
    href: 'https://github.com/adopted-ember-addons/emberx-select/pull/27',
  },
  {
    date: '2014-11-23',
    title: 'Ember DropKick',
    summary: 'I brought DropKick over to Ember as an addon.',
    href: github + 'ember-dropkick',
  },
  {
    date: '2014-01-30',
    title: 'My first Ember app',
    summary:
      'I built a little dashboard to see GitHub stats for DropKick and Thumper. I still have the code.',
    href: github + 'FirstEmberProject',
  },
  {
    date: '2013-07-08',
    title: 'Took over DropKick.js',
    summary:
      'I started maintaining a jQuery plugin for custom dropdowns. Turns out a select box does a whole lot more than you’d think.',
    href: github + 'DropKick',
  },
  {
    date: '2013-01-20',
    title: 'Built Thumper',
    summary: 'My own responsive grid system, written in LESS.',
    href: github + 'Thumper',
  },
]

let community = [
  {
    date: '2017-01',
    title: 'Building the Ember Austin website',
    summary:
      'The first thing I had to figure out was how to get our events out of Meetup.',
    href: 'https://github.com/emberatx/website',
  },
  {
    date: '2016-05-19',
    title: 'Accessibility & Why It Matters',
    summary:
      'Stephanie Riera interviewed me about accessibility for Global Accessibility Awareness Day.',
    href: 'https://frontside.com/blog/2016-05-19-accessibility-why-it-matters/',
  },
  {
    date: '2015',
    title: 'Running Ember Austin',
    summary:
      'I moved to Texas and got right back into organizing Ember meetups.',
    href: '/community/#austin',
  },
  {
    date: '2015-01',
    title: 'Getting Orlando’s JavaScript community together',
    summary:
      'TJ Krusinski and I wanted a way to stay in touch between meetups. That conversation helped get Orlando Developers Slack started.',
    href: '/community/#orlando',
  },
  {
    date: '2014-07-29',
    title: 'Adding Ember Orlando to the Ember website',
    summary: 'I ran Ember Orlando. We met the third Wednesday of every month.',
    href: 'https://github.com/emberjs/website/pull/1629',
  },
  {
    date: '2014',
    title: 'Running Front End Orlando',
    summary:
      'I ran Front End Orlando and Ember Orlando back when I lived in Florida.',
    href: '/community/#orlando',
  },
  {
    date: '2012-09',
    title: 'Back at Digital Lee as a judge',
    summary: 'A few months after I entered, I got invited back to judge.',
    href: oldSite,
  },
]

let vizzlyArticles = [
  [
    '2026-05-27',
    'Inspecting visual test results with coding agents',
    'vizzly-cli-agent-context-commands',
  ],
  [
    '2026-02-05',
    'Designing a CLI for people and agents',
    'cli-json-output-llm-friendly',
  ],
  [
    '2026-01-07',
    'Visual testing in Ember.js with Playwright and Testem',
    'ember-visual-testing-sdk',
  ],
  [
    '2025-12-18',
    'Can you visually test a CLI?',
    'visual-testing-cli-tui-driver',
  ],
  [
    '2025-12-15',
    'How I deleted 8,000 lines of tests and got better coverage',
    'deleting-tests-better-coverage',
  ],
  ['2025-11-18', 'Building a Swift SDK for iOS and macOS', 'swift-sdk-launch'],
  [
    '2025-10-20',
    'How I built Honeydiff, an image diffing engine in Rust',
    'honeydiff-fast-image-diffing-foundation',
  ],
  [
    '2025-10-04',
    'Visual testing for React Native apps',
    'visual-testing-react-native-integration-guide',
  ],
]

let frontsideArticles = [
  ['2018-08', 'My JSConf US recap', '2018-08-05-jsconf-2018-recap'],
  [
    '2018-07-14',
    'What changed in WCAG 2.1?',
    '2018-07-14-what-is-new-in-wcag-2-1',
  ],
  [
    '2018-04-30',
    'Connecting a Slack channel to Gitter',
    '2018-04-30-connecting-a-slack-channel-to-gitter',
  ],
  [
    '2016-12-15',
    'Building infinite scroll in React Native',
    '2016-12-15-building-infinite-scroll-in-react-native',
  ],
  [
    '2016-05-17',
    'Global Accessibility Awareness Day',
    '2016-05-17-global-accessibility-awareness-day',
  ],
  [
    '2015-08-14',
    'An update on Ember’s X-Select',
    '2015-08-14-x-select-status-update',
  ],
]

function articles(event, baseUrl, posts) {
  return posts.map(([date, title, slug]) => ({
    date,
    title,
    href: baseUrl + slug + '/',
    event,
    type: 'writing',
  }))
}

let races = [
  ['2024-05-20', 'GP de Mayo at Eagles Canyon', 'teIwGVXbTJE'],
  ['2024-05-16', 'My first rain session in the Spec Miata', 'vi3C-smugn4'],
  ['2023-02-20', 'Racing at Circuit of the Americas', 'iK1530bYAbM'],
  ['2021-12-02', 'Driving my new Spec Miata for the first time', 'CNiYh_oju4Y'],
].map(([date, title, id]) => ({
  date,
  title,
  type: 'racing',
  event: 'Onboard video',
  href: 'https://www.youtube.com/watch?v=' + id,
}))

export let career = [
  ...work.map((item) => ({ ...item, type: 'work' })),
  ...projects.map((item) => ({ ...item, type: 'open-source' })),
  ...community.map((item) => ({ ...item, type: 'community' })),
  ...apps.filter((app) => app.date),
  {
    date: '2018-10-28',
    type: 'writing',
    title: 'Testing React components with Jest and BigTest Interactor',
    event: 'GitHub',
    href: 'https://gist.github.com/Robdel12/45a9dc3461337f66511d4cd7a03be076',
  },
  ...articles('Frontside', 'https://frontside.com/blog/', frontsideArticles),
  ...articles('Vizzly', 'https://vizzly.dev/blog/', vizzlyArticles),
  ...talks,
  ...podcasts,
  ...races,
]
