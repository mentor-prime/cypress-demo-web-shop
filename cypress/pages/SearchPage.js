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
    static verifySearchVisible() {
        cy.get(SearchPageObjects.searchbar).should('be.visible')
    }

    static searched_Product(textObject) {
        cy.get(SearchPageObjects.search_textbox).type(textObject);
        cy.get(SearchPageObjects.search_button).click();
        cy.get(SearchPageObjects.searched_products).should('have.value', textObject);
    }

    static search_ProductErrorMessage() {
        cy.get(SearchPageObjects.searched_product_errormessage).should('contain.text', ' No products were found that matched your criteria.');
    }

    static emptySearchField() {
        cy.get(SearchPageObjects.search_button).click();
        cy.on('window:alert', (text) => {
            expect(text).to.equal('Please enter some search keyword');
        });
    }

    static warningMessageonSearchBox() {
        cy.get(SearchPageObjects.warning_message).should('contain.text', 'Search term minimum length is 3 characters');
    }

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

    static advancedSearchCheckBox() {
        cy.get(SearchPageObjects.advanced_search).click();
    }

    static selectCategoryDropDown(categoryValue) {
        cy.get(SearchPageObjects.select_category).select(categoryValue);
    }

    static clickAutomaticallySearchSubCategory() {
        cy.get(SearchPageObjects.automatically_search_sub_category).click();
    }

    static clickAdvanceSearchButton() {
        cy.get(SearchPageObjects.advance_search_button).click();
    }

    static verifyAdvanceSearchProductVisible() {
        cy.get(SearchPageObjects.advance_search_product_title).should('be.visible');
    }

    static SearchInProductDescriptionsCheckBox() {
        cy.get(SearchPageObjects.search_in_product_description).click();
    }

    static selectManufacturerDropDown(categoryValue) {
        cy.get(SearchPageObjects.manufacturer).select(categoryValue);
    }
}

export default SearchPage;