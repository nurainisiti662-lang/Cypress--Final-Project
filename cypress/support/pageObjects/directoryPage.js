class directoryPage {

    directoryMenu   = 'a[href="/web/index.php/directory/viewDirectory"]';
    searchButton    = 'button[type="submit"]';
    resetButton     = 'button[type="reset"]'

    //Navigate to directory page
    visitDirectory() {
      cy.get(this.directoryMenu).click();
    }

    //Input Employee Name
    employeeNameInput() {
      return cy.get('input[placeholder="Type for hints..."]');
    }

    //Click Search Button
    clickSearch() {
      cy.get(this.searchButton).click();
    }

    //Click Reset Button
    clickReset() {
      cy.get(this.resetButton).click();
    }

    //Dropdown filter by Job Title
    jobTitleDropdown() {
      return cy.get('.oxd-select-text-input').eq(0);
    }

    filterByJobTitle(title) {
     this.jobTitleDropdown().click();
     cy.get('.oxd-select-dropdown')
      .should('be.visible')
      .within(() => {
        cy.wait(1000);
        cy.contains('.oxd-select-option',title).click();
      });
    }

    //Drpdown filter by location
    locationDropdown() {
      return cy.get('.oxd-select-text-input').eq(1);
    }
    filterByLocation(location) {
      this.locationDropdown().click();
      cy.get('.oxd-select-dropdown')
        .should('be.visible')
        .within(() => {
        cy.wait(1000);
        cy.contains('.oxd-select-option',location).click();
      });
    }

    getNoRecordMessage() {
      return cy.get('.oxd-text--span').contains('No Records Found');
    }

    getSearchResult() {
      return cy.get('.oxd-table-card');
  }

    searchInvalidEmployee() {
      this.employeeNameInput().type('NamaTidakAda');
      cy.get(this.searchButton).click();
  }

    //Verify Directory menu will be displayed
    assertionDirectoryMenu() {
        cy.url().should('include', '/dashboard');
        cy.get(this.directoryMenu).should('be.visible');
    }

    //Verify success navigate directory page
    assertionDirectoryPage() {
        cy.url().should('include', '/directory');
        cy.get('h6').should('contain', 'Directory');
    }

    //Verify success search employee by name
    assertionEmployeeFound(name) {
        cy.get('input[placeholder="Type for hints..."]').type(name);
    }
    //Verify success search employee by job title
    assertionEmployeeFoundByJob(title) {
        cy.get('.oxd-select-text-input')
        .eq(0)
        .should('contain.text',title);
    }
    assertioncardFoundByJob(title) {
        cy.get('.oxd-grid-item .oxd-text.oxd-text--p')
        .should('contain.text', title);
    }

    //Verify success search employee by location
    assertionEmployeeFoundByLocation(location) {
      cy.get('.oxd-select-text-input')
        .eq(1)
        .should('contain.text', location);
    }

    assertioncardFoundByLocation(location) {
      cy.get('.orangehrm-directory-card-body')
        .should('contain.text', location)
    }

    assertionAfterReset(){
        cy.get('h6').should('contain', 'Directory');
    }

    assertionNoRecordsFound(){
      this.getNoRecordMessage().should('be.visible');
    }

    assertionEmployeeNotFound(){
      cy.get('input[placeholder="Type for hints..."]').should('contain.text', 'No Records Found');
    }

    assertionWithoutFilter() {
      this.getSearchResult().should('exist');
      cy.get('.oxd-toast').should('not.exist');
    }

  assertionResetFilter() {
    this.getEmployeeNameInput().should('have.value', '');
    cy.wait('@getDirectory').its('response.statusCode').should('eq', 200);
  }

    interceptDirectory() {
     cy.intercept('GET', '**/web/index.php/api/v2/directory/employees*').as('getDirectory');
    }

    waitForDirectory() {
        cy.wait('@getDirectory');
    }
}    

export default new directoryPage