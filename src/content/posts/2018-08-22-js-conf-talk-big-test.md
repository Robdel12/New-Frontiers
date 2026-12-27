---
title: 'JSConf 2018: Testing Big in JavaScript'
date: 2018-08-22
excerpt: 'I took BigTest to JSConf US to show how we ran fast, reliable tests against a whole JavaScript app in the browser.'
---

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/243TCc5qP-g" title="Robert DeLuca presents Testing Big in JavaScript at JSConf US 2018" frameborder="0" allowfullscreen></iframe>

[Watch on YouTube](https://www.youtube.com/watch?v=243TCc5qP-g) · [Slides](https://speakerdeck.com/robdel12/testing-big-in-javascript) · [Conference program](https://2018.jsconf.us/speakers/robert-deluca/)

I kept hearing that browser tests were slow and flaky. Meanwhile, we were running entire apps in the browser at Frontside and getting fast, consistent results. I gave this talk at JSConf US in Carlsbad to show how we did it with BigTest.

One of the fun parts was figuring out how to write a test once and run it against different implementations of the same app. You can see that in [the React and Ember examples](https://github.com/bigtestjs/examples/pull/5).
