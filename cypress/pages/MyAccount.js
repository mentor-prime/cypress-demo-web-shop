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
import register from '../fixtures/test_data/register.json';

class MyAccount {

    static enterLoginDetails(email, password) {
        cy.get(LoginObjects.textbox_username).clear().type(email);
        cy.get(LoginObjects.textbox_password).clear().type(password);
    }
    static navigateToMyAccountSection(section) {
        cy.get(`a[href='/customer/${section}']`).click();
    }
    static verifyPageTitle(expectedTitle) {
        cy.get(MyAccountObjects.page_title).should('contain.text', expectedTitle);
    }
    static clickOrderDetails() {
        cy.get(MyAccountObjects.orders_detail_button).first().click();
    }
    static clickReOrder() {
        cy.get(MyAccountObjects.reorderBtn).click();
    }

    static clickOrders() {
        cy.get(MyAccountObjects.orders).click();
        cy.get(MyAccountObjects.page_title).should('contain.text', "My account - Orders");
    }

    static clickUserName() {
        cy.get(MyAccountObjects.header_username).click();
    }

    static verifyNoOrders() {
        cy.get(MyAccountObjects.order_list_message).should('contain.text', "No orders");
    }

    static verifyOrderDetailsVisible() {
        cy.get(MyAccountObjects.order_list_message).should('be.visible');
    }

    static addFakeOrder() {
        cy.get(PDPObjects.addToCart_button).first().click();
        cy.get(PDPObjects.recipient_name).type(register.first_name);
        cy.get(PDPObjects.recipient_email).type(register.email);
        cy.get(PDPObjects.sender_name).clear().type(register.first_name);
        cy.get(PDPObjects.sender_email).clear().type(register.email);
        cy.get(PDPObjects.productATC_button).click();
        cy.get(PDPObjects.shopping_cart_link).click();
    }

    // static clickContinueButton() {
    //     cy.get('.checkout-page').should('be.visible');
    //     cy.contains('Continue', { matchCase: false }).click();
    // }

    static clickConfirmButton() {
        cy.get(MyAccountObjects.confirm_order_button).click();
    }

    static clickTermOfServiceCheckbox() {
        cy.get(MyAccountObjects.term_of_service).click();
    }

    static clickCheckoutButton() {
        cy.get(MyAccountObjects.checkout_button).click();
    }

    static clickBillingAdressContinueButton() {
        cy.get(MyAccountObjects.billing_address_continue_button, ).click();
    }

    static clickPaymentMethodContinueButton() {
        cy.get(MyAccountObjects.payment_method_continue_button).click();
    }

    static clickPaymentInfoContinueButton() {
        cy.get(MyAccountObjects.payment_info_continue_button).click();
    }

    static clickThankYouPageContinueButton() {
        cy.get(MyAccountObjects.thank_you_page_continue_button).click();
    }

    static clickOrderDetailsButton() {
        cy.get(MyAccountObjects.orders_detail_button).click();
    }

    static getOrderNumber() {
        cy.get(MyAccountObjects.order_num).should('be.visible').then((num) => {
            const orderNumber = num.text().trim();
            cy.log("Order Number: " + orderNumber);
        });
    }

    static getOrderDate() {
        cy.get(MyAccountObjects.order_date).should('be.visible').then((num) => {
            const orderDate = num.text().trim();
            cy.log("Order Date: " + orderDate);
        });
    }

    static getOrderStatus() {
        cy.get(MyAccountObjects.order_status).should('be.visible').then((num) => {
            const status = num.text().trim();
            cy.log("Order Status: " + status);
        });
    }

    static getOrderTotal() {
        cy.get(MyAccountObjects.order_total).should('be.visible').then((num) => {
            const total = num.text().trim();
            cy.log("Order Total: " + total);
        });
    }

    static clickPdfInvoiceButton() {
        cy.get(MyAccountObjects.pdf_button).click();
        cy.log("PDF HAS BEEN DOWNLOAD AUTOMATICALLY");
    }

