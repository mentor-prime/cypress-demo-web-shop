class SearchPage {
    static searchBox = ".search-box";
    static searchBar = "#small-searchterms";


    static verifysearchBox() {
        cy.get(this.searchBox).should("be.visible");
        cy.get(this.searchBar).should("be.visible");
        cy.get(this.searchBox).should('contain', 'Search store');

    }
    static verifyinput() {
        cy.get(this.searchBar).should("be.visible");
        cy.get(this.searchBar).type("computer");
        cy.get(this.searchBar).should("have.value", "computer");

    }
    static clickSearchButton() {
        cy.get(".button-1.search-box-button").click();
        cy.url().should("contain", "https://demowebshop.tricentis.com/search?q=computer");

    }

}

export default SearchPage;