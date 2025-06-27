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

describe("Demo Web Shop Register Tests", () => {
    let email;
    beforeEach(() => {
        email = registerPage.generateRandomemail();
        registerPage.accessRegisterPage();
    });

    it('TC_REGISTER_013 - Verify that any text in password and confirm password field should be masked.', () => {
        registerPage.enterPassword();
        cy.log('any text in password and confirm password field is masked.');
    });

    it('TC_REGISTER_014 - Verify the error messages for empty fields, wrong input data for email, short password and password & confirm password mismatch.', () => {
        registerPage.clickRegisterButton();
        registerPage.emptyFieldError();
        registerPage.invalidEmailError();
        registerPage.MisMatchPasswordError();
    });

    it('TC_REGISTER_015 - Verify Registration fails When Email is already registered', () => {
        registerPage.enterNames();
        registerPage.AlreadyRegisteredEmail();
        registerPage.enterPassword();
        registerPage.clickRegisterButton();
        registerPage.emailAreadyExistErrorMessage();
    });

    it('TC_REGISTER_016 - Verify registration fails when entering short password', () => {
        registerPage.enterMisMatchPassword();
        registerPage.clickRegisterButton();
        registerPage.shortPassword_ErrorMessage();
    });
});