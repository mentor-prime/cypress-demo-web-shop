import loginPage from "../pages/LoginPage";
import dashboardPage from "../pages/DashboardPage";
import users from "../fixtures/test_data/users.json";

describe("Demo Web Shop Login Tests", () => {
  beforeEach(() => {
    loginPage.visit();
    loginPage.enterEmail(users.username);
    loginPage.enterPassword(users.password);
    loginPage.clickLogin();
  });

  it("TC_DASHBOARD_001 - Verify that user information is correctly showed", () => {
    dashboardPage.getEmailHeader(users.username).should("be.visible");
  });

  it("TC_DASHBOARD_002 - Verify that logout link is working properly", () => {
    dashboardPage.getLogoutLink().should("be.visible");
    dashboardPage.getLogoutLink().click();
  });

  it("TC_DASHBOARD_003 - Check the shopping cart displays the correct number of items.", () => {
    dashboardPage.getShoppingCartCount().should("contain", "(1)");
  });

  it("TC_DASHBOARD_004 - verify the count displayed on wishlist", () => {
    dashboardPage.getWishlistCount().should("contain", "(2)");
  });

  it("TC_DASHBOARD_005 - Verify that each category link leads to the correct category page.", () => {
    dashboardPage.verifyNavigation(dashboardPage.categoryLinks.books, "/books");
    dashboardPage.verifyNavigation(
      dashboardPage.categoryLinks.computers,
      "/computers"
    );
    dashboardPage.verifyNavigation(
      dashboardPage.categoryLinks.electronics,
      "/electronics"
    );
    dashboardPage.verifyNavigation(
      dashboardPage.categoryLinks.apparel,
      "/apparel-shoes"
    );
    dashboardPage.verifyNavigation(
      dashboardPage.categoryLinks.digital,
      "/digital-downloads"
    );
    dashboardPage.verifyNavigation(
      dashboardPage.categoryLinks.jewelry,
      "/jewelry"
    );
    dashboardPage.verifyNavigation(
      dashboardPage.categoryLinks.giftcards,
      "/gift-cards"
    );
  });

  it("TC_DASHBOARD_006 - Check the functionality of subscribing to the newsletter.", () => {
    dashboardPage.enterEmail("husnain@gmail.com");
    dashboardPage.clickSubscribe();
    dashboardPage.successmsg();
  });

  it("TC_DASHBOARD_007 - Verify user is able to view to view recent products they navigated to", () => {
    dashboardPage.visitDashboard();
    dashboardPage.goToBooksAndClickFirstProduct();
    dashboardPage.clickSecondProductAndBack();
    dashboardPage.goToElectronicsAndClickSubCategoryProduct();
    dashboardPage.clickSecondProductAndBack();
    dashboardPage.goToRecentlyViewed();
    dashboardPage.verifyRecentlyViewedItems();
  });

  it("TC_DASHBOARD_008 - Check that the community poll accepts inputs and submits correctly.", () => {
    loginPage.visit();
    loginPage.enterEmail("autester78@gmail.com");
    loginPage.enterPassword("Tester@123");
    loginPage.clickLogin();
    dashboardPage.voteInCommunityPoll();
    dashboardPage.verifyPollSubmission();
  });
  it("TC_DASHBOARD_009 -  Verify that clicking the Gift Cards category link correctly displays gift card products.", () => {
    dashboardPage.clickGiftCardsLink();
    dashboardPage.verifyGiftCardProductsVisible();
  });

  it("TC_DASHBOARD_010 - Verify if featured products are shown", () => {
    dashboardPage.verifyFeaturedProductsVisible();
  });

  it("TC_DASHBOARD_011 - should show validation message when subscribing with empty email", () => {
    dashboardPage.subscribeToNewsletterWithoutEmail();
    dashboardPage.verifyEmptyNewsletterValidationMessage();
  });
  it("TC_DASHBOARD_012 - Verify if the website logo is clearly visible on the dashboard", () => {
    cy.get(".header-logo > a > img").should("be.visible");
  });

  it("TC_DASHBOARD_013 - Verify if the website logo is clearly visible on the dashboard", () => {
    loginPage.enterEmail("autester78@gmail.com");
    loginPage.enterPassword("Tester@123");
    loginPage.clickLogin();
    cy.get(".account").should("contain", "autester78@gmail.com");
    cy.get('[href="https://www.tricentis.com/speed/"]').should("exist");
  });

  it("TC_DASHBOARD_014 - Verify if the website logo is clearly visible on the dashboard", () => {
    loginPage.enterEmail("autester78@gmail.com");
    loginPage.enterPassword("Tester@123");
    loginPage.clickLogin();
    cy.get(".account").should("contain", "autester78@gmail.com");
    cy.get(
      ":nth-child(3) > .product-item > .details > .add-info > .buttons > .button-2"
    ).click();
    cy.get(".bar-notification.success").should(
      "contain",
      "The product has been added"
    );
    cy.get(".cart-qty").should("not.contain", "(0)");
  });

  it("TC_DASHBOARD_015 - Verify website logo and Title is visible and Clickable.", () => {
    dashboardPage.verifyLogoVisible();
    dashboardPage.verifyTitleIsVisible();
    dashboardPage.logoTitleClickAble();
  });

  it("TC_DASHBOARD_016 - Verify manufacturers are visible and clickable", () => {
    dashboardPage.visibleManufacturers();
    dashboardPage.clickManufacturers();
  });

  it("TC_DASHBOARD_017 - Verify Popular Tags are visible and clickable", () => {
    dashboardPage.visiblePopularTags();
    dashboardPage.clickVisibleTags();
    cy.get("h1").should("contain", "apparel");
  });

  it("TC_DASHBOARD_018 - verify that footer link is working properly", () => {
    dashboardPage.getFooterLink();
    dashboardPage.footerLinkText();
  });
});
