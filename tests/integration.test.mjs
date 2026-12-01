import { test } from 'node:test';
import assert from 'node:assert/strict';

const base = process.env.EEW_TEST_URL || 'http://localhost:5173/api';
test('EEW frontend proxy, catalog, authentication, cart and admin category integration', async () => {
  let response = await fetch(`${base}/health`);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).database, 'connected');
  response = await fetch(`${base}/products/get`);
  const catalog = await response.json();
  assert.ok(catalog.totalProducts >= 10);
  const product = catalog.products[0];
  assert.ok(product.category_id.name);
  response = await fetch(`${base}/product-details/get/${product._id}`);
  assert.equal(response.status, 200);
  response = await fetch(`${base}/users/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userName: 'demo', password: 'EewDemo123!' }),
  });
  assert.equal(response.status, 200);
  const cookie = response.headers.get('set-cookie').split(';')[0];
  assert.equal((await response.json()).user.password, undefined);
  const headers = { Cookie: cookie, 'Content-Type': 'application/json' };
  response = await fetch(`${base}/users/status`, { headers });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).user.userName, 'demo');
  response = await fetch(`${base}/carts/add`, {
    method: 'POST', headers, body: JSON.stringify({ productId: product._id, quantity: 1 }),
  });
  assert.equal(response.status, 200);
  response = await fetch(`${base}/carts/get`, { headers });
  assert.equal(response.status, 200);
  assert.ok((await response.json()).data);
  response = await fetch(`${base}/carts/delete-cart`, { method: 'DELETE', headers });
  assert.equal(response.status, 200);
  response = await fetch(`${base}/admin/categories/all`, { headers });
  assert.equal(response.status, 200);
  assert.ok((await response.json()).length >= 5);
  response = await fetch(`${base}/admin/products/all`, { headers });
  assert.equal(response.status, 401);
  response = await fetch(`${base}/admin/products/add`, { method: 'POST', headers, body: '{}' });
  assert.equal(response.status, 401);
  response = await fetch(`${base}/missing-endpoint`);
  assert.equal(response.status, 404);
});
