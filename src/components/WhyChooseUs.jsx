import {
  HiOutlineGift,
  HiOutlineTruck,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
} from "react-icons/hi2";

const features = [
  {
    id: 1,
    title: "Premium Packaging",
    description:
      "Beautifully packed gift boxes with luxury wrapping and premium finishing.",
    icon: HiOutlineGift,
    bg: "bg-pink-100",
    color: "text-pink-600",
  },
  {
    id: 2,
    title: "Fast Delivery",
    description:
      "Quick shipping across India with safe and secure packaging.",
    icon: HiOutlineTruck,
    bg: "bg-blue-100",
    color: "text-blue-600",
  },
  {
    id: 3,
    title: "Quality Assured",
    description:
      "Every product is checked carefully before dispatch.",
    icon: HiOutlineShieldCheck,
    bg: "bg-green-100",
    color: "text-green-600",
  },
  {
    id: 4,
    title: "Handpicked Gifts",
    description:
      "Every gift box is thoughtfully curated for a memorable experience.",
    icon: HiOutlineSparkles,
    bg: "bg-yellow-100",
    color: "text-yellow-600",
  },
];

function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="uppercase tracking-widest text-pink-600 font-semibold">
            Why Choose Us
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Crafted With Love,
            Delivered With Care
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-gray-500">
            Every Navya Riti gift box is designed to create unforgettable
            moments with elegant accessories and premium packaging.
          </p>

        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {features.map((item) => {

            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="rounded-3xl border border-gray-100 p-8 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${item.bg}`}
                >
                  <Icon
                    size={32}
                    className={item.color}
                  />
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-gray-500 leading-7">
                  {item.description}
                </p>

              </div>
            );

          })}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;