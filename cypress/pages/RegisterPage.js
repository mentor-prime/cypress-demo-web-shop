
class registerPage {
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
    cy.get(':nth-child(3) > .form-fields > :nth-child(2) > .field-validation-error > span').should('contain.text', 'The password and confirmation password do not match.');
  }

  static clickRegister() {
    return cy.get('.ico-register').click();
  }

  static selectGender(gender = 'male') {
    const genderSelector = gender === 'male' ? '#gender-male' : '#gender-female';
    return cy.get(genderSelector);
  }

  static enterFirstName() {
    return cy.get('#FirstName').clear()
  }

  static enterLastName() {
    return cy.get('#LastName').clear();
  }

  static enterEmail() {
    return cy.get('#Email').clear();
  }

  static enterPassword() {
    return cy.get('#Password').clear();
  }

  static enterConfirmPassword() {
    return cy.get('#ConfirmPassword').clear();
  }

  static clickRegisterButton() {
    return cy.get('.button-1.register-next-step-button').click();
  }

  static errorMessage() {
    return cy.get('.validation-summary-errors li').should('contain', 'The specified email already exists');
  }

  static emailExistErrorMessage() {
    return cy.get('.validation-summary-errors li').should('contain', 'The specified email already exists');
  }

  static emptyFieldErrors() {
    cy.get(':nth-child(2) > .form-fields > :nth-child(2) > .field-validation-error > span').should('contain', 'First name is required.');
    cy.get(':nth-child(3) > .field-validation-error > span').should('contain', 'Last name is required.');
    cy.get(':nth-child(4) > .field-validation-error > span').should('contain', 'Email is required.');
    cy.get(':nth-child(1) > .field-validation-error > span').should('contain', 'Password is required.');
    cy.get(':nth-child(3) > .form-fields > :nth-child(2) > .field-validation-error > span').should('contain', 'Password is required.');
  }

  static invalidEmailFormat() {
    cy.get('#Email').type('qbc');
    cy.get(':nth-child(4) > .field-validation-error > span').should('contain', 'Wrong email');
  }

  static shortPasswordError() {
    cy.get('.field-validation-error > span').should('contain', 'The password should have at least 6 characters.');
  }
}
export default registerPage;

