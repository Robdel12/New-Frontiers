import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

let analytics = 'https://counterscale.robertdeluca19.workers.dev'

export let headers = {
  'Content-Security-Policy': [
    "default-src 'none'",
    "base-uri 'none'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'none'",
    "script-src 'self' " + analytics + '/tracker.js',
    "style-src 'self'",
    // Shiki uses style attributes for syntax highlighting.
    "style-src-attr 'unsafe-inline'",
    "font-src 'self'",
    "img-src 'self' https://cdn-images-1.medium.com",
    "media-src 'self' https://i.imgur.com",
    'frame-src https://www.youtube-nocookie.com https://codepen.io',
    "connect-src 'self' " + analytics,
  ].join('; '),
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy':
    'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
}

let publicFiles = [
  /^(?:rd\.svg|robots\.txt|main\.css|assets\/(?:main\.css|theme\.js))$/,
  /^assets\/images\/(?:[\w-]+\/)*[\w.-]+\.(?:png|jpe?g|webp|gif|avif)$/,
]
let builtFiles = [
  ...publicFiles,
  /^(?:[\w-]+\/)*index\.html$/,
  /^(?:404\.html|rss\.xml|sitemap-(?:index|\d+)\.xml|_redirects)$/,
  /^_astro\/[\w.-]+\.(?:css|js|woff2|png|jpe?g|webp|avif)$/,
]

// Fail the build without writing a suspected credential to the logs.
let sensitive =
  /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----|\b(?:github_pat_|gh[pousr]_|sk_live_|sk-proj-|xox[baprs]-)[\w-]{16,}|\b(?:AKIA|ASIA)[A-Z0-9]{16}\b|(?:file:\/\/|\/Users\/|\/home\/)[\w.-]+\//

export async function checkFiles(root, patterns = builtFiles) {
  for (let file of await readdir(root, {
    recursive: true,
    withFileTypes: true,
  })) {
    let path = join(file.parentPath, file.name)
    let name = relative(root, path).split(sep).join('/')
    if (file.name.startsWith('.') || file.isSymbolicLink()) {
      throw new Error('Unexpected hidden file or link in site output: ' + name)
    }
    if (file.isDirectory()) continue
    if (!file.isFile() || !patterns.some((pattern) => pattern.test(name))) {
      throw new Error('Unexpected file in site output: ' + name)
    }
    if (sensitive.test(await readFile(path, 'latin1'))) {
      throw new Error('Possible private key, token or local path in ' + name)
    }
  }
}

export let siteSecurity = {
  name: 'site-security',
  hooks: {
    'astro:build:start': () =>
      checkFiles(
        fileURLToPath(new URL('../public/', import.meta.url)),
        publicFiles
      ),
    'astro:build:done': async ({ dir }) => {
      await checkFiles(fileURLToPath(dir))
      let rules = Object.entries(headers).map(
        ([name, value]) => '  ' + name + ': ' + value
      )
      await writeFile(new URL('_headers', dir), ['/*', ...rules, ''].join('\n'))
    },
  },
}
