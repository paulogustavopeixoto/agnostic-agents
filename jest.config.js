// One jest project per package, plus the cross-package tests in tests/.
module.exports = {
  projects: [
    '<rootDir>/packages/*',
    '<rootDir>/labs',
    { displayName: 'integration', rootDir: __dirname, testMatch: ['<rootDir>/tests/**/*.test.js'] },
  ],
};
