class RegisterPage {
  static visit() {
    cy.visit('https://demowebshop.tricentis.com/register');
  }

  static selectGender(gender = 'male') {
    const genderId = gender.toLowerCase() === 'female' ? '#gender-female' : '#gender-male';
    cy.get(genderId).check();
  }

  static enterFirstName(firstName) {
    cy.get('#FirstName').clear().type(firstName);
  }

  static enterLastName(lastName) {
    cy.get('#LastName').clear().type(lastName);
  }

  static enterEmail(email) {
    cy.get('#Email').clear().type(email);
  }

  static enterPassword(password) {
    cy.get('#Password').clear().type(password);
  }

  static enterConfirmPassword(password) {
    cy.get('#ConfirmPassword').clear().type(password);
  }

  static clickRegister() {
    cy.get('#register-button').click();
  }

  static verifyRegistrationSuccess() {
    cy.get('.result').should('contain.text', 'Your registration completed');
  }
  static verifyRegistrationfailed() {
    cy.get('.field-validation-error').should('contain.text', ' ');
  }

  static verifyPasswordMissmatch() {
    cy.get('.field-validation-error').should('contain.text', 'The password and confirmation password do not match.');
  }
}

export default RegisterPage;
