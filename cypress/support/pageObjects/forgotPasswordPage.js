class forgotPasswordPage{
    //Navigate to forgot password page
    visitRequestPasswordPage(){ 
     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/requestPasswordResetCode');
    }

    //Navigate to login page
    visitLoginPage(){
     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    }
    
    //Action
    inputUsername(){
     cy.get('input[placeholder="Username"]').type('Admin')
    }

    clickButtonReset(){
     cy.get('button[type="submit"]').click();
    }

    clickResetPassword(){
     cy.get('.oxd-text.oxd-text--p.orangehrm-login-forgot-header').click();
    }

    clickButtonCancel(){
     cy.get('button[type="button"]').click();
    }

    //Intercept
    interceptRequestPassword(){
     cy.intercept('GET','https://opensource-demo.orangehrmlive.com/web/index.php/auth/requestPasswordResetCode').as('requestPassword');
    }

    interceptResetPassword(){
     cy.intercept('GET','https://opensource-demo.orangehrmlive.com/web/index.php/auth/sendPasswordReset').as('resetPassword');
    }

    interceptLoginPage(){
     cy.intercept('GET','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login').as('loginPage');
    }

    interceptMessages(){
     cy.intercept('GET','https://opensource-demo.orangehrmlive.com/web/index.php/core/i18n/messages').as('messages');
    }

    //Wait
    waitRequestPassword(){
     cy.wait('@requestPassword').its('response.statusCode').should('eq',200);
    }

    waitResetPassword(){
     cy.wait('@resetPassword').its('response.statusCode').should('eq',200);
    }

    waitLoginPage(){
     cy.wait('@loginPage').its('response.statusCode').should('eq',200)
    }

    waitMessages(){
     cy.wait('@messages').its('response.statusCode').should('eq',200);
    }

    //Assertion
    assertionRequestPassword(){
     cy.contains('Reset Password').should('be.visible');
    }

    assertionResetPassword(){
     cy.contains("Reset Password link sent successfully").should('be.visible');
    }

    assertionRequiredMessage(){
     cy.contains('Required').should('be.visible');
    }

    assertionLoginPage(){
     cy.contains('OrangeHRM').should('be.visible');
    }

    reload(){
     cy.reload();   
    }
}

export default new forgotPasswordPage()