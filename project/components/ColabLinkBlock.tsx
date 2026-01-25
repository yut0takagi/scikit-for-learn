import React from 'react'
import { ExternalLink } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'

type Props = {
  url: string
  label?: string
  note?: string
}

export function ColabLinkBlock({ url, label = 'Open in Google Colab', note = 'ブラウザ上で実行・編集できます' }: Props) {
  return (
    <Card className="border-2 border-amber-100 bg-gradient-to-br from-amber-50/50 to-amber-100/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-amber-700">
          Google Colab
        </CardTitle>
        <CardDescription>{note}</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-between gap-4">
        <div className="text-slate-600">
          チュートリアルノートブックをColabで開く
        </div>
        <Button asChild className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
          <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
            <ExternalLink className="w-4 h-4" />
            {label}
          </a>
        </Button>
      </CardContent>
    </Card>
  )
}

export default ColabLinkBlock

