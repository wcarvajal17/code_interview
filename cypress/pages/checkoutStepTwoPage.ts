import { BasePage } from "./basePage";
import {
  InventoryItemListComponent,
  SelectedProduct,
} from "./components/inventoryItemListComponent";

export class CheckoutStepTwoPage extends BasePage {
  protected readonly path = "/checkout-step-two.html";
  private readonly itemList = new InventoryItemListComponent();

  private get subtotalLabel() {
    return cy.get('[data-test="subtotal-label"]');
  }

  private get taxLabel() {
    return cy.get('[data-test="tax-label"]');
  }

  private get totalLabel() {
    return cy.get('[data-test="total-label"]');
  }

  private get finishButton() {
    return cy.get('[data-test="finish"]');
  }

  verifySummary(expectedProducts: SelectedProduct[]): this {
    this.itemList.verifyItemsMatch(expectedProducts);
    const expectedSubtotal = expectedProducts.reduce(
      (sum, product) => sum + product.price,
      0,
    );
    this.subtotalLabel.should("be.visible").then(($subtotal) => {
      const actualSubtotal = Number($subtotal.text().replace(/[^0-9.]/g, ""));
      expect(actualSubtotal).to.be.closeTo(expectedSubtotal, 0.01);
    });
    this.taxLabel.should("be.visible").then(($tax) => {
      const taxAmount = Number($tax.text().replace(/[^0-9.]/g, ""));
      const expectedTotal = expectedSubtotal + taxAmount;
      this.totalLabel.should("be.visible").then(($total) => {
        const actualTotal = Number($total.text().replace(/[^0-9.]/g, ""));
        expect(actualTotal).to.be.closeTo(expectedTotal, 0.01);
      });
    });
    return this;
  }

  finishCheckout(): void {
    this.finishButton.click();
  }
}
