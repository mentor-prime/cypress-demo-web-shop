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


describe("test", () => {
    beforeEach(() => {
        loginPage.accessLoginPage();
    });


     it.only('Should complete checkout with valid credit card', () => {

        // Login
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();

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

        // Confirm Order
        Checkout.confirmOrder();
        Checkout.clickConfirmOrder();
        Checkout.verifyOrderConfirmation();
        Checkout.clickContinueLastBtn();
    });

});