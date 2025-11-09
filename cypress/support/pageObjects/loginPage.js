class loginPage{
    //Navigate to login page
    visit(){ 
      cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    }

    visitDashboard(){
      cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    }
    
    //Action
    // Input field Username with data valid
    inputUsername(username){
      cy.get('input[placeholder="Username"]').type(username);
    }

    //Input field Password with data valid
    inputPassword(password){
      cy.get('input[placeholder="Password"]').type(password);
    }

    //Click login button
    clickLoginButton(){
      cy.get('button[type="submit"]').click();
    }

    clickEnter(){
      cy.focused().type('{enter}');
    }
    //Intercept
    interceptActionSummary(){
     cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/dashboard/employees/action-summary').as('actionSummary');
    } 

    interceptMessages(){
     cy.intercept('GET','https://opensource-demo.orangehrmlive.com/web/index.php/core/i18n/messages').as('messages');
    }

    interceptAuthValidate(){
     cy.intercept('POST','https://opensource-demo.orangehrmlive.com/web/index.php/auth/validate').as('authValidate');
    }

    interceptAuthLogin(){
     cy.intercept('GET','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login').as('authPageLoad');
    }

    //wait intercept
    waitActionSummary(){
     cy.wait('@actionSummary').its('response.statusCode').should('eq',200);
    }

    waitMessages(){
     cy.wait('@messages').its('response.statusCode').should('eq',304);
    }

    waitAuthValidate(){
      cy.wait('@authValidate').its('response.statusCode').should('eq',302);
    }

    waitAuthLogin(){
      cy.wait('@authPageLoad').its('response.statusCode').should('eq',200);
    }


    //Assertion
    assertionLoginFailed(){
     cy.get('div[role="alert"]')
      .should('be.visible')
      .and('contain.text', 'Invalid credentials');
    }

    assertionLogin(){
     cy.contains('Dashboard').should('be.visible')
    }

    assertionRequiredMessage() {
     cy.contains('Required').should('be.visible');
    }


    reload(){
      cy.reload();
    }
}   

export default new loginPage()