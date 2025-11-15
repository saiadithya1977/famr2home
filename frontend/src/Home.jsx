import { useState, useEffect } from "react";
import './App.css';

export default function Home() {

  const [user, setUser] = useState({ name: "adithya", role: "customer" });

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const mockProducts = [
      { 
        id: 1, 
        name: "Organic Apples", 
        price: 40, 
        image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce"
      },
      { 
        id: 2, 
        name: "Fresh Strawberries", 
        price: 25, 
        image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2"
      },
      { 
        id: 3, 
        name: "Farm Eggs (12 pcs)", 
        price: 80, 
        image: "https://images.unsplash.com/photo-1587486913049-89c0a11f25d4"
      },
    ];
    setProducts(mockProducts);
  }, []);

  const handleAddProduct = () => {
    alert("Redirecting to Add Product Page...");
  };

  const handleBuy = (product) => {
    alert(`You are buying ${product.name}`);
  };

  const handleLogout = () => {
    alert("Logged out!");
  };

  return (
    <div className="min-h-screen bg-green-50">

      {/* Navbar */}
      <nav className="bg-green-600 text-white p-4 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold">🌿 Farm2Home</h1>
        <div className="flex items-center gap-4">
          <span className="font-semibold">Hello, {user.name}</span>
          <button
            onClick={handleLogout}
            className="bg-white text-green-600 font-semibold px-3 py-1 rounded-lg hover:bg-green-100 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="p-6">
        <h2 className="text-2xl font-bold text-green-700 mb-6">
          {user.role === "farmer" ? "Your Products" : "Available Products"}
        </h2>

        {user.role === "farmer" && (
          <button
            onClick={handleAddProduct}
            className="mb-6 bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            ➕ Add Product
          </button>
        )}

        {/* Product Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-md rounded-xl overflow-hidden border border-green-100 hover:shadow-lg transition"
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-40 object-cover" 
              />

              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
                <p className="text-green-600 font-bold mt-1">₹{product.price}/kg</p>

                {user.role === "customer" && (
                  <button
                    onClick={() => handleBuy(product)}
                    className="mt-3 w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
                  >
                    Buy Now
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
