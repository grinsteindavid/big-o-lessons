import { Link } from 'react-router-dom'
import lessons from '../lessons/lessons.json'

export default function LessonsList() {
  return (
    <div>
      <h1>Lessons</h1>
      <ul>
        {lessons.map((lesson) => (
          <li key={lesson.id}>
            <Link to={`/lessons/${lesson.id}`}>
              <h3>{lesson.title}</h3>
            </Link>
            <p>{lesson.description}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
