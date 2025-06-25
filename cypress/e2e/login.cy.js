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
    })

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

    it('TC_LOGIN_006 - Verify that a user can log out and then log in again successfully', () => {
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
})





