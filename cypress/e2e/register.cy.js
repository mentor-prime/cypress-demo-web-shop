
import RegisterPage from '../pages/RegisterPage';
import loginPage from '../pages/LoginPage';
import registerPage from '../pages/RegisterPage';
import users from "../fixtures/test_data/users.json";

describe('Demo Web Shop Register Tests', () => {
  beforeEach(() => {
    RegisterPage.visit();
  });

  it('TC_REGISTER_001 - Verify that a new user can register with valid details.', () => {
    const email = `autester${Date.now()}@gmail.com`;

    RegisterPage.selectGender('male').click();
    RegisterPage.enterFirstName().type('Auto');
    RegisterPage.enterLastName().type('Tester');
    RegisterPage.enterEmail().type(email);
    RegisterPage.enterPassword().type('Tester@123');
    RegisterPage.enterConfirmPassword().type('Tester@123');
    RegisterPage.clickRegisterButton();
    RegisterPage.verifyRegistrationSuccess();
  });

  it('TC_REGISTER_002 - Verify that registration fails if required fields are left empty', () => {

    RegisterPage.clickRegisterButton();
    RegisterPage.verifyRegistrationfailed();
  });

  it('TC_REGISTER_003 -Verify that registration fails if passwords do not match.', () => {
    const email = `autester${Date.now()}@gmail.com`;

    RegisterPage.selectGender().type('male');
    RegisterPage.enterFirstName().type('Auto');
    RegisterPage.enterLastName().type('Tester');
    RegisterPage.enterEmail().type(email);
    RegisterPage.enterPassword().type('Tester@123');
    RegisterPage.enterConfirmPassword().type('Tester123');
    RegisterPage.clickRegisterButton();
    RegisterPage.verifyPasswordMissmatch();
  });
});

describe('Demo Web Shop Login Tests', () => {
  beforeEach(() => {
    loginPage.visit();
  });

  it('TC_REGISTER_005 - Verify that registration fails if the email is already in use.', () => {
    registerPage.clickRegister();
    registerPage.selectGender('male').click();
    registerPage.enterFirstName().type('John');
    registerPage.enterLastName().type('Snow');
    registerPage.enterEmail().type(users.username);
    registerPage.enterPassword().type('Password');
    registerPage.enterConfirmPassword().type('Password');
    registerPage.clickRegisterButton();
    registerPage.errorMessage().should('be.visible');
  });

  it('TC_REGISTER_014 - Verify Error Messages', () => {
    registerPage.clickRegister();
    registerPage.clickRegisterButton();
    registerPage.emptyFieldErrors();
    registerPage.invalidEmailFormat();
    registerPage.enterPassword().type('123');
    registerPage.enterConfirmPassword().type('456');
    registerPage.verifyPasswordMissmatch();
  });

  it('TC_REGISTER_015 - Already Registered Email', () => {
    registerPage.clickRegister();
    registerPage.selectGender().click();
    registerPage.enterFirstName().type('Mah');
    registerPage.enterLastName().type('Has');
    registerPage.enterEmail().type('Mahhas@gmail.com');
    registerPage.enterPassword().type('Abc@1234');
    registerPage.enterConfirmPassword().type('Abc@1234');
    registerPage.clickRegisterButton();
    registerPage.emailExistErrorMessage();
  });
  it('TC_REGISTER_016 - Verify registration fails when entering short password', () => {
    registerPage.clickRegister();
    const Email = `Mahhas${Date.now()}@gmail.com`;
    registerPage.selectGender('male').click();
    registerPage.enterFirstName().type('Mah');
    registerPage.enterLastName().type('Has');
    registerPage.enterEmail().type(Email);
    registerPage.enterPassword().type('Pass');
    registerPage.enterConfirmPassword().type('Pass')
    registerPage.clickRegisterButton();
    registerPage.shortPasswordError();
  });
  it('TC_REGISTER_017 - Using alphanumeric characters in first and last name',()=>{
    registerPage.clickRegister();
    const Email = `Mahhas${Date.now()}@gmail.com`;
    registerPage.selectGender('female').click();
    registerPage.enterFirstName().type('123@#%%');
    registerPage.enterLastName().type('345$%^^$');
    registerPage.enterEmail().type(Email);
    registerPage.enterPassword().type('noor123');
    registerPage.enterConfirmPassword().type('noor123');
    registerPage.clickRegisterButton();
    registerPage.verifyRegistrationSuccess();
    cy.log('There is No Validation on AlphaNumeric Characters In Web register Page!');
  });
});

