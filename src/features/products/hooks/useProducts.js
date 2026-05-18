import { useCallback, useEffect, useState } from 'react';
import { getProducts } from '../../../api/productsApi.js';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [pageInfo, setPageInfo] = useState({ nextCursor: null, limit: 20 });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);

  const loadProducts = useCallback(async ({ append = false, cursor = 0 } = {}) => {
    setStatus('loading');
    setError(null);

    try {
      const data = await getProducts({ limit: 20, cursor });
      setProducts((currentProducts) => (append ? [...currentProducts, ...data.items] : data.items));
      setPageInfo(data.pageInfo);
      setStatus('success');
    } catch (requestError) {
      setError(requestError.message);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return {
    products,
    pageInfo,
    status,
    error,
    reload: () => loadProducts(),
    loadNextPage: () => loadProducts({ append: true, cursor: pageInfo.nextCursor })
  };
}
