import CollectionManager from './CollectionManager'
import { ICON_NAMES } from '../components/icons'
import { slugify } from '../lib/site'

const PUB = { key: 'published', label: 'Visibility', type: 'bool', hint: 'Published (visible on the website)' }

export const Services = () => (
  <CollectionManager col="services" title="Services" sub="Shown in the Services section and the hero strip." noun="service"
    defaults={{ title: '', text: '', icon: 'Layers', published: true }}
    fields={[{ key: 'title', label: 'Title', type: 'text', required: true }, { key: 'text', label: 'Description', type: 'textarea', required: true, rows: 3 }, { key: 'icon', label: 'Icon', type: 'select', options: ICON_NAMES }, PUB]}
    summary={(s) => ({ primary: s.title, secondary: s.text })} />
)

export const Projects = () => (
  <CollectionManager col="projects" title="Projects" sub="Your portfolio of work. Drafts are hidden from the public." noun="project"
    defaults={{ title: '', category: '', text: '', tech: [], link: '', image: '', published: false }}
    fields={[{ key: 'title', label: 'Project name', type: 'text', required: true }, { key: 'category', label: 'Category', type: 'text', placeholder: 'Web, Mobile, AI…', max: 40 },
      { key: 'text', label: 'Description', type: 'textarea', required: true, rows: 3 }, { key: 'tech', label: 'Technologies', type: 'tags' },
      { key: 'link', label: 'Live link', type: 'url', placeholder: 'https://…', help: 'Optional. Leave empty if the project is private.' },
      { key: 'image', label: 'Cover image', type: 'image', help: 'Large images are compressed automatically.' },
      { key: 'placeholder', label: 'Sample badge', type: 'bool', hint: 'Show a “Sample” badge (tick only for demo/sample projects)' }, PUB]}
    summary={(p) => ({ primary: p.title, secondary: [p.category, (p.tech || []).join(', ')].filter(Boolean).join(' · '), thumb: p.image })} />
)

export const Skills = () => (
  <CollectionManager col="skillGroups" title="Skills" sub="Technology stack groups." noun="skill group"
    defaults={{ name: '', items: [], published: true }}
    fields={[{ key: 'name', label: 'Group name', type: 'text', required: true }, { key: 'items', label: 'Technologies', type: 'tags', required: true }, PUB]}
    summary={(g) => ({ primary: g.name, secondary: (g.items || []).join(', ') })} />
)

export const Testimonials = () => (
  <CollectionManager col="testimonials" title="Testimonials" sub="Only add real feedback from real clients, with their permission." noun="testimonial"
    defaults={{ name: '', role: '', company: '', text: '', published: false }}
    fields={[{ key: 'name', label: 'Client name', type: 'text', required: true }, { key: 'role', label: 'Role', type: 'text' }, { key: 'company', label: 'Company', type: 'text' },
      { key: 'text', label: 'Testimonial', type: 'textarea', required: true }, PUB]}
    summary={(t) => ({ primary: t.name, secondary: t.text })} />
)

export const Posts = () => (
  <CollectionManager col="posts" title="Blog posts" sub="Write articles in simple Markdown." noun="post" orderable={false}
    sortBy={(a, b) => (b.createdAt || 0) - (a.createdAt || 0)}
    defaults={{ title: '', slug: '', excerpt: '', cover: '', content: '', published: false }}
    beforeSave={(d, items) => {
      let slug = slugify(d.slug || d.title) || 'post'
      const taken = new Set(items.filter((i) => i.id !== d.id).map((i) => i.slug))
      let n = 2, base = slug; while (taken.has(slug)) slug = `${base}-${n++}`
      return { ...d, slug, ...(d.published && !d.publishedAt ? { publishedAt: Date.now() } : {}) }
    }}
    fields={[{ key: 'title', label: 'Title', type: 'text', required: true }, { key: 'slug', label: 'URL slug', type: 'text', help: 'Leave empty to generate from the title.' },
      { key: 'excerpt', label: 'Short summary', type: 'textarea', rows: 2, required: true }, { key: 'cover', label: 'Cover image', type: 'image' },
      { key: 'content', label: 'Content (Markdown)', type: 'markdown', required: true, help: '## Heading · **bold** · *italic* · [link](https://…) · - list item' }, PUB]}
    summary={(p) => ({ primary: p.title, secondary: `/blog/${p.slug || ''}`, thumb: p.cover })} />
)
