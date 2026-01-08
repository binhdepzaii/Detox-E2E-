
const LoginPage = require('../pages/LoginPage');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

describe('Advanced Login Scenarios', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  
  it('should show error when fields are empty', async () => {
    await expect(LoginPage.loginScreen).toBeVisible();
    
    
    await sleep(1000); 

    await LoginPage.tapLogin();

    
    await expect(LoginPage.errorMessage).toHaveText('Username is required');
    await sleep(2000); 
  });

  
  it('should show error with wrong credentials', async () => {
    await LoginPage.login('admin', 'wrong_pass_123');
    

    await expect(LoginPage.errorMessage).toHaveText('Invalid credentials');
    await sleep(2000);
  });

 
  it('should login successfully with correct credentials', async () => {
   
    await LoginPage.enterUsername('admin');
    await sleep(500); 
    
    await LoginPage.enterPassword('123456');
    await sleep(500); 
    
    await LoginPage.tapLogin();

    
    await expect(LoginPage.welcomeMessage).toBeVisible();
    await sleep(3000); 
  });
});