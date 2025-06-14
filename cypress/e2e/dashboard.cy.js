
import DashboardPage from '../pages/DashboardPage';
import loginPage from '../pages/LoginPage';
 describe('Dashboard', () => {
     beforeEach(() => {
        DashboardPage.visitDashboard();
    });
   it('TC_DASHBOARD_005 - Verify that each category link leads to the correct category page.', () => {
         
    
  DashboardPage.verifyNavigation(DashboardPage.categoryLinks.books, '/books');
  DashboardPage.verifyNavigation(DashboardPage.categoryLinks.computers, '/computers');
  DashboardPage.verifyNavigation(DashboardPage.categoryLinks.electronics, '/electronics');
  DashboardPage.verifyNavigation(DashboardPage.categoryLinks.apparel, '/apparel-shoes');
  DashboardPage.verifyNavigation(DashboardPage.categoryLinks.digital, '/digital-downloads');
  DashboardPage.verifyNavigation(DashboardPage.categoryLinks.jewelry, '/jewelry');
  DashboardPage.verifyNavigation(DashboardPage.categoryLinks.giftcards, '/gift-cards');
 
  });
    it('TC_DASHBOARD_006 - Check the functionality of subscribing to the newsletter.', () => {

 DashboardPage.enterEmail('husnain@gmail.com');   
    DashboardPage.clickSubscribe();                 
    DashboardPage.successmsg();
    
  });
  it('TC_DASHBOARD_007 - Verify user is able to view to view recent products they navigated to', () => {
   
    DashboardPage.visitDashboard();
 
    DashboardPage.goToBooksAndClickFirstProduct();
    DashboardPage.clickSecondProductAndBack();
    DashboardPage.goToElectronicsAndClickSubCategoryProduct();
    DashboardPage.clickSecondProductAndBack();
 
    DashboardPage.goToRecentlyViewed();
 
    DashboardPage.verifyRecentlyViewedItems();
  });
    it('TC_DASHBOARD_008 - Check that the community poll accepts inputs and submits correctly.', () => {
    
      
loginPage.visit();
loginPage.enterEmail("autester78@gmail.com");
        loginPage.enterPassword("Tester@123");
        loginPage.clickLogin();
    
    DashboardPage.voteInCommunityPoll();

    DashboardPage.verifyPollSubmission();
  });
});