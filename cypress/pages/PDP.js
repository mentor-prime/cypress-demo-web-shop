import LoginObjects from '../fixtures/page_objects/login.json';
import AddToCartObjects from '../fixtures/page_objects/addToCart.json';
import DashboardObjects from '../fixtures/page_objects/dashboard.json';
import CheckoutObjects from '../fixtures/page_objects/checkout.json';
import MyAccountObjects from '../fixtures/page_objects/myAccount.json';
import PRObjects from '../fixtures/page_objects/passwordRecovery.json';
import PDPObjects from '../fixtures/page_objects/pdp.json';
import register from '../fixtures/test_data/register.json';
import PLPObjects from '../fixtures/page_objects/plp.json';
import RegisterPageObjects from '../fixtures/page_objects/registerPage.json';
import SearchPageObjects from '../fixtures/page_objects/searchPage.json';
import ShippingObjects from '../fixtures/page_objects/shipping.json';
import ShoppingCartObjects from '../fixtures/page_objects/shoppingCart.json';
import WishlistObjects from '../fixtures/page_objects/wishlist.json';
import users from '../fixtures/test_data/users.json';

class PDP {

    static productPriceVisible() {
        cy.get(PDPObjects.product_prices).should('be.visible');
    }

    static productAvailability() {
        cy.get(PDPObjects.laptop_click).click();
        cy.get(PDPObjects.product_availability).should('contain.text', 'In stock');
    }
    static productDetailsVisible() {
        cy.get(PDPObjects.product_details).should('be.visible');
    }

    static product_Image_Visible() {
        cy.get(PDPObjects.laptop_click).click();
        cy.get(PDPObjects.image_visible).should('be.visible');
    }

    static product_visibility_DifferentDevices() {
        cy.viewport('macbook-15');
        cy.viewport('ipad-2');
        cy.viewport('iphone-x');
        cy.viewport('samsung-note9');
        cy.get(PDPObjects.laptop_click).click();
        cy.get(PDPObjects.image_visible).should('be.visible');
    }

    static addToCartFunctionality() {
        cy.get(PDPObjects.addToCart_button).first().click();
        cy.get(PDPObjects.recipient_name).type(register.first_name);
        cy.get(PDPObjects.recipient_email).type(register.email);
        cy.get(PDPObjects.sender_name).type(register.first_name);
        cy.get(PDPObjects.sender_email).type(register.email);
        cy.get(PDPObjects.productATC_button).click();
    }

    static goToShoppingCartPage() {
        cy.get(PDPObjects.shopping_cart_link).click();
    }

    static updateShoppingCartButton() {
        cy.get(PDPObjects.update_shoppping_cart_button).click();
    }

    static getTotalPrice() {
        cy.get(PDPObjects.product_total_value).then((priceElement) => {
            const totalPrice = priceElement.text();
            cy.log('Total Price:', totalPrice);
        });
    }

    static enterQuantity(value) {
        cy.get(PDPObjects.item_quantity).clear().type(value);
    }

    static getProductReviews() {
        cy.get(PDPObjects.product_reviews).first().then(review => {
            cy.log("Reviews: " + review.text())
        });
    }

    static addToCompareList(productName) {
        cy.get(SearchPageObjects.searchbar).type(productName);
        cy.get(SearchPageObjects.search_button).click();
        cy.get(PDPObjects.product_title).click();
        cy.get(PDPObjects.compare_list_button).click();
    }

    static verifyProductsInCompareList(product1, product2) {
        cy.contains(product1).should('be.visible');
        cy.contains(product2).should('be.visible');
    }

    static friendEmailFunctionality_emptyField(){
        cy.get(PDPObjects.email_friend_button).click();
        cy.get(PDPObjects.personal_message).type("check out this product");
        cy.get(PDPObjects.send_email_friend).click();
        cy.get(PDPObjects.empty_emailfriend_error).should('be.visible');
    }

    static emailFriend() {
        cy.get(PDPObjects.email_friend_button).click();
        cy.get(PDPObjects.friend_email_textbox).type(register.email);
        cy.get(PDPObjects.your_emailtextbox).clear().type(users.username);
        cy.get(PDPObjects.personal_message).type("check out this product");
        cy.get(PDPObjects.send_email_friend).click();
        cy.get(PDPObjects.email_friend_succes_message).should('be.visible');
    }

    static productImageVisibility() {
        cy.get(PDPObjects.laptop_click).click()
        cy.get(PDPObjects.laptop_image).should('be.visible')
        cy.get(PDPObjects.apperalCategory).click()
        cy.get(PDPObjects.apprealShoes).click()
        cy.get(PDPObjects.apperalShoesImg).should('be.visible')
    }

