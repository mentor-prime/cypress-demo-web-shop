import loginPage from '../../cypress/pages/LoginPage';
import addToCart from '../../cypress/pages/AddToCart';
import checkout from '../../cypress/pages/Checkout';
import dashboardPage from '../../cypress/pages/DashboardPage';
import myAccount from '../../cypress/pages/MyAccount';
import passwordRecovery from '../../cypress/pages/PasswordRecovery';
import pdp from '../../cypress/pages/PDP';
import plp from '../../cypress/pages/PLP';
import register from '../../cypress/fixtures/test_data/register.json';
import registerPage from '../../cypress/pages/RegisterPage';
import searchPage from '../../cypress/pages/SearchPage';
import shipping from '../../cypress/pages/Shipping';
import shoppingCart from '../../cypress/pages/ShoppingCart';
import wishlist from '../../cypress/pages/Wishlist';

describe.only("test", () => {
    let email;
    beforeEach(() => {
        email = registerPage.generateRandomemail();
        registerPage.accessRegisterPage();
    });
    it('TC_REGISTER_001 - Verify that a new user can register with valid details.', () => {
        registerPage.genderMale();
        registerPage.enterFirstName(register.firstName);
        registerPage.enterLastName(register.lastName);
        registerPage.enterEmail(email);
        registerPage.enterPassword(register.password);
        registerPage.enterConfirmPassword(register.confirm_password);
        registerPage.clickRegisterButton();
        registerPage.verifyRegistrationSuccess();
    });
    it('TC_REGISTER_002 - Verify that registration fails if required fields are left empty.', () => {
        registerPage.genderMale();
        registerPage.clickRegisterButton();
        registerPage.emptyFirstNameError();
        registerPage.emptyLastNameError();
        registerPage.emptyEmailError();
        registerPage.emptyPasswordError();
        registerPage.emptyConfirmPasswordError();
    });
    it('TC_REGISTER_003 - Verify that registration fails if passwords do not match.', () => {
        registerPage.genderMale();
        registerPage.enterFirstName(register.firstName);
        registerPage.enterLastName(register.lastName);
        registerPage.enterEmail(email);
        registerPage.enterPassword(register.password);
        registerPage.enterConfirmPassword('Test4321');
        registerPage.clickRegisterButton();
        registerPage.passwordMismatchError();
    });
    it('TC_REGISTER_004 - Verify that registration fails if the email format is invalid.', () => {
        registerPage.genderMale();
        registerPage.enterFirstName(register.firstName);
        registerPage.enterLastName(register.lastName);
        registerPage.enterEmail("johndoe");
        registerPage.enterPassword(register.password);
        registerPage.enterConfirmPassword(register.confirm_password);
        registerPage.clickRegisterButton();
        registerPage.invalidEmailError();
    });
    it('TC_REGISTER_011 - Verify that the fields are editable/clickable along with their respective title fields.', () => {
        registerPage.enabledfields();
    });
    it('TC_REGISTER_012 - Verify that the fields are empty by default when user lands on the registration page.', () => {
        registerPage.emptyfields();
    });
    it('TC_REGISTER_017 - verify the behaviour of registration process by enterng alphanumeric characters in first name and  last name', () => {
        registerPage.genderMale();
        registerPage.invalidFirstAndLastName("123!@#", "098#$%")
        registerPage.enterEmail(email);
        registerPage.enterPassword(register.password);
        registerPage.enterConfirmPassword(register.confirm_password);
        registerPage.clickRegisterButton();
    });
    it('TC_REGISTER_018 - Verify signup with mismatched passwords', () => {
        registerPage.genderMale();
        registerPage.enterFirstName(register.firstName);
        registerPage.enterLastName(register.lastName);
        registerPage.enterEmail(email);
        registerPage.enterPassword(register.password);
        registerPage.enterConfirmPassword('Test4321');
        registerPage.clickRegisterButton();
        registerPage.passwordMismatchError();
    });
    it.only('Verify  Registration Attempt using email with whitespaces', () => {
        registerPage.genderMale();
        registerPage.enterFirstName(register.firstName);
        registerPage.enterLastName(register.lastName);
        registerPage.enterEmail("noor12         @gmail.com");
        registerPage.enterPassword(register.password);
        registerPage.enterConfirmPassword(register.confirm_password);
        registerPage.clickRegisterButton();
        registerPage.invalidEmailError();
    })
});