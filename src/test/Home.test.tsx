import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Home from '../pages/Home';

describe('Home Page Rendering', () => {
  it('should render the welcome message', () => {
    render(<Home />);
    expect(screen.getByText(/Welcome to AlgoUniversity/i)).toBeInTheDocument();
  });

  it('should have a link to lessons', () => {
    render(<Home />);
    expect(screen.getByRole('button', { name: /Start Lessons/i })).toBeInTheDocument();
  });
});
