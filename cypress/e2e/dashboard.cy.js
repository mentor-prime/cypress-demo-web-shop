import DashboardPage from '../pages/DashboardPage';

describe('Dashboard Tests', () => {
  const dashboard = new DashboardPage();

  beforeEach(() => {
    dashboard.visitHomePage();
  });

  it('TC_DASHBOARD_009 - should navigate to Gift Cards and show gift card products', () => {
    dashboard.clickGiftCardsLink();
    dashboard.verifyGiftCardProductsVisible();
  });


});
