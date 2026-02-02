import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {

  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="
        bg-white
        rounded-3xl
        shadow-sm
        hover:shadow-xl
        transition
        cursor-pointer
        flex
        flex-col
        overflow-hidden
        border
      "
    >

      {/* Image */}
      <div className="h-52 flex items-center justify-center bg-gray-50">

        <img
          src={product.image}
          className="h-36 object-contain transition group-hover:scale-105"
        />

      </div>

      {/* Info */}
      <div className="p-5 flex flex-col flex-1">

        <h2 className="text-sm font-medium text-slate-800 line-clamp-2 min-h-[40px]">
          {product.title}
        </h2>

        <p className="text-blue-600 font-semibold mt-2">
          ₹ {Math.round(product.price * 80)}
        </p>

        <div className="flex-grow" />

        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
          className="
            mt-4
            w-full
            py-2
            rounded-xl
            bg-gradient-to-r
            from-blue-600
            to-indigo-600
            text-white
            font-medium
            hover:opacity-90
            active:scale-95
            transition
          "
        >
          Add to Cart
        </button>

      </div>

    </div>
  );
}

export default ProductCard;
