import usersData from '../../cypress/fixtures/test_data/users.json';
import LoginObjects from '../fixtures/page_objects/login.json';
import AddToCartObjects from '../fixtures/page_objects/addToCart.json';
import DashboardObjects from '../fixtures/page_objects/dashboard.json';
import CheckoutObjects from '../fixtures/page_objects/checkout.json';
import MyAccountObjects from '../fixtures/page_objects/myAccount.json';
import PRObjects from '../fixtures/page_objects/passwordRecovery.json';
import PDPObjects from '../fixtures/page_objects/pdp.json';
import PLPObjects from '../fixtures/page_objects/plp.json';
import RegisterPageObjects from '../fixtures/page_objects/registerPage.json';
import SearchPageObjects from '../fixtures/page_objects/searchPage.json';
import ShippingObjects from '../fixtures/page_objects/shipping.json';
import ShoppingCartObjects from '../fixtures/page_objects/shoppingCart.json';
import WishlistObjects from '../fixtures/page_objects/wishlist.json';

class LoginPage {
    static accessApplication() {
        cy.visit('/');
    }

    static accessLoginPage() {
        cy.visit('/login');
    }

    static enterCredentials() {
        cy.get(LoginObjects.textbox_username).type(usersData.username);
    }

    static verifyUserLoggedIn() {
        cy.get(LoginObjects.textbox_password).type(usersData.password);
    }

    static clickOnLoginButton() {
        cy.get(LoginObjects.button_login).click();
    }

    static emptyPasswordFieldError() {
        cy.get(LoginObjects.empty_password_error_message).should('be.visible');
    }

    static enterLoginDetails() {
        cy.get(LoginObjects.textbox_username).type(usersData.username);
        cy.get(LoginObjects.textbox_password).type(usersData.password);
    }

    static rememberMeCheckBox() {
        cy.get(LoginObjects.remember_me).click();
    }

    static clickOnLogoutButton() {
        cy.get(LoginObjects.button_logout).click();
    }

    static invalidLoginCredentials() {
        cy.get(LoginObjects.textbox_username).type(usersData.invalid_username);
        cy.get(LoginObjects.textbox_password).type(usersData.invalid_password);
    }

    static invalidEmailErrorMessage() {
        cy.get(LoginObjects.invalid_email_error_message).should('be.visible');
    }

} export default LoginPage;
