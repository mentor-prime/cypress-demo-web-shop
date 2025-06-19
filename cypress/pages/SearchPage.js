class SearchPage {
    static searchBox = ".search-box";
    static searchBar = "#small-searchterms";


    static verifysearchBox() {
        cy.get(this.searchBox).should("be.visible");
        cy.get(this.searchBar).should("be.visible");
        cy.get(this.searchBox).should('contain', 'Search store');

    }


}

export default SearchPage;