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

describe("test", () => {
    let email;
    beforeEach(() => {
        const timestamp = Date.now();
        email = `test_${timestamp}@gmail.com`;
        registerPage.accessRegisterPage();
    });

    it('TC_REGISTER_001 - Verify that a new user can register with valid details.', () => {
        registerPage.genderMale();
        registerPage.enterFirstName('John');
        registerPage.enterLastName('Doe');
        registerPage.enterEmail(email);
        registerPage.enterPassword('Test1234');
        registerPage.enterConfirmPassword('Test1234');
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

    })
    it('TC_REGISTER_003 - Verify that registration fails if passwords do not match.', () => {
        registerPage.genderMale();
        registerPage.enterFirstName('John');
        registerPage.enterLastName('Doe');
        registerPage.enterEmail(email);
        registerPage.enterPassword('Test1234');
        registerPage.enterConfirmPassword('Test4321');
        registerPage.clickRegisterButton();
        registerPage.passwordMismatchError();

    })
    it('TC_REGISTER_004 - Verify that registration fails if the email format is invalid.', () => {
        registerPage.genderMale();
        registerPage.enterFirstName('John');
        registerPage.enterLastName('Doe');
        registerPage.enterEmail("johndoe");
        registerPage.enterPassword('Test1234');
        registerPage.enterConfirmPassword('Test1234');
        registerPage.clickRegisterButton();
        registerPage.invalidEmailError();
    })
});