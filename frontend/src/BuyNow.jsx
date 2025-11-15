import { useState } from "react";

export default function BuyNow() {

  // Dummy product (use this instead of location.state)
  const product = {
    id: 1,
    name: "Organic Tomatoes",
    price: 40,
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
  };

  const [qty, setQty] = useState(1);

  const totalPrice = product.price * qty;

  const handleConfirmPurchase = () => {
    alert(`Order Successful for ${qty} kg of ${product.name}!`);
  };

  return (
    <div className="min-h-screen bg-green-50 p-6 flex flex-col items-center">

      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md border border-green-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover rounded-lg"
        />

        <h2 className="text-2xl font-bold text-green-700 mt-4">{product.name}</h2>
        <p className="text-lg mt-2 text-gray-700">Price: ₹{product.price}/kg</p>

        <div className="mt-4">
          <label className="font-semibold">Select Quantity (kg)</label>
          <input
            type="number"
            min="1"
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            className="w-full mt-2 p-2 border rounded-lg"
          />
        </div>

        <p className="text-xl font-bold text-green-700 mt-4">
          Total: ₹{totalPrice}
        </p>

        <button
          onClick={handleConfirmPurchase}
          className="mt-6 w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
        >
          Confirm Purchase
        </button>
      </div>

    </div>
  );
}
