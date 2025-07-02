import loginPage from '../../cypress/pages/LoginPage';
import addToCart from '../../cypress/pages/AddToCart';
import checkout from '../../cypress/pages/Checkout';
import dashboardPage from '../../cypress/pages/DashboardPage';
import myAccount from '../../cypress/pages/MyAccount';
import passwordRecovery from '../../cypress/pages/PasswordRecovery';
import pdp from '../../cypress/pages/PDP';
import plp from '../../cypress/pages/PLP';
import registerPage from '../../cypress/pages/RegisterPage';
import searchPage from '../../cypress/pages/SearchPage';
import shipping from '../../cypress/pages/Shipping';
import shoppingCart from '../../cypress/pages/ShoppingCart';
import wishlist from '../../cypress/pages/Wishlist';

describe('Demo Web Shop Login Tests', () => {
    beforeEach(() => {
        loginPage.accessApplication();
        loginPage.accessLoginPage();
    });

    it('Demo Web Shop Login Tests', () => {
        loginPage.accessApplication();
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
    });

    it('TC_LOGIN_001 - Verify login with valid credentials', ()=>{
        loginPage.accessApplication();
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
    });

    it('TC_LOGIN_002 - Verify that login fails with an incorrect email.', ()=>{
        loginPage.accessApplication();
        loginPage.accessLoginPage();
        loginPage.enterInValidEmail();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        loginPage.errorMessageInvalidEmail();
    });

    it('TC_LOGIN_003 - Verify that login fails with an incorrect password.', ()=>{
        loginPage.accessApplication();
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.enterInValidPass();
        loginPage.clickOnLoginButton();
        loginPage.errorMessageInvalidPass();
    });

    it('TC_LOGIN_004 - Verify that login fails if the email field is left empty.', ()=>{
        loginPage.accessApplication();
        loginPage.accessLoginPage();
        loginPage.clickOnLoginButton();
        loginPage.errorMessageInvalidEmpty();
    });

    it('TC_LOGIN_005 - Verify that login fails if the password field is left empty.', () => {
        loginPage.enterCredentials();
        loginPage.clickOnLoginButton();
        loginPage.emptyPasswordFieldError();
    });

    it('TC_LOGIN_006 - Verify that the Remember me function works as expected.', () => {
        loginPage.enterLoginDetails();
        loginPage.rememberMeCheckBox();
        loginPage.clickOnLoginButton();
    });

    it('TC_LOGIN_007 - Verify that a user can log out and then log in again successfully', () => {
        loginPage.enterLoginDetails();
        loginPage.clickOnLoginButton();
        loginPage.clickOnLogoutButton();
        loginPage.accessLoginPage();
        loginPage.enterLoginDetails();
        loginPage.clickOnLoginButton();
        cy.log(' a user can log out and then log in again successfully');
    });


    it('TC_LOGIN_008 - Verify that login fails if both email and password are incorrect.', () => {
        loginPage.invalidLoginCredentials();
        loginPage.clickOnLoginButton();
        loginPage.invalidEmailErrorMessage();
    });

    it("TC_LOGIN_009 - verify whether the forget password button is clickable", () => {
        loginPage.clickForgetPasswordLink();
        loginPage.verifyForgetPasswordPage();
    });
    it("TC_LOGIN_010 - verify whether the user can login with empty fields", () => {
        loginPage.emptyfields();
        loginPage.clickOnLoginButton();
        loginPage.emptyfieldserror();
    });

    it("TC_LOGIN_011 - verify whether the user can login with insensitive email", () => {
        loginPage.insensitveemail();
        //entering the password iin password field
        loginPage.enterpassword();
        loginPage.clickOnLoginButton();
        loginPage.insensitiveemailsuccess();
    });

    it("TC_LOGIN_012 - Verify the Login Page works on diffrenet browser(chrome, Microsoft edge, Firefox)", () => {
        loginPage.enterCredentials();
        loginPage.enterpassword();
        loginPage.clickOnLoginButton();
        loginPage.crossbrowserlogiin();
    });

    it('TC_LOGIN_013 - Validate Forget Password with unregistered Email.', ()=>{
        const email = loginPage.generateRandomEmail();
        loginPage.accessApplication();
        loginPage.accessLoginPage();
        loginPage.clickOnForgetPasswordLink();
        loginPage.enterRecoveryPAsswordEmail(email);
        loginPage.clickRecoveryButton();
        loginPage.unregisteredEmailError();
    });

    it('TC_LOGIN_014 - Verify system sends a reset link for a valid registered email.', ()=>{
        loginPage.accessApplication();
        loginPage.accessLoginPage();
        loginPage.clickOnForgetPasswordLink();
        loginPage.enterCredentials();
        loginPage.clickRecoveryButton();
        loginPage.registeredEmailMessage();
    });

    it('TC_LOGIN_015 - Verify system handles incorrect email format', ()=>{
        loginPage.accessApplication();
        loginPage.accessLoginPage();
        loginPage.clickOnForgetPasswordLink();
        loginPage.enterInValidEmail();
        loginPage.clickRecoveryButton();
        loginPage.InvalidEmailMessage();
    });

    it('TC_LOGIN_016 - Verify Forgot password without entreing email', ()=>{
        loginPage.accessApplication();
        loginPage.accessLoginPage();
        loginPage.clickOnForgetPasswordLink();
        loginPage.clickRecoveryButton();
        loginPage.emptyEmailFieldMessage();
    });
});
