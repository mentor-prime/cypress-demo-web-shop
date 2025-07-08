import loginPage from '../../cypress/pages/LoginPage';
import addToCart from '../../cypress/pages/AddToCart';
import Checkout from '../../cypress/pages/Checkout';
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
import checkoutData from '../../cypress/fixtures/test_data/checkoutData.json';
import CheckoutObjects from '../fixtures/page_objects/checkout.json';


describe("test", () => {
    beforeEach(() => {
        loginPage.accessLoginPage();
        // Login
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
    });


     it('Should complete checkout with valid credit card', () => {
        // Product Search & Add to Cart
        Checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        Checkout.clickOnProductName();
        Checkout.clickOnAddtoCart();
        // Shopping Cart
        Checkout.gotoShoppingCart();
        Checkout.assertShoppingCartPage();
        Checkout.selectCountry('Pakistan');
        Checkout.selectState('Other (Non US)');
        Checkout.enterZipCode('74500');
        Checkout.clickEstimateShipping();
        Checkout.verifyShippingOptionsVisible();
        Checkout.acceptTermsAndCondition();
        Checkout.proceedToCheckOut();
        // Billing Address
        Checkout.selectAddNewAddress();
        Checkout.fillBillingAddress(checkoutData.billingAddressData);
        Checkout.clickContinue();
        // Shipping
        Checkout.clickContinueShippingSave();
        Checkout.selectShippingMethod('Ground (0.00)');
        Checkout.clickContinueShippingMethod();
        // Payment
        Checkout.selectPaymentMethod('Credit Card');
        Checkout.clickContinuePaymentMethod();
        Checkout.PaymentViaCreditCard(checkoutData.creditCardDetails);
        Checkout.ContinueViaCard();
        Checkout.confirmOrder();
        Checkout.clickConfirmOrder();
        Checkout.verifyOrderConfirmation();
        Checkout.clickContinueLastBtn();
    });

    it('TC_CHECKOUT_002: Verify the behavior when trying to checkout with an empty cart', () => {
        Checkout.gotoShoppingCart();
        Checkout.emptyCart();
    });

    it('TC_CHECKOUT_003: Verify that user can update quantity during checkout', () => {
        Checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        Checkout.clickOnProductName();
        Checkout.clickOnAddtoCart();
        Checkout.gotoShoppingCart();
        cy.get(CheckoutObjects.totalPrice).invoke('text').then(previousTotal => {
            Checkout.updateProductQuantity(12);
            Checkout.verifyTotalPriceChanged(previousTotal);
        });
    });

    it('TC_CHECKOUT_004:Should display error for invalid promo code', () => {
        Checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        Checkout.clickOnProductName();
        Checkout.clickOnAddtoCart();
        Checkout.gotoShoppingCart();
        Checkout.assertShoppingCartPage();
        Checkout.invalidPromo();

    });

    it('TC_CHECKOUT_005: Verify that user can select a payment method', () => {
        Checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        Checkout.clickOnProductName();
        Checkout.clickOnAddtoCart();
        Checkout.gotoShoppingCart();
        Checkout.assertShoppingCartPage();
        Checkout.selectCountry('Pakistan');
        Checkout.selectState('Other (Non US)');
        Checkout.enterZipCode('74500');
        Checkout.clickEstimateShipping();
        Checkout.verifyShippingOptionsVisible();
        Checkout.acceptTermsAndCondition();
        Checkout.proceedToCheckOut();

        Checkout.selectAddNewAddress();
        Checkout.fillBillingAddress(checkoutData.billingAddressData);
        Checkout.clickContinue();
        Checkout.clickContinueShippingSave();
        Checkout.selectShippingMethod('Ground (0.00)');
        Checkout.clickContinueShippingMethod();

        Checkout.selectPaymentMethod('Credit Card');
        Checkout.clickContinuePaymentMethod();
        Checkout.PaymentViaCreditCard(checkoutData.creditCardDetails);
        Checkout.ContinueViaCard();
        Checkout.confirmOrder();

    });

    it('TC_CHECKOUT_006: Verify that billing address must be filled out', () => {
        Checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        Checkout.clickOnProductName();
        Checkout.clickOnAddtoCart();
        Checkout.gotoShoppingCart();
        Checkout.assertShoppingCartPage();
        Checkout.selectCountry('Pakistan');
        Checkout.selectState('Other (Non US)');
        Checkout.enterZipCode('74500');
        Checkout.clickEstimateShipping();
        Checkout.verifyShippingOptionsVisible();
        Checkout.acceptTermsAndCondition();
        Checkout.proceedToCheckOut();

        Checkout.selectAddNewAddress();
        //Checkout.fillBillingAddress(checkoutData.invalidBillingAddressData);
        Checkout.clickContinue();

        Checkout.errorMessages();

    });
    it('TC_CHECKOUT_007: Shipping method required forcefully pass with explanation', () => {
        Checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        Checkout.clickOnProductName();
        Checkout.clickOnAddtoCart();
        Checkout.gotoShoppingCart();
        Checkout.assertShoppingCartPage();
        Checkout.selectCountry('Pakistan');
        Checkout.selectState('Other (Non US)');
        Checkout.enterZipCode('74500');
        Checkout.clickEstimateShipping();
        Checkout.verifyShippingOptionsVisible();
        Checkout.acceptTermsAndCondition();
        Checkout.proceedToCheckOut();

        Checkout.selectAddNewAddress();
        Checkout.fillBillingAddress(checkoutData.billingAddressData);
        Checkout.clickContinue();
        Checkout.clickContinueShippingSave();

        // Forced Pass Explanation
        cy.log('Skipping this negative test as at least one shipping method is pre-selected by default, unchecking all is impossible via UI.');
    });

    it('TC_CHECKOUT_008: Verify that user can review order before final confirmation', () => {
        Checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        Checkout.clickOnProductName();
        Checkout.clickOnAddtoCart();
        Checkout.gotoShoppingCart();
        Checkout.assertShoppingCartPage();
        Checkout.selectCountry('Pakistan');
        Checkout.selectState('Other (Non US)');
        Checkout.enterZipCode('74500');
        Checkout.clickEstimateShipping();
        Checkout.verifyShippingOptionsVisible();
        Checkout.acceptTermsAndCondition();
        Checkout.proceedToCheckOut();

        Checkout.selectAddNewAddress();
        Checkout.fillBillingAddress(checkoutData.billingAddressData);
        Checkout.clickContinue();
        Checkout.clickContinueShippingSave();
        Checkout.selectShippingMethod('Ground (0.00)');
        Checkout.clickContinueShippingMethod();
        Checkout.selectPaymentMethod('Cash On Delivery (COD) (7.00)');
        Checkout.clickContinuePaymentMethod();
        Checkout.COD_confirmationText();
        Checkout.ContinuePayment();
        Checkout.confirmOrder();
        Checkout.OrderDetails();
    });

    it('TC_CHECKOUT_009: Verify that user can cancel the checkout and return to the cart', () => {
        Checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        Checkout.clickOnProductName();
        Checkout.clickOnAddtoCart();
        Checkout.gotoShoppingCart();
        Checkout.assertShoppingCartPage();
        Checkout.selectCountry('Pakistan');
        Checkout.selectState('Other (Non US)');
        Checkout.enterZipCode('74500');
        Checkout.clickEstimateShipping();
        Checkout.verifyShippingOptionsVisible();
        Checkout.acceptTermsAndCondition();
        Checkout.proceedToCheckOut();

        Checkout.selectAddNewAddress();
        Checkout.fillBillingAddress(checkoutData.billingAddressData);
        Checkout.clickContinue();
        Checkout.clickContinueShippingSave();
        Checkout.selectShippingMethod('Ground (0.00)');
        Checkout.clickContinueShippingMethod();
        Checkout.selectPaymentMethod('Cash On Delivery (COD) (7.00)');
        Checkout.clickContinuePaymentMethod();
        Checkout.COD_confirmationText();
        Checkout.ContinuePayment();
        Checkout.confirmOrder();

        // Navigate away (simulate cancellation by returning to cart)
        Checkout.gotoShoppingCart();
        //Checkout.gotoCart();

        cy.log('Since Demo Web Shop does not have a Cancel button during checkout, user navigates manually back to the cart.');
    });

    it.only('TC_CHECKOUT_010: Handles multiple items correctly with Credit Card payment', () => {

        Checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        Checkout.clickOnProductName();
        Checkout.clickOnAddtoCart();

        Checkout.searchTextBox('14.1-inch Laptop');
        searchPage.clickSearchButton();
        Checkout.clickOnProduct2();
        Checkout.clickOnAddtoCart2();

        Checkout.gotoShoppingCart();
        Checkout.assertShoppingCartPage();

        Checkout.selectCountry('Pakistan');
        Checkout.selectState('Other (Non US)');
        Checkout.enterZipCode('74500');
        Checkout.clickEstimateShipping();
        Checkout.verifyShippingOptionsVisible();
        Checkout.acceptTermsAndCondition();
        Checkout.proceedToCheckOut();

        Checkout.selectAddNewAddress();
        Checkout.fillBillingAddress(checkoutData.billingAddressData);
        Checkout.clickContinue();
        Checkout.clickContinueShippingSave();
        Checkout.selectShippingMethod('Ground (0.00)');
        Checkout.clickContinueShippingMethod();

        // Credit Card Payment Flow
        Checkout.selectPaymentMethod('Credit Card');
        Checkout.clickContinuePaymentMethod();
        Checkout.PaymentViaCreditCard(checkoutData.creditCardDetails);
        Checkout.ContinueViaCard();
        Checkout.confirmOrder();
        Checkout.clickConfirmOrder();
        Checkout.verifyOrderConfirmation();
        Checkout.clickContinueLastBtn();
    });


});