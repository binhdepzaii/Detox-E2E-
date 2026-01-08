// e2e/pages/LoginPage.js

class LoginPage {
  
  get loginScreen() {
    return element(by.id('login_screen'));
  }

 
  get usernameInput() {
    return element(by.id('input_username'));
  }

 
  get passwordInput() {
    return element(by.id('input_password'));
  }

  
  get loginButton() {
    return element(by.id('btn_login'));
  }

  
  get welcomeMessage() {
    return element(by.id('welcome_message'));
  }

  get errorMessage() {
    return element(by.id('error_text'));
  }

  async enterUsername(username) {
    await this.usernameInput.typeText(username);
  }

  
  async enterPassword(password) {
    await this.passwordInput.typeText(password);
    
    await this.passwordInput.tapReturnKey(); 
  }

  
  async tapLogin() {
    await this.loginButton.tap();
  }

  
  async clearInputs() {
    await this.usernameInput.clearText();
    await this.passwordInput.clearText();
  }

  
  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.tapLogin();
  }
}


module.exports = new LoginPage();