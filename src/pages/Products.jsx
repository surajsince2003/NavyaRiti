import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import { useState } from "react";

function Products() {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <section className="bg-pink-50 py-16">

        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}

          <div className="text-center">

            <h1 className="text-5xl font-bold">
              Our Gift Collection
            </h1>

            <p className="mt-4 text-gray-500">
              Discover beautiful curated gift boxes for every occasion.
            </p>

          </div>

          {/* Search */}

          <div className="mt-10 flex justify-center">

            <input
              type="text"
              placeholder="Search Gift Box..."
              className="w-full max-w-xl rounded-full border border-pink-200 px-6 py-4 outline-none focus:border-pink-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          {/* Grid */}

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))
            ) : (
              <div className="col-span-full text-center">

                <h2 className="text-3xl font-semibold">
                  No Product Found
                </h2>

              </div>
            )}

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Products;