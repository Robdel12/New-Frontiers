import rss from '@astrojs/rss'
import { getPosts } from '../data/posts.js'

export async function GET(context) {
  let posts = await getPosts()
  return rss({
    title: 'Robert DeLuca Blog',
    description:
      'Robert DeLuca on software development, accessibility, visual testing, and racing.',
    site: context.site,
    items: posts.map(({ title, post, summary, href }) => ({
      title,
      pubDate: post.data.date,
      description: summary,
      link: href,
    })),
  })
}
