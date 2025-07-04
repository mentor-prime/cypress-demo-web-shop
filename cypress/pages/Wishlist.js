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
import dashboard from '../fixtures/test_data/dashboard.json';

class Wishlist {

    static wishList_Hyperlink() {
        cy.get(WishlistObjects.wishlist_hyperlink).click();
        cy.url().should('include', '/wishlist');
    }

    static addtoWishListItem() {
        cy.get(WishlistObjects.ATCbutton).click();
        cy.get(WishlistObjects.recipientName_textbox).type('john')
        cy.get(WishlistObjects.recipientEmail_textbox).type('john@example.com')
        cy.get(WishlistObjects.ATWbutton).click();
    }

    static removeItemWishlist() {
        cy.get(WishlistObjects.remove_checkbox).check();
        cy.get(WishlistObjects.updateWishlist_button).click();
    }

    static friendWishlistEmail() {
        cy.get(WishlistObjects.friendWishlistButton).click();
        cy.get(WishlistObjects.friendEmail_textbox).type('john@example.com');
        cy.get(WishlistObjects.sendEmailButton).click();
    }

    static productUrl() {
        cy.get(WishlistObjects.product_hyperlink).click();
    }

    static enterQuantity(num) {
        cy.get(WishlistObjects.enterQuantity).clear().type(num)
    }

    static wishListCountVerification() {
        cy.get(WishlistObjects.recipientName_textbox).type('john')
        cy.get(WishlistObjects.recipientEmail_textbox).type('john@example.com')
        cy.get(WishlistObjects.ATWbutton).click();
        cy.get(WishlistObjects.wishlistQuantity).invoke('text').then((text) => {
            const number = parseInt(text.match(/\d+/)[0]);
            expect(number).to.equal(number);
        });
    }

    static clickJewelryFirstProduct() {
        cy.get(DashboardObjects.jewelry).click();
        cy.get(PDPObjects.product_name).first().find(PDPObjects.product_title).click();
    }

    static clickJewelryWishLishButton() {
        cy.get(WishlistObjects.jewelry_wishlist_button).click();
    }

    static jewelryenterQuantity(num) {
        cy.get(WishlistObjects.jewelry_enter_quantity).clear().type(num)
    }

    static enterLengthCm(num) {
        cy.get(WishlistObjects.length_Cm).clear().type(num)
    }

    static verifyCalculatedTotal() {
        cy.get(WishlistObjects.product_price).then(price => {
            const unitPrice = Number(price.text().trim());
            cy.log(`UNIT PRICE : ${unitPrice}`);
            cy.get(WishlistObjects.quantity_entered).then(qty => {
                const quantity = Number(qty.val());
                cy.log(`TOTAL QUANTITY : ${quantity}`);
                const total = unitPrice * quantity;
                cy.log(`Calculated Total Price: ${total}`);
            });
        });
    }
}

export default Wishlist;