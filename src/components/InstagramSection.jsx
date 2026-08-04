function InstagramSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <p className="uppercase tracking-widest text-pink-600 font-semibold">
          Follow Us
        </p>

        <h2 className="mt-3 text-4xl font-bold">
          @navyariti.store
        </h2>

        <p className="mt-4 text-gray-500">
          Follow us on Instagram for new arrivals,
          behind the scenes and gift inspiration.
        </p>

        <a
          href="https://instagram.com/navyariti.store"
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-8 rounded-full bg-pink-600 px-8 py-3 text-white font-semibold hover:bg-pink-700 transition"
        >
          Visit Instagram
        </a>

      </div>
    </section>
  );
}

export default InstagramSection;