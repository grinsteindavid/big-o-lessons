import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import LessonDetail from '../pages/LessonDetail';

describe('LessonDetail Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Mock global fetch
    global.fetch = vi.fn();
  });

  it('should fetch and render markdown content for a lesson', async () => {
    const mockMarkdown = `# Test Lesson

This is a test lesson content.`;
    (global.fetch as any).mockResolvedValue({
      text: () => Promise.resolve(mockMarkdown),
    });

    render(
      <MemoryRouter initialEntries={['/lessons/intro-to-big-o']}>
        <Routes>
          <Route path="/lessons/:id" element={<LessonDetail />} />
        </Routes>
      </MemoryRouter>
    );

    // Verify it fetches the correct file
    expect(global.fetch).toHaveBeenCalledWith('/src/lessons/intro-to-big-o.md');

    // Verify markdown content is rendered
    await waitFor(() => {
      expect(screen.getByText('Test Lesson')).toBeInTheDocument();
      expect(screen.getByText('This is a test lesson content.')).toBeInTheDocument();
    });
  });

  it('should handle fetch errors gracefully', async () => {
    (global.fetch as any).mockRejectedValue(new Error('Fetch failed'));

    render(
      <MemoryRouter initialEntries={['/lessons/non-existent']}>
        <Routes>
          <Route path="/lessons/:id" element={<LessonDetail />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Error loading lesson.')).toBeInTheDocument();
    });
  });
});
