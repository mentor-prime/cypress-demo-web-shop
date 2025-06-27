import LoginObjects from '../fixtures/page_objects/login.json';
import AddToCartObjects from '../fixtures/page_objects/addToCart.json';
import DashboardObjects from '../fixtures/page_objects/dashboard.json';
import CheckoutObjects from '../fixtures/page_objects/checkout.json';
import MyAccountObjects from '../fixtures/page_objects/myAccount.json';
import PRObjects from '../fixtures/page_objects/passwordRecovery.json';
import PDPObjects from '../fixtures/page_objects/pdp.json';
import PLPObjects from '../fixtures/page_objects/plp.json';
import RegisterPageObjects from '../fixtures/page_objects/registerPage.json';
import registerData from '../../cypress/fixtures/test_data/register.json';
import userData from '../../cypress/fixtures/test_data/users.json';
import SearchPageObjects from '../fixtures/page_objects/searchPage.json';
import ShippingObjects from '../fixtures/page_objects/shipping.json';
import ShoppingCartObjects from '../fixtures/page_objects/shoppingCart.json';
import WishlistObjects from '../fixtures/page_objects/wishlist.json';

class RegisterPage {

    static accessRegisterPage() {
        cy.visit('/register');
    }

    static generateRandomemail() {
        const timestamp = Date.now();
        return `test_${timestamp}@gmail.com`;
    }

    static enterNames() {
        cy.get(RegisterPageObjects.textbox_firstname).type(registerData.first_name);
        cy.get(RegisterPageObjects.textbox_lastname).type(registerData.last_name);
    }

    static enterPassword() {
        cy.get(RegisterPageObjects.textbox_password).type(registerData.password);
        cy.get(RegisterPageObjects.textbox_confirm_password).type(registerData.confrimPassword);
    }

    static clickRegisterButton() {
        cy.get(RegisterPageObjects.button_register).click();
    }

    static emptyFieldError() {
        cy.get(RegisterPageObjects.empty_first_name_error).should('have.text', 'First name is required.');
        cy.get(RegisterPageObjects.empty_last_name_error).should('have.text', 'Last name is required.');
        cy.get(RegisterPageObjects.empty_email_error).should('have.text', 'Email is required.');
        cy.get(RegisterPageObjects.empty_password_error).should('have.text', 'Password is required.');
        cy.get(RegisterPageObjects.empty_confirm_password_error).should('have.text', 'Password is required.');
    }

    static invalidEmailError() {
        cy.get(RegisterPageObjects.textbox_email).type(registerData.invalid_email);
        cy.get(RegisterPageObjects.empty_email_error).should('have.text', 'Wrong email');
    }

    static MisMatchPasswordError() {
        cy.get(RegisterPageObjects.textbox_password).type(registerData.password);
        cy.get(RegisterPageObjects.textbox_confirm_password).type(registerData.unmatch_password);
        cy.get(RegisterPageObjects.empty_confirm_password_error).should('have.text', 'The password and confirmation password do not match.');
    }

    static AlreadyRegisteredEmail() {
        cy.get(RegisterPageObjects.textbox_email).type(userData.username);
    }

    static emailAreadyExistErrorMessage() {
        cy.get(RegisterPageObjects.email_already_exist_error_message).should("have.text", "The specified email already exists");
    }

    static enterMisMatchPassword() {
        cy.get(RegisterPageObjects.textbox_password).type(registerData.unmatch_password);
        cy.get(RegisterPageObjects.textbox_confirm_password).type(registerData.unmatch_password);
    }

    static shortPassword_ErrorMessage() {
        cy.get(RegisterPageObjects.short_password_error_message).should("have.text", "The password should have at least 6 characters.");
    }
}

export default RegisterPage;
