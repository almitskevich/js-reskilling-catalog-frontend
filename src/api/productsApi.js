import { request } from './httpClient.js';

export function getProducts({ limit = 20, cursor = 0 } = {}) {
  const params = new URLSearchParams({
    limit: String(limit),
    cursor: String(cursor)
  });

  return request(`/products?${params.toString()}`);
}
