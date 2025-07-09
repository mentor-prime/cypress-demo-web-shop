import LoginObjects from '../fixtures/page_objects/login.json';
import AddToCartObjects from '../fixtures/page_objects/addToCart.json';
import DashboardObjects from '../fixtures/page_objects/dashboard.json';
import CheckoutObjects from '../fixtures/page_objects/checkout.json';
import MyAccountObjects from '../fixtures/page_objects/myAccount.json';
import PRObjects from '../fixtures/page_objects/passwordRecovery.json';
import PDPObjects from '../fixtures/page_objects/pdp.json';
import PLPObjects from '../fixtures/page_objects/plp.json';
import RegisterPageObjects from '../fixtures/page_objects/registerPage.json';
import SearchPageObjects from '../fixtures/page_objects/searchPage.json';
import ShippingObjects from '../fixtures/page_objects/shipping.json';
import ShoppingCartObjects from '../fixtures/page_objects/shoppingCart.json';
import WishlistObjects from '../fixtures/page_objects/wishlist.json';



class Checkout{
   static gotoShoppingCart() {
        cy.get(CheckoutObjects.shoppingCartButton).click();
    }
    static searchTextBox(searchTerm) {
        cy.get(CheckoutObjects.searchBoxText).clear().type(searchTerm);
    }
    static clickOnProductName() {
        cy.get(CheckoutObjects.ProductName).click();
    }
    static assertProductName(){
        cy.get(CheckoutObjects.assertProductName).should('contain.text', 'Smartphone');
    }
    static clickOnProductNameFromCart() {
        cy.get(CheckoutObjects.assertProductName).click();
    }
    static clickOnAddtoCart() {
        cy.get(CheckoutObjects.addToCartBtn).click();
    }
    static clickOnAddtoCart2() {
        cy.get(CheckoutObjects.addToCartBtn2).click();
    }
    static clickOnProduct2() {
        cy.get(CheckoutObjects.assertProductName).click();
    }
    static assertShoppingCartPage() {
        cy.get(CheckoutObjects.shoppingCartPage).should('contain.text', 'Shopping cart');
    }

    static selectCountry(country) {
        cy.get(CheckoutObjects.countryDropdown).select(country);
    }

    static selectState(state) {
        cy.get(CheckoutObjects.stateDropdown).select(state);
    }

    static enterZipCode(zip) {
        cy.get(CheckoutObjects.zipCodeField).clear().type(zip);
    }

    static clickEstimateShipping() {
        cy.get(CheckoutObjects.estimateButton).click();
    }

    static verifyShippingOptionsVisible() {
        cy.get(CheckoutObjects.shippingOptions).should('be.visible');
    }

    static acceptTermsAndCondition() {
        cy.get(CheckoutObjects.termsAndCondition).click().should('be.checked');
    }

    static proceedToCheckOut() {
        cy.get(CheckoutObjects.checkOut).click();
    }

    static selectAddNewAddress() {
        cy.get(CheckoutObjects.billingAddressDropdown).select('New Address');
    }

    static fillBillingAddress(data) {
        cy.get(CheckoutObjects.firstNameField).clear().type(data.firstName);
        cy.get(CheckoutObjects.lastNameField).clear().type(data.lastName);
        cy.get(CheckoutObjects.emailField).clear().type(data.email);
        cy.get(CheckoutObjects.countryDropdownB).select(data.country);

        cy.get(CheckoutObjects.stateDropdownB).then($el => {
            if ($el.is(':visible')) {
                cy.wrap($el).select(data.state);
            }
        });

        cy.get(CheckoutObjects.cityField).clear().type(data.city);
        cy.get(CheckoutObjects.address1Field).clear().type(data.address1);
        cy.get(CheckoutObjects.zipField).clear().type(data.zip);
        cy.get(CheckoutObjects.phoneField).clear().type(data.phone);
    }

    static clickContinue() {
        cy.get(CheckoutObjects.continueButton).click();
    }

    static clickContinueShippingSave() {
        cy.get(CheckoutObjects.continueShippingsaveBtn).click();
    }

    static selectShippingMethod(method = 'Ground (0.00)') {
        if (method.includes('Ground')) {
            cy.get(CheckoutObjects.groundShippingOption).check();
        } else if (method.includes('Next Day')) {
            cy.get(CheckoutObjects.nextDayShippingOption).check();
        } else if (method.includes('2nd Day')) {
            cy.get(CheckoutObjects.secondDayShippingOption).check();
        }
    }

    static clickContinueShippingMethod() {
        cy.get(CheckoutObjects.continueShippingMethod).click();
    }

    static selectPaymentMethod(method = 'Cash On Delivery (COD) (7.00)') {
        if (method.includes('Cash')) {
            cy.get(CheckoutObjects.COD).check();
        } else if (method.includes('Check')) {
            cy.get(CheckoutObjects.Check_MoneyOrder).check();
        } else if (method.includes('Credit Card')) {
            cy.get(CheckoutObjects.creditCard).check();
        } else if (method.includes('Purchase Order')) {
            cy.get(CheckoutObjects.purchaseOrderBtn).check();
        }
    }

    static clickContinuePaymentMethod() {
        cy.get('#shipping-buttons-container > .button-1').click();
    }

    static PaymentViaCreditCard(cardData) {
        cy.get(CheckoutObjects.cardType).select(cardData.cardType);
        cy.get(CheckoutObjects.cardHolderName).clear().type(cardData.holderName);
        cy.get(CheckoutObjects.cardNumber).clear().type(cardData.cardNumber);
        cy.get(CheckoutObjects.expireMonth).select(cardData.expireMonth);
        cy.get(CheckoutObjects.expireYear).select(cardData.expireYear);
        cy.get(CheckoutObjects.cardCode).clear().type(cardData.cardCode);
    }

