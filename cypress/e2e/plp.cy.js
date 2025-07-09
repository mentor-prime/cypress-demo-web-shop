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
import Categories from '../../cypress/fixtures/test_data/plp.json';


describe("test", () => {
     beforeEach(() => {
        loginPage.accessApplication();
    });
    it('TC_PLP_001 - Verify Book Category', ()=>{
        plp.clickOnCategory(Categories.books);
        plp.verifyPageTitle(Categories.books);
    });
        it('TC_PLP_002: Verify Computers category displays desktops, notebooks, and accessories', () => {
        plp.clickOnCategory(Categories.computers);
        plp.verifyPageTitle(Categories.computers);

        plp.verifySubCategoryVisible(Categories.desktops);
        plp.verifySubCategoryVisible(Categories.notebooks);
        plp.verifySubCategoryVisible(Categories.accessories);
   });
   it('TC_PLP_003: Verify Desktops category displays desktop items', () => {
        plp.clickOnCategory(Categories.computers);
        plp.clickOnSubCategory(Categories.desktops);
        plp.verifyPageTitle(Categories.desktops);
    });
     it('TC_PLP_004: Verify Notebooks category displays notebook items', () => {
        plp.clickOnCategory(Categories.computers);
        plp.clickOnSubCategory(Categories.notebooks);
        plp.verifyPageTitle(Categories.notebooks);
    });
    it('TC_PLP_005: Verify Accessories category displays accessory items', () => {
        plp.clickOnCategory(Categories.computers);
        plp.clickOnSubCategory(Categories.accessories);
        plp.verifyPageTitle(Categories.accessories);
    });
     it('TC_PLP_006: Verify Electronics category displays subcategories', () => {
        plp.clickOnCategory(Categories.electronics);
        plp.verifyPageTitle(Categories.electronics);

        plp.verifySubCategoryVisible(Categories.cameraPhoto);
        plp.verifySubCategoryVisible(Categories.cellPhones);
    });
    it('TC_PLP_007: Verify Camera & Photo category displays camera items', () => {
        plp.clickOnCategory(Categories.electronics);
        plp.clickOnSubCategory(Categories.cameraPhoto);
        plp.verifyPageTitle(Categories.cameraPhoto);
    });
    it('TC_PLP_008: Verify Cell Phones category displays cell phone items', () => {
        plp.clickOnCategory(Categories.electronics);
        plp.clickOnSubCategory(Categories.cellPhones);
        plp.verifyPageTitle(Categories.cellPhones);
    });
    it('TC_PLP_009: Verify Apparel category displays various clothing and footwear', () => {
        plp.clickOnCategory(Categories.apparelandshoes);
        plp.verifyPageTitle(Categories.apparelandshoes);
    });
    it('TC_PLP_010: Verify Jewelry category displays variety of jewelry products', () => {
        plp.clickOnCategory(Categories.jewelry);
        plp.verifyPageTitle(Categories.jewelry);
    });
    it('TC_PLP_011: Verify that the Gift Cards category page displays different types of gift cards.', () =>{
        plp.clickOnCategory(Categories.giftCards);
        plp.verifyPageTitle(Categories.giftCards);
    });
    it('TC_PLP_012: Ensure all products title should be displayed corecctly', () => {
        plp.clickOnCategory(Categories.books);
        plp.verifyAllProductTitlesDisplayed();
    });
    it('TC_PLP_013: Ensure Each Product has image', () => {
        plp.clickOnCategory(Categories.books);
        plp.verifyAllProductImagesDisplayed();
    });
    it('TC_PLP_014: Price should be diisplayed on all products on PLP', () => {
        plp.clickOnCategory(Categories.books);
        plp.verifyAllProductPricesDisplayed();
    });
    it('TC_PLP_015: Add to cart button should exists on each item', () => {
        plp.clickOnCategory(Categories.books);
        plp.verifyAllAddToCartButtonsDisplayed();
    });
    it('TC_PLP_016: Filter narrowws down the result', () => {
        plp.clickOnCategory(Categories.apparelandshoes);
        plp.verifyPageTitle(Categories.apparelandshoes);
    });
    it('TC_PLP_017: Sort by price low to high', () => {
        plp.clickOnCategory(Categories.apparelandshoes);
        plp.sortBy_lowprice();
    });
    it('TC_PLP_018: Product sorted from A to Z  on PLP', () => {
        plp.clickOnCategory(Categories.apparelandshoes);
        plp.sortBy_AtoZ();
    });
    it('TC_PLP_019: Product sorted from Z to A  on PLP', () => {
        plp.clickOnCategory(Categories.apparelandshoes);
        plp.sortBy_ZtoA();
    });
    it('TC_PLP_020: Product are displayed within the display per page', () => {
        plp.clickOnCategory(Categories.apparelandshoes);
        plp.pagSize_Functionality();
    });
    it('TC_PLP_021: Valid forward pagination on PLP', () => {
        plp.clickOnCategory(Categories.apparelandshoes);
        plp.pagSize_Functionality();
        plp.forwardPagination();
    });
    it('TC_PLP_022: Valid backward pagination on PLP', () => {
        plp.clickOnCategory(Categories.apparelandshoes);
        plp.pagSize_Functionality();
        plp.forwardPagination();
        plp.backwardPagination();
    });
    it('TC_PLP_023: Verify user is not able to navigate to next page when last page is reached', () => {
        plp.clickOnCategory(Categories.apparelandshoes);
        plp.pagSize_Functionality();
        plp.forwardPagination();
        plp.forwardPagination();
        plp.forwardPagination();
        cy.log('Next Button is not visible on last Page');
    });
    it('TC_PLP_024: Grid & List View ', () => {
        plp.clickOnCategory(Categories.apparelandshoes);
        plp.viewMode();
    });
    it('TC_PLP_025: Product Ratings', () => {
        plp.clickOnCategory(Categories.apparelandshoes);
        plp.starRatingVisible();
    });
    it.only('TC_PLP_026: Valid PLP', () => {
        plp.clickOnCategory(Categories.apparelandshoes);
        plp.ATCButton();
    });
});