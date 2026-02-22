import { Link } from 'react-router-dom'
import exercises from '../exercises/exercises.json'

export default function ExerciseList() {
  return (
    <div>
      <h1>Exercises</h1>
      <ul>
        {exercises.map((exercise) => (
          <li key={exercise.id}>
            <Link to={`/exercises/${exercise.id}`}>
              <h3>{exercise.title}</h3>
            </Link>
            <p>{exercise.description}</p>
            <p>Difficulty: {exercise.difficulty}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
