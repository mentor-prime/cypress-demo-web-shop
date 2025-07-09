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
import checkoutData from '../../cypress/fixtures/test_data/checkoutData.json';

describe("test", () => {

      beforeEach(() => {
            loginPage.accessLoginPage();
            // Login
            loginPage.enterCredentials();
            loginPage.verifyUserLoggedIn();
            loginPage.clickOnLoginButton();
      });

      it('TC_SHIPPING_001: Verify that basic shipping option works correctly', () => {
            checkout.searchTextBox('Smartphone');
            searchPage.clickSearchButton();
            checkout.clickOnProductName();
            checkout.clickOnAddtoCart();
            checkout.gotoShoppingCart();
            checkout.assertShoppingCartPage();
            checkout.selectCountry('Pakistan');
            checkout.selectState('Other (Non US)');
            checkout.enterZipCode('74500');
            checkout.clickEstimateShipping();
            checkout.verifyShippingOptionsVisible();
            checkout.acceptTermsAndCondition();
            checkout.proceedToCheckOut();
            checkout.selectAddNewAddress();
            checkout.fillBillingAddress(checkoutData.billingAddressData);
            checkout.clickContinue();
            checkout.clickContinueShippingSave();
            checkout.selectShippingMethod('Ground (0.00)');
            checkout.clickContinueShippingMethod();
            checkout.selectPaymentMethod('Credit Card');
            checkout.clickContinuePaymentMethod();
            checkout.PaymentViaCreditCard(checkoutData.creditCardDetails);
            checkout.ContinueViaCard();
            checkout.confirmOrder();
            checkout.clickConfirmOrder();
            checkout.verifyOrderConfirmation();
            checkout.clickContinueLastBtn();
      });

      it('TC_SHIPPING_002: Verify availability of express shipping options', () => {
            checkout.searchTextBox('Smartphone');
            searchPage.clickSearchButton();
            checkout.clickOnProductName();
            checkout.clickOnAddtoCart();
            checkout.gotoShoppingCart();
            checkout.assertShoppingCartPage();
            checkout.selectCountry('Pakistan');
            checkout.selectState('Other (Non US)');
            checkout.enterZipCode('74500');
            checkout.clickEstimateShipping();
            checkout.verifyShippingOptionsVisible();
            checkout.acceptTermsAndCondition();
            checkout.proceedToCheckOut();
            checkout.selectAddNewAddress();
            checkout.fillBillingAddress(checkoutData.billingAddressData);
            checkout.clickContinue();
            checkout.clickContinueShippingSave();
            checkout.selectShippingMethod('Next Day Air (0.00)');
            checkout.clickContinueShippingMethod();
            checkout.selectPaymentMethod('Credit Card');
            checkout.clickContinuePaymentMethod();
            checkout.PaymentViaCreditCard(checkoutData.creditCardDetails);
            checkout.ContinueViaCard();
            checkout.confirmOrder();
            checkout.clickConfirmOrder();
            checkout.verifyOrderConfirmation();
            checkout.clickContinueLastBtn();
      });

      it('TC_SHIPPING_003: Verify that user can change shipping option before finalizing order', () => {
            checkout.searchTextBox('Smartphone');
            searchPage.clickSearchButton();
            checkout.clickOnProductName();
            checkout.clickOnAddtoCart();
            checkout.gotoShoppingCart();
            checkout.assertShoppingCartPage();
            checkout.selectCountry('Pakistan');
            checkout.selectState('Other (Non US)');
            checkout.enterZipCode('74500');
            checkout.clickEstimateShipping();
            checkout.verifyShippingOptionsVisible();
            checkout.acceptTermsAndCondition();
            checkout.proceedToCheckOut();
            checkout.selectAddNewAddress();
            checkout.fillBillingAddress(checkoutData.billingAddressData);
            checkout.clickContinue();
            checkout.clickContinueShippingSave();
            checkout.selectShippingMethod('Ground (0.00)');
            checkout.clickContinueShippingMethod();
      });

      it('TC_SHIPPING_004: Verify that shipping cost is calculated correctly', () => {
            checkout.searchTextBox('Smartphone');
            searchPage.clickSearchButton();
            checkout.clickOnProductName();
            checkout.clickOnAddtoCart();
            checkout.gotoShoppingCart();
            checkout.assertShoppingCartPage();
            checkout.selectCountry('Pakistan');
            checkout.selectState('Other (Non US)');
            checkout.enterZipCode('74500');
            checkout.clickEstimateShipping();
            checkout.verifyShippingOptionsVisible();
            checkout.acceptTermsAndCondition();
            checkout.proceedToCheckOut();
            checkout.selectAddNewAddress();
            checkout.fillBillingAddress(checkoutData.billingAddressData);
            checkout.clickContinue();
            checkout.clickContinueShippingSave();
            checkout.selectShippingMethod('Next Day Air');
            checkout.clickContinueShippingMethod();
            checkout.selectPaymentMethod('Credit Card');
            checkout.clickContinuePaymentMethod();
            checkout.PaymentViaCreditCard(checkoutData.creditCardDetails);
            checkout.ContinueViaCard();
            checkout.confirmOrder();
            checkout.clickConfirmOrder();
            checkout.verifyOrderConfirmation();
            checkout.OrderConfirmationMsg();
            checkout.assertOrderDetails();
      });

      it('TC_SHIPPING_009 - Verify that estimated shipping time is displayed', () => {
            checkout.searchTextBox('Smartphone');
            searchPage.clickSearchButton();
            checkout.clickOnProductName();
            checkout.clickOnAddtoCart();
            checkout.gotoShoppingCart();
            checkout.assertShoppingCartPage();
            checkout.selectCountry('Pakistan');
            checkout.selectState('Other (Non US)');
            checkout.enterZipCode('74500');
            checkout.clickEstimateShipping();
            shipping.verifyEstimatedShippingTime();
      });

      it('TC_SHIPPING_010 - Verify that free shipping is applied when applicable', () => {
            checkout.searchTextBox('Smartphone');
            searchPage.clickSearchButton();
            checkout.clickOnProductName();
            checkout.clickOnAddtoCart();
            checkout.gotoShoppingCart();
            checkout.assertShoppingCartPage();
            checkout.selectCountry('Pakistan');
            checkout.selectState('Other (Non US)');
            checkout.enterZipCode('74500');
            checkout.verifyShippingOptionsVisible();
            checkout.acceptTermsAndCondition();
            checkout.proceedToCheckOut();
            checkout.selectAddNewAddress();
            checkout.fillBillingAddress(checkoutData.billingAddressData);
            checkout.clickContinue();
            checkout.clickContinueShippingSave();
            checkout.selectShippingMethod('Next Day Air (0.00)');
            checkout.clickContinueShippingMethod()
            shipping.clickOnContinuePaymentMethod();
            checkout.ContinuePayment();
            checkout.confirmOrder();
            shipping.verifyShippingFree();
      });

      it('TC_SHIPPING_011 - Verify user is able to select Check / Money Order as their payment option', () => {
           checkout.searchTextBox('Smartphone');
            searchPage.clickSearchButton();
            checkout.clickOnProductName();
            checkout.clickOnAddtoCart();
            checkout.gotoShoppingCart();
            checkout.assertShoppingCartPage();
            checkout.selectCountry('Pakistan');
            checkout.selectState('Other (Non US)');
            checkout.enterZipCode('74500');
            checkout.verifyShippingOptionsVisible();
            checkout.acceptTermsAndCondition();
            checkout.proceedToCheckOut();
            checkout.selectAddNewAddress();
            checkout.fillBillingAddress(checkoutData.billingAddressData);
            checkout.clickContinue();
            checkout.clickContinueShippingSave();
            checkout.selectShippingMethod('Next Day Air');
            checkout.clickContinueShippingMethod();
            checkout.selectPaymentMethod('Check');
            shipping.verifyPaymentMethodIsSelected('Check');
            shipping.clickOnContinuePaymentMethod();
            shipping.verifyPaymentInfoMessage();
            checkout.ContinuePayment();
            checkout.confirmOrder();
            checkout.clickConfirmOrder();

      });
      
      it('TC_SHIPPING_012 - Verify user is able to select Credit Card as their payment option',()=>{
            checkout.searchTextBox('Smartphone');
            searchPage.clickSearchButton();
            checkout.clickOnProductName();
            checkout.clickOnAddtoCart();
            checkout.gotoShoppingCart();
            checkout.assertShoppingCartPage();
            checkout.selectCountry('Pakistan');
            checkout.selectState('Other (Non US)');
            checkout.enterZipCode('74500');
            checkout.clickEstimateShipping();
            checkout.verifyShippingOptionsVisible();
            checkout.acceptTermsAndCondition();
            checkout.proceedToCheckOut();
            checkout.selectAddNewAddress();
            checkout.fillBillingAddress(checkoutData.billingAddressData);
            checkout.clickContinue();
            checkout.clickContinueShippingSave();
            checkout.selectShippingMethod('Next Day Air');
            checkout.clickContinueShippingMethod();
            checkout.selectPaymentMethod('Credit Card');
            shipping.verifyPaymentMethodIsSelected('Credit Card');
            shipping.clickOnContinuePaymentMethod();
            checkout.PaymentViaCreditCard(checkoutData.creditCardDetails);
            checkout.ContinueViaCard();
            checkout.confirmOrder();
            checkout.clickConfirmOrder();
      });

});