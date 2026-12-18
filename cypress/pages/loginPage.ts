export class LoginPage {
  private get usernameInput() {
    return cy.get('[data-test="username"]');
  }

  private get passwordInput() {
    return cy.get('[data-test="password"]');
  }

  private get loginButton() {
    return cy.get('[data-test="login-button"]');
  }

  private get errorMessage() {
    return cy.get('[data-test="error"]');
  }

  visit(): this {
    cy.visit("https://saucedemo.com");
    return this;
  }

  login(username: string, password: string): void {
    this.usernameInput.clear().type(username);
    this.passwordInput.clear().type(password);
    this.loginButton.click();
  }

  verifyErrorMessage(expectedMessage: string): void {
    this.errorMessage.should("be.visible").and("contain.text", expectedMessage);
  }
}
