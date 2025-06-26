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
    static enterpassword() {
        cy.get(LoginObjects.textbox_password)
            .clear()
            .type(usersData.password);

    }

    static verifyUserLoggedIn() {
        cy.get(LoginObjects.textbox_password).type(usersData.password);
    }

    static clickOnLoginButton() {
        cy.get(LoginObjects.button_login).click();
    }
    static clickForgetPasswordLink() {
        cy.get(LoginObjects.button_forgetpassword)
            .should('be.visible')
            .click();

    }

    static verifyForgetPasswordPage() {
        cy.get(LoginObjects.password_recovery_msg)
            .should('be.visible')
            .and('have.text', 'Password recovery');
    }

    static emptyfields() {
        cy.get(LoginObjects.textbox_username)
            .click();
        cy.get(LoginObjects.textbox_password)
            .click();


    }
    static emptyfieldserror() {
        cy.get(LoginObjects.error_message)
            .should('contain.text', 'Login was unsuccessful. Please correct the errors and try again.');
    }
    static insensitveemail() {
        cy.get(LoginObjects.textbox_username)
            .clear()
            .type(usersData.username.toUpperCase());

    }
    static insensitiveemailsuccess() {
        cy.url().should('be.equal', Cypress.config().baseUrl);
        cy.get(LoginObjects.icon_logout).should('be.visible');
    }
    static crossbrowserlogiin() {


        cy.url().should('be.equal', Cypress.config().baseUrl);
        cy.get(LoginObjects.icon_logout)
            .should('be.visible');
    }
}

export default LoginPage;