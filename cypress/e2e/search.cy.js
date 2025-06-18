import searchpage from '../pages/SearchPage';
describe('Demo Web Shop Searchpage Tests', () => {
    beforeEach(() => {
        searchpage.visit();
    });

    it('TC_SEARCH_003 -Check if search works by clicking the search button.', () => {
        searchpage.EnterInputinsearchbar('Computer');
        searchpage.ClickonSearchbutoon();
        searchpage.VerifysearchResults();
    });

    it('TC_SEARCH_004 -Check if pressing Enter triggers the search.', () => {
        searchpage.EnterInputinsearchbar('Computer');
        searchpage.PressEnter();
        searchpage.VerifysearchResults();
    });

    it('TC_SEARCH_005 -Verify search results for valid queries.', () => {
        searchpage.EnterInputinsearchbar('Computer');
        searchpage.ClickonSearchbutoon();
        searchpage.VerifyValidsearchResults();
    });

    it('TC_SEARCH_006 -Verify product page redirection.', () => {
        searchpage.EnterInputinsearchbar('Camera');
        searchpage.ClickonSearchbutoon();
        searchpage.VerifyValidsearchResults();
        searchpage.ClickonProduct();
        searchpage.verifyProductPageRedirection();
    });
});