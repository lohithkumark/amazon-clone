import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import { CartContext } from "../context/CartContext";
import Header from "../components/Header";

function Product() {

  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);

  useEffect(() => {

    async function fetch() {

      const res = await axios.get(
        `https://fakestoreapi.com/products/${id}`
      );

      setProduct(res.data);
    }

    fetch();

  }, [id]);

  if (!product) return null;

  return (
    <>
      <Header />

      <div className="max-w-6xl mx-auto p-8 grid md:grid-cols-2 gap-8">

        <img
          src={product.image}
          className="max-h-96 mx-auto object-contain"
        />

        <div>

          <h1 className="text-2xl font-bold mb-4">
            {product.title}
          </h1>

          <p className="text-gray-600 mb-4">
            {product.description}
          </p>

          <p className="text-xl font-bold mb-4">
            ₹ {Math.round(product.price * 80)}
          </p>

          <button
            onClick={() => addToCart(product)}
            className="bg-yellow-400 px-6 py-2 rounded"
          >
            Add to Cart
          </button>

        </div>

      </div>
    </>
  );
}

export default Product;
