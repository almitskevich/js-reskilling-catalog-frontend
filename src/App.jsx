import { ProductList } from './features/products/components/ProductList.jsx';
import { useProducts } from './features/products/hooks/useProducts.js';

export function App() {
  const { products, pageInfo, status, error, reload, loadNextPage } = useProducts();
  const isLoading = status === 'loading';

  return (
    <main className="app-shell">
      <header className="catalog-header">
        <div>
          <p className="eyebrow">Catalog</p>
          <h1>Products</h1>
        </div>
        <button className="secondary-button" type="button" onClick={reload} disabled={isLoading}>
          Refresh
        </button>
      </header>

      {status === 'error' && (
        <div className="notice" role="alert">
          <span>{error}</span>
          <button type="button" onClick={reload}>Try again</button>
        </div>
      )}

      {products.length > 0 && <ProductList products={products} />}

      {status === 'success' && products.length === 0 && (
        <div className="empty-state">No products yet.</div>
      )}

      {isLoading && products.length === 0 && (
        <div className="loading-state">Loading products...</div>
      )}

      {pageInfo.nextCursor && (
        <div className="pagination-row">
          <button className="primary-button" type="button" onClick={loadNextPage} disabled={isLoading}>
            {isLoading ? 'Loading...' : 'Load more'}
          </button>
        </div>
      )}
    </main>
  );
}