    static clickPrintButton() {
        cy.get(MyAccountObjects.print_button).click();
        cy.log("New Page is Opened on clicking the button ! ");
    }
    static selectGender(gender) {
        if (gender === 'male') {
            cy.get(MyAccountObjects.genderMale).click();
        } else {
            cy.get(MyAccountObjects.genderFemale).click();
        }
    }
    static verifyUIElementsOnAddressPage() {
        cy.get(MyAccountObjects.firstNameField).should('be.visible');
        cy.get(MyAccountObjects.lastNameField).should('be.visible');
        cy.get(MyAccountObjects.emailField).should('be.visible');
        cy.get(MyAccountObjects.save_button).should('be.visible');
    }

    static updateFirstName(firstName) {
        cy.get(MyAccountObjects.firstNameField).clear().type(firstName);
    }

    static updateLastName(lastName) {
        cy.get(MyAccountObjects.lastNameField).clear().type(lastName);
    }

    static updateEmail(email) {
        cy.get(MyAccountObjects.emailField).clear().type(email);
    }
    static verifyUpdatedDetails(firstName, lastName, email) {
        cy.get(MyAccountObjects.firstNameField).should('have.value', firstName);
        cy.get(MyAccountObjects.lastNameField).should('have.value', lastName);
        cy.get(MyAccountObjects.emailField).should('have.value', email);
    }

    static clickSaveButton() {
        cy.get(MyAccountObjects.save_button).click();
    }

    static VerifyEmailErrorMessage(message) {
        cy.get(LoginObjects.invalid_email_error_message).should('contain.text', message);
    }

    static VerifyFirstNameErrorMessage(message) {
        cy.get(MyAccountObjects.first_name_error).should('contain.text', message);
    }

    static VerifyLastNameErrorMessage(message) {
        cy.get(MyAccountObjects.last_name_error).should('contain.text', message);
    }

    static clickAddresses() {
        cy.get(MyAccountObjects.addresses).click();
    }

    static clickAddNewButton() {
        cy.get(MyAccountObjects.add_new_address_button).click();
    }

    static enterFirstName(firstName) {
        cy.get(MyAccountObjects.address_first_name).clear().type(firstName);
    }

    static enterLastName(lastName) {
        cy.get(MyAccountObjects.address_last_name).clear().type(lastName);
    }

    static enterAddressEmail(email) {
        cy.get(MyAccountObjects.address_email).clear().type(email);
    }

    static selectCountryDropDown(country) {
        cy.get(MyAccountObjects.address_country_dropdown).select(country);
    }

    static selectStateDropDown(state) {
        cy.get(MyAccountObjects.address_state).select(state);
    }

    static enterAddressCity(city) {
        cy.get(MyAccountObjects.adress_city).clear().type(city);
    }

    static enterAddress1(add) {
        cy.get(MyAccountObjects.address_1).clear().type(add);
    }

    static enterAddressZipCode(code) {
        cy.get(MyAccountObjects.address_zipcode).clear().type(code);
    }

    static enterAddressPhone(phn) {
        cy.get(MyAccountObjects.address_phone).clear().type(phn);
    }

    static clickDeletebutton() {
        cy.get(MyAccountObjects.delete_button).first().click();
        cy.on('window:confirm', () => true);
    }

    static clickEditbutton() {
        cy.get(MyAccountObjects.edit_button).first().click();
    }

    static verifyAddressObjectsVisible() {
        cy.get(MyAccountObjects.delete_button).should('be.visible');
        cy.get(MyAccountObjects.edit_button).should('be.visible');
        cy.get(MyAccountObjects.address_list).should('be.visible');
    }

    static clickShippingAddressContinueButton() {
        cy.get(MyAccountObjects.shipping_address_continue_button).click();
    }

    static clickShippingMethodContinueButton() {
        cy.get(MyAccountObjects.shipping_method_continue_button).click();
    }

    static verifyAddressTitle(text){
        cy.get(MyAccountObjects.address_titles).should('contain.text', text);
    }

}

export default MyAccount;