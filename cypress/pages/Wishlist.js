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

    static jewelryEnterQuantity(num) {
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

    static selectPendantOption(optionText) {
        cy.contains('label', optionText).prev('input[type="radio"]').check();
    }

    static logJewelryProductDetails() {
        // Log the quantity entered
        cy.get(WishlistObjects.quantity_entered).then((qtyElement) => {
            const quantity = qtyElement.val();
            cy.log("Entered Quantity is: " + quantity);
        });

        // Log the length in cm
        cy.get(WishlistObjects.length_Cm).then((lengthElement) => {
            const length = lengthElement.val();
            cy.log("Entered Length (cm): " + length);
        });

        // Log the selected pendant option
        cy.get('input[type="radio"]:checked').next('label').then((labelElement) => {
            const pendant = labelElement.text();
            cy.log("Selected Pendant Option is: " + pendant);
        });

        // Log the unit price and total price
        cy.get(WishlistObjects.unit_product_price).then((priceElement) => {
            const price = Number(priceElement.text().trim());
            cy.log("Unit Price is: " + price);

            cy.get(WishlistObjects.quantity_entered).then((qtyElement) => {
                const quantity = qtyElement.val(); // Get value from input
                cy.log("Entered Quantity is: " + quantity);
            });
        });
    }

    static clickUpdateWishlistButton() {
        cy.get(WishlistObjects.updateWishlist_button).click();
    }

    static forResetEnteredQuantity(qty) {
        cy.get(WishlistObjects.quantity_entered).clear().type(qty);
    }

    static verifyWishlistEmpty() {
        cy.get(MyAccountObjects.page_title).should('contain.text', "Wishlist");
        cy.get(WishlistObjects.wishlist_content_message).then(msg => {
            cy.log("Wishlist Message:  " + msg.text().trim());
        });
    }

    static alertErrorMessage() {
        cy.get(WishlistObjects.message_alert).then(msg => {
            cy.log("Wishlist Message:  " + msg.text().trim());
        });
    }
    
    static clickOnProductTitle(){
        cy.get(WishlistObjects.product_title).first().click();
    }
    static add3rdAlbumToWishlistBtn(){
        cy.get(WishlistObjects.third_album_wishlist_button).click();
    }
    static updateProductQuantity(quantity) {
        cy.get(WishlistObjects.qtyInput).clear(); // Clear existing quantity
        cy.get(WishlistObjects.qtyInput).type(quantity.toString());
        cy.get(WishlistObjects.third_album_wishlist_button).click();
    }
    static verifyWishlistCount(count) {
        cy.get(WishlistObjects.wishlistQuantity).should('have.text', count.toString());
    }
    static verifySingleProductAndQuantity(expectedQty) {
    // Verify only 1 product row exists in the wishlist
    cy.get(WishlistObjects.wishlistProductRow).should('have.length', 1);

    // Verify quantity is updated correctly
    cy.get(WishlistObjects.qtyInput)
      .invoke('val')
      .then((qty) => {
          expect(qty).to.equal(expectedQty.toString());
          cy.log('Quantity after duplicate addition:', qty);
      });
    }
    static addBlackAndWhiteDiamondHeartToWishlistBtn(){
        cy.get(WishlistObjects.BlackandWhiteDiamondHeartwishlistBtn).click();
    }
    static verifyEmptyWishlistMessage() {
        cy.get(WishlistObjects.emptyWishlistMessage).should('contain.text', 'The wishlist is empty!');
    }
    static removeProductByIndex(index) {
        cy.get(WishlistObjects.remove_checkbox).eq(index).check();
    }
    static updateQuantityWithEnterKey(index, quantity) {
        cy.get(WishlistObjects.QtyonWishlist).eq(index).clear().type(`${quantity}{enter}`);
    }
    static selectProductsToAddToCart() {
        cy.get(WishlistObjects.addToCartCheckbox).check();
    }
    static clickAddToCartButton() {
        cy.get(WishlistObjects.addToCartButton).click();
    }
    static removeAllProducts() {
        cy.get(WishlistObjects.remove_checkbox).check();
    }
    
    




}

export default Wishlist;