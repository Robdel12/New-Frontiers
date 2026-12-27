// Apply the saved theme before the first paint.
let dark = matchMedia('(prefers-color-scheme: dark)').matches
try {
  let theme = localStorage.getItem('theme')
  if (theme) dark = theme === 'dark'
} catch {}
document.documentElement.classList.toggle('dark', dark)
