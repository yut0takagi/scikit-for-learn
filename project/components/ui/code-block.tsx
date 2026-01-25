import React, { useMemo } from 'react'
import hljs from 'highlight.js/lib/core'
import python from 'highlight.js/lib/languages/python'
import { cn } from './utils'

hljs.registerLanguage('python', python)

type CodeBlockProps = {
  code: string
  language?: 'python'
  className?: string
}

export function CodeBlock({ code, language = 'python', className }: CodeBlockProps) {
  const html = useMemo(() => {
    try {
      return hljs.highlight(code, { language }).value
    } catch {
      return code.replace(/&/g, '&amp;').replace(/</g, '&lt;')
    }
  }, [code, language])

  return (
    <pre className={cn('rounded-lg overflow-x-auto bg-[#0b1020] p-6', className)}>
      <code className={cn('hljs language-' + language)} dangerouslySetInnerHTML={{ __html: html }} />
    </pre>
  )
}

export default CodeBlock

