const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
    defaultCommandTimeout: 10000,   // waktu tunggu default untuk cy.get, cy.contains, dll
    pageLoadTimeout: 60000,         // waktu tunggu untuk cy.visit()
    requestTimeout: 10000,          // waktu tunggu untuk cy.request() dan cy.intercept()
    responseTimeout: 20000,         // waktu tunggu untuk menunggu response
    viewportWidth: 1366,
    viewportHeight: 768
  },
});
