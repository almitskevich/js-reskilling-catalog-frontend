import { ProductCard } from './ProductCard.jsx';

export function ProductList({ products }) {
  return (
    <section className="product-list" aria-label="Products">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}
