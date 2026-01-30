import React, { useEffect, useState } from "react";
import PageContainer from "../../Component/Layout/PageContainer";
import axios from "axios";
import "./Shop.css";

export default function Shop() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <PageContainer>
      <div className="shop">

        {/* Shop Introduction */}
        <section className="shop-intro">
          <h1>Welcome to PetCare Shop</h1>
          <p>We bring the highest quality products for your beloved pets!</p>
          <a href="#shop-products" className="btn-primary">Explore Now</a>
        </section>

        {/* Featured Products */}
        <section className="shop-products" id="shop-products">
          <h2>Featured Products</h2>
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.productId} className="product-card">
                <div className="product-image">
                  <img src={`/images/product${product.productId}.jpg`} alt={product.name} />
                  <div className="badge">Hot</div>
                  <div className="card-overlay">
                    <button className="btn-cart">🛒 Add to Cart</button>
                    <button className="btn-detail">🔍 View Details</button>
                  </div>
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="price">{product.price.toLocaleString()} VND</div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </PageContainer>
  );
}
