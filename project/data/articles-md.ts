import YAML from 'yaml'
import type { Article } from './articles'

type Fence = {
  lang: string
  attrs: Record<string, string>
  body: string
}

function parseFences(md: string): Fence[] {
  const fences: Fence[] = []
  // Support hyphenated fence names like `code-example`, `practical-example`
  const fenceRe = /```([A-Za-z0-9_-]+)([^\n]*)\n([\s\S]*?)```/g
  let m: RegExpExecArray | null
  while ((m = fenceRe.exec(md)) !== null) {
    const [, lang, rawAttrs, body] = m
    fences.push({ lang, attrs: parseAttrs(rawAttrs), body: body.trim() })
  }
  return fences
}

function parseAttrs(s: string): Record<string, string> {
  const out: Record<string, string> = {}
  const attrRe = /(\w+)=("([^"]*)"|'([^']*)')/g
  let m: RegExpExecArray | null
  while ((m = attrRe.exec(s)) !== null) {
    const key = m[1]
    const val = m[3] ?? m[4] ?? ''
    out[key] = val
  }
  return out
}

function parseList(body: string): string[] {
  return body
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.startsWith('- '))
    .map((l) => l.replace(/^-[\s]*/, ''))
}

function parseParams(body: string): Article['parameters'] {
  try {
    const data = YAML.parse(body)
    if (Array.isArray(data)) {
      return data.map((p) => ({
        name: String(p.name ?? ''),
        description: String(p.description ?? ''),
        default: p.default != null ? String(p.default) : undefined,
      }))
    }
  } catch {
    // ignore
  }
  return []
}

function stripFences(md: string): string {
  return md.replace(/```[\s\S]*?```/g, '').trim()
}

function parseFrontMatter(raw: string): { data: any; content: string } {
  // Minimal front-matter parser for '---\n...\n---' at start of file
  const fm = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/
  const m = fm.exec(raw)
  if (m) {
    const data = YAML.parse(m[1] || '') ?? {}
    const content = m[2] || ''
    return { data, content }
  }
  return { data: {}, content: raw }
}

function buildArticleFromMd(id: string, raw: string): Article {
  const { data, content } = parseFrontMatter(raw)
  const fences = parseFences(content)
  const getFence = (lang: string) => fences.find((f) => f.lang === lang)

  const overview = stripFences(content)
  const when = getFence('when')?.body ?? ''
  const advantages = getFence('advantages')?.body ?? ''
  const disadvantages = getFence('disadvantages')?.body ?? ''
  const theory = getFence('theory')?.body ?? ''
  const paramsFence = getFence('params')?.body ?? ''
  const codeExample = getFence('code-example')?.body ?? ''
  const practical = getFence('practical-example')
  const tips = getFence('tips')?.body ?? ''

  const article: Article = {
    id: String(data.id ?? id),
    title: String(data.title ?? ''),
    category: (data.category ?? 'classification') as Article['category'],
    description: String(data.description ?? ''),
    icon: String(data.icon ?? ''),
    image: String(data.image ?? ''),
    difficulty: (data.difficulty ?? '初級') as Article['difficulty'],
    readTime: String(data.readTime ?? ''),
    overview,
    theory: theory || undefined,
    whenToUse: parseList(when),
    advantages: parseList(advantages),
    disadvantages: parseList(disadvantages),
    parameters: parseParams(paramsFence),
    codeExample,
    practicalExample: {
      title: practical?.attrs?.title ?? '実践例',
      description: practical?.attrs?.description ?? '',
      code: practical?.body ?? '',
    },
    tips: parseList(tips),
    relatedArticles: Array.isArray(data.relatedArticles)
      ? data.relatedArticles.map((x: unknown) => String(x))
      : [],
  }
  return article
}

// Eagerly import all markdown files as raw strings at build time
const modules = import.meta.glob('../content/articles/*.md', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>

const mdArticles: Article[] = Object.entries(modules).map(([path, raw]) => {
  const id = path.split('/').pop()!.replace(/\.md$/, '')
  return buildArticleFromMd(id, raw)
})

export const algorithmArticles: Article[] = mdArticles
