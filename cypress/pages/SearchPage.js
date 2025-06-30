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

class SearchPage {

    static clickSearchTextBox() {
        cy.get(SearchPageObjects.search_textbox).click();
    }

    static typeInSearchTextBox(text) {
        cy.get(SearchPageObjects.search_textbox).type(text);
    }

    static clickSearchButton() {
        cy.get(SearchPageObjects.search_button).click();
    }

    static verifySearchResult(expectedValue) {
        cy.get(SearchPageObjects.searched_product_keyword).should('have.value', expectedValue);
    }

    static searchUsingEnter() {
        cy.get(SearchPageObjects.search_textbox).type('{enter}');
        cy.log('ENTER IS PRESSED');
    }
}

export default SearchPage;