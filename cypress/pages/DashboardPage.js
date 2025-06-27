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
}
export default DashboardPage;
