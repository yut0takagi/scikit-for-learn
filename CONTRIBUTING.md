## Contributing Guide

Thanks for your interest in contributing! This repo is a static site about scikit-learn built with Vite + React + Tailwind.

### Getting started

- Requirements: Node.js 18+ (recommended 20+)
- Install: `npm install`
- Dev server: `npm run dev`
- Build: `npm run build`

### Project layout

- App source: `project/`
- Content (articles): `project/content/articles/*.md`
- UI components: `project/components/`

### Writing articles (Markdown)

- Create a new file under `project/content/articles/<id>.md`
- Front matter (YAML): `id`, `title`, `category`, `description`, `image`, `difficulty`, `readTime`, `relatedArticles`
- Body: free text. Use the following fenced blocks to map into the UI:
  - ```when            # bullet list
  - ```advantages      # bullet list
  - ```disadvantages   # bullet list
  - ```params          # YAML array of { name, description, default? }
  - ```code-example    # Python code (highlighted)
  - ```practical-example title="..." description="..."  # Python code
  - ```tips            # bullet list
  - ```theory          # Text + math; use $$...$$ for block math and $...$ for inline

### Code style

- Keep changes focused and minimal.
- Prefer composition in React components; avoid unnecessary dependencies.
- Follow existing naming and file structure.

### Pull Requests

- Use the PR template.
- Include clear testing/verification steps.
- Link related issues and add screenshots for UI changes.

### Reporting issues

- Use the issue templates (bug/feature request).
- Include environment info and reproduction steps.

### Security

- Do not file public issues for security concerns.
- See SECURITY.md for contact details.

