import { ErrorRepository } from '../ErrorRepository.js';

test('returns correct error message', () => {
  const repo = new ErrorRepository();

  expect(repo.translate(404)).toBe('Not Found');
  expect(repo.translate(500)).toBe('Internal Server Error');
  expect(repo.translate(403)).toBe('Forbidden');
});

test('returns Unknown error for missing code', () => {
  const repo = new ErrorRepository();

  expect(repo.translate(999)).toBe('Unknown error');
});