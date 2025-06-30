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


describe("test", () => {
    let email;
    let password;

    beforeEach(() => {
        loginPage.accessLoginPage();
    })

    it('TC_DASHBOARD_002 - Verify that logout link is working properly', () => {
        dashboardPage.enterEmail(email);
        dashboardPage.enterPassword(password);
        dashboardPage.clickOnLoginButton();
        dashboardPage.clickOnLogoutButton();
    });

    it('TC_DASHBOARD_003 - Check the shopping cart displays the correct number of items.', () => {
        loginPage.accessApplication();
        dashboardPage.itemAddToCart();
        dashboardPage.clickAddToCartbutton();
        dashboardPage.itemQuantity();
    });

    it('TC_DASHBOARD_004 - verify the count displayed on wishlist ', () => {
        loginPage.enterLoginDetails();
        loginPage.clickOnLoginButton();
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

    it('TC_DASHBOARD_012 - Verify if the website logo is clearly visible on the dashboard', () => {
        loginPage.enterLoginDetails();
        loginPage.clickOnLoginButton();
        dashboardPage.verifywebLogoVisible();
    });

    it('TC_DASHBOARD_013 - Validate if homepage banner ( Tricentis ad) is shown', () => {
        loginPage.enterLoginDetails();
        loginPage.clickOnLoginButton();
        dashboardPage.verifyBannerAdVisible();
    });

    it('TC_DASHBOARD_014 - Check Add to Cart functionality for featured product', () => {
        loginPage.enterLoginDetails();
        loginPage.clickOnLoginButton();
        dashboardPage.itemAddToCart();
        dashboardPage.clickAddToCartbutton();
        dashboardPage.productAddedToCartMessage();
    });

    it('TC_DASHBOARD_015 - Verify website logo and Title is visible and Clickable.',()=>{
        loginPage.enterLoginDetails();
        loginPage.clickOnLoginButton();
        dashboardPage.verifywebLogoVisible();
        dashboardPage.verifywebLogoVisibleClickable();
    });
});