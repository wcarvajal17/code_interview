import { faker } from "@faker-js/faker";
import { CheckoutCustomerInfo } from "../pages/checkoutStepOnePage";

export const createRandomCustomer = (
  overrides: Partial<CheckoutCustomerInfo> = {},
): CheckoutCustomerInfo => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  postalCode: faker.location.zipCode(),
  ...overrides,
});
