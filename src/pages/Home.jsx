import { useEffect, useState } from "react";
import axios from "axios";

import Header from "../components/Header";
import ProductCard from "../components/ProductCard";

function Home() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch products
  useEffect(() => {

    async function fetchProducts() {
      try {

        const res = await axios.get(
          "https://fakestoreapi.com/products"
        );

        setProducts(res.data);
        setLoading(false);

      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    }

    fetchProducts();

  }, []);

  // Search filter
  const filteredProducts = products.filter((item) =>
    item.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Header */}
      <Header search={search} setSearch={setSearch} />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">

        <div className="max-w-7xl mx-auto px-6 py-16 text-center">

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Premium Shopping Experience
          </h1>

          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Discover high-quality products with fast delivery
            and seamless checkout.
          </p>

        </div>

      </section>

      {/* Products Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">

        {/* Section Title */}
        <div className="mb-8 flex items-center justify-between">

          <h2 className="text-2xl font-semibold text-slate-900">
            Featured Products
          </h2>

          <p className="text-sm text-gray-500">
            {filteredProducts.length} items
          </p>

        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-20 text-gray-500">
            Loading products...
          </div>
        )}

        {/* No Results */}
        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No products found 😢
          </div>
        )}

        {/* Products Grid */}
        {!loading && filteredProducts.length > 0 && (

          <div
            className="
              grid
              grid-cols-2
              sm:grid-cols-3
              md:grid-cols-4
              lg:grid-cols-5
              gap-6
            "
          >

            {filteredProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
              />
            ))}

          </div>

        )}

      </section>

      {/* Footer */}
      <footer className="border-t bg-white mt-20">

        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-sm text-gray-500">

          © {new Date().getFullYear()} MyStore. All rights reserved.

        </div>

      </footer>

    </div>
  );
}

export default Home;
