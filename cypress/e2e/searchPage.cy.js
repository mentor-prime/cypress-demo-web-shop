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

    it('TC_SEARCH_002 - Users should be able to enter text in the search bar.', () => {
        searchPage.typeInSearchTextBox(users.text);
        searchPage.clickSearchButton();
        cy.log("User should is able to enter text in the search bar ! ");
    });

    it('TC_SEARCH_003 - Clicking the search icon should initiate the search.', () => {
        searchPage.typeInSearchTextBox("Smartphone");
        searchPage.clickSearchButton();
        searchPage.verifySearchResult();
        cy.log("User should is able to enter text in the search bar ! ");
    });

    it('TC_SEARCH_004 - Users should be able to press Enter to search.',()=>{
        searchPage.typeInSearchTextBox("Mouse");
        searchPage.searchUsingEnter();
    });

});