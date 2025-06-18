import LoginPage from "./LoginPage";
class DashboardPage {
  static categoryLinks = {
    books: ".top-menu > :nth-child(1) > a",
    computers: '.top-menu > :nth-child(2) > [href="/computers"]',
    electronics: '.top-menu > :nth-child(3) > [href="/electronics"]',
    apparel: ".top-menu > :nth-child(4) > a",
    digital: ".top-menu > :nth-child(5) > a",
    jewelry: ".top-menu > :nth-child(6) > a",
    giftcards: ".top-menu > :nth-child(7) > a",
  };
  static newsletterInput = "#newsletter-email";
  static subscribeButton = "#newsletter-subscribe-button";
  static resultMessage = "#newsletter-result-block";
  static booksLink = ".top-menu > :nth-child(1) > a";
  static firstBookImg = ":nth-child(1) > .product-item > .picture > a > img";
  static logo = ".header-logo > a > img";
  static electronicsLink = '.top-menu > :nth-child(3) > [href="/electronics"]';
  static cameraImage =
    ":nth-child(2) > .sub-category-item > .picture > a > img";
  static pcImg = ":nth-child(2) > .product-item > .picture > a > img";
  static recentlyViewedLink = 'a[href="/recentlyviewedproducts"]';
  static productGrid = ".product-grid";
  static checkpolloption = false;
  static loginLink = ".ico-login";
  static emailInput = "#Email";
  static passwordInput = "#Password";
  static loginBtn = "form > .buttons > .button-1";
  static pollOption = "#pollanswers-1";
  static voteBtn = "#vote-poll-1";
  static pollResults = ".poll-results";
  static pollResultItem = "div[class='block block-poll'] li:nth-child(2)";

  static method1() { }

  static method2() { }

  static verifyLogoVisible() {
    cy.get("[class='header-logo']").should("be.visible");
  }

  static visitDashboard() {
    cy.visit("https://demowebshop.tricentis.com/");
  }

  static verifyNavigation(selector, expectedUrlPart) {
    cy.get(selector).click();
    cy.url().should("include", expectedUrlPart);
    cy.go("back");
  }

  static enterEmail(email) {
    cy.get(this.newsletterInput).should("be.visible").click().type(email);
  }

  static clickSubscribe() {
    cy.get(this.subscribeButton).should("be.visible").click();
  }

  static successmsg() {
    cy.get(this.resultMessage).should(
      "contain.text",
      "Thank you for signing up!"
    );
  }

  static goToBooksAndClickFirstProduct() {
    cy.get(this.booksLink).click();
    cy.get(this.firstBookImg).click();
    cy.get(this.logo).click();
  }

  static goToElectronicsAndClickSubCategoryProduct() {
    cy.get(this.electronicsLink).click();
    cy.get(this.cameraImage).click();
    cy.get(this.logo).click();
  }

  static clickSecondProductAndBack() {
    cy.get(this.pcImg).click();
    cy.get(this.logo).click();
  }

  static goToRecentlyViewed() {
    cy.get(this.recentlyViewedLink).click();
  }

  static verifyRecentlyViewedItems() {
    cy.get(this.productGrid).within(() => {
      cy.contains("Virtual").should("be.visible");
      cy.contains("Computing").should("be.visible");
    });
  }

  static getEmailHeader() {
    return cy.get(".header-links");
  }
  static clickLogout() {
    cy.get(".ico-logout").click();
  }

  static verifyTitleIsVisible() {
    cy.get("[alt='Tricentis Demo Web Shop']").should("be.visible");
  }

  static logoTitleClickAble() {
    cy.get("[alt='Tricentis Demo Web Shop']").click();
    cy.get("[class='header-logo']").click();
  }
  static getFooterLink() {
    cy.get(".customer-service > ul > :nth-child(2) > a").should("be.visible");
    cy.get(".customer-service > ul > :nth-child(3) > a").should("be.visible");
  }
  static footerLinkText(text) {
    cy.get(".customer-service > ul > :nth-child(2) > a").click();
    cy.get(".customer-service > ul > :nth-child(3) > a").click();
  }
  static getLogoutLink() {
    return cy.get(".ico-logout");
  }

  static getShoppingCartCount() {
    return cy.get(".cart-qty");
  }
  static visitHomePage() {
    cy.visit("https://demowebshop.tricentis.com/");
  }

  static clickGiftCardsLink() {
    cy.get("ul.top-menu > li > a").contains("Gift Cards").click();
  }

  static verifyGiftCardProductsVisible() {
    cy.url().should("include", "/gift-cards");
    cy.get(".product-item").should("exist");
  }

  static verifyFeaturedProductsVisible() {
    cy.get(".product-grid.home-page-product-grid .item-box").should(
      "have.length.greaterThan",
      0
    );
  }

  static subscribeToNewsletterWithoutEmail() {
    cy.get("#newsletter-subscribe-button").click();
  }

  static verifyEmptyNewsletterValidationMessage() {
    cy.get(".newsletter-result-block")
      .should("exist")
      .and("contain.text", "Enter valid email");
  }
  static getWishlistCount() {
    return cy.get(".wishlist-qty");
  }

  static voteInCommunityPoll() {
    cy.get("#poll-block-1").then(($poll) => {
      if (
        $poll.text().includes("Excellent") ||
        $poll.text().includes("Good") ||
        $poll.text().includes("Bad") ||
        $poll.text().includes("Very bad")
      ) {
        cy.get(this.pollResults).should("not.be.empty");
      } else {
        cy.get(this.pollOption).check();
        cy.get(this.voteBtn).click();
      }
    });
  }

  static verifyPollSubmission() {
    cy.get(this.pollResults).should("not.be.empty");
    cy.get(this.pollResultItem).should("be.visible");
  }
  static verifyTitleIsVisible() {
    cy.get("[alt='Tricentis Demo Web Shop']").should("be.visible");
  }

  static logoTitleClickAble() {
    cy.get("[alt='Tricentis Demo Web Shop']").click();
    cy.get("[class='header-logo']").click();
  }
  static getFooterLink() {
    cy.get(".customer-service > ul > :nth-child(2) > a").should("be.visible");
    cy.get(".customer-service > ul > :nth-child(3) > a").should("be.visible");
  }
  static footerLinkText(text) {
    cy.get(".customer-service > ul > :nth-child(2) > a").click();
    cy.get(".customer-service > ul > :nth-child(3) > a").click();
  }

  static visibleManufacturers() {
    cy.get(
      ".block-manufacturer-navigation > .listbox > .list > .inactive > a"
    ).should("be.visible");
  }

  static clickManufacturers() {
    cy.get(
      ".block-manufacturer-navigation > .listbox > .list > .inactive > a"
    ).click();
  }

  static visiblePopularTags() {
    LoginPage.loginToDashboard();
    cy.get(".tags > ul > :nth-child(1) > a").should("be.visible");
  }

  static clickVisibleTags() {
    cy.get(".tags > ul > :nth-child(1) > a").click();
  }
}
export default DashboardPage;