    static ContinueViaCard() {
        cy.get(CheckoutObjects.continuePaymentViaCard).click();
    }

    static confirmOrder() {
        cy.get(CheckoutObjects.assertConfirmOrder).should('contain.text', 'Confirm order');
    }

    static clickConfirmOrder() {
        cy.get(CheckoutObjects.confirmBtn).click();
    }

    static verifyOrderConfirmation() {
        cy.get(CheckoutObjects.assertOrderConfirmation).should('contain.text', 'successfully processed');
    }

    static clickContinueLastBtn() {
        cy.get(CheckoutObjects.lastBtn).click();
    }
    static emptyCart() {
        cy.get(CheckoutObjects.assertCart).should('contain.text', 'Your Shopping Cart is empty!');
    }
    static updateProductQuantity(quantity) {
        cy.get(CheckoutObjects.qtyInput).clear().type(quantity);
        cy.get(CheckoutObjects.updateCartButton).click();
    }
    static verifyTotalPriceChanged(previousPrice) {
        cy.get(CheckoutObjects.totalPrice).invoke('text').then(newPrice => {
            expect(newPrice.trim()).not.eq(previousPrice.trim());
            cy.log(`Updated Price: ${newPrice.trim()}`);
        });
    }
    static invalidPromo() {
        cy.get(CheckoutObjects.promoCode).clear().type('123456');
        cy.get(CheckoutObjects.promoBtn).click();
        cy.get(CheckoutObjects.errorMsg)
            .should('contain.text', "The coupon code you entered couldn't be applied to your order");
    }
     static errorMessages() {
        //cy.get(CheckoutObjects.firstNameError).should('contain.text', 'First name is required');
        //cy.get(CheckoutObjects.lastNameError).should('contain.text', 'Last name is required');
        //cy.get(CheckoutObjects.emailError).should('contain.text', 'Email is required');
        cy.get(CheckoutObjects.countryError).should('contain.text', 'Country is required');
        cy.get(CheckoutObjects.cityError).should('contain.text', 'City is required');
        cy.get(CheckoutObjects.streetError).should('contain.text', 'Street address is required');
        cy.get(CheckoutObjects.zipError).should('contain.text', 'Zip / postal code is required');
        cy.get(CheckoutObjects.phoneNoError).should('contain.text', 'Phone is required');
    }
    static COD_confirmationText() {
        cy.get(CheckoutObjects.paymentConfirmationText_COD).should('have.text', 'You will pay by COD');
    }
    static ContinuePayment() {
        cy.get(CheckoutObjects.continuePaymentInfo).click();
    }
    static OrderDetails() {

    cy.log('\n ORDER SUMMARY DETAILS:');

    cy.get('tr.cart-item-row').should('exist').each(($row, index) => {

        cy.wrap($row).find('td.product a.product-name').invoke('text').then(productName => {
            cy.wrap($row).find('td.unit-price span.product-unit-price').invoke('text').then(price => {
                cy.wrap($row).find('td.qty span').eq(1).invoke('text').then(qty => {
                    cy.wrap($row).find('td.subtotal span.product-subtotal').invoke('text').then(total => {

                        cy.log(`→ Product ${index + 1}: ${productName.trim()}`);
                        cy.log(`   Price: ${price.trim()}`);
                        cy.log(`   Quantity: ${qty.trim()}`);
                        cy.log(`   Total: ${total.trim()}\n`);
                    });
                });
            });
        });

    });

    cy.get(CheckoutObjects.subTotal).invoke('text').then(subTotal => {
        cy.log(`Sub-Total: ${subTotal.trim()}`);
    });

    cy.get(CheckoutObjects.shipping).invoke('text').then(shipping => {
        cy.log(`Shipping: ${shipping.trim()}`);
    });

    cy.get(CheckoutObjects.paymentFee).invoke('text').then(paymentFee => {
        cy.log(`Payment Fee: ${paymentFee.trim()}`);
    });

    cy.get(CheckoutObjects.Total).invoke('text').then(totalAmount => {
        cy.log(`Grand Total: ${totalAmount.trim()}`);
    });
     }
     static OrderConfirmationMsg() {
        cy.get(CheckoutObjects.assertOrderConfirmation)
            .should('contain.text', 'Your order has been successfully processed!');
    }
    static assertOrderDetails() {
        cy.get(CheckoutObjects.CheckOrder).click();
        cy.get(CheckoutObjects.OrderInfo).should('have.text', 'Order information');
}

    static assertShippingAddress() {
        cy.get(CheckoutObjects.assertShippingAddress).should('contain.text', 'Shipping address');
    }

    static verifyFirstNameFieldError() {
        cy.get(CheckoutObjects.firstNameError).should('contain.text', 'First name is required');
    }

    static verifyEmailFieldError() {
        cy.get(CheckoutObjects.emailError).should('contain.text', 'Email is required');
    }

    static verifyLastNameFieldError() {
        cy.get(CheckoutObjects.lastNameError).should('contain.text', 'Last name is required');
    }

    static verifyCityFieldError() {
        cy.get(CheckoutObjects.cityError).should('contain.text', 'City is required');
    }

    static clickOrderDetailsLink() {
        cy.get(CheckoutObjects.order_details).click();
    }

    static verifyOrderDetailsVisible() {
        cy.get(CheckoutObjects.order_details_area).should('be.visible');
    }

    static VerifyBillingEmailVisible(expectedEmail) {
        cy.get(CheckoutObjects.BillingEmail).should((input) => {
            const actualEmail = input.val().toLowerCase();
            expect(actualEmail).to.eq(expectedEmail.toLowerCase());
        });
    }



}

export default Checkout;