import {
  LoginPage,
  InventoryPage,
  CartPage,
  CheckoutStepOnePage,
  CheckoutStepTwoPage,
  CheckoutCompletePage,
} from "../../pages";
import { createRandomCustomer } from "../../fixtures";

describe("Checkout Flow", () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();
  const cartPage = new CartPage();
  const checkoutStepOnePage = new CheckoutStepOnePage();
  const checkoutStepTwoPage = new CheckoutStepTwoPage();
  const checkoutCompletePage = new CheckoutCompletePage();
  const customer = createRandomCustomer();

  it("should add 2 random items, validate cart & totals, and complete checkout", () => {
    loginPage.visit().login("standard_user", "secret_sauce");
    inventoryPage.verifyUrl();
    inventoryPage.addTwoRandomItemsToCart().then((selectedProducts) => {
      inventoryPage.verifyCartCount(2);
      inventoryPage.goToCart();
      cartPage.verifyUrl();
      cartPage.verifySelectedItems(selectedProducts);
      cartPage.proceedToCheckout();
      checkoutStepOnePage.verifyUrl();
      checkoutStepOnePage.fillCustomerInfo(customer).continueCheckout();
      checkoutStepTwoPage.verifyUrl();
      checkoutStepTwoPage.verifySummary(selectedProducts).finishCheckout();
      checkoutCompletePage.verifyUrl().verifyOrderComplete();
    });
  });
});
