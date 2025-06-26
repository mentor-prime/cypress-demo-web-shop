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
import usersData from '../../cypress/fixtures/test_data/users.json';

describe("test", () => {

    beforeEach(() => {
        registerPage.accessRegistrationPage();
    })

    it('TC_REGISTER_005 - Verify that registration fails if the email is already in use.',()=>{
        registerPage.selectGenderMale();
        registerPage.enterFirstName(usersData.registration_firstName);
        registerPage.enterLastName(usersData.registration_lastName);
        registerPage.enterEmailRegistrationPage(usersData.registration_email);
        registerPage.enterPassword(usersData.registration_password);
        registerPage.enterConfirmPassword(usersData.registration_confirm_password);
        registerPage.clickRegistrationButton();
        registerPage.emailExistErrorMessage();
    });
});