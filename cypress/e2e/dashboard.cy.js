import DashboardPage from '../pages/DashboardPage';

describe('Dashboard Tests', () => {
  const dashboard = new DashboardPage();

  beforeEach(() => {
    dashboard.visitHomePage();
  });

  it('TC_DASHBOARD_009 -  Verify that clicking the Gift Cards category link correctly displays gift card products.', () => {
    dashboard.clickGiftCardsLink();
    dashboard.verifyGiftCardProductsVisible();
  });

   it('TC_DASHBOARD_010 - Verify if featured products are shown', () => {
    dashboard.verifyFeaturedProductsVisible();
  });
  
});
