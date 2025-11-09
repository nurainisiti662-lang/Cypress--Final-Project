import loginPage from "../support/pageObjects/loginPage";
import testData from "../fixtures/testData.json";

describe('OrangeHRM Login Feature', () => {


  it('TC_LOGIN_001 - Login with credentials valid', () => { 
    loginPage.visit();   
    loginPage.inputUsername(testData.validUsername);
    loginPage.inputPassword(testData.validPassword);
    loginPage.interceptActionSummary();
    loginPage.clickLoginButton();

    loginPage.waitActionSummary();
    loginPage.assertionLogin();
  });

  it('TC_LOGIN_002 - Login with invalid password', () => {
    loginPage.visit();
    loginPage.inputUsername(testData.validUsername);
    loginPage.inputPassword(testData.invalidPassword);
    loginPage.interceptMessages();
    loginPage.clickLoginButton();

    loginPage.waitMessages();
    loginPage.assertionLoginFailed();
  });


  it('TC_LOGIN_003 - Login with invalid username ', () => {
    loginPage.visit();
    loginPage.inputUsername(testData.invalidUsername);
    loginPage.inputPassword(testData.validPassword);
    loginPage.interceptMessages();
    loginPage.clickLoginButton();

    loginPage.waitMessages();
    loginPage.assertionLoginFailed();
  });


  it('TC_LOGIN_004 - Login without input username and password', () => {
    loginPage.interceptAuthLogin();
    loginPage.visit();
    loginPage.clickLoginButton();

    loginPage.waitAuthLogin();
    loginPage.assertionRequiredMessage;
  });

   it('TC_LOGIN_005 - Refresh after failed login', () => {
    loginPage.interceptAuthLogin();
    loginPage.visit();
    loginPage.clickLoginButton();

    loginPage.waitAuthLogin();
    loginPage.assertionRequiredMessage();
    cy.reload();
  });

  it('TC_LOGIN_006 - Login without input username', () => {
    loginPage.interceptAuthLogin();
    loginPage.visit();
    loginPage.inputPassword(testData.validPassword);
    loginPage.clickLoginButton();

    loginPage.waitAuthLogin();
    loginPage.assertionRequiredMessage();
  });

  it('TC_LOGIN_007 - Login without input password', () => {
    loginPage.interceptAuthLogin();
    loginPage.visit();
    loginPage.inputUsername(testData.validUsername);
    loginPage.clickLoginButton();

    loginPage.waitAuthLogin();
    loginPage.assertionRequiredMessage();
  });

  it('TC_LOGIN_008 - Verify login with space before username', () => {
    loginPage.visit();
    loginPage.inputUsername(testData.spaceBeforeUsername);
    loginPage.inputPassword(testData.validPassword);
    loginPage.interceptAuthValidate();
    loginPage.clickLoginButton();

    loginPage.waitAuthValidate();
    loginPage.assertionLoginFailed();
  });

   it('TC_LOGIN_009 - Verify login with space before password', () => {
    loginPage.visit();
    loginPage.inputUsername(testData.validUsername);
    loginPage.inputPassword(testData.spaceBeforePassword);
    loginPage.interceptAuthValidate();
    loginPage.clickLoginButton();

    loginPage.waitAuthValidate();
    loginPage.assertionLoginFailed();
  });

    it('TC_LOGIN_010 - Verify login with space after password', () => {
    loginPage.visit();
    loginPage.inputUsername(testData.validUsername);
    loginPage.inputPassword(testData.spaceAfterPassword);
    loginPage.interceptAuthValidate();
    loginPage.clickLoginButton();

    loginPage.waitAuthValidate();
    loginPage.assertionLoginFailed();
  }); 

   it('TC_LOGIN_011 - Verify login with uppercase password', () => {
    loginPage.visit();
    loginPage.inputUsername(testData.validUsername);
    loginPage.inputPassword(testData.uppercasePassword);
    loginPage.interceptAuthValidate();
    loginPage.clickLoginButton();

    loginPage.waitAuthValidate();
    loginPage.assertionLoginFailed();
  });

   it('TC_LOGIN_012 - Verify login with username 25 character', () => {
    loginPage.visit();
    loginPage.inputUsername(testData.username25Char);
    loginPage.inputPassword(testData.validPassword);
    loginPage.interceptAuthValidate();
    loginPage.clickLoginButton();

    loginPage.waitAuthValidate();
    loginPage.assertionLoginFailed();
  });

   it('TC_LOGIN_013 - Verify login with username 3 character', () => {
    loginPage.visit();
    loginPage.inputUsername(testData.username3Char);
    loginPage.inputPassword(testData.validPassword);
    loginPage.interceptAuthValidate();
    loginPage.clickLoginButton();

    loginPage.waitAuthValidate();
    loginPage.assertionLoginFailed();
  });
})