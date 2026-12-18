import { faker } from "@faker-js/faker";
import { Booking } from "../interfaces";

export const createRandomBooking = (
  overrides: Partial<Booking> = {},
): Booking => {
  const checkinDate = faker.date.soon({ days: 10 });
  const checkoutDate = faker.date.soon({ days: 5, refDate: checkinDate });

  const defaultBooking: Booking = {
    firstname: faker.person.firstName(),
    lastname: faker.person.lastName(),
    totalprice: faker.number.int({ min: 100, max: 1000 }),
    depositpaid: faker.datatype.boolean(),
    bookingdates: {
      checkin: checkinDate.toISOString().split("T")[0]!,
      checkout: checkoutDate.toISOString().split("T")[0]!,
    },
    additionalneeds: faker.helpers.arrayElement([
      "Breakfast",
      "Late checkout",
      "Airport shuttle",
      "Extra pillows",
    ]),
  };

  return {
    ...defaultBooking,
    ...overrides,
    bookingdates: {
      ...defaultBooking.bookingdates,
      ...overrides.bookingdates,
    },
  };
};
