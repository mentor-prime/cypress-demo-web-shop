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
import users from '../fixtures/test_data/users.json';

describe("test", () => {

    beforeEach('', () => {
        loginPage.accessApplication()
    });

    it('TC_SEARCH_002 - Check input functionality in the search bar.', () => {
        searchPage.typeInSearchTextBox(users.text);
        searchPage.clickSearchButton();
        cy.log("User should is able to enter text in the search bar ! ");
    });

    it('TC_SEARCH_003 - Check if search works by clicking the search button.', () => {
        searchPage.typeInSearchTextBox("Smartphone");
        searchPage.clickSearchButton();
        searchPage.verifySearchResult("Smartphone");
        cy.log("User should is able to enter text in the search bar ! ");
    });

    it('TC_SEARCH_004 - Users should be able to press Enter to search.', () => {
        searchPage.typeInSearchTextBox("Mouse");
        searchPage.searchUsingEnter();
    });

    it('TC_SEARCH_005- Verify search results for valid queries.', () => {
        searchPage.typeInSearchTextBox("Laptop");
        searchPage.clickSearchButton();
        searchPage.verifySearchResult('Laptop');
    });

    it.only('TC_SEARCH_014 - Verify long search queries.',()=>{
        searchPage.typeInSearchTextBox(users.long_querry);
        searchPage.clickSearchButton();
        cy.log("The resource you are looking for has been removed, had its name changed, or is temporarily unavailable.");
    });

});