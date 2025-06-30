import loginPage from '../../cypress/pages/LoginPage';
import addToCart from '../../cypress/pages/AddToCart';
import checkout from '../../cypress/pages/Checkout';
import dashboardPage from '../../cypress/pages/DashboardPage';
import myAccount from '../../cypress/pages/MyAccount';
import passwordRecovery from '../../cypress/pages/PasswordRecovery';
import pdp from '../../cypress/pages/PDP';
import plp from '../../cypress/pages/PLP';
import registerPage from '../../cypress/pages/RegisterPage';
import searchPage from '../../cypress/pages/SearchPage';
import shipping from '../../cypress/pages/Shipping';
import shoppingCart from '../../cypress/pages/ShoppingCart';
import wishlist from '../../cypress/pages/Wishlist';

describe("Demo Web Shop Search Tests", () => {

    beforeEach('', () => {
        loginPage.accessApplication()
    });

    it('TC_SEARCH_006 - Verify clicking a search result should navigate to the correct product page.', () => {
        searchPage.searched_Product('laptop');
    });

    it('TC_SEARCH_007 - Verify searching for a non-existent product should return an appropriate message.', () => {
        searchPage.searched_Product('Xyz');
        searchPage.search_ProductErrorMessage();
    });

    it('TC_SEARCH_008 - Verify Search results should be case-sensitive.', () => {
        searchPage.searched_Product('LAPTOP');
    });

    it('TC_SEARCH_009 - Verify Search should return results even with partial keywords.', () => {
        searchPage.searched_Product('lap');
    });

    it('TC_SEARCH_010 - Verify System should handle special characters gracefully.', () => {
        searchPage.searched_Product('Lapt@p#123');
        searchPage.search_ProductErrorMessage();
        cy.log('System handle special characters gracefully.');
    });

    it('TC_SEARCH_011 - Verify System should return valid results for product numbers.', () => {
        searchPage.searched_Product('14.1');
    });

    it('TC_SEARCH_012 - Verify clicking search without input should not break the system.', () => {
        searchPage.emptySearchField();
    });

    it('TC_SEARCH_013 - Verify search queries less than 3 characters.', () => {
        searchPage.searched_Product('12');
        searchPage.warningMessageonSearchBox();
    });
});