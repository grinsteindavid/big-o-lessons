import { useParams } from 'react-router-dom'
import { useState, useEffect, useCallback } from 'react'
import Editor from '@monaco-editor/react'
import exercises from '../exercises/exercises.json'
import { loadPyodide } from '../utils/pyodide'

export default function ExerciseDetail() {
  const { id } = useParams<{ id: string }>()
  const [pyodide, setPyodide] = useState<any>(null)
  const [code, setCode] = useState<string>('')
  const [output, setOutput] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [isCompiling, setIsCompiling] = useState<boolean>(false)
  const [showTips, setShowTips] = useState<boolean>(false)

  const exercise = exercises.find((e) => e.id === id)

  useEffect(() => {
    const initPyodide = async () => {
      try {
        const p = await loadPyodide()
        setPyodide(p)
        setIsLoading(false)
      } catch (err) {
        console.error('Failed to load Pyodide:', err)
        setIsLoading(false)
      }
    }

    if (exercise) {
      setCode(exercise.starterCode)
    }

    initPyodide()
  }, [exercise])

  const runCode = useCallback(async () => {
    if (!pyodide) return
    setIsCompiling(true)
    setOutput('Running...')

    try {
      // Create a test runner script
      const userCode = code;
      const testCasesJson = JSON.stringify(exercise?.testCases);
      const functionName = exercise?.functionName;

      // Inject the JSON safely into Pyodide
      pyodide.globals.set('test_cases_json', testCasesJson);

      const testScript = `
import sys
import io
import json

# Redirect stdout
sys.stdout = io.StringIO()

# User Code
${userCode}

# Running test cases
test_cases = json.loads(test_cases_json)
results = []
try:
    for i, tc in enumerate(test_cases):
        inputs = json.loads(tc['input'])
        expected = json.loads(tc['output'])
        # Call the user function
        actual = ${functionName}(*inputs)
        
        # Robust comparison
        if actual == expected:
            results.append(f"Test {i + 1}: Passed")
        else:
            results.append(f"Test {i + 1}: Failed (Expected {expected}, got {actual})")
except Exception as e:
    results.append(f"Runtime Error: {str(e)}")

captured_output = sys.stdout.getvalue()
print("\\n".join(results) + "\\n\\nOutput:\\n" + captured_output)
`;

      // We use runPython to get the printed output from our script
      await pyodide.runPythonAsync(testScript);
      const finalResult = pyodide.runPython("sys.stdout.getvalue()");
      setOutput(finalResult);
    } catch (err: any) {
      setOutput(`Error: ${err.message}`)
    } finally {
      setIsCompiling(false)
    }
  }, [pyodide, code, exercise])

  if (!exercise) return <div>Exercise not found.</div>

  return (
    <div className="exercise-detail">
      <div className="exercise-header">
        <h1>{exercise.title}</h1>
        <p>{exercise.description}</p>
        <p>Difficulty: {exercise.difficulty}</p>
      </div>

      <div className="tips-section" style={{ marginTop: '20px' }}>
        <button onClick={() => setShowTips(!showTips)} style={{ background: '#eee', color: '#333', border: '1px solid #ccc' }}>
          {showTips ? 'Hide Tips' : 'Show Tips'}
        </button>
        {showTips && (
          <div style={{ marginTop: '10px', padding: '15px', background: '#fff9c4', border: '1px solid #fbc02d', borderRadius: '4px' }}>
            <h4 style={{ margin: '0 0 10px 0' }}>💡 Interview Tips</h4>
            <ul style={{ margin: 0, paddingLeft: '20px' }}>
              {exercise.tips?.map((tip: string, index: number) => (
                <li key={index} style={{ marginBottom: '5px' }}>{tip}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="editor-container" style={{ border: '1px solid #ccc', marginTop: '20px' }}>
        <Editor
          height="400px"
          defaultLanguage="python"
          defaultValue={exercise.starterCode}
          value={code}
          onChange={(value) => setCode(value || '')}
          theme="vs-dark"
        />
      </div>

      <div className="controls" style={{ marginTop: '20px' }}>
        <button onClick={runCode} disabled={isLoading || isCompiling}>
          {isLoading ? 'Loading Pyodide...' : isCompiling ? 'Running...' : 'Run Code'}
        </button>
      </div>

      <div className="output-container" style={{ marginTop: '20px', padding: '10px', background: '#f8f9fa', border: '1px solid #ccc' }}>
        <h3>Output:</h3>
        <pre>{output}</pre>
      </div>
    </div>
  )
}