    static addRelatedProductsToCart() {
        cy.get(PDPObjects.electronicsCategory).click()
        cy.get(PDPObjects.cameraPhotoClick).click()
        cy.get(PDPObjects.camcoderClick).click()
        cy.get(PDPObjects.SmartPhoneInRelatedProducts).click()
        cy.get(PDPObjects.SmartPhoneAddToCart).click()
        cy.get(PDPObjects.successNotification).should('be.visible')
        cy.get(PDPObjects.shoppingcartClick).click()
        cy.get(PDPObjects.cartSection).should('be.visible').and('contain.text', 'Smartphone')
    }
    static customemrsWhoBoughtThisAlsoBought() {
        cy.get(PDPObjects.electronicsCategory).click()
        cy.get(PDPObjects.cameraPhotoClick).click()
        cy.get(PDPObjects.camcoderClick).click()
        cy.get(PDPObjects.apperalCategory).click()
        cy.get(PDPObjects.apprealShoes).click()
        cy.get(PDPObjects.apperalShoesImg).should('be.visible')
        cy.get(PDPObjects.apperaAddtoCart).click()
        cy.get(PDPObjects.successNotification).should('be.visible')
        cy.get(PDPObjects.shoppingcartClick).click()
        cy.get(PDPObjects.cartSection).should('be.visible').and('contain.text', "50's Rockabilly Polka Dot Top JR Plus Size")
    }
    static virtualGiftCardClick() {
        cy.get(PDPObjects.virtualGiftCardClick).click()
    }
    static entersendernameOnvirtualGiftCard() {
        cy.get(PDPObjects.sender_name).click().type(users.name)
    }
    static enterSenderEmailOnvirtualGiftCard() {
        cy.get(PDPObjects.sender_email).click().type(users.username)
    }
    static missingRecipientEmailOnvirtualGiftCard() {
        cy.get(PDPObjects.recipient_email).clear().click()
    }
    static missingRecipientNameOnvirtualGiftCard() {
        cy.get(PDPObjects.recipient_name).clear().click()
    }
    static clickonAddtoCartForVirtualGiftCard() {
        cy.get(PDPObjects.clickonAddtoCartForVirtualGiftCard).click()
    }
    static ErrorBarOnvirtualGiftCard() {

        cy.get(PDPObjects.missingNameOnVirtualCard).should('be.visible').and('have.text', 'Enter valid recipient name')
        cy.get(PDPObjects.missingEmialOnVirtualCard).should('be.visible').and('have.text', 'Enter valid recipient email')
    }
    static errorbarDisplay() {
        cy.get(PDPObjects.errorBar).should('be.visible')
    }
    static addingtocartwithdefaultselectedoptions() {
        cy.get(PDPObjects.computerCategory).click()

        cy.get(PDPObjects.desktopClick).click()
        cy.get(PDPObjects.buildYourOwnComputer).click()
        cy.get(PDPObjects.bYOCATC).click()
    }
    static errorOnmissingRequiredOption() {
        cy.get(PDPObjects.missingRequiredOptionErrorText).should('have.text', 'Please select HDD')
    }
    static verifytechnicalSpecs() {
        cy.get(PDPObjects.computerCategory).click()
        cy.get(PDPObjects.desktopClick).click()
        cy.get(PDPObjects.buildYourOwnComputer).click()
        cy.get(PDPObjects.technicalSpecs).should('be.visible').invoke('text').should('not.be.empty')
    }

    static clickOnFirstProduct() {
        cy.get(PDPObjects.product_name).first().find(PDPObjects.product_title).click();
    }

    static bookAddToCartButton() {
        cy.get(PDPObjects.book_atc_button).click();
    }

    static productAddedToCartMessage() {
        cy.get(DashboardObjects.shopping_cart_message).should('be.visible').then((value) => {
            const message = value.text().trim();
            cy.log("Actual Message: " + message);
        });
    }

    static specificItemAddToCart(productName) {
        cy.get(SearchPageObjects.searchbar).type(productName);
        cy.get(SearchPageObjects.search_button).click();
        cy.get(PDPObjects.product_title).first().click();
    }

    static emptyQuantity() {
        cy.get(PDPObjects.item_quantity).clear();
    }

    static computerAddToCartButton() {
        cy.get(PDPObjects.cheap_computer_atc_button).click();
    }

    static verifyEnteredQuantity(expectedValue) {
        cy.get(PDPObjects.item_quantity).should('have.value', expectedValue);
    }

    static verifyProductStartRatingVisible() {
        cy.get(PDPObjects.product_start_rating).should('be.visible');
    }

     static addToCartFunctionalityNoRecipientEmail() {
        cy.get(PDPObjects.addToCart_button).first().click();
        cy.get(PDPObjects.recipient_name).clear().type(register.first_name);
        cy.get(PDPObjects.sender_name).clear().type(register.first_name);
        cy.get(PDPObjects.sender_email).clear().type(register.email);
        cy.get(PDPObjects.productATC_button).click();
    }

    static addToCartFunctionalityNoRecipientName() {
        cy.get(PDPObjects.addToCart_button).first().click();
        cy.get(PDPObjects.recipient_email).type(register.email);
        cy.get(PDPObjects.sender_name).clear().type(register.first_name);
        cy.get(PDPObjects.sender_email).clear().type(register.email);
        cy.get(PDPObjects.productATC_button).click();
    }

}

export default PDP;