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
    const categories = [
        { name: 'Books', selector: '.list > :nth-child(1) > a' },
        { name: 'Computers', selector: '.list > :nth-child(2) > a' },
        { name: 'Electronics', selector: '.list > :nth-child(3) > a' },
        { name: 'Apparel & Shoes', selector: '.list > :nth-child(4) > a' },
        { name: 'Digital downloads', selector: '.list > :nth-child(5) > a' },
        { name: 'Jewelry', selector: '.list > :nth-child(6) > a' },
        { name: 'Gift Cards', selector: '.list > :nth-child(7) > a' }
    ];

    beforeEach(() => {
        cy.visit('/');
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

    it.only('TC_DASHBOARD_005 - Verify that each category link leads to the correct category page.', () => {
        dashboardPage.visitEachCategory();
    });
});