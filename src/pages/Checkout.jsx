import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { CartContext } from "../context/CartContext";
import Header from "../components/Header";

function Checkout() {

  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const total = cart.reduce(
    (s, i) => s + i.price,
    0
  );

  return (
    <>
      <Header />

      <div className="max-w-3xl mx-auto p-8">

        <h1 className="text-3xl font-bold mb-6">
          Checkout
        </h1>

        <p className="mb-4">
          Items: {cart.length}
        </p>

        <p className="font-bold mb-6">
          Total: ₹ {Math.round(total * 80)}
        </p>

        <button
          onClick={() => {
            alert("Order Placed 🎉");
            navigate("/");
          }}
          className="bg-green-500 text-white px-6 py-2 rounded"
        >
          Place Order
        </button>

      </div>
    </>
  );
}

export default Checkout;
