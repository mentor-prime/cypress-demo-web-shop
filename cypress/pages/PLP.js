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
import Categories from '../../cypress/fixtures/test_data/plp.json';


class PLP {
  static DashboardVisit() {
    cy.visit('/');
  }
  
  static clickOnCategory(categoryName) {
    cy.get(PLPObjects.categoryMenu).contains(categoryName).click();
  }

  static clickOnSubCategory(subCategoryName) {
    cy.get(PLPObjects.subCategoryBlock).contains(subCategoryName).click();
  }

  static verifyPageTitle(expectedTitle) {
    cy.get(PLPObjects.pageTitle).should('have.text', expectedTitle);
  }

  static verifySubCategoryVisible(subCategoryText) {
    cy.get(PLPObjects.subCategoryBlock).contains(subCategoryText).should('be.visible');
  }
  static verifyAllProductTitlesDisplayed() {
    cy.get(PLPObjects.productTitles).then(($titles) => {
      const titlesCount = $titles.length;
      cy.log(`Total Product Titles Displayed: ${titlesCount}`);
      expect(titlesCount).to.be.greaterThan(0);

      $titles.each((index, el) => {
        const text = el.innerText.trim();
        expect(text.length).to.be.greaterThan(0);
      });
    });
  }
  static verifyAllProductImagesDisplayed() {
    cy.get(PLPObjects.productImages).should('have.length.greaterThan', 0).each(($el) => {
      cy.wrap($el).should('be.visible');
    });
  }
  static verifyAllProductPricesDisplayed() {
    cy.get(PLPObjects.productPrices).should('have.length.greaterThan', 0).each(($el) => {
      expect($el.text().trim().length).to.be.greaterThan(0);
    });
  }
  static verifyAllAddToCartButtonsDisplayed() {
    cy.get(PLPObjects.productTitles).then(($products) => {
      const totalProducts = $products.length;

      cy.get(PLPObjects.addToCartButtons).then(($buttons) => {
        const totalButtons = $buttons.length;

        expect(totalButtons).to.be.greaterThan(0);
        expect(totalButtons).to.be.at.most(totalProducts);

        $buttons.each((index, button) => {
          const value = button.value.trim().toLowerCase();
          expect(value).to.eq('add to cart');
        });
      });
    });
  }
  static sortBy_lowprice() {
    cy.get(PLPObjects.sort_by).select('Price: Low to High');
  }
  static sortBy_AtoZ() {
    cy.get(PLPObjects.sort_by).select('Name: A to Z');
  }
  static sortBy_ZtoA() {
    cy.get(PLPObjects.sort_by).select('Name: Z to A');
  }
  static pagSize_Functionality() {
    cy.get(PLPObjects.page_size).select('4');
  }
  static forwardPagination() {
    cy.get(PLPObjects.nextPage_button).click();
  }
  static backwardPagination() {
    cy.get(PLPObjects.perviousPage_button).click();
  }
  static viewMode() {
    cy.get(PLPObjects.viewmode).select('Grid');
    cy.get(PLPObjects.viewmode).select('List');
  }
  static starRatingVisible() {
    cy.get(PLPObjects.star_rating).should('be.visible');
  }
  static ATCButton() {
    cy.get(PLPObjects.item_box).each(($el) => {
      if ($el.find(PLPObjects.stock).text().includes('Out of stock')) {
        cy.wrap($el).find(PLPObjects.ATC_Button).should('be.disabled');
      }
    });
  }
}

export default PLP;

