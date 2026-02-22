import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'

export default function LessonDetail() {
  const { id } = useParams<{ id: string }>()
  const [content, setContent] = useState<string>('')

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        // Since we're using Vite, we can import raw markdown or fetch it from a URL.
        // For simplicity, we'll try to fetch it from the public/lessons folder if we move it there.
        // Or we can import all and find by ID.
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
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  )
}
