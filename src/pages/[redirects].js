import { getPosts } from '../data/posts.js'
export function getStaticPaths() {
  return [{ params: { redirects: '_redirects' } }]
}

export async function GET() {
  let posts = await getPosts()
  return new Response(
    posts
      .map(({ href }) => href.slice(0, -1) + '.html ' + href + ' 301')
      .join('\n')
  )
}
