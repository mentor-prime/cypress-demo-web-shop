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
        cy.get(LoginObjects.textbox_password).clear().type(usersData.password);
    }

    static verifyUserLoggedIn() {
        cy.get(LoginObjects.textbox_password).type(usersData.password);
    }

    static clickOnLoginButton() {
        cy.get(LoginObjects.button_login).click();
    }

    static clickOnLoginPageLink(){
        cy.get(LoginObjects.login_link).click();
    }

    static enterInValidEmail() {
        cy.get(LoginObjects.textbox_username).type(usersData.invalid__username);
    }

    static enterInValidPass() {
        cy.get(LoginObjects.textbox_password).type(usersData.invalid_password);
    }

    static errorMessageInvalidEmail() {
        cy.get(LoginObjects.email_errormsg_login).should('be.visible');
    }

    static errorMessageInvalidPass() {
        cy.get(LoginObjects.pass_errormsg_login).should('be.visible');
    }

    static clickForgetPasswordLink() {
        cy.get(LoginObjects.button_forgetpassword).should('be.visible').click();
    }

    static verifyForgetPasswordPage() {
        cy.get(LoginObjects.password_recovery_msg).should('be.visible').and('have.text', 'Password recovery');
    }

    static emptyfields() {
        cy.get(LoginObjects.textbox_username).click();
        cy.get(LoginObjects.textbox_password).click();
    }

    static emptyfieldserror() {
        cy.get(LoginObjects.error_message).should('contain.text', 'Login was unsuccessful. Please correct the errors and try again.');
    }

    static insensitveemail() {
        cy.get(LoginObjects.textbox_username).clear().type(usersData.username.toUpperCase());
    }

    static insensitiveemailsuccess() {
        cy.url().should('be.equal', Cypress.config().baseUrl);
        cy.get(LoginObjects.icon_logout).should('be.visible');
    }

    static crossbrowserlogiin() {
        cy.url().should('be.equal', Cypress.config().baseUrl);
        cy.get(LoginObjects.icon_logout).should('be.visible');
    }

    static errorMessageInvalidEmpty() {
        cy.get(LoginObjects.pass_errormsg_login).should('be.visible');
    }

    static clickOnForgetPasswordLink() {
        cy.get(LoginObjects.passwoord_recovery_link).click();
    }

    static generateRandomEmail() {
        const randomString = Math.random().toString(36).substring(2, 12); // shorter, still unique
        return `user_${randomString}@example.com`; // better domain
    }

    static enterRecoveryPAsswordEmail(email) {
        cy.get(LoginObjects.passwoord_recovery_textbox).type(email)
    }

    static clickRecoveryButton(){
        cy.get(LoginObjects.button_recover).click();
    }

    static unregisteredEmailError(){
        cy.get(LoginObjects.errormsg_emailnotfound).should('contain' , "Email not found.")
    }

    static registeredEmailMessage(){
        cy.get(LoginObjects.errormsg_emailnotfound).should('contain' , "Email with instructions has been sent to you.")
    }


    static InvalidEmailMessage(){
        cy.get(LoginObjects.invalidemail_recovery).should('contain' , "Wrong email")
    }

    static emptyEmailFieldMessage(){
        cy.get(LoginObjects.invalidemail_recovery).should('contain' , "Enter your email")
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

}
export default LoginPage;
