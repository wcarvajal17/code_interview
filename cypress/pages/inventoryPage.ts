import { BasePage } from "./basePage";
import {
  InventoryItemListComponent,
  SelectedProduct,
} from "./components/inventoryItemListComponent";

export class InventoryPage extends BasePage {
  protected readonly path = "/inventory.html";
  private readonly itemList = new InventoryItemListComponent();

  private get cartBadge() {
    return cy.get('[data-test="shopping-cart-badge"]');
  }

  private get cartLink() {
    return cy.get('[data-test="shopping-cart-link"]');
  }

  private getUniqueRandomIndices(max: number, count: number): number[] {
    if (count > max) {
      throw new Error(
        `Cannot select ${count} unique items from ${max} available items.`,
      );
    }

    const indices = new Set<number>();
    while (indices.size < count) {
      indices.add(Math.floor(Math.random() * max));
    }
    return Array.from(indices);
  }

  addTwoRandomItemsToCart(): Cypress.Chainable<SelectedProduct[]> {
    const selectedProducts: SelectedProduct[] = [];

    return this.itemList.items.then(($items) => {
      const randomIndices = this.getUniqueRandomIndices($items.length, 2);

      randomIndices.forEach((index) => {
        const $card = $items.eq(index);
        selectedProducts.push(this.itemList.extractProductData($card));
        this.itemList.clickAddToCart($card);
      });

      return cy.wrap(selectedProducts);
    });
  }

  verifyCartCount(expectedCount: number): void {
    this.cartBadge.should("be.visible").and("have.text", String(expectedCount));
  }

  goToCart(): void {
    this.cartLink.click();
  }
}
