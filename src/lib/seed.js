import { SITE, FOUNDER, SERVICES, PROJECTS, SKILLS } from '../data'

export const DEFAULT_SITE = {
  email: SITE.email, phone: SITE.phone, whatsapp: SITE.whatsapp, location: SITE.location, socials: SITE.socials,
}
export const DEFAULT_CONTENT = {
  heroBadge: 'Innovate. Develop. Grow.',
  heroTitle1: 'Engineering the Future of',
  heroTitle2: 'Your Business',
  heroText: 'Websites, mobile apps, custom software and AI solutions, crafted to help your business grow with confidence.',
  founderName: FOUNDER.name,
  founderRole: FOUNDER.role,
  founderPhoto: '/founder.jpg',
  founderBio: FOUNDER.bio,
  aboutHeading: 'Technology shaped by creativity',
  aboutExtra: 'AUHS Dynamics is a modern software house focused on quality engineering and clear communication, from first idea to launch and beyond.',
  seoTitle: 'AUHS Dynamics | Engineering the Future',
  seoDescription: 'AUHS Dynamics builds websites, mobile apps, custom software and AI solutions. Engineering the Future.',
}

// Writes starter content. Sample projects are created as DRAFTS in Firebase so
// nothing fake goes public by accident (in demo mode they are visible).
export async function seedAll(store, { demo = false } = {}) {
  await store.save('settings', 'site', DEFAULT_SITE)
  await store.save('settings', 'content', DEFAULT_CONTENT)
  for (const [i, s] of SERVICES.entries()) await store.save('services', null, { ...s, order: i + 1, published: true })
  for (const [i, p] of PROJECTS.entries()) await store.save('projects', null, { ...p, order: i + 1, published: demo, image: '' })
  for (const [i, [name, items]] of Object.entries(SKILLS).entries()) await store.save('skillGroups', null, { name, items, order: i + 1, published: true })
  if (demo) {
    await store.save('posts', null, {
      title: 'Welcome to AUHS Dynamics', slug: 'welcome-to-auhs-dynamics', published: true, publishedAt: Date.now(), cover: '',
      excerpt: 'A sample post. Edit or delete it from the admin panel.',
      content: '## Hello\n\nThis is a **sample post** written in the admin panel. You can use headings, lists and [links](https://example.com).\n\n- Fast websites\n- Mobile apps\n- AI solutions',
    })
  }
}
