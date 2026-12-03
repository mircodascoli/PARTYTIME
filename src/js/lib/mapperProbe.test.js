// eslint-disable-next-line import/no-unresolved
import { sum } from 'lib/mapperProbe';

describe('Jest moduleNameMapper', () => {
  test('should resolve the lib alias correctly', () => {
    expect(sum(2, 3)).toBe(5);
  });
});
