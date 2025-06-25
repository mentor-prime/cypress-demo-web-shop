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

    static enterInValidEmail() {
        cy.get(LoginObjects.textbox_username).type(usersData.invalid__username);
    }

    static enterInValidPass() {
        cy.get(LoginObjects.textbox_password).type(usersData.invalid_password);
    }

    static errorMessageInvalidEmail(){
        cy.get(LoginObjects.email_errormsg_login).should('be.visible');
    }

    static errorMessageInvalidPass(){
        cy.get(LoginObjects.pass_errormsg_login).should('be.visible');
    }

    static errorMessageInvalidEmpty(){
        cy.get(LoginObjects.pass_errormsg_login).should('be.visible');
    }
}

export default LoginPage;
