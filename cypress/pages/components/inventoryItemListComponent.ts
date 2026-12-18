export interface SelectedProduct {
  name: string;
  price: number;
}

export class InventoryItemListComponent {
  get items() {
    return cy.get('[data-test="inventory-item"]');
  }

  extractProductData($item: JQuery<HTMLElement>): SelectedProduct {
    const name = $item.find('[data-test="inventory-item-name"]').text().trim();
    const priceText = $item
      .find('[data-test="inventory-item-price"]')
      .text()
      .trim();
    const price = Number(priceText.replace("$", ""));

    return { name, price };
  }

  clickAddToCart($item: JQuery<HTMLElement>): void {
    cy.wrap($item).find('[data-test^="add-to-cart-"]').click();
  }

  verifyItemsMatch(expectedProducts: SelectedProduct[]): void {
    this.items.should("have.length", expectedProducts.length);

    this.items.each(($item, index) => {
      const expected = expectedProducts[index];
      if (!expected) {
        throw new Error(`No expected product found at index ${index}`);
      }

      cy.wrap($item).within(() => {
        cy.get('[data-test="inventory-item-name"]').should(
          "have.text",
          expected.name,
        );
        cy.get('[data-test="inventory-item-price"]').should(
          "have.text",
          `$${expected.price.toFixed(2)}`,
        );
      });
    });
  }
}
