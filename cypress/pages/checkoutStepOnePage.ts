import { BasePage } from "./basePage";

export interface CheckoutCustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class CheckoutStepOnePage extends BasePage {
  protected readonly path = "/checkout-step-one.html";

  private get firstNameInput() {
    return cy.get('[data-test="firstName"]');
  }

  private get lastNameInput() {
    return cy.get('[data-test="lastName"]');
  }

  private get postalCodeInput() {
    return cy.get('[data-test="postalCode"]');
  }

  private get continueButton() {
    return cy.get('[data-test="continue"]');
  }

  private get errorBanner() {
    return cy.get('[data-test="error"]');
  }

  fillCustomerInfo(customer: CheckoutCustomerInfo): this {
    this.firstNameInput.clear().type(customer.firstName);
    this.lastNameInput.clear().type(customer.lastName);
    this.postalCodeInput.clear().type(customer.postalCode);
    return this;
  }

  continueCheckout(): void {
    this.continueButton.click();
  }

  verifyErrorMessage(expectedMessage: string): void {
    this.errorBanner.should("be.visible").and("contain.text", expectedMessage);
  }
}
