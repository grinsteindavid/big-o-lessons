import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import LessonsList from './pages/LessonsList'
import ExerciseList from './pages/ExerciseList'
import LessonDetail from './pages/LessonDetail'
import ExerciseDetail from './pages/ExerciseDetail'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="lessons" element={<LessonsList />} />
          <Route path="lessons/:id" element={<LessonDetail />} />
          <Route path="exercises" element={<ExerciseList />} />
          <Route path="exercises/:id" element={<ExerciseDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
