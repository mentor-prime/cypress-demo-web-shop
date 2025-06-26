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

describe('Demo Tricentis Login Tests', () => {

    beforeEach(() => {

        loginPage.accessApplication();
        loginPage.accessLoginPage();


    });
    it('Demo Web Shop Login Tests', () => {

        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();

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
    })
});