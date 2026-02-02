import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { CartContext } from "../context/CartContext";
import Header from "../components/Header";

function Cart() {

  const { cart, removeFromCart, addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  // Calculate total (with quantity)
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <Header />

      <div className="min-h-screen bg-gray-100 py-10">

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-4">

          {/* LEFT: CART ITEMS */}
          <div className="md:col-span-2 bg-white rounded-xl shadow p-6">

            <h1 className="text-3xl font-bold mb-6 border-b pb-4">
              Shopping Cart
            </h1>

            {cart.length === 0 ? (
              <div className="text-center py-20">

                <p className="text-xl text-gray-500">
                  Your cart is empty 😢
                </p>

                <button
                  onClick={() => navigate("/")}
                  className="mt-6 bg-yellow-400 px-6 py-2 rounded hover:bg-yellow-500"
                >
                  Continue Shopping
                </button>

              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 py-5 border-b last:border-none"
                >

                  {/* Image */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-28 h-28 object-contain bg-gray-50 p-2 rounded"
                  />

                  {/* Info */}
                  <div className="flex-1">

                    <h2 className="font-semibold text-lg line-clamp-2">
                      {item.title}
                    </h2>

                    <p className="text-green-600 font-bold mt-2">
                      ₹ {Math.round(item.price * 80)} × {item.quantity}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      Subtotal: ₹{" "}
                      {Math.round(item.price * 80 * item.quantity)}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 mt-4">

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-100"
                      >
                        −
                      </button>

                      <span className="font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => addToCart(item)}
                        className="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-100"
                      >
                        +
                      </button>

                    </div>

                  </div>

                  {/* Remove All */}
                  <button
                    onClick={() => {
                      // Remove completely
                      for (let i = 0; i < item.quantity; i++) {
                        removeFromCart(item.id);
                      }
                    }}
                    className="text-red-500 hover:underline text-sm"
                  >
                    Remove All
                  </button>

                </div>
              ))
            )}

          </div>

          {/* RIGHT: ORDER SUMMARY */}
          <div className="bg-white rounded-xl shadow p-6 h-fit sticky top-24">

            <h2 className="text-xl font-bold mb-4 border-b pb-3">
              Order Summary
            </h2>

            <div className="flex justify-between mb-3 text-gray-600">
              <span>Items</span>
              <span>
                {cart.reduce(
                  (sum, item) => sum + item.quantity,
                  0
                )}
              </span>
            </div>

            <div className="flex justify-between mb-3 text-gray-600">
              <span>Delivery</span>
              <span className="text-green-600">FREE</span>
            </div>

            <div className="flex justify-between mb-4 text-gray-600">
              <span>Tax</span>
              <span>₹ 0</span>
            </div>

            <hr />

            <div className="flex justify-between text-xl font-bold mt-4 mb-6">
              <span>Total</span>
              <span>
                ₹ {Math.round(total * 80)}
              </span>
            </div>

            <button
              disabled={cart.length === 0}
              onClick={() => navigate("/checkout")}
              className={`w-full py-3 rounded font-semibold transition ${
                cart.length === 0
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-yellow-400 hover:bg-yellow-500"
              }`}
            >
              Proceed to Checkout
            </button>

          </div>

        </div>

      </div>
    </>
  );
}

export default Cart;
