import RegisterPage from '../pages/RegisterPage';

describe('Demo Web Shop Register Tests', () => {
  beforeEach(() => {
    RegisterPage.visit();
  });

  it('TC_REGISTER_001 - Verify that a new user can register with valid details.', () => {
    const email = `autester${Date.now()}@gmail.com`;

    RegisterPage.selectGender('male');
    RegisterPage.enterFirstName('Auto');
    RegisterPage.enterLastName('Tester');
    RegisterPage.enterEmail(email);
    RegisterPage.enterPassword('Tester@123');
    RegisterPage.enterConfirmPassword('Tester@123');
    RegisterPage.clickRegister();
    RegisterPage.verifyRegistrationSuccess();
  });

   it('TC_REGISTER_002 - Verify that registration fails if required fields are left empty', () => {
    
    RegisterPage.clickRegister();
    RegisterPage.verifyRegistrationfailed();
  });

   it('TC_REGISTER_003 -Verify that registration fails if passwords do not match.', () => {
    const email = `autester${Date.now()}@gmail.com`;

    RegisterPage.selectGender('male');
    RegisterPage.enterFirstName('Auto');
    RegisterPage.enterLastName('Tester');
    RegisterPage.enterEmail(email);
    RegisterPage.enterPassword('Tester@123');
    RegisterPage.enterConfirmPassword('Tester123');
    RegisterPage.clickRegister();
    RegisterPage. verifyPasswordMissmatch();
  });
});