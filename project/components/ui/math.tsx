import React, { useMemo } from 'react'
import katex, { type KatexOptions } from 'katex'
import { cn } from './utils'

type MathProps = {
  expression: string
  inline?: boolean
  className?: string
  options?: KatexOptions
  onError?: (error: unknown) => void
}

// Renders TeX/LaTeX using KaTeX. Defaults to display (block) mode.
export function Math({ expression, inline, className, options, onError }: MathProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(expression, {
        throwOnError: false,
        displayMode: !inline,
        output: 'htmlAndMathml',
        strict: 'warn',
        ...(options ?? {}),
      })
    } catch (err) {
      onError?.(err)
      // Fallback: show raw expression if render fails
      return `<code>${escapeHtml(expression)}</code>`
    }
  }, [expression, inline, options, onError])

  return (
    <span
      className={cn(!inline && 'block my-3 overflow-x-auto', className)}
      // KaTeX output is sanitized/structured HTML; we allow it here.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

function escapeHtml(s: string) {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

export default Math

