let deck = 'https://speakerdeck.com/robdel12/'
export let jsConfPost = '/2018/08/22/js-conf-talk-big-test/'

export let austin = {
  ember: deck + 'getting-started-with-ember-cli-deprecation-workflow',
  react: deck + 'crossing-platforms-with-javascript-and-react',
  voiceOver: deck + 'testing-your-app-with-voiceover',
  bigTest: deck + 'testing-big-in-javascript-bleeding-edge-web',
  percy: 'https://www.edgeatx.org/slides/2019/03-mar/',
}

export let talks = [
  {
    date: '2019-03',
    title: 'Visual Regression Testing with Percy.io',
    event: 'Bleeding Edge Web · Austin',
    summary:
      'Your tests pass, but your checkout button is halfway off the screen. I showed how we caught those bugs at Percy.',
    href: austin.percy,
    action: 'Meetup program',
  },
  {
    date: '2018-09',
    title: 'Testing Big in JavaScript',
    event: 'Bleeding Edge Web · Austin',
    summary:
      'I brought my JSConf talk home to Austin. We got into what makes browser tests flaky and how BigTest waits for the app to be ready.',
    href: austin.bigTest,
    links: {
      'Meetup program': 'https://www.edgeatx.org/slides/2018/09-sep/',
    },
  },
  {
    date: '2018-08-31',
    title: 'Testing Big with BigTest in React',
    event: 'Byteconf React · Online',
    summary:
      'I gave this one on Twitch. I used BigTest to click around a React app the same way you would.',
    href: 'https://confpad.io/conferences/byteconf-react-2018',
    action: 'Conference lineup',
    links: {
      'React and Ember examples':
        'https://github.com/bigtestjs/examples/pull/5',
      'Behind Byteconf': 'https://frontside.com/podcast/ed9cb02b/',
    },
  },
  {
    date: '2018-08-21',
    title: 'Testing Big in JavaScript',
    event: 'JSConf US · Carlsbad, CA',
    summary:
      'I kept hearing that browser tests were slow. At JSConf I showed how we tested entire apps in the browser with BigTest.',
    href: jsConfPost,
    action: 'Watch the talk',
    links: {
      Slides: deck + 'testing-big-in-javascript',
      'My recap': 'https://frontside.com/blog/2018-08-05-jsconf-2018-recap/',
    },
  },
  {
    date: '2018-05',
    title: 'Testing your app with VoiceOver',
    event: 'Bleeding Edge Web · Austin',
    summary:
      'I showed how to get around a web app with VoiceOver, the screen reader built into your Mac.',
    href: austin.voiceOver,
    links: {
      'Watch a VoiceOver demo': 'https://www.youtube.com/watch?v=NKTdNv8JpuM',
    },
  },
  {
    date: '2017-02',
    title: 'Crossing platforms with JavaScript & React',
    event: 'ReactJS Austin',
    summary:
      'I built the same photo app in React and React Native to see how much code I could actually share.',
    href: austin.react,
    links: {
      'Web app': 'https://github.com/Robdel12/instaclone-web',
      'Native app': 'https://github.com/Robdel12/instaclone-native',
    },
  },
  {
    date: '2015-11-14',
    title: 'Accessibility Debt',
    event: 'Nodevember · Nashville',
    summary:
      'Where do you start when you’ve got years of accessibility bugs? I started with keyboard focus and a link to skip the navigation.',
    href: 'https://github.com/Robdel12/a11y-debt/tree/master/app/templates/slides',
    action: 'Slide source',
    links: {
      'Conference lineup': 'https://transloadit.com/blog/2015/09/nodevember/',
    },
  },
  {
    date: '2015-08',
    title: 'Getting started with ember-cli-deprecation-workflow',
    event: 'Ember.js Austin',
    summary:
      'Upgrading Ember often meant a console full of warnings. I showed how to work through them a few at a time.',
    href: austin.ember,
  },
  {
    date: '2013-06-22',
    title: 'Thumper',
    event: 'Front End Design Conference',
    summary:
      'I built a few client sites with my own LESS grid. This was my chance to show how it worked.',
    href: deck + 'thumper',
    links: {
      Code: 'https://github.com/Robdel12/Thumper',
    },
  },
].map(({ action = 'Slides', ...talk }) => ({
  ...talk,
  type: 'talks',
  links: { [action]: talk.href, ...talk.links },
}))

function frontside(date, id, number, title) {
  return {
    date,
    title,
    event: `The Frontside Podcast #${number} · Co-host`,
    href: `https://frontside.com/podcast/${id}/`,
  }
}

export let podcasts = [
  frontside(
    '2018-10-11',
    '867fd117',
    112,
    'Language Formation with Amanda Hickman and Amberley Romo'
  ),
  frontside(
    '2018-09-20',
    '1655a1ef',
    111,
    'Accessibility in Single Page Applications'
  ),
  frontside(
    '2018-08-09',
    'ed9cb02b',
    108,
    'Running a free conference on Twitch with Kristian Freeman'
  ),
  frontside('2018-07-05', 'e5d9369c', 105, 'Automating GitHub with Probot'),
  frontside(
    '2018-06-14',
    'f938c562',
    103,
    'React Components with Michael Jackson'
  ),
  frontside('2018-05-31', 'fcd2775b', 102, 'FOLIO with Harry Kaplanian'),
  frontside(
    '2018-05-24',
    'cf1ff690',
    101,
    'Fullstack, backend, frontend. What’s the difference?'
  ),
  frontside(
    '2017-03-23',
    '63',
    63,
    'Growing New Developers with Saron Yitbarek'
  ),
  frontside('2017-03-16', '62', 62, 'UI for U and I'),
  frontside('2017-03-09', '61', 61, 'Accessibility with Marcy Sutton'),
  frontside('2017-03-03', '60', 60, 'Ember and FastBoot with Jonathan Jackson'),
  frontside('2017-02-23', '59', 59, 'Build Useless Stuff'),
  frontside('2017-01-26', '55', 55, 'Redux and Ember with Toran Billups'),
  frontside(
    '2016-11-09',
    '46',
    46,
    'What’s in store for Ember? with Yehuda Katz'
  ),
  frontside('2016-11-03', '45', 45, 'The New Theory of Teams with Sarah Mei'),
  {
    date: '2016-07-05',
    title: 'Accessibility for the web with the Ember community',
    event: 'Modern Web · Guest',
    href: 'https://www.devshows.dev/podcasts/modern-web/s02e07-accessibility-for-the-web-meet-these-dedicated-emberjs-community-members',
  },
].map((episode) => ({ ...episode, type: 'podcasts' }))
