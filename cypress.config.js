const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    viewportWidth: 1111,
    viewportHeight: 833,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    retries:{
      runMode: 2
    }
  },
});
