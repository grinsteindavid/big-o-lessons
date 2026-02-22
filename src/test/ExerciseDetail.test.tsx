import { render, screen, waitFor, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ExerciseDetail from '../pages/ExerciseDetail';
import * as pyodideUtils from '../utils/pyodide';

// Mock Monaco Editor as it's environment-heavy and external
vi.mock('@monaco-editor/react', () => ({
  default: ({ value, onChange, defaultValue }: any) => (
    <textarea
      data-testid="monaco-mock"
      defaultValue={defaultValue || value}
      onChange={(e) => onChange(e.target.value)}
    />
  ),
}));

// Mock Pyodide utility
vi.mock('../utils/pyodide', () => ({
  loadPyodide: vi.fn(),
}));

describe('ExerciseDetail Component', () => {
  const mockPyodide = {
    runPythonAsync: vi.fn(),
    runPython: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    // Default mock implementation with a slight delay
    (pyodideUtils.loadPyodide as any).mockImplementation(() => 
      new Promise(resolve => setTimeout(() => resolve(mockPyodide), 50))
    );
    mockPyodide.runPythonAsync.mockImplementation(() => 
      new Promise(resolve => setTimeout(resolve, 50))
    );
  });

  it('should show loading state and then initialize Pyodide', async () => {
    render(
      <MemoryRouter initialEntries={['/exercises/sum-of-two']}>
        <Routes>
          <Route path="/exercises/:id" element={<ExerciseDetail />} />
        </Routes>
      </MemoryRouter>
    );

    // Initial state: Loading (should be visible due to delay)
    expect(screen.getByText(/Loading Pyodide\.\.\./i)).toBeInTheDocument();

    // Verify loading of Pyodide
    await waitFor(() => {
      expect(pyodideUtils.loadPyodide).toHaveBeenCalled();
      expect(screen.getByText(/Run Code/i)).toBeInTheDocument();
    }, { timeout: 2000 });
  });

  it('should correctly call Pyodide runPythonAsync and update output when "Run Code" is clicked', async () => {
    mockPyodide.runPython.mockReturnValue(`Test 1: Passed

Output:
Capturing output...`);

    render(
      <MemoryRouter initialEntries={['/exercises/sum-of-two']}>
        <Routes>
          <Route path="/exercises/:id" element={<ExerciseDetail />} />
        </Routes>
      </MemoryRouter>
    );

    // Wait for it to load
    await waitFor(() => screen.getByText(/Run Code/i));

    const runButton = screen.getByText(/Run Code/i);
    
    await act(async () => {
      fireEvent.click(runButton);
    });

    // Initial state of output during run
    expect(screen.getAllByText(/Running\.\.\./i).length).toBeGreaterThan(0);

    // Final result
    await waitFor(() => {
      expect(mockPyodide.runPythonAsync).toHaveBeenCalled();
      expect(mockPyodide.runPython).toHaveBeenCalledWith('sys.stdout.getvalue()');
      expect(screen.getByText(/Test 1: Passed/i)).toBeInTheDocument();
      expect(screen.getByText(/Capturing output\.\.\./i)).toBeInTheDocument();
    }, { timeout: 2000 });
  });

  it('should handle runtime errors in Pyodide gracefully', async () => {
    mockPyodide.runPythonAsync.mockImplementation(() => 
      new Promise((_, reject) => setTimeout(() => reject(new Error('Syntax Error')), 50))
    );

    render(
      <MemoryRouter initialEntries={['/exercises/sum-of-two']}>
        <Routes>
          <Route path="/exercises/:id" element={<ExerciseDetail />} />
        </Routes>
      </MemoryRouter>
    );

    // Wait for it to load
    await waitFor(() => screen.getByText(/Run Code/i));

    await act(async () => {
      fireEvent.click(screen.getByText(/Run Code/i));
    });

    await waitFor(() => {
      expect(screen.getByText(/Error: Syntax Error/i)).toBeInTheDocument();
    });
  });
});
