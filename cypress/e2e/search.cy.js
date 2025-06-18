import searchpage from '../pages/SearchPage';
describe('Demo Web Shop Searchpage Tests', () => {
  beforeEach(() => {
    searchpage.visit();
  });

  it('TC_SEARCH_003 -Check if search works by clicking the search button.', () => {
    searchpage. EnterInputinsearchbar('Computer');
    searchpage.ClickonSearchbutoon();
  });


















  });