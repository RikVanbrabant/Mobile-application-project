const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:8081',
    viewportWidth: 390,
    viewportHeight: 844,
    defaultCommandTimeout: 10000,
    setupNodeEvents() {},
  },
});