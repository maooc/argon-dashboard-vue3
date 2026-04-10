import React from 'react'
import { Card } from 'antd'

interface QuoteCardProps {
  children?: React.ReactNode
}

const QuoteCard: React.FC<QuoteCardProps> = ({ children }) => {
  return (
    <Card className="border-white bg-gray-50">
      <blockquote className="border-l-4 border-indigo-500 pl-4 italic text-muted">
        {children}
        <footer className="mt-2 text-sm text-gray-500">
          <cite title="Source Title">Someone famous</cite>
        </footer>
      </blockquote>
    </Card>
  )
}

export default QuoteCard
