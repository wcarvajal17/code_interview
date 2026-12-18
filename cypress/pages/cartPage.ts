import { BasePage } from "./basePage";
import {
  InventoryItemListComponent,
  SelectedProduct,
} from "./components/inventoryItemListComponent";

export class CartPage extends BasePage {
  protected readonly path = "/cart.html";
  private readonly itemList = new InventoryItemListComponent();

  private get checkoutButton() {
    return cy.get('[data-test="checkout"]');
  }

  verifySelectedItems(expectedProducts: SelectedProduct[]): void {
    this.itemList.verifyItemsMatch(expectedProducts);
  }

  proceedToCheckout(): void {
    this.checkoutButton.click();
  }
}
