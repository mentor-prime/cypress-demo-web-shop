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
import searchitems from '../fixtures/searchitems.json';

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

    static autoSugguestion_OptionVisible(textObject){
        cy.get(SearchPageObjects.search_textbox).type(textObject);
        cy.get(SearchPageObjects.auto_sugguestion).should('be.visible');
    }

    static advanceSearched_PriceTag(num1,num2){
        cy.get(SearchPageObjects.advanceBox_Checkbox).check();
        cy.get(SearchPageObjects.priceRange_From).type(num1);
        cy.get(SearchPageObjects.priceRange_TO).type(num2);
        cy.get(SearchPageObjects.advance_SearchButton).click();
    }

    static advanceSearched_categorySelection(textObject){
        cy.get(SearchPageObjects.advanceBox_Checkbox).check();
        cy.get(SearchPageObjects.categorySelection).select(textObject);
        cy.get(SearchPageObjects.advance_SearchButton).click();
    }

    static categoryselection(Url) {
        cy.visit(`//${Url}`);
    }

    static selectListIcon() {
        cy.get(SearchPageObjects.prductViewmode).should('be.visible').select("List")
        cy.get(SearchPageObjects.productList).should('be.visible')
    }

    static selectGridIcon() {
        cy.get(SearchPageObjects.prductViewmode).should('be.visible').select("Grid")
        cy.get(SearchPageObjects.productGrid).should('be.visible')
    }

    static countverification(count) {
        cy.get(SearchPageObjects.selectPageSize).select(count.toString());
        cy.get(SearchPageObjects.countverify).should('have.length.lte', count);
    }

    static priceFilterVerify() {
        let p = ''
        cy.get(SearchPageObjects.priceFilter).select('Price: Low to High');
        cy.get(SearchPageObjects.productGrid + ' .actual-price').then($prices => {
            const priceArray = $prices.toArray().map(el =>
                parseFloat(el.innerText.replace('$', ''))
            );
            cy.log('Prices: ' + priceArray.join(', '));
            const sorted = [...priceArray].sort((a, b) => a - b);
            expect(priceArray).to.deep.equal(sorted);
        });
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
        static getRandomItemFromCategory(categoryName, items) {

        // First, check if the entered name is a top-level category
        if (items[categoryName]) {
            const category = items[categoryName];

            // If the category has subcategories, combine all items from all subcategories
            if (category.subcategories) {
                const allSubItems = Object.values(category.subcategories).flat();
                return allSubItems[Math.floor(Math.random() * allSubItems.length)];
            }

            // Otherwise, pick randomly from the items in the category
            if (category.items) {
                return category.items[Math.floor(Math.random() * category.items.length)];
            }
        }

        // If not a top-level category, check all subcategories in all categories
        for (const cat of Object.values(items)) {
            if (cat.subcategories && cat.subcategories[categoryName]) {
                const subItems = cat.subcategories[categoryName];
                return subItems[Math.floor(Math.random() * subItems.length)];
            }
        }

        // If nothing matches, return null or handle as needed
        return null;
    }

    static searchAndAddRandomItem(categoryName, searchitems) {
        const randomItem = SearchPage.getRandomItemFromCategory(categoryName, searchitems);
        cy.get('#small-searchterms').clear().type(randomItem);
        cy.get('form > .button-1').click();
    }
}

export default SearchPage;