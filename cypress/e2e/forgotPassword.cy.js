import forgotPasswordPage from "../support/pageObjects/forgotPasswordPage";


describe('OrangeHRM Forgot Password Feature', () => {
 it('TC_FP_001 - Verify Forgot Password Page', () => {
    forgotPasswordPage.interceptRequestPassword();
    forgotPasswordPage.visitLoginPage();
    forgotPasswordPage.clickResetPassword();

    forgotPasswordPage.waitRequestPassword();
    forgotPasswordPage.assertionRequestPassword();
  });
  
  it('TC_FP_002 - Reset Password with credentials valid', () => {   
    forgotPasswordPage.visitLoginPage();
    forgotPasswordPage.clickResetPassword();
    forgotPasswordPage.inputUsername();
    forgotPasswordPage.interceptResetPassword();
    forgotPasswordPage.clickButtonReset();

    forgotPasswordPage.waitResetPassword();
    forgotPasswordPage.assertionResetPassword();
});

  it('TC_FP_003 - Reset Password without input credentials', () => {   
    forgotPasswordPage.interceptRequestPassword();
    forgotPasswordPage.visitRequestPasswordPage();
    forgotPasswordPage.clickButtonReset();

    forgotPasswordPage.waitRequestPassword();
    forgotPasswordPage.assertionRequiredMessage();
});

  it('TC_FP_004 - Go back to the login page', () => {   
    forgotPasswordPage.interceptLoginPage();
    forgotPasswordPage.visitRequestPasswordPage();
    forgotPasswordPage.clickButtonCancel();

    forgotPasswordPage.waitLoginPage();
    forgotPasswordPage.assertionLoginPage;
  });

  it('TC_FP_005 - Refresh after failed reset password', () => {
    forgotPasswordPage.interceptRequestPassword();
    forgotPasswordPage.visitRequestPasswordPage();
    forgotPasswordPage.clickButtonReset();

    forgotPasswordPage.waitRequestPassword();
    forgotPasswordPage.assertionRequiredMessage();
    forgotPasswordPage.reload();
    });
})
