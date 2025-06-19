import loginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';
import SearchPage from '../pages/SearchPage';
import users from "../fixtures/test_data/users.json";

describe('Demo Web Shop Login Tests', () => {
    beforeEach(() => {
        loginPage.visit();
    });
    it.only('TC_SEARCH_001 : Verify the presence of the search bar.', () => {
        SearchPage.verifysearchBox();
    });
});