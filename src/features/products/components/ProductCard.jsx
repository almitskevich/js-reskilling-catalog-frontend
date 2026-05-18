const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
});

export function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-card__header">
        <h2>{product.name}</h2>
        <span>{priceFormatter.format(product.price)}</span>
      </div>
      <p>{product.shortDescription}</p>
    </article>
  );
}
