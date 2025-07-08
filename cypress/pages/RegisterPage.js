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
    static accessRegistrationPage() {
        cy.visit("/register");
    }
    static registerNewUser() {
        const timestamp = Date.now();
        const email = `user_${timestamp}@gmail.com`;
        cy.visit("/register");
        cy.get(RegisterPageObjects.gender_male).check();
        cy.get(RegisterPageObjects.first_name).type(registerData.firstName);
        cy.get(RegisterPageObjects.last_name).type(registerData.lastName);
        cy.get(RegisterPageObjects.email).type(email);
        cy.get(RegisterPageObjects.password).type(registerData.password);
        cy.get(RegisterPageObjects.confirm_password).type(registerData.confirm_password);
        cy.get(RegisterPageObjects.button_register).click();
        cy.get(RegisterPageObjects.click_Continue).click();
    }

    
    // static selectGenderMale() {
    //     cy.get(RegisterPageObjects.select_gender).click();
    // }

    // static enterFirstName(firstName) {
    //     cy.get(RegisterPageObjects.first_name).click().type(firstName);
    // }

    // static enterLastName(lastName) {
    //     cy.get(RegisterPageObjects.last_name).click().type(lastName);
    // }

    static enterEmailRegistrationPage(email) {
        cy.get(RegisterPageObjects.email).click().type(email);
    }

    // static enterPassword(password) {
    //     cy.get(RegisterPageObjects.password).click().type(password);
    // }

    // static enterConfirmPassword(confirmPassword) {
    //     cy.get(RegisterPageObjects.confirm_password).click().type(confirmPassword);
    // }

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

    static enter_Password() {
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
        cy.get(RegisterPageObjects.short_password_error_message).should("contain.text", "The password should have at least 6 characters.");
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

    // static generateRandomemail(email) {
    //     const timestamp = Date.now();
    //     return `test_${timestamp}@gmail.com`;
    // }

    // static accessRegisterPage() {
    //     cy.visit('/register');
    // }

    static genderMale() {
        cy.get(RegisterPageObjects.gender_male).check();
    }

    static genderFemale() {
        cy.get(RegisterPageObjects.gender_female).check();
    }
    static selectGenderMale() {
        cy.get(RegisterPageObjects.select_gender).click();
    }

    static enterFirstName(firstname) {
        cy.get(RegisterPageObjects.textbox_firstname).type(firstname);
    }
    static enterLastName(lastname) {
        cy.get(RegisterPageObjects.textbox_lastname).type(lastname);
    }
    static enterEmail(email) {
        cy.get(RegisterPageObjects.textbox_email).type(email);
    }
    static enterPassword(password) {
        cy.get(RegisterPageObjects.textbox_password).type(password);
    }
    static enterConfirmPassword(confirmPassword) {
        cy.get(RegisterPageObjects.textbox_confirm_password).clear().type(confirmPassword);
    }
    // static clickRegisterButton() {
    //     cy.get(RegisterPageObjects.button_register).click();
    // }
    static verifyRegistrationSuccess() {
        cy.get(RegisterPageObjects.registration_success_message).should('contain', 'Your registration completed');
        cy.get(RegisterPageObjects.icon_logout).should('be.visible');
    }
    static emptyFirstNameError() {
        cy.get(RegisterPageObjects.empty_first_name_error).should('have.text', 'First name is required.');
    }
    static emptyLastNameError() {
        cy.get(RegisterPageObjects.empty_last_name_error).should('have.text', 'Last name is required.');
    }
    static emptyEmailError() {
        cy.get(RegisterPageObjects.empty_email_error).should('have.text', 'Email is required.');
    }
    static emptyPasswordError() {
        cy.get(RegisterPageObjects.empty_password_error).should('have.text', 'Password is required.');
    }
    static emptyConfirmPasswordError() {
        cy.get(RegisterPageObjects.empty_confirm_password_error).should('have.text', 'Password is required.');
    }
    static passwordMismatchError() {
        cy.get(RegisterPageObjects.empty_confirm_password_error).should('have.text', 'The password and confirmation password do not match.');
    }
    // static invalidEmailError() {
    //     cy.get(RegisterPageObjects.empty_email_error).should('have.text', 'Wrong email');
    // }
    // static generateRandomemail() {
    //     const timestamp = Date.now();
    //     return `test_${timestamp}@gmail.com`;
    // }
    static enabledfields() {
        cy.get(RegisterPageObjects.gender_male).should('be.visible').and('be.enabled').check().should('be.checked');
        cy.get(RegisterPageObjects.gender_female).should('be.visible').and('be.enabled').check().should('be.checked');
        cy.get(RegisterPageObjects.textbox_firstname).should('be.visible').and('be.enabled').click().type('dsfdsf').clear();
        cy.get(RegisterPageObjects.textbox_lastname).should('be.visible').and('be.enabled').click().type('dsfdsf').clear();
        cy.get(RegisterPageObjects.textbox_email).should('be.visible').and('be.enabled').click().type('dsfdsf').clear();
        cy.get(RegisterPageObjects.textbox_password).should('be.visible').and('be.enabled').click().type('dsfdsf').clear();
        cy.get(RegisterPageObjects.textbox_confirm_password).should('be.visible').and('be.enabled').click().type('dsfdsf').clear();
    }
    static emptyfields() {
        cy.get(RegisterPageObjects.textbox_firstname).should('be.empty');
        cy.get(RegisterPageObjects.textbox_lastname).should('be.empty');
        cy.get(RegisterPageObjects.textbox_email).should('be.empty');
        cy.get(RegisterPageObjects.textbox_password).should('be.empty');
        cy.get(RegisterPageObjects.textbox_confirm_password).should('be.empty');
    }

    static invalidFirstAndLastName(fname, lname) {
        const isvalidfname = /^[a-zA-Z]+$/.test(fname);
        const isvalidlname = /^[a-zA-Z]+$/.test(lname);
        if (!isvalidfname || !isvalidlname) {
            cy.log("invalid first and last name passing the testcase by design ")

        } else {

            cy.log("testcase has been passed")
        }
        this.enterFirstName(fname);
        this.enterLastName(lname);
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

    // method for scenario_001

}

export default RegisterPage;
