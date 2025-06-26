import LoginObjects from "../fixtures/page_objects/login.json";
import AddToCartObjects from "../fixtures/page_objects/addToCart.json";
import DashboardObjects from "../fixtures/page_objects/dashboard.json";
import CheckoutObjects from "../fixtures/page_objects/checkout.json";
import MyAccountObjects from "../fixtures/page_objects/myAccount.json";
import PRObjects from "../fixtures/page_objects/passwordRecovery.json";
import PDPObjects from "../fixtures/page_objects/pdp.json";
import PLPObjects from "../fixtures/page_objects/plp.json";
import RegisterPageObjects from "../fixtures/page_objects/registerPage.json";
import SearchPageObjects from "../fixtures/page_objects/searchPage.json";
import ShippingObjects from "../fixtures/page_objects/shipping.json";
import ShoppingCartObjects from "../fixtures/page_objects/shoppingCart.json";
import WishlistObjects from "../fixtures/page_objects/wishlist.json";

class RegisterPage {
    static accessRegistrationPage() {
        cy.visit("/register");
    }

    static selectGenderMale() {
        cy.get(RegisterPageObjects.select_gender).click();
    }

    static enterFirstName(firstName) {
        cy.get(RegisterPageObjects.first_name).click().type(firstName);
    }

    static enterLastName(lastName) {
        cy.get(RegisterPageObjects.last_name).click().type(lastName);
    }

    static enterEmailRegistrationPage(email) {
        cy.get(RegisterPageObjects.email).click().type(email);
    }

    static enterPassword(password) {
        cy.get(RegisterPageObjects.password).click().type(password);
    }

    static enterConfirmPassword(confirmPassword) {
        cy.get(RegisterPageObjects.confirm_password).click().type(confirmPassword);
    }

    static clickRegistrationButton() {
        cy.get(RegisterPageObjects.register_button).click();
    }

    static emailExistErrorMessage() {
        cy.get(RegisterPageObjects.email_already_exist_error_message).and("contain.text", "The specified email already exists");
    }

    static shortPasswordErrorMessage() {
        cy.get(RegisterPageObjects.short_password_error_message).and("contain.text", "The password should have at least 6 characters");
    }

    static generateRandomemail(email) {
        const timestamp = Date.now();
        return `test_${timestamp}@gmail.com`;
    }

    static registrationCompletedMessage() {
        cy.get(RegisterPageObjects.registration_completed_message).and("contain.text", "Your registration completed");
    }

    static clickOnRegistrationPageLink(){
        cy.get(RegisterPageObjects.registration_page_link).click();
    }

    static verifyOnRegistrationPage(){
        cy.url().should('eq', 'https://demowebshop.tricentis.com/register');
    }
}

export default RegisterPage;
