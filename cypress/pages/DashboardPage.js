import LoginObjects from '../fixtures/page_objects/login.json';
import AddToCartObjects from '../fixtures/page_objects/addToCart.json';
import DashboardObjects from '../fixtures/page_objects/dashboard.json';
import CheckoutObjects from '../fixtures/page_objects/checkout.json';
import MyAccountObjects from '../fixtures/page_objects/myAccount.json';
import PRObjects from '../fixtures/page_objects/passwordRecovery.json';
import PDPObjects from '../fixtures/page_objects/pdp.json';
import PLPObjects from '../fixtures/page_objects/plp.json';
import usersData from '../../cypress/fixtures/test_data/users.json';
import RegisterPageObjects from '../fixtures/page_objects/registerPage.json';
import SearchPageObjects from '../fixtures/page_objects/searchPage.json';
import ShippingObjects from '../fixtures/page_objects/shipping.json';
import ShoppingCartObjects from '../fixtures/page_objects/shoppingCart.json';
import WishlistObjects from '../fixtures/page_objects/wishlist.json';
class DashboardPage {
    static clickEmailIcon() {
        cy.get(DashboardObjects.emailIcon).click()
    }
    static userinfovisibilityverification() {
        cy.get(DashboardObjects.firstname).click().should('have.value', "Test");

        cy.get(DashboardObjects.lastname).should('have.value', "Test");
        cy.get(DashboardObjects.email).should("have.value", "Test45@gmail.com");
    }
}
export default DashboardPage;