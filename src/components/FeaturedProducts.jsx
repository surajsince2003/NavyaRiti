import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import products from "../data/products";

function FeaturedProducts() {

  const featuredProducts = products.filter(
    (item) => item.featured === true
  );

  return (
    <section className="bg-pink-50 py-20">

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          <div>

            <p className="font-semibold uppercase tracking-widest text-pink-600">
              Our Collection
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              Featured Gift Boxes
            </h2>

            <p className="mt-3 text-gray-500">
              Handpicked luxury gift boxes for every occasion.
            </p>

          </div>

          <Link
            to="/products"
            className="rounded-full border border-pink-500 px-6 py-3 font-semibold text-pink-600 transition hover:bg-pink-600 hover:text-white"
          >
            View All Products
          </Link>

        </div>

        {/* Product Grid */}

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default FeaturedProducts;