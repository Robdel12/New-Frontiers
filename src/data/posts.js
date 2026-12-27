import { getCollection } from 'astro:content'

// The live site builds in UTC. A local midnight can change the public URL.
export async function getPosts() {
  let posts = await getCollection('posts', ({ data }) => !data.draft)
  return posts
    .map((post) => {
      let date = post.data.date.toISOString().slice(0, 10)
      let slug = post.id.replace(/^\d{4}-\d{2}-\d{2}-/, '')
      return {
        post,
        type: 'writing',
        date,
        href: '/' + date.replaceAll('-', '/') + '/' + slug + '/',
        title: post.data.title,
        summary: (post.data.excerpt || post.body.split('\n\n')[0]).trim(),
      }
    })
    .sort(newestFirst)
}

export function newestFirst(a, b) {
  return b.date.localeCompare(a.date)
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: date.length > 4 ? 'short' : undefined,
    day: date.length > 7 ? 'numeric' : undefined,
  })
}
