import React, { useContext } from "react";
import PageContainer from "../../Component/Layout/PageContainer";
import { Link, useNavigate } from "react-router-dom";
import "./Home.css";
import { AuthContext } from "../../Context/AuthContext";

export default function Home() {
  const { user } = useContext(AuthContext); // Get user from context
  const navigate = useNavigate();

  const handleDashboard = () => {
    if (!user) return;
    switch (user.roles[0]) {
      case "PET_OWNER":
        navigate("/owner/dashboard");
        break;
      case "VETERINARIAN":
        navigate("/vet/dashboard");
        break;
      case "SHELTER":
        navigate("/shelter/dashboard");
        break;
      case "ADMIN":
        navigate("/admin/dashboard");
        break;
      default:
        navigate("/");
    }
  };

  // Mock data for pets
  const pets = [
    { id: 1, name: "Bella", age: 3, status: "Ready for Adoption", image: "https://placedog.net/400/300?id=1" },
    { id: 2, name: "Charlie", age: 5, status: "Ready for Adoption", image: "https://placedog.net/400/300?id=2" },
    { id: 3, name: "Max", age: 2, status: "Ready for Adoption", image: "https://placedog.net/400/300?id=3" },
    { id: 4, name: "Luna", age: 4, status: "Ready for Adoption", image: "https://placedog.net/400/300?id=4" },
  ];

  // Mock data for products
  const products = [
    { id: 1, name: "Dog Food", price: 150000, image: "https://placekitten.com/400/300?image=1" },
    { id: 2, name: "Cat Toy", price: 90000, image: "https://placekitten.com/400/300?image=2" },
    { id: 3, name: "Leash", price: 120000, image: "https://placekitten.com/400/300?image=3" },
    { id: 4, name: "Pet Bed", price: 350000, image: "https://placekitten.com/400/300?image=4" },
  ];

  return (
    <PageContainer>
      {/* Hero Section */}
   <section className="hero">
  <div className="hero-overlay">
    <div className="hero-content">
      <h1>Welcome to PetCare 🐾</h1>
      <div className="hero-actions">
      </div>
    </div>
  </div>
</section>


      {/* Featured Pets */}
      <section className="section">
        <h2>Featured Pets</h2>
        <div className="grid">
          {pets.map(pet => (
            <div key={pet.id} className="pet-card">
              <img src={pet.image} alt={pet.name} />
              <h3>{pet.name}</h3>
              <p>Age: {pet.age} months • Status: {pet.status}</p>
              <div className="pet-card-actions">
                <Link to={`/adopt/${pet.id}`} className="btn-detail">View Details</Link>
                <button className="btn-like">Favorite</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <h2>Featured Products</h2>
        <div className="grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>Price: {product.price.toLocaleString()} VND</p>
              <div className="product-card-actions">
                <button className="btn-cart">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageContainer>
  );
}
