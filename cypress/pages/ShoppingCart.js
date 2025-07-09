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

class ShoppingCart {

    static validCheckout(){
        cy.get(ShoppingCartObjects.shoppingCart_hyperlink).click();
        cy.get(ShoppingCartObjects.checkbox_services).check();
        cy.get(ShoppingCartObjects.checkoutButton).click();
    }


    static addtoShoopingCart(){
        cy.get(WishlistObjects.ATCbutton).click();
        cy.get(WishlistObjects.recipientName_textbox).type('john')
        cy.get(WishlistObjects.recipientEmail_textbox).type('john@example.com')
        cy.get(ShoppingCartObjects.shoppingCart_ATCbutton).click();
    }
    static itemRemoveble(){
        cy.get(ShoppingCartObjects.shoppingCart_hyperlink).click();
        cy.get(ShoppingCartObjects.removing_item_checkbox).check();
        cy.get(ShoppingCartObjects.updateCart_button).click();
    }
    static increaseQuantity(num){
        cy.get(WishlistObjects.ATCbutton).click();
        cy.get(WishlistObjects.recipientName_textbox).type('john')
        cy.get(WishlistObjects.recipientEmail_textbox).type('john@example.com')
        cy.get(ShoppingCartObjects.quantity_shoppingcart).clear().type(num);
        cy.get(ShoppingCartObjects.shoppingCart_ATCbutton).click();
    }

    static addaProductToCart() {
        cy.get(ShoppingCartObjects.itembox).first().click();
        cy.get(ShoppingCartObjects.searchitems_result).each((box) => {
            const button = box.find(ShoppingCartObjects.addtocart_productBox);

            if (button.length && button.is(':visible') && !button.is(':disabled')) {
            cy.wrap(button).click({ force: true });
           } else {
               cy.log('Button not found or not clickable — skipping');
            }
        });
    }

}

export default ShoppingCart;