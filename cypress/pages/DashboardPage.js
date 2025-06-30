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

class DashboardPage {

    static DashboardVisit() {
        cy.visit('/');
    }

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
        cy.get(DashboardObjects.cart_quantity, { timeout: 5000 })
            .should('not.have.text', '(0)').then((num) => {
                cy.log('Items in cart: ' + num.text());
            });
    }

    static addToWishListbutton() {
        cy.get(DashboardObjects.add_to_wishlist).click();
    }

    static wishListQuantity() {
        cy.get(DashboardObjects.wishlist_quantity).then((wishlistElement) => {
            const quantity = wishlistElement.text();
            cy.log('quantity', quantity);
        });
    }

    static categorySectionVisible() {
        cy.get(DashboardObjects.category_heading).should('contain.text', "Categories");

    }

    static clickBooks() {
        cy.get(DashboardObjects.books).click();
        cy.get('h1').should('contain.text', "Books");
    }

    static clickComputers() {
        cy.get(DashboardObjects.computers).click();
        cy.get('h1').should('contain.text', "Computers");
    }

    static clickElectronics() {
        cy.get(DashboardObjects.electronics).click();
        cy.get('h1').should('contain.text', "Electronics");
    }

    static clickApparelShoes() {
        cy.get(DashboardObjects.apparel_shoes).click();
        cy.get('h1').should('contain.text', "Apparel & Shoes");
    }

    static clickDigitalDownloads() {
        cy.get(DashboardObjects.digital_downloads).click();
        cy.get('h1').should('contain.text', "Digital downloads");
    }

    static clickJewelry() {
        cy.get(DashboardObjects.jewelry).click();
        cy.get('h1').should('contain.text', "Jewelry");
    }

    static clickGiftCards() {
        cy.get(DashboardObjects.gift_cards).click();
        cy.get('h1').should('contain.text', "Gift Cards");
    }

    static verifywebLogoVisible() {
        cy.get(DashboardObjects.website_header_logo).should('be.visible');
        cy.log("HeaderLogo is Visible");
    }

    static verifyBannerAdVisible() {
        cy.get(DashboardObjects.banner_ad).should('exist');
        cy.log("The Banner Ad Is shown");
    }

    static productAddedToCartMessage() {
        cy.get(DashboardObjects.shopping_cart_message).should('be.visible');
        cy.log("The product has been added to your shopping cart");
    }

    static verifywebLogoVisibleClickable() {
        cy.get(DashboardObjects.website_header_logo).click();
    }
}
export default DashboardPage;
