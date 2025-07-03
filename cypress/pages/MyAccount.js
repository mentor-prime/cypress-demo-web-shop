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

class MyAccount {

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

}

export default MyAccount;