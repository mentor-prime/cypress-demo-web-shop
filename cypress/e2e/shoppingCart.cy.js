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
import ShoppingCart from '../../cypress/pages/ShoppingCart';
import CheckoutObjects from '../../cypress/fixtures/page_objects/checkout.json';

describe("Demo Web Shop Shopping Cart Tests", () => {
    beforeEach(() => {
        loginPage.accessApplication();
        loginPage.accessLoginPage();
    });

    it("TC_ShoppingCart_001 - Valid checkout",()=>{
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        ShoppingCart.validCheckout();
    });

    it("TC_ShoppingCart_002 - Continue shopping",()=>{
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        ShoppingCart.validCheckout();
        cy.log('Continue shopping')
    });

    it("TC_ShoppingCart_003 - Remove Item from Cart",()=>{
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        shoppingCart.addtoShoopingCart();
        ShoppingCart.itemRemoveble();
    });

    it("TC_ShoppingCart_004 - Updtae Qty on cart page",()=>{
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        shoppingCart.increaseQuantity('2');
    });

    it('TC_ShoppingCart_005: Verify the behavior when trying to checkout with an empty cart', () => {
        checkout.gotoShoppingCart();
        checkout.emptyCart();
    });

    it('TC_ShoppingCart_006: verify whether the price of the products changing according to the quantity during shipping', () => {
        checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        checkout.clickOnProductName();
        checkout.clickOnAddtoCart();
        checkout.gotoShoppingCart();
        cy.get(CheckoutObjects.totalPrice).invoke('text').then(previousTotal => {
            checkout.updateProductQuantity(12);
            checkout.verifyTotalPriceChanged(previousTotal);
        });
    });

   it('TC_ShoppingCart_007: moving to checkout without agreeing to the terms and conditions', () => {
        checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        checkout.clickOnProductName();
        checkout.clickOnAddtoCart();
        // Shopping Cart
        checkout.gotoShoppingCart();
        checkout.assertShoppingCartPage();
        checkout.selectCountry('Pakistan');
        checkout.selectState('Other (Non US)');
        checkout.enterZipCode('74500');
        checkout.clickEstimateShipping();
        checkout.verifyShippingOptionsVisible();
        checkout.proceedToCheckOut();
        shoppingCart.verifyTermsErrorMessageDisplayed();
    });

    it.only('TC_ShoppingCart_008: Verify user is able to navigate to specific product in cart by clicking on its title',  () => {
        checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        checkout.clickOnProductName();
        checkout.clickOnAddtoCart();
        // Shopping Cart
        checkout.gotoShoppingCart();
        checkout.assertShoppingCartPage();
        checkout.clickOnProductNameFromCart();
        checkout.assertProductName();

});

});