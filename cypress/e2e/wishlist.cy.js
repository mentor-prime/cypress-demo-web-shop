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

describe("Demo Web Shop Wishlist Tests", () => {

    beforeEach(() => {
        loginPage.accessApplication();
        loginPage.accessLoginPage();
    });

    it('TC_WISHLIST_001 - Verify clicking on the Wishlist URL navigates user to the Wishlist screen.', () => {
        wishlist.wishList_Hyperlink();
    });

    it('TC_WISHLIST_002 - Verify Users should be able to remove an item from the Wishlist screen using the Remove checkbox.', () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        wishlist.addtoWishListItem();
        wishlist.wishList_Hyperlink();
        wishlist.removeItemWishlist();
    });

    it('TC_WISHLIST_003 - Verify Users should be able to remove an item from the Wishlist screen using the Remove checkbox', () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        wishlist.addtoWishListItem();
        wishlist.wishList_Hyperlink();
    });

    it('TC_WISHLIST_004 - Verify Users should be able to share the item(s) in their wishlist through the Email a Friend button.', () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        wishlist.addtoWishListItem();
        wishlist.friendWishlistEmail();
    });

    it('TC_WISHLIST_005 - Verify User should be able to use the wishlist link to view the item(s) added to their Wishlist', () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        wishlist.wishList_Hyperlink();
    });

    it('TC_WISHLIST_006 - Verify product name hyperlink exists and when click on it user is navigated to the product details page', () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        wishlist.productUrl();
    });

    it('TC_WISHLIST_007 - Verify User should be able to increase or decrease the quantity using the "Qty:" textbox', () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        wishlist.productUrl();
        wishlist.enterQuantity('2');
    });

    it('TC_WISHLIST_008 - Verify that the wishlist count is updated according to the total quantity of all items in the wishlist', () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        wishlist.productUrl();
        wishlist.enterQuantity('2');
        wishlist.wishListCountVerification();
    });

    it('TC_WISHLIST_009 - Validate Total amount', () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        wishlist.clickJewelryFirstProduct();
        wishlist.enterLengthCm('10');
        wishlist.jewelryEnterQuantity('5');
        wishlist.clickJewelryWishLishButton();
        wishlist.wishList_Hyperlink();
        wishlist.verifyCalculatedTotal();
    });

    it("TC_WISHLIST_010 - Verify and Validate Product Details", () => {
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        wishlist.clickJewelryFirstProduct();
        wishlist.enterLengthCm('20');
        wishlist.selectPendantOption("None");
        wishlist.jewelryEnterQuantity('50');
        wishlist.clickJewelryWishLishButton();
        wishlist.logJewelryProductDetails();
    });

    it('TC_WISHLIST_011 - Verify setting Quantity to 0', () => {
        myAccount.enterLoginDetails("user@t.com", "123456");
        loginPage.clickOnLoginButton();
        wishlist.clickJewelryFirstProduct();
        wishlist.enterLengthCm('20');
        wishlist.selectPendantOption("None");
        wishlist.jewelryEnterQuantity('50');
        wishlist.clickJewelryWishLishButton();
        wishlist.wishList_Hyperlink();
        wishlist.forResetEnteredQuantity('0');
        wishlist.clickUpdateWishlistButton();
        wishlist.verifyWishlistEmpty();
    });

    it('TC_WISHLIST_012 - Increase Quantity to more than max', () => {
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        wishlist.clickJewelryFirstProduct();
        wishlist.enterLengthCm('20');
        wishlist.selectPendantOption("None");
        wishlist.jewelryEnterQuantity('60');
        wishlist.clickJewelryWishLishButton();
        wishlist.alertErrorMessage();
    });
    
    it('TC_WISHLIST_013: Verify adding duplicate product(s)', () => {
        loginPage.accessApplication();
        searchPage.typeInSearchTextBox("3rd album");
        searchPage.clickSearchButton();
        wishlist.clickOnProductTitle();
        wishlist.add3rdAlbumToWishlistBtn();
        wishlist.updateProductQuantity(15);
        wishlist.verifyWishlistCount('(16)'); // The initial count was 1, so 1 + 15 = 16
        wishlist.wishList_Hyperlink();
        wishlist.verifySingleProductAndQuantity(16); // Verify that only one product exists and quantity is 16
    });

    it('TC_WISHLIST_014: Verify Wishlist is persistent', () => {
        loginPage.accessApplication();
        searchPage.typeInSearchTextBox("3rd album");
        searchPage.clickSearchButton();
        wishlist.clickOnProductTitle();
        wishlist.add3rdAlbumToWishlistBtn();
        wishlist.verifyWishlistCount('(1)');
        cy.reload();
        wishlist.verifyWishlistCount('(1)');
    });

    it('TC_WISHLIST_015: Add item(s) to Wishlist', () => {
        loginPage.accessApplication();
        searchPage.typeInSearchTextBox("Black & White Diamond Heart");
        searchPage.clickSearchButton();
        wishlist.clickOnProductTitle();
        wishlist.addBlackAndWhiteDiamondHeartToWishlistBtn();
        wishlist.wishList_Hyperlink();
        wishlist.verifySingleProductAndQuantity(1);
    });

    it('TC_WISHLIST_016: Verify Empty Wishlist', () => {
        loginPage.accessApplication();
        wishlist.wishList_Hyperlink();
        wishlist.verifyEmptyWishlistMessage();
    });

    it('TC_WISHLIST_017: Update Wishlist - modify quantity and remove items', () => {
        loginPage.accessApplication();
        searchPage.typeInSearchTextBox("3rd album");
        searchPage.clickSearchButton();
        wishlist.clickOnProductTitle();
        wishlist.add3rdAlbumToWishlistBtn();
        searchPage.typeInSearchTextBox("Black & White Diamond Heart");
        searchPage.clickSearchButton();
        wishlist.clickOnProductTitle();
        wishlist.addBlackAndWhiteDiamondHeartToWishlistBtn();
        wishlist.wishList_Hyperlink();
        wishlist.removeProductByIndex(0);
        wishlist.clickUpdateWishlistButton();
        wishlist.verifySingleProductAndQuantity(1);
    });

    it('TC_WISHLIST_018: Update Wishlist Count and Quantity using Enter Key', () => {
        loginPage.accessApplication();
        searchPage.typeInSearchTextBox("3rd album");
        searchPage.clickSearchButton();
        wishlist.clickOnProductTitle();
        wishlist.add3rdAlbumToWishlistBtn();
        wishlist.wishList_Hyperlink();
        wishlist.updateQuantityWithEnterKey(0,15);
        wishlist.verifySingleProductAndQuantity(15);
    });

    it('TC_WISHLIST_019: Add multiple items to Cart from Wishlist', () => {
        loginPage.accessApplication();
        searchPage.typeInSearchTextBox("3rd album");
        searchPage.clickSearchButton();
        wishlist.clickOnProductTitle();
        wishlist.add3rdAlbumToWishlistBtn();
        searchPage.typeInSearchTextBox("Black & White Diamond Heart");
        searchPage.clickSearchButton();
        wishlist.clickOnProductTitle();
        wishlist.addBlackAndWhiteDiamondHeartToWishlistBtn();
        wishlist.wishList_Hyperlink();
        wishlist.selectProductsToAddToCart();
        wishlist.clickAddToCartButton();
        wishlist.verifyWishlistCount('(0)');
    });

    it('TC_WISHLIST_020: Remove multiple items from Wishlist', () => {
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        //loginPage.accessApplication();
        //searchPage.typeInSearchTextBox("3rd album");
        //searchPage.clickSearchButton();
        //wishlist.clickOnProductTitle();
        //wishlist.add3rdAlbumToWishlistBtn();
        wishlist.wishList_Hyperlink();
        wishlist.removeAllProducts();
        wishlist.clickUpdateWishlistButton();
        wishlist.verifyEmptyWishlistMessage();
    });

});