import { PriorityColorPipe } from './priority-color.pipe';

describe('PriorityColorPipe', () => {
  const pipe = new PriorityColorPipe();

  it('transforms Haute to text-red-500', () => {
    expect(pipe.transform('Haute')).toBe('text-red-500');
  });

  it('transforms Moyenne to text-yellow-500', () => {
    expect(pipe.transform('Moyenne')).toBe('text-yellow-500');
  });

  it('transforms Basse to text-green-500', () => {
    expect(pipe.transform('Basse')).toBe('text-green-500');
  });

  it('is case-insensitive and handles english synonyms', () => {
    expect(pipe.transform('high')).toBe('text-red-500');
    expect(pipe.transform('Medium')).toBe('text-yellow-500');
    expect(pipe.transform('LOW')).toBe('text-green-500');
  });

  it('returns gray for unknown', () => {
    expect(pipe.transform('')).toBe('text-gray-700');
    expect(pipe.transform(undefined as any)).toBe('text-gray-700');
  });
});
