/** @type {import('jest').Config} */
const config = {
  verbose: true,
  testEnvironment: 'jsdom',

  moduleNameMapper: {
    '^lib/(.*)$': '<rootDir>/src/js/lib/$1.js',
  },
};

export default config;
