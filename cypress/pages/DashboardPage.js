import LoginObjects from '../fixtures/page_objects/login.json';
import AddToCartObCommunity_Poll_Optionsjects from '../fixtures/page_objects/addToCart.json';
import DashboardObjects from '../fixtures/page_objects/dashboard.json';
import CheckoutObjects from '../fixtures/page_objects/checkout.json';
import MyAccountObjects from '../fixtures/page_objects/myAccount.json';
import PRObjects from '../fixtures/page_objects/passwordRecovery.json';
import PDPObjects from '../fixtures/page_objects/pdp.json';
import PLPObjects from '../fixtures/page_objects/plp.json';
import RegisterPageObjects from '../fixtures/page_objects/registerPage.json';
import registerPage from '../../cypress/pages/RegisterPage';
import SearchPageObjects from '../fixtures/page_objects/searchPage.json';
import ShippingObjects from '../fixtures/page_objects/shipping.json';
import ShoppingCartObjects from '../fixtures/page_objects/shoppingCart.json';
import WishlistObjects from '../fixtures/page_objects/wishlist.json';

class DashboardPage {

    static DashboardVisit() {
        cy.visit('/');
    }

    static newUSer_communityPoll_check() {
        registerPage.accessRegisterPage();
        registerPage.enterNames();
        const new_email = registerPage.generateRandomemail();
        cy.get(RegisterPageObjects.textbox_email).type(new_email);
        registerPage.enterPassword();
        registerPage.clickRegisterButton();
    }

    static Community_Poll_Options(optionText) {
        cy.get(DashboardObjects.community_poll_visible).should('be.visible');
        if (optionText === 'Excellent') {
            cy.get(DashboardObjects.comment_excellent_checkbox).check();
        } else if (optionText === 'Good') {
            cy.get(DashboardObjects.comment_good_checkbox).check();
        } else if (optionText === 'Poor') {
            cy.get(DashboardObjects.comment_poor_checkbox).check();
        } else if (optionText === 'Very bad') {
            cy.get(DashboardObjects.comment_verybad_checkbox).check();
        } else {
            cy.log('Invalid option selected');
        }
    }

    static VoteButtonClick() {
        cy.get(DashboardObjects.vote_button).click();
    }

    static giftCardProduct() {
        cy.get(DashboardObjects.gift_card_link).click();
        cy.get(DashboardObjects.gift_card_link_1).should('contain', '$5 Virtual Gift Card');
        cy.get(DashboardObjects.gift_card_link_2).should('contain', '$25 Virtual Gift Card');
        cy.get(DashboardObjects.gift_card_link_3).should('contain', '$50 Physical Gift Card');
        cy.get(DashboardObjects.gift_card_link_4).should('contain', '$100 Physical Gift Card');
    }

    static featureProduct_visible() {
        cy.get(DashboardObjects.featureproduct_section).should('be.visible');
    }

    static newsletterSubcription() {
        cy.get(DashboardObjects.newslettersub_button).click();
        cy.get(DashboardObjects.newsletter_errormessage).should('be.visible');
    }
}
export default DashboardPage;
