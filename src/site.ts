// Site-wide constants: links, contact and URLs. Content copy lives in src/content and src/pages.
export const SITE_URL = 'https://nawfaldev19.github.io'
export const NAME = 'Nawfal Imran'
export const JOB_TITLE = 'Senior Full Stack Developer'
export const EMAIL = 'nawfal.imran.dev0@gmail.com'
export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/nawfal-imran-886b13218/',
  github: 'https://github.com/Nawfaldev19',
  cvPdf: '/cv/Nawfal-Imran-CV.pdf',
  builders: '/builders/',
} as const
export const OG_IMAGE = '/og.png'

export const abs = (path: string) => SITE_URL + path
