export default function Home() {
  return (
    <div>
      <h1>Welcome to AlgoUniversity</h1>
      <p>Master Big O notation and Python to ace your technical interviews.</p>
      <div className="cta">
        <button onClick={() => window.location.href = '/lessons'}>Start Lessons</button>
        <button onClick={() => window.location.href = '/exercises'}>Practice Exercises</button>
      </div>
    </div>
  )
}
