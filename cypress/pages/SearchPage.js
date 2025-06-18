class SearchPage{
      static visit() {
    cy.visit('https://demowebshop.tricentis.com/search');
  }
   static EnterInputinsearchbar(searchinput){
        cy.get('.search-text').clear().type(searchinput);
   }
   static ClickonSearchbutoon(){
        cy.get('.buttons input[type="submit"]').click();
   }
   static VerifysearchResults(){
        cy.get(".search-results").should('be.visible')
   }
   static PressEnter(){
        cy.get('input[name="q"]').type('{enter}');
   }





}
export default SearchPage;