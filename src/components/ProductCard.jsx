import { Link } from "react-router-dom";
import {
  HiOutlineHeart,
  HiOutlineStar,
  HiOutlineShoppingBag,
} from "react-icons/hi2";

function ProductCard({ product }) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-pink-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

      {/* Image */}

      <div className="relative overflow-hidden">

        <img
          src={product.image}
          alt={product.name}
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Discount */}

        {product.discount > 0 && (
          <span className="absolute left-4 top-4 rounded-full bg-pink-600 px-3 py-1 text-xs font-semibold text-white">
            {product.discount}% OFF
          </span>
        )}

        {/* Wishlist */}

        <button className="absolute right-4 top-4 rounded-full bg-white p-2 shadow-md transition hover:bg-pink-600 hover:text-white">
          <HiOutlineHeart size={20} />
        </button>
      </div>

      {/* Content */}

      <div className="p-6">

        {/* Category */}

        <p className="text-sm font-medium uppercase tracking-wide text-pink-500">
          {product.category}
        </p>

        {/* Name */}

        <h3 className="mt-2 text-xl font-bold text-gray-900">
          {product.name}
        </h3>

        {/* Rating */}

        <div className="mt-3 flex items-center gap-1 text-yellow-500">

          <HiOutlineStar />

          <HiOutlineStar />

          <HiOutlineStar />

          <HiOutlineStar />

          <HiOutlineStar />

          <span className="ml-2 text-sm text-gray-500">
            (4.9)
          </span>

        </div>

        {/* Price */}

        <div className="mt-5 flex items-center gap-3">

          <span className="text-2xl font-bold text-pink-600">
            ₹{product.price}
          </span>

          <span className="text-gray-400 line-through">
            ₹{product.originalPrice}
          </span>

        </div>

        {/* Included */}

        <div className="mt-5">

          <h4 className="mb-2 text-sm font-semibold">
            Included
          </h4>

          <div className="flex flex-wrap gap-2">

            {product.items.map((item, index) => (
              <span
                key={index}
                className="rounded-full bg-pink-50 px-3 py-1 text-xs text-pink-600"
              >
                {item}
              </span>
            ))}

          </div>

        </div>

        {/* Buttons */}

        <div className="mt-8 flex gap-3">

          <Link
            to={`/products/${product.slug}`}
            className="flex-1 rounded-full border border-pink-300 py-3 text-center font-semibold transition hover:bg-pink-50"
          >
            View
          </Link>

          <a
            href={`https://wa.me/919999999999?text=Hi, I want to order ${product.name}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-pink-600 py-3 font-semibold text-white transition hover:bg-pink-700"
          >
            <HiOutlineShoppingBag />

            Order
          </a>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;