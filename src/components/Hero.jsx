import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HiOutlineGift,
  HiOutlineSparkles,
  HiOutlineTruck,
  HiOutlineShieldCheck,
} from "react-icons/hi2";

function Hero() {
  return (
    <section className="overflow-hidden bg-gradient-to-br from-rose-50 via-white to-pink-50">

      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
          >

            <span className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-2 text-pink-600 font-semibold">

              <HiOutlineSparkles />

              Luxury Gift Collection

            </span>

            <h1 className="mt-8 text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">

              Curated Gift Boxes

              <span className="block text-pink-600">

                Made With Love

              </span>

            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-8 max-w-xl">

              Beautiful gift boxes filled with elegant jewellery,
              teddy, accessories and premium packaging.
              Perfect for birthdays, anniversaries,
              bridesmaids and every special occasion.

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                to="/products"
                className="rounded-full bg-pink-600 px-8 py-4 text-white font-semibold hover:bg-pink-700 transition"
              >
                Shop Now
              </Link>

              <a
                href="https://wa.me/919999999999"
                className="rounded-full border border-pink-300 px-8 py-4 font-semibold hover:bg-pink-50 transition"
              >
                Order On WhatsApp
              </a>

            </div>

            {/* Features */}

            <div className="mt-14 grid grid-cols-2 gap-5">

              <div className="flex items-center gap-3">

                <HiOutlineGift
                  size={26}
                  className="text-pink-600"
                />

                <span className="font-medium">

                  Premium Gift Boxes

                </span>

              </div>

              <div className="flex items-center gap-3">

                <HiOutlineTruck
                  size={26}
                  className="text-pink-600"
                />

                <span className="font-medium">

                  Fast Shipping

                </span>

              </div>

              <div className="flex items-center gap-3">

                <HiOutlineShieldCheck
                  size={26}
                  className="text-pink-600"
                />

                <span className="font-medium">

                  Quality Checked

                </span>

              </div>

              <div className="flex items-center gap-3">

                <HiOutlineSparkles
                  size={26}
                  className="text-pink-600"
                />

                <span className="font-medium">

                  Premium Packaging

                </span>

              </div>

            </div>

          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            className="relative"
          >

            <img
              src="/hero.webp"
              alt="Navya Riti Gift Box"
              className="rounded-[40px] shadow-2xl"
            />

            {/* Floating Card */}

            <div className="absolute -left-8 top-12 rounded-3xl bg-white p-5 shadow-xl">

              <p className="text-gray-500 text-sm">

                Happy Customers

              </p>

              <h2 className="text-3xl font-bold text-pink-600">

                500+

              </h2>

            </div>

            <div className="absolute -right-5 bottom-10 rounded-3xl bg-white p-5 shadow-xl">

              <p className="text-gray-500 text-sm">

                Premium Boxes

              </p>

              <h2 className="text-3xl font-bold text-pink-600">

                100%

              </h2>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default Hero;