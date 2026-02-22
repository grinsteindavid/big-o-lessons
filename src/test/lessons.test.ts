import { describe, it, expect } from 'vitest';
import lessons from '../lessons/lessons.json';
import fs from 'fs';
import path from 'path';

describe('Lesson Data & File Integrity', () => {
  it('should have an associated markdown file for each lesson ID', () => {
    lessons.forEach(lesson => {
      const filePath = path.join(__dirname, `../lessons/${lesson.id}.md`);
      expect(fs.existsSync(filePath)).toBe(true);
    });
  });

  it('should have a title and description for each lesson', () => {
    lessons.forEach(lesson => {
      expect(lesson.title).toBeTypeOf('string');
      expect(lesson.description).toBeTypeOf('string');
    });
  });
});
