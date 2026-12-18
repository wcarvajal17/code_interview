import { AuthResponse, Booking, CreateBookingResponse } from "../../interfaces";
import { authPayload, createRandomBooking } from "../../fixtures";

describe("Booking API Lifecycle", () => {
  const baseUrl = "https://restful-booker.herokuapp.com";

  it("should authenticate, create, read, update, and delete a booking", () => {
    const newBookingPayload = createRandomBooking();
    const updatedBookingPayload = createRandomBooking({
      ...newBookingPayload,
      bookingdates: {
        ...newBookingPayload.bookingdates,
        checkout: "2026-12-30",
      },
    });
    // 1. Authentication
    cy.request<AuthResponse>({
      method: "POST",
      url: `${baseUrl}/auth`,
      body: authPayload,
    }).then((authRes) => {
      expect(authRes.status).to.eq(200);
      expect(authRes.body.token).to.be.a("string").and.not.be.empty;
      cy.wrap(authRes.body.token).as("authToken");
    });

    // 2. Create Booking
    cy.request<CreateBookingResponse>({
      method: "POST",
      url: `${baseUrl}/booking`,
      body: newBookingPayload,
    }).then((createRes) => {
      expect(createRes.status).to.eq(200);
      expect(createRes.body.bookingid).to.be.a("number");
      expect(createRes.body.booking).to.deep.equal(newBookingPayload);
      cy.wrap(createRes.body.bookingid).as("bookingId");
    });

    // 3. Read Booking
    cy.get<number>("@bookingId").then((bookingId) => {
      cy.request<Booking>({
        method: "GET",
        url: `${baseUrl}/booking/${bookingId}`,
      }).then((getRes) => {
        expect(getRes.status).to.eq(200);
        expect(getRes.body).to.deep.equal(newBookingPayload);
      });
    });

    // 4. Update Booking
    cy.get<string>("@authToken").then((authToken) => {
      cy.get<number>("@bookingId").then((bookingId) => {
        cy.request<Booking>({
          method: "PUT",
          url: `${baseUrl}/booking/${bookingId}`,
          headers: {
            Cookie: `token=${authToken}`,
          },
          body: updatedBookingPayload,
        }).then((putRes) => {
          expect(putRes.status).to.eq(200);
          expect(putRes.body.bookingdates.checkout).to.eq(
            updatedBookingPayload.bookingdates.checkout,
          );
          expect(putRes.body).to.deep.equal(updatedBookingPayload);
        });
      });
    });

    // 5. Delete Booking
    cy.get<string>("@authToken").then((authToken) => {
      cy.get<number>("@bookingId").then((bookingId) => {
        cy.request({
          method: "DELETE",
          url: `${baseUrl}/booking/${bookingId}`,
          headers: {
            Cookie: `token=${authToken}`,
          },
        }).then((deleteRes) => {
          expect(deleteRes.status).to.eq(201);
        });

        cy.request({
          method: "GET",
          url: `${baseUrl}/booking/${bookingId}`,
          failOnStatusCode: false,
        }).then((verifyGetRes) => {
          expect(verifyGetRes.status).to.eq(404);
        });
      });
    });
  });
});
