import { describe, it, expect } from 'vitest';
import exercises from '../exercises/exercises.json';

describe('Exercise Data Integrity', () => {
  it('should have a "sum-of-two" exercise with correct properties', () => {
    const sumOfTwo = exercises.find(e => e.id === 'sum-of-two');
    
    expect(sumOfTwo).toBeDefined();
    expect(sumOfTwo?.functionName).toBe('sum_of_two');
    expect(sumOfTwo?.testCases.length).toBeGreaterThan(0);
    
    // Verify first test case structure
    const firstCase = sumOfTwo?.testCases[0];
    expect(firstCase).toHaveProperty('input');
    expect(firstCase).toHaveProperty('output');
  });

  it('should have unique IDs for all exercises', () => {
    const ids = exercises.map(e => e.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });
});
