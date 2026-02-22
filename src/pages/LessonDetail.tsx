import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

export default function LessonDetail() {
  const { id } = useParams<{ id: string }>()
  const [content, setContent] = useState<string>('')

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const res = await fetch(`/src/lessons/${id}.md`);
        const text = await res.text();
        setContent(text);
      } catch (error) {
        console.error('Error fetching lesson:', error)
        setContent('Error loading lesson.')
      }
    }

    if (id) {
      fetchLesson()
    }
  }, [id])

  return (
    <div className="lesson-detail">
      <ReactMarkdown
        components={{
          code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || '')
            return !inline && match ? (
              <div className="code-block-container" style={{ margin: '20px 0', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <div className="code-header" style={{ background: '#333', color: '#fff', padding: '5px 15px', fontSize: '12px', display: 'flex', justifyContent: 'space-between' }}>
                  <span>{match[1].toUpperCase()}</span>
                  <span>Python Big O Guide</span>
                </div>
                <SyntaxHighlighter
                  {...props}
                  children={String(children).replace(/\n$/, '')}
                  style={atomDark}
                  language={match[1]}
                  PreTag="div"
                  customStyle={{ margin: 0, padding: '20px', fontSize: '14px', lineHeight: '1.5' }}
                />
              </div>
            ) : (
              <code className={className} {...props}>
                {children}
              </code>
            )
          }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
