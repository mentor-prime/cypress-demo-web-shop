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
import searchitems from '../fixtures/searchitems.json';

describe("Demo Web Shop Search Tests", () => {

    beforeEach('', () => {
        loginPage.accessApplication();
    });

    it('TC_SEARCH_001 - Verify that the search bar is displayed on the homepage.', () => {
        loginPage.accessApplication();
        searchPage.verifySearchVisible()
    })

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
        searchPage.searchAndAddRandomItem('Electronics',searchitems);
    });

    it('TC_SEARCH_005- Verify search results for valid queries.', () => {
        searchPage.typeInSearchTextBox("Laptop");
        searchPage.clickSearchButton();
        searchPage.verifySearchResult('Laptop');
    });

    it('TC_SEARCH_006 - Verify clicking a search result should navigate to the correct product page.', () => {
        searchPage.searched_Product('laptop');
        searchPage.searchAndAddRandomItem('Electronics',searchitems);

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

    it('TC_SEARCH_014 - Verify long search queries.', () => {
        searchPage.typeInSearchTextBox(users.long_querry);
        searchPage.clickSearchButton();
        cy.log("The resource you are looking for has been removed, had its name changed, or is temporarily unavailable.");
    });

    it('TC_SEARCH_015 - Verify system should handle repeated queries properly.', () => {
        searchPage.searched_Product('lap');
        searchPage.searched_Product('lap');
        searchPage.searchAndAddRandomItem('Electronics',searchitems);
    });

    it('TC_SEARCH_016 - Verify System should suggest products as the user types.', () => {
        searchPage.autoSugguestion_OptionVisible('lap');
    });

    it('TC_SEARCH_017 - Verify Search should filter the result with price range.', () => {
        searchPage.searched_Product('lap');
        searchPage.advanceSearched_PriceTag('0', '0');
    });

    it('TC_SEARCH_018 - Verify Search should respect Category selection while searching', () => {
        searchPage.searched_Product('lap');
        searchPage.advanceSearched_categorySelection('Books');
    });

    it('TC_SEARCH_019 - Verify functionality of "Automatically search sub categories"', () => {
        searchPage.typeInSearchTextBox("Laptop");
        searchPage.clickSearchButton();
        searchPage.advancedSearchCheckBox();
        searchPage.selectCategoryDropDown("Computers");
        searchPage.clickAutomaticallySearchSubCategory();
        searchPage.clickAdvanceSearchButton();
        searchPage.verifyAdvanceSearchProductVisible();
    });

    it('TC_SEARCH_020 - Verify functionality of "Search in product descriptions"', () => {
        searchPage.typeInSearchTextBox("computer");
        searchPage.clickSearchButton();
        searchPage.advancedSearchCheckBox();
        searchPage.selectCategoryDropDown("Computers");
        searchPage.clickAutomaticallySearchSubCategory();
        searchPage.SearchInProductDescriptionsCheckBox();
        searchPage.clickAdvanceSearchButton();
        searchPage.verifyAdvanceSearchProductVisible();
    });

    it('TC_SEARCH_021 - Valid Search', () => {
        loginPage.accessLoginPage();
        loginPage.enterLoginDetails();
        loginPage.clickOnLoginButton();
        searchPage.typeInSearchTextBox("computer");
        searchPage.clickSearchButton();
        cy.log(" CYPRESS DOESNT ALLOW MULTIPLE BROWSERS SO CAN OPEN MULTIPLE AT SAME TIME");
    });

    it('TC_SEARCH_022 - Verify results are filtered by manufacturers by selecting a manufacturer',()=>{
        searchPage.typeInSearchTextBox("Desktop");
        searchPage.clickSearchButton();
        searchPage.advancedSearchCheckBox();
        searchPage.clickAdvanceSearchButton();
        searchPage.selectManufacturerDropDown("Tricentis");
        searchPage.verifyAdvanceSearchProductVisible();
    });

    it('TC_SEARCH_023 - Sort results by price (low to high)	', () => {
        searchPage.categoryselection('books');
        searchPage.priceFilterVerify();
    });

    it('TC_SEARCH_024 - Change display count from 4 to 8 or 10 items', () => {
        searchPage.categoryselection('books');
        searchPage.countverification(8);
        searchPage.categoryselection('apparel-shoes');
        searchPage.countverification(12);
    });

    it('TC_SEARCH_025 - Check if results can be viewed as grid', () => {
        searchPage.categoryselection('books');
        searchPage.selectGridIcon();
    });

    it('TC_SEARCH_026 - Check if results can be viewed as List', () => {
        searchPage.categoryselection('apparel-shoes');
        searchPage.selectListIcon();
        searchPage.categoryselection('camera-photo');
        searchPage.selectListIcon();
    });

});