import LoginObjects from '../fixtures/page_objects/login.json';
import AddToCartObjects from '../fixtures/page_objects/addToCart.json';
import DashboardObjects from '../fixtures/page_objects/dashboard.json';
import CheckoutObjects from '../fixtures/page_objects/checkout.json';
import MyAccountObjects from '../fixtures/page_objects/myAccount.json';
import PRObjects from '../fixtures/page_objects/passwordRecovery.json';
import PDPObjects from '../fixtures/page_objects/pdp.json';
import register from '../fixtures/test_data/register.json';
import PLPObjects from '../fixtures/page_objects/plp.json';
import RegisterPageObjects from '../fixtures/page_objects/registerPage.json';
import SearchPageObjects from '../fixtures/page_objects/searchPage.json';
import ShippingObjects from '../fixtures/page_objects/shipping.json';
import ShoppingCartObjects from '../fixtures/page_objects/shoppingCart.json';
import WishlistObjects from '../fixtures/page_objects/wishlist.json';

class PDP {

    static productDetailsVisible() {
        cy.get(PDPObjects.product_details).should('be.visible');
    }

    static addToCartFunctionality() {
        cy.get(PDPObjects.addToCart_button).first().click();
        cy.get(PDPObjects.recipient_name).type(register.first_name);
        cy.get(PDPObjects.recipient_email).type(register.email);
        cy.get(PDPObjects.productATC_button).click();
    }

    static productPriceVisible(){
        cy.get(PDPObjects.product_prices).should('be.visible');
    }

    static productAvailability(){
        cy.get(PDPObjects.laptop_click).click();
        cy.get(PDPObjects.product_availability).should('contain.text', 'In stock');
    }
}

export default PDP;