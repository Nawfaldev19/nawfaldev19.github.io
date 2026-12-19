// Site-wide constants: links, contact and URLs. Content copy lives in src/content and src/pages.
export const SITE_URL = 'https://nawfaldev19.github.io'
export const NAME = 'Nawfal Imran'
export const JOB_TITLE = 'Senior Full Stack Developer'
export const EMAIL = 'nawfal.imran.dev0@gmail.com'
export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/nawfal-imran-886b13218/',
  github: 'https://github.com/Nawfaldev19',
  cvPdf: '/cv/Nawfal-Imran-CV.pdf',
} as const
export const OG_IMAGE = '/og.png'

/** Main navigation, shared by the prerendered pages and the playground. */
export const NAV = [
  ['/#work', 'Work'],
  ['/#experience', 'Experience'],
  ['/#about', 'About'],
  ['/cv/', 'CV'],
] as const

/** Extra links shown in the phone menu and the footer, not in the desktop bar. */
export const NAV_MORE = [
  ['/#how', 'How I work'],
  ['/playground/', 'Playground'],
] as const

/** Profile links shown after the main navigation. */
export const PROFILES = [
  [LINKS.linkedin, 'LinkedIn'],
  [LINKS.github, 'GitHub'],
] as const

export const abs = (path: string) => SITE_URL + path
