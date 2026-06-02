import { expect, test } from '@playwright/test';

const username = process.env.API_USERNAME ?? 'emilys';
const password = process.env.API_PASSWORD ?? 'emilyspass';

test('login succeeds with valid credentials and returns access token', async ({ request }) => {
  const response = await request.post('/auth/login', {
    data: {
      username,
      password,
      expiresInMins: 30
    }
  });

  expect(response.status()).toBe(200);
  const body = await response.json();

  expect(body).toMatchObject({
    username,
    email: expect.any(String),
    firstName: expect.any(String),
    lastName: expect.any(String)
  });
  expect(body.accessToken).toEqual(expect.any(String));
});

test('login fails with invalid password', async ({ request }) => {
  const response = await request.post('/auth/login', {
    data: {
      username,
      password: 'wrong-password'
    }
  });

  expect(response.status()).toBe(400);
  const body = await response.json();
  expect(body).toEqual(
    expect.objectContaining({
      message: expect.any(String)
    })
  );
});

test('authenticated user profile can be retrieved', async ({ request }) => {
  const loginResponse = await request.post('/auth/login', {
    data: { username, password }
  });
  const loginBody = await loginResponse.json();

  const profileResponse = await request.get('/auth/me', {
    headers: {
      Authorization: `Bearer ${loginBody.accessToken}`
    }
  });

  expect(profileResponse.status()).toBe(200);
  const profile = await profileResponse.json();
  expect(profile.username).toBe(username);
  expect(profile.id).toEqual(expect.any(Number));
});
