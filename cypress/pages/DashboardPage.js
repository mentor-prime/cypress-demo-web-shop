import LoginObjects from '../fixtures/page_objects/login.json';
import AddToCartObjects from '../fixtures/page_objects/addToCart.json';
import DashboardObjects from '../fixtures/page_objects/dashboard.json';
import CheckoutObjects from '../fixtures/page_objects/checkout.json';
import MyAccountObjects from '../fixtures/page_objects/myAccount.json';
import PRObjects from '../fixtures/page_objects/passwordRecovery.json';
import PDPObjects from '../fixtures/page_objects/pdp.json';
import PLPObjects from '../fixtures/page_objects/plp.json';
import usersData from '../../cypress/fixtures/test_data/users.json';
import RegisterPageObjects from '../fixtures/page_objects/registerPage.json';
import SearchPageObjects from '../fixtures/page_objects/searchPage.json';
import ShippingObjects from '../fixtures/page_objects/shipping.json';
import ShoppingCartObjects from '../fixtures/page_objects/shoppingCart.json';
import WishlistObjects from '../fixtures/page_objects/wishlist.json';
import registerPage from '../pages/RegisterPage';
import dashboard from '../fixtures/test_data/dashboard.json'; ;

class DashboardPage {
    static clickEmailIcon() {
        cy.get(DashboardObjects.emailIcon).click()
    }
    static DashboardVisit()
    {
        cy.visit('/')
    }
    static userinfovisibilityverification() {
        cy.get(DashboardObjects.firstname).click().should('have.value', "Test");

        cy.get(DashboardObjects.lastname).should('have.value', "Test");
        cy.get(DashboardObjects.email).should("have.value", "Test45@gmail.com");
    }
    static verifyNewsletterSubscription() {
        cy.get(DashboardObjects.newsletter).type(usersData.username)
        cy.get(DashboardObjects.newsLetterSubscribeButton).click()
    }
    static newsletterverification() {
        cy.get(DashboardObjects.messageID).should('have.text', "Thank you for signing up! A verification email has been sent. We appreciate your interest.")
        cy.log("confirmation email has been sent but not recieved so passing it because the testcase was just to check the working of newsletter")
    }
    static visitingProducts() {
        cy.get(DashboardObjects.categoryBooks).click()
        cy.get(DashboardObjects.bookName).click()
        //computers 
        cy.get(DashboardObjects.categoryComputers).click();
        //notebook
        cy.get(DashboardObjects.noteBook).click()
        //  cy.get(DashboardObjects.firstnotebook).click()
    }
    static recentlyviewedrpoductsverfification() {
        cy.get(DashboardObjects.demoTricentisLogo).click()
        cy.get(DashboardObjects.RecentlyViewedProduct).should('be.visible')
    }
    static verifymanufacturerdetails() {
        cy.get(DashboardObjects.itemforverifyingmanucturer).click()
        cy.get(DashboardObjects.manufacturerLink).click()
        cy.get(DashboardObjects.manufacturerHeading).should('be.visible')
    }
    static verifypopulartags() {
        cy.get(DashboardObjects.popularTagsblock).first().click()
        cy.url().should('include', 'producttag')
        cy.go('back');
        cy.get(DashboardObjects.popularTagsblock).eq(1).click()
        cy.url().should('include', 'producttag')
        cy.go('back');
        cy.get(DashboardObjects.popularTagsblock).eq(2).click()
        cy.url().should('include', 'producttag')
        cy.go('back');
        cy.get(DashboardObjects.popularTagsblock).eq(3).click()
        cy.url().should('include', 'producttag')
        cy.go('back');
        cy.get(DashboardObjects.popularTagsblock).eq(4).click()
        cy.url().should('include', 'producttag')
        cy.go('back');
        cy.get(DashboardObjects.popularTagsblock).eq(5).click()
        cy.url().should('include', 'producttag')
        cy.go('back');
    }
    static verifyInformationfooterlink() {
        cy.get(DashboardObjects.informationboxonfooter).first().click()
        cy.url().should('include', '/sitemap')
        cy.go('back');
        cy.get(DashboardObjects.informationboxonfooter).eq(1).click()
        cy.url().should('include', '/shipping-returns')
        cy.go('back');
        cy.get(DashboardObjects.informationboxonfooter).eq(2).click()
        cy.url().should('include', '/privacy-policy')
        cy.go('back');
        cy.get(DashboardObjects.informationboxonfooter).eq(3).click()
        cy.url().should('include', '/conditions-of-use')
        cy.go('back');
        cy.get(DashboardObjects.informationboxonfooter).eq(4).click()
        cy.url().should('include', '/about-us')
        cy.go('back');
        cy.get(DashboardObjects.informationboxonfooter).eq(5).click()
        cy.url().should('include', '/contactus')
        cy.go('back');
    }
    static verifyCustomerServicefooterlink() {
        cy.get(DashboardObjects.customerServiceFooterLink).eq(0).should('be.visible').click()
        cy.url().should('include', '/search')
        cy.go('back');
        cy.get(DashboardObjects.customerServiceFooterLink).eq(1).should('be.visible').click()
        cy.url().should('include', '/news')
        cy.go('back');
        cy.get(DashboardObjects.customerServiceFooterLink).eq(2).should('be.visible').click()
        cy.url().should('include', '/blog')
        cy.go('back');
        cy.get(DashboardObjects.customerServiceFooterLink).eq(3).should('be.visible').click()
        cy.url().should('include', '/recentlyviewedproducts')
        cy.go('back');
        cy.get(DashboardObjects.customerServiceFooterLink).eq(4).should('be.visible').click()
        cy.url().should('include', '/compareproducts')
        cy.go('back');
        cy.get(DashboardObjects.customerServiceFooterLink).eq(5).should('be.visible').click()
        cy.url().should('include', '/newproducts')
        cy.go('back');
    }
    static verifymyAccountFooterLink() {
        cy.get(DashboardObjects.myAccountFooterLink).eq(0).should('be.visible').click()
        cy.url().should('include', '/info')
        cy.go('back');
        cy.get(DashboardObjects.myAccountFooterLink).eq(1).should('be.visible').click()
        cy.url().should('include', '/orders')
        cy.go('back');
        cy.get(DashboardObjects.myAccountFooterLink).eq(2).should('be.visible').click()
        cy.url().should('include', '/addresses')
        cy.go('back');
        cy.get(DashboardObjects.myAccountFooterLink).eq(3).should('be.visible').click()
        cy.url().should('include', '/cart')
        cy.go('back');
        cy.get(DashboardObjects.myAccountFooterLink).eq(4).should('be.visible').click()
        cy.url().should('include', '/wishlist')
        cy.go('back');
    }
    static verifyfollowusFooterLink() {
        cy.get(DashboardObjects.followUsFooterLink).eq(0).should('be.visible').click()
        cy.url().should('include', 'facebook')
        cy.go('back');
        cy.get(DashboardObjects.followUsFooterLink).eq(1).should('be.visible').click()
        cy.url().should('include', 'twitter')
        cy.go('back');
        cy.get(DashboardObjects.followUsFooterLink).eq(2).should('be.visible').click()
        cy.url().should('include', 'rss')
        cy.go('back');
        cy.get(DashboardObjects.followUsFooterLink).eq(3).should('be.visible').click()
        cy.url().should('include', 'youtube')
        cy.go('back');
        cy.get(DashboardObjects.followUsFooterLink).eq(4).should('be.visible').click()
        cy.url().should('include', 'plus.google')
        cy.go('back');
    }
}
export default DashboardPage;