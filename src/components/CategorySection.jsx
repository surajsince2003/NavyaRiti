import { Link } from "react-router-dom";
import {
  HiOutlineGift,
  HiOutlineHeart,
  HiOutlineSparkles,
  HiOutlineCake,
  HiOutlineStar,
  HiOutlineFire,
} from "react-icons/hi2";

const categories = [
  {
    id: 1,
    title: "Birthday",
    icon: HiOutlineCake,
    color: "bg-pink-100",
    text: "text-pink-600",
  },
  {
    id: 2,
    title: "Anniversary",
    icon: HiOutlineHeart,
    color: "bg-red-100",
    text: "text-red-500",
  },
  {
    id: 3,
    title: "Premium",
    icon: HiOutlineSparkles,
    color: "bg-yellow-100",
    text: "text-yellow-600",
  },
  {
    id: 4,
    title: "Best Seller",
    icon: HiOutlineStar,
    color: "bg-violet-100",
    text: "text-violet-600",
  },
  {
    id: 5,
    title: "New Arrival",
    icon: HiOutlineFire,
    color: "bg-orange-100",
    text: "text-orange-500",
  },
  {
    id: 6,
    title: "Gift Box",
    icon: HiOutlineGift,
    color: "bg-emerald-100",
    text: "text-emerald-600",
  },
];

function CategorySection() {
  return (
    <section className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <h2 className="text-4xl font-bold">

            Shop By Category

          </h2>

          <p className="mt-4 text-gray-500">

            Find the perfect gift for every special occasion.

          </p>

        </div>

        <div className="grid mt-14 grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

          {categories.map((category) => {

            const Icon = category.icon;

            return (
              <Link
                key={category.id}
                to="/products"
                className="group rounded-3xl border border-gray-100 bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${category.color}`}
                >
                  <Icon
                    className={category.text}
                    size={30}
                  />
                </div>

                <h3 className="mt-5 font-semibold text-gray-800 group-hover:text-pink-600 transition">

                  {category.title}

                </h3>

              </Link>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default CategorySection;