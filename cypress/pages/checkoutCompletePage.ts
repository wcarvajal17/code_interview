import { BasePage } from "./basePage";

export class CheckoutCompletePage extends BasePage {
  protected readonly path = "/checkout-complete.html";

  private get completeHeader() {
    return cy.get('[data-test="complete-header"]');
  }

  verifyOrderComplete(expectedMessage = "Thank you for your order!"): this {
    this.completeHeader.should("be.visible").and("have.text", expectedMessage);
    return this;
  }
}
