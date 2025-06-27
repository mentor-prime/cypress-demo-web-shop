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
import dashboard from "../fixtures/test_data/dashboard.json";

const categories = [
    { name: 'Books', selector: '.list > :nth-child(1) > a' },
    { name: 'Computers', selector: '.list > :nth-child(2) > a' },
    { name: 'Electronics', selector: '.list > :nth-child(3) > a' },
    { name: 'Apparel & Shoes', selector: '.list > :nth-child(4) > a' },
    { name: 'Digital downloads', selector: '.list > :nth-child(5) > a' },
    { name: 'Jewelry', selector: '.list > :nth-child(6) > a' },
    { name: 'Gift Cards', selector: '.list > :nth-child(7) > a' }
];

class DashboardPage {


    static enterEmail(email) {
        cy.get(DashboardObjects.login_email).click().type(dashboard.email);
    }

    static enterPassword(password) {
        cy.get(DashboardObjects.login_password).click().type(dashboard.password);
    }

    static clickOnLoginButton() {
        cy.get(DashboardObjects.button_login).click();
    }

    static clickOnLogoutButton() {
        cy.get(DashboardObjects.button_logout).click();
    }

    static itemAddToCart() {
        cy.get(DashboardObjects.add_to_cart_item).click();
        cy.get(DashboardObjects.recipent_name).type(dashboard.firstName);
        cy.get(DashboardObjects.recipent_email).type(dashboard.email);
        cy.get(DashboardObjects.sender_name).clear().type(dashboard.lastName);
        cy.get(DashboardObjects.sender_email).clear().type(dashboard.email);

    }

    static clickAddToCartbutton() {
        cy.get(DashboardObjects.add_to_cart_button).click();
    }

    static itemQuantity() {
        cy.get(DashboardObjects.cart_quantity, { timeout: 3000 })
            .should('not.have.text', '(0)')
            .then(($qty) => {
                const count = parseInt($qty.text().replace(/[()]/g, ''));
                cy.log(`Items in cart: ${count}`);
                expect(count).to.be.greaterThan(0);
            });

    }

    static addToWishListbutton() {
        cy.get(DashboardObjects.add_to_wishlist).click();
    }

    static wishListQuantity() {
        cy.get(DashboardObjects.wishlist_quantity, { timeout: 5000 })
            .should('not.have.text', '(0)')
            .then(($el) => {
                const count = parseInt($el.text().replace(/[()]/g, ''));
                cy.log(`Wishlist Items: ${count}`);
            });
    }

    static visitEachCategory() {
        categories.forEach((category) => {
            cy.visit('/');
            cy.get(category.selector).first().click();
            cy.get('h1').should('contain.text', category.name);
            cy.log(`Verified category: ${category.name}`);
        });
    }
}
export default DashboardPage;
