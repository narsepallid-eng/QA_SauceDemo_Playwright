const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://restful-booker.herokuapp.com';
const AUTH_URL = `${BASE_URL}/auth`;
const BOOKING_URL = `${BASE_URL}/booking`;

const VALID_AUTH = {
  username: 'admin',
  password: 'password123'
};

const INVALID_AUTH = {
  username: 'invalid_user',
  password: 'bad_password'
};

const bookingPayload = {
  firstname: 'Jane',
  lastname: 'Doe',
  totalprice: 150,
  depositpaid: true,
  bookingdates: {
    checkin: '2025-01-01',
    checkout: '2025-01-05'
  },
  additionalneeds: 'Breakfast'
};

async function createBooking(request, payload = bookingPayload) {
  const response = await request.post(BOOKING_URL, {
    data: payload,
    headers: {
      'Content-Type': 'application/json'
    }
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toHaveProperty('bookingid');
  return body.bookingid;
}

async function getAuthToken(request) {
  const response = await request.post(AUTH_URL, {
    data: VALID_AUTH,
    headers: {
      'Content-Type': 'application/json'
    }
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toHaveProperty('token');
  return body.token;
}

async function getAuthTokenWithPayload(request, payload) {
  const response = await request.post(AUTH_URL, {
    data: payload,
    headers: {
      'Content-Type': 'application/json'
    }
  });
  return response;
}

async function getBookingById(request, id) {
  return await request.get(`${BOOKING_URL}/${id}`);
}

async function updateBooking(request, id, token, payload) {
  return await request.put(`${BOOKING_URL}/${id}`, {
    headers: {
      'Content-Type': 'application/json',
      Cookie: `token=${token}`
    },
    data: payload
  });
}

async function deleteBooking(request, id, token) {
  return await request.delete(`${BOOKING_URL}/${id}`, {
    headers: {
      Cookie: `token=${token}`
    }
  });
}

test.describe('Restful Booker API', () => {
  test.describe('Authentication', () => {
    test('POST /auth should return a token for valid credentials', async ({ request }) => {
      const token = await getAuthToken(request);
      expect(token).toBeTruthy();
    });

    test('POST /auth should return an error for invalid credentials', async ({ request }) => {
      const response = await getAuthTokenWithPayload(request, INVALID_AUTH);
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body).toHaveProperty('reason');
      expect(body.reason.toLowerCase()).toContain('bad');
    });
  });

  test.describe('Booking Management - GET', () => {
    test('GET /booking should return a list of booking ids', async ({ request }) => {
      const response = await request.get(BOOKING_URL);
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(Array.isArray(body)).toBeTruthy();
      expect(body.length).toBeGreaterThan(0);
      expect(body[0]).toHaveProperty('bookingid');
    });

    test('GET /booking/:id should return booking details for a valid id', async ({ request }) => {
      const bookingId = await createBooking(request);
      const response = await getBookingById(request, bookingId);
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body).toHaveProperty('firstname', bookingPayload.firstname);
      expect(body).toHaveProperty('lastname', bookingPayload.lastname);
      expect(body.bookingdates).toEqual(bookingPayload.bookingdates);
    });

    test('GET /booking/:id should return 404 for a non-existent id', async ({ request }) => {
      const response = await getBookingById(request, 9999999);
      expect(response.status()).toBe(404);
    });
  });

  test.describe('Booking Management - CREATE/UPDATE', () => {
    test('POST /booking should create a new booking', async ({ request }) => {
      const bookingId = await createBooking(request);
      expect(bookingId).toBeGreaterThan(0);
    });

    test('POST /booking should fail when required fields are missing', async ({ request }) => {
      const invalidPayload = {
        lastname: 'Doe',
        totalprice: 100,
        depositpaid: false,
        bookingdates: {
          checkin: '2025-01-01',
          checkout: '2025-01-02'
        }
      };
      const response = await request.post(BOOKING_URL, {
        data: invalidPayload,
        headers: {
          'Content-Type': 'application/json'
        }
      });
      expect(response.status()).toBeGreaterThanOrEqual(400);
    });

    test('PUT /booking/:id should update an existing booking with valid auth', async ({ request }) => {
      const bookingId = await createBooking(request);
      const token = await getAuthToken(request);
      const updatedPayload = {
        firstname: 'Janet',
        lastname: 'Smith',
        totalprice: 200,
        depositpaid: false,
        bookingdates: {
          checkin: '2025-02-01',
          checkout: '2025-02-10'
        },
        additionalneeds: 'Lunch'
      };
      const response = await updateBooking(request, bookingId, token, updatedPayload);
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body.firstname).toBe('Janet');
      expect(body.lastname).toBe('Smith');
      expect(body.bookingdates).toEqual(updatedPayload.bookingdates);
    });

    test('PUT /booking/:id should fail with invalid or missing auth', async ({ request }) => {
      const bookingId = await createBooking(request);
      const response = await request.put(`${BOOKING_URL}/${bookingId}`, {
        headers: {
          'Content-Type': 'application/json',
          Cookie: 'token=invalid_token'
        },
        data: bookingPayload
      });
      expect(response.status()).toBeGreaterThanOrEqual(400);
    });
  });

  test.describe('Booking Management - DELETE', () => {
    test('DELETE /booking/:id should remove a booking with valid auth', async ({ request }) => {
      const bookingId = await createBooking(request);
      const token = await getAuthToken(request);
      const response = await deleteBooking(request, bookingId, token);
      expect(response.status()).toBe(201);

      const getResponse = await getBookingById(request, bookingId);
      expect(getResponse.status()).toBe(404);
    });

    test('DELETE /booking/:id should fail with invalid auth', async ({ request }) => {
      const bookingId = await createBooking(request);
      const response = await deleteBooking(request, bookingId, 'invalid_token');
      expect(response.status()).toBeGreaterThanOrEqual(400);
    });
  });
});
