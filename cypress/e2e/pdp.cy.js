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
import PDP from '../../cypress/pages/PDP';

describe("test", () => {
    beforeEach('', () => {
        loginPage.accessApplication();
    });

    it('TC_PDP_001 - Verify that product details are displayed correctly', () => {
        pdp.productDetailsVisible();
    });

    it('TC_PDP_002 - Verify that product can be added to the cart', () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        pdp.addToCartFunctionality();
    });

    it('TC_PDP_003 - Verify Quantity Update in Cart', () => {
        PDP.addToCartFunctionality();
        PDP.goToShoppingCartPage();
        PDP.enterQuantity(5); // max 5 allowed for this product
        PDP.updateShoppingCartButton();
        PDP.getTotalPrice();
    });

    it("TC_PDP_004 - Verify that product reviews are visible", () => {
        PDP.addToCartFunctionality();
        PDP.getProductReviews();
    });

    it('TC_PDP_005 - Verify that price tags are displayed correctly', () => {
        pdp.productPriceVisible();
    });

    it('TC_PDP_006 - Verify the availability status of the product', () => {
        pdp.productAvailability();
    });

    it('TC_PDP_007 - Compare Product', () => {
        PDP.addToCompareList("Build your own cheap computer");
        PDP.addToCompareList("Elite Desktop PC");
        PDP.verifyProductsInCompareList("Build your own cheap computer", "Elite Desktop PC");
    });

    it("TC_PDP_008 - Email a Friend", () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        PDP.addToCartFunctionality("Gift Card");
        PDP.emailFriend();
    });
    it("TC_PDP_017 - Verify that the product picture is displayed", () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        PDP.productImageVisibility();

    });
    it("TC_PDP_018 - Veirfy user is able to add  a related product to cart", () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        PDP.addRelatedProductsToCart();
    });
    it("TC_PDP_019 - Veirfy user is able to add  a (Customers who bought this item also bought) product to cart", () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        PDP.customemrsWhoBoughtThisAlsoBought()
    });
    it("TC_PDP_020 - verifying whether the virtual gift cart sent or not without providing recipients email and name", () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        PDP.virtualGiftCardClick()
        PDP.entersendernameOnvirtualGiftCard();
        PDP.enterSenderEmailOnvirtualGiftCard();
        PDP.missingRecipientEmailOnvirtualGiftCard();
        PDP.missingRecipientNameOnvirtualGiftCard();
        PDP.clickonAddtoCartForVirtualGiftCard();
        PDP.errorbarDisplay();
        PDP.ErrorBarOnvirtualGiftCard();
    });
    it("TC_PDP_023 -verifying whther on some products user is able to add to cart if the required options are not selected ", () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        PDP.addingtocartwithdefaultselectedoptions();
        PDP.errorbarDisplay();
        PDP.errorOnmissingRequiredOption();
    });
       it.only("TC_PDP_024 -Technical specs shown ", () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
         PDP.verifytechnicalSpecs()
    });
});