import { expect, test } from '@playwright/test';

test('search products returns matching product data', async ({ request }) => {
  const response = await request.get('/products/search', {
    params: { q: 'laptop' }
  });

  expect(response.status()).toBe(200);
  const body = await response.json();

  expect(body.products.length).toBeGreaterThan(0);
  expect(body.products[0]).toEqual(
    expect.objectContaining({
      id: expect.any(Number),
      title: expect.any(String),
      price: expect.any(Number),
      rating: expect.any(Number)
    })
  );
});

test('product details contract is valid', async ({ request }) => {
  const response = await request.get('/products/1');

  expect(response.status()).toBe(200);
  const product = await response.json();

  expect(product).toEqual(
    expect.objectContaining({
      id: 1,
      title: expect.any(String),
      description: expect.any(String),
      category: expect.any(String),
      price: expect.any(Number),
      stock: expect.any(Number)
    })
  );
});

test('invalid product id returns not found', async ({ request }) => {
  const response = await request.get('/products/999999');

  expect(response.status()).toBe(404);
  const body = await response.json();
  expect(body.message).toContain('not found');
});

test('product can be created with expected response contract', async ({ request }) => {
  const response = await request.post('/products/add', {
    data: {
      title: 'Portfolio QA Automation Product',
      description: 'Demo payload for API automation portfolio',
      price: 99,
      stock: 10
    }
  });

  expect(response.status()).toBe(201);
  const body = await response.json();

  expect(body).toEqual(
    expect.objectContaining({
      id: expect.any(Number),
      title: 'Portfolio QA Automation Product',
      price: 99,
      stock: 10
    })
  );
});
