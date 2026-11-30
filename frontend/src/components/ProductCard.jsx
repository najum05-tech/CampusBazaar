// src/components/ProductCard.jsx
export default function ProductCard({ product }) {
  const image = product.image || product.images?.[0];
  const price = Number(product.price || 0);
  return (
    <div className="product-card">
      <div className="product-card-img">
        {image && <img src={image} alt={product.title} />}
      </div>
      <div className="product-card-body">
        <span className="product-category">{product.category}</span>
        <h6 className="product-title">{product.title}</h6>
        <span className="product-price">Rs {price.toLocaleString()}</span>
      </div>
    </div>
  );
}