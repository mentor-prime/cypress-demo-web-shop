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

class Shipping {
    static instorecheckbox(){
        cy.get(ShippingObjects.pickup).check();
    }

    static verifyEstimatedShippingTime() {
        cy.get(ShippingObjects.estimate_shipping).should('be.visible');
    }

    static verifyShippingFree() {
        cy.get(ShippingObjects.shipping_price).should('contain.text', '0.00');
    }

    static selectExistingAddress() {
        cy.get(CheckoutObjects.shippingAddressDropdown).select(1); // 0 = first, 1 = second
    }

    static clickInStorePickUp() {
        cy.get(CheckoutObjects.pickUp).click();
        cy.get(ShippingObjects.in_store_pickup_continue).click();
    }

    static clickOnContinuePaymentMethod() {
        cy.get(ShippingObjects.shipping_method_continue_button).click();
    }

    static verifyCreditCardIsSelected() {
        cy.get(CheckoutObjects.creditCard).should('be.checked');
    }
}

export default Shipping;