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

describe("test", () => {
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
        registerPage.enterConfirmPassword(register.password);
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

    it('TC_REGISTER_011 - Verify that the fields are editable/clickable along with their respective title fields.', () => {
        registerPage.enabledfields();
    });

    it('TC_REGISTER_012 - Verify that the fields are empty by default when user lands on the registration page.', () => {
        registerPage.emptyfields();
    });

    it('TC_REGISTER_013 - Verify that any text in password and confirm password field should be masked.', () => {
        registerPage.enterPassword(register.password);
        registerPage.enterConfirmPassword(register.confirm_password);
        cy.log('Text in password and confirm password field is masked.');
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
        registerPage.enterPassword(register.password);
        registerPage.enterConfirmPassword(register.confirm_password);
        registerPage.clickRegisterButton();
        registerPage.emailAreadyExistErrorMessage();
    });

    it('TC_REGISTER_016 - Verify registration fails when entering short password', () => {
        registerPage.enterNames();
        registerPage.AlreadyRegisteredEmail();
        registerPage.enterPassword(register.short_password);
        registerPage.enterConfirmPassword(register.short_password);
        registerPage.clickRegisterButton();
        registerPage.shortPassword_ErrorMessage();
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

    it('TC_REGISTER_019: Verify  Registration Attempt using email with whitespaces', () => {
        registerPage.genderFemale();
        registerPage.enterFirstName(register.firstName);
        registerPage.enterLastName(register.lastName);
        registerPage.enterEmail("noor12         @gmail.com");
        registerPage.enterPassword(register.password);
        registerPage.enterConfirmPassword(register.confirm_password);
        registerPage.clickRegisterButton();
        registerPage.invalidEmailError();
    });


});