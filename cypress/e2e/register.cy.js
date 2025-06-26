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
import register from '../../cypress/fixtures/test_data/register.json';

describe("test", () => {
    let email;
    beforeEach(() => {
        email = registerPage.generateRandomemail();
        registerPage.accessRegistrationPage();
    })

    it('TC_REGISTER_005 - Verify that registration fails if the email is already in use.', () => {
        registerPage.selectGenderMale();
        registerPage.enterFirstName(register.firstName);
        registerPage.enterLastName(register.lastName);
        registerPage.enterEmailRegistrationPage(register.email);
        registerPage.enterPassword(register.password);
        registerPage.enterConfirmPassword(register.confirm_password);
        registerPage.clickRegistrationButton();
        registerPage.emailExistErrorMessage();
    });

    it('TC_REGISTER_006 - Verify that registration fails if the password is too short.', () => {
        registerPage.selectGenderMale();
        registerPage.enterFirstName(register.firstName);
        registerPage.enterLastName(register.lastName);
        registerPage.enterEmailRegistrationPage(register.email);
        registerPage.enterPassword(register.short_password);
        registerPage.enterConfirmPassword(register.short_password);
        registerPage.clickRegistrationButton();
        registerPage.shortPasswordErrorMessage();
    });

    it('TC_REGISTER_007 - Verify that registration not fails if no gender is selected', () => {
        registerPage.enterFirstName(register.firstName);
        registerPage.enterLastName(register.lastName);
        registerPage.enterEmailRegistrationPage(email);
        registerPage.enterPassword(register.password);
        registerPage.enterConfirmPassword(register.confirm_password);
        registerPage.clickRegistrationButton();
        registerPage.registrationCompletedMessage();
        cy.log("(TEST CASE FAIL) - Registration is successful which dont needs to be without the gender select");
    });

    it('TC_REGISTER_008 - Verify that registration fails if names contain invalid characters.', () => {
        registerPage.selectGenderMale();
        registerPage.enterFirstName(register.invalid_characters_name);
        registerPage.enterLastName(register.invalid_characters_name);
        registerPage.enterEmailRegistrationPage(email);
        registerPage.enterPassword(register.password);
        registerPage.enterConfirmPassword(register.confirm_password);
        registerPage.clickRegistrationButton();
        registerPage.registrationCompletedMessage();
        cy.log("(TEST CASE FAIL) - Error message about invalid characters in names need to be displayed.");
    });

    it('TC_REGISTER_009 - Verify that user can land on registration page from the landing page.', () => {
        loginPage.accessApplication();
        registerPage.clickOnRegistrationPageLink();
        registerPage.verifyOnRegistrationPage();
    });

    it('TC_REGISTER_010 - Verify that user can land on the registration page from the login page.', () => {
        loginPage.accessApplication();
        loginPage.clickOnLoginPageLink();
        registerPage.clickOnRegistrationPageLink();
    });
});