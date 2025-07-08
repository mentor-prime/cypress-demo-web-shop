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
import usersData from '../../cypress/fixtures/test_data/users.json';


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

    it('TC_CHECKOUT_011 - Verify valid billing address entry', () => {
        Checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        Checkout.clickOnProductName();
        Checkout.clickOnAddtoCart();
        Checkout.gotoShoppingCart();
        Checkout.verifyShippingOptionsVisible();
        Checkout.acceptTermsAndCondition();
        Checkout.proceedToCheckOut();
        Checkout.selectAddNewAddress();
        Checkout.fillBillingAddress(checkoutData.billingAddressData);
        Checkout.clickContinue();
        Checkout.assertShippingAddress();
    });

    it('TC_CHECKOUT_012 - Retrieving data. Wait a few seconds and try to cut or copy again.', () => {
        Checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        Checkout.clickOnProductName();
        Checkout.clickOnAddtoCart();
        Checkout.gotoShoppingCart();
        Checkout.verifyShippingOptionsVisible();
        Checkout.acceptTermsAndCondition();
        Checkout.proceedToCheckOut();
        Checkout.selectAddNewAddress();
        Checkout.fillBillingAddress(checkoutData.missingFirstNameInBillingAddressData);
        Checkout.clickContinue();
        Checkout.verifyFirstNameFieldError();
    });

    it('TC_CHECKOUT_013 - Verify  the behaviour of  billing process leaving the email empty ', () => {
        Checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        Checkout.clickOnProductName();
        Checkout.clickOnAddtoCart();
        Checkout.gotoShoppingCart();
        Checkout.verifyShippingOptionsVisible();
        Checkout.acceptTermsAndCondition();
        Checkout.proceedToCheckOut();
        Checkout.selectAddNewAddress();
        Checkout.fillBillingAddress(checkoutData.missingEmailInBillingAddressData);
        Checkout.clickContinue();
        Checkout.verifyEmailFieldError();
    });

    it('TC_CHECKOUT_014 - verify the behaviour of  billing process without entering last name in billing process', () => {
        Checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        Checkout.clickOnProductName();
        Checkout.clickOnAddtoCart();
        Checkout.gotoShoppingCart();
        Checkout.verifyShippingOptionsVisible();
        Checkout.acceptTermsAndCondition();
        Checkout.proceedToCheckOut();
        Checkout.selectAddNewAddress();
        Checkout.fillBillingAddress(checkoutData.missingLastNameInBillingAddressData);
        Checkout.clickContinue();
        Checkout.verifyLastNameFieldError();
    });

    it('TC_CHECKOUT_015 - Missing city during billing process',()=>{
        Checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        Checkout.clickOnProductName();
        Checkout.clickOnAddtoCart();
        Checkout.gotoShoppingCart();
        Checkout.verifyShippingOptionsVisible();
        Checkout.acceptTermsAndCondition();
        Checkout.proceedToCheckOut();
        Checkout.selectAddNewAddress();
        Checkout.fillBillingAddress(checkoutData.missingCityInBillingAddressData);
        Checkout.clickContinue();
        Checkout.verifyCityFieldError();
    });

    it('TC_CHECKOUT_016 - View order details after confirmed order ',()=>{
        Checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        Checkout.clickOnProductName();
        Checkout.clickOnAddtoCart();
        Checkout.gotoShoppingCart();
        myAccount.clickTermOfServiceCheckbox();
        myAccount.clickCheckoutButton();
        myAccount.clickBillingAdressContinueButton();
        myAccount.clickShippingAddressContinueButton();
        myAccount.clickShippingMethodContinueButton();
        myAccount.clickPaymentMethodContinueButton();
        myAccount.clickPaymentInfoContinueButton();
        myAccount.clickConfirmButton();
        Checkout.clickOrderDetailsLink();
        Checkout.verifyOrderDetailsVisible();
    });

    it('TC_CHECKOUT_017 - Valid Checkout',()=>{
        Checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        Checkout.clickOnProductName();
        Checkout.clickOnAddtoCart();
        Checkout.gotoShoppingCart();
        myAccount.clickTermOfServiceCheckbox();
        myAccount.clickCheckoutButton();
        Checkout.selectAddNewAddress();
        Checkout.VerifyBillingEmailVisible(usersData.username);
    });
});