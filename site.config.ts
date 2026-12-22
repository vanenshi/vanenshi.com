/** Facts about the site that do not change with the language. */
export const siteConfig = {
  name: 'Amir Shekari',
  nickname: 'Vanenshi',
  url: 'https://vanenshi.com',
  email: 'vanenshi@gmail.com',
  twitter: '@vanenshi',
  /** Cut out, so that `Avatar` can put a colour behind it that the surface does not have. */
  avatar: '/static/images/amir-shekari-avatar.webp',
  /** The same picture on orange, for search engines. */
  photo: '/static/images/amir-shekari-avatar.jpg',
  repoEditUrl: 'https://github.com/vanenshi/vanenshi.com/edit/main/data/',
  profiles: {
    linkedin: 'https://linkedin.com/in/vanenshi',
    github: 'https://github.com/vanenshi',
    x: 'https://twitter.com/vanenshi',
    resume: '/static/docs/amir_shekari_resume.pdf',
  },
} as const;
