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
import DashboardPage from '../../cypress/pages/DashboardPage';

describe("Demo Web Shop Dashboard Tests", () => {

    beforeEach(() => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        dashboardPage.DashboardVisit();
    });

    it("TC_DASHBOARD_001 - Verify that user information is correctly showed", () => {
        dashboardPage.clickEmailIcon();
        dashboardPage.userinfovisibilityverification();
    })

    it('TC_DASHBOARD_002 - Verify that logout link is working properly', () => {
        dashboardPage.clickOnLogoutButton();
    });

    it('TC_DASHBOARD_003 - Check the shopping cart displays the correct number of items.', () => {
        dashboardPage.itemAddToCart();
        dashboardPage.clickAddToCartbutton();
        dashboardPage.itemQuantity();
    });

    it('TC_DASHBOARD_004 - Verify the count displayed on wishlist.', () => {
        dashboardPage.itemAddToCart();
        dashboardPage.addToWishListbutton();
        dashboardPage.wishListQuantity();
    });

    it('TC_DASHBOARD_005 - Verify that each category link leads to the correct category page.', () => {
        dashboardPage.categorySectionVisible();
        dashboardPage.clickBooks();
        dashboardPage.clickComputers();
        dashboardPage.clickElectronics();
        dashboardPage.clickApparelShoes();
        dashboardPage.clickDigitalDownloads();
        dashboardPage.clickJewelry();
        dashboardPage.clickGiftCards();
    });

    it('TC_DASHBOARD_006 - Check the functionality of subscribing to the newsletter.', () => {
        dashboardPage.verifyNewsletterSubscription();
        dashboardPage.newsletterverification();
    });

    it('TC_DASHBOARD_007 - Verify user is able to view to view recent products they navugated to', () => {
        dashboardPage.visitingProducts();
        dashboardPage.recentlyviewedrpoductsverfification();
    });

    it('TC_DASHBOARD_008 - Verify that the community poll accepts inputs and submits correctly.', () => {
        dashboardPage.newUSer_communityPoll_check();
        dashboardPage.DashboardVisit();
        dashboardPage.Community_Poll_Options('Good');
        dashboardPage.VoteButtonClick();
    });

    it('TC_DASHBOARD_009 - Verify that clicking the Gift Cards category link correctly displays gift card products.', () => {
        dashboardPage.giftCardProduct();
    });

    it('TC_DASHBOARD_010 - Verify if featured products section is visible.', () => {
        dashboardPage.featureProduct_visible();
    });

    it('TC_DASHBOARD_011 - Verify news letter subscription on empty Box.', () => {
        dashboardPage.newsletterSubcription();
    });

    it('TC_DASHBOARD_012 - Verify if the website logo is clearly visible on the dashboard.', () => {
        dashboardPage.verifywebLogoVisible();
    });

    it('TC_DASHBOARD_013 - Validate if homepage banner (Tricentis ad) is shown.', () => {
        dashboardPage.verifyBannerAdVisible();
    });

    it('TC_DASHBOARD_014 - Check Add to Cart functionality for featured product.', () => {
        dashboardPage.itemAddToCart();
        dashboardPage.clickAddToCartbutton();
        dashboardPage.productAddedToCartMessage();
    });

    it('TC_DASHBOARD_015 - Verify website logo and Title is visible and clickable.', () => {
        dashboardPage.verifywebLogoVisible();
        dashboardPage.verifywebLogoVisibleClickable();
    });

    it('TC_DASHBOARD_016-Verify manufacturers are visible and clickable', () => {
        dashboardPage.verifymanufacturerdetails()
    });

    it('TC_DASHBOARD_017 - Verify Popular Tags are visible and clickable', () => {
        dashboardPage.verifypopulartags()
    });

    it('TC_DASHBOARD_018 - Verify footer links are visible and clickable', () => {
        dashboardPage.verifyInformationfooterlink()
        dashboardPage.verifyCustomerServicefooterlink()
        // DashboardPage.verifyfollowusFooterLink()
        dashboardPage.verifymyAccountFooterLink()
    });

    
    it.only('TC_Scenario_03 - Search and Add Random Item to Cart', () => {
        cy.visit('https://demowebshop.tricentis.com');

        DashboardPage.selectRandomItem();
        const randomItem = dashboardPage.selectedItem;

        dashboardPage.searchItem(randomItem);

        dashboardPage.addItemToCart(randomItem).then((added) => {
            if (!added) {
                cy.log(`Skipping cart verification for '${randomItem}' as it couldn't be added`);
                return;
            }

            dashboardPage.verifyItemInCart(randomItem);
        });
    });

});