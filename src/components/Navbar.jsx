import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  HiOutlineBars3,
  HiOutlineXMark,
  HiOutlineMagnifyingGlass,
} from "react-icons/hi2";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

const navLinks = [
  {
    title: "Home",
    path: "/",
  },
  {
    title: "Gift Boxes",
    path: "/products",
  },
  {
    title: "About",
    path: "/about",
  },
  {
    title: "Contact",
    path: "/contact",
  },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-pink-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex h-20 items-center justify-between">

          {/* Logo */}

          <NavLink
            to="/"
            className="flex flex-col"
          >
            <span className="text-3xl font-bold tracking-wide text-pink-600">
              Navya Riti
            </span>

            <span className="text-xs uppercase tracking-[5px] text-gray-400">
              Memorable Moments
            </span>
          </NavLink>

          {/* Desktop Menu */}

          <nav className="hidden lg:flex items-center gap-10">

            {navLinks.map((item) => (
              <NavLink
                key={item.title}
                to={item.path}
                className={({ isActive }) =>
                  `font-medium transition duration-300 ${
                    isActive
                      ? "text-pink-600"
                      : "text-gray-700 hover:text-pink-600"
                  }`
                }
              >
                {item.title}
              </NavLink>
            ))}

          </nav>

          {/* Right Side */}

          <div className="hidden lg:flex items-center gap-5">

           

            <a
              href="https://instagram.com/navyariti.store"
              target="_blank"
              rel="noreferrer"
              className="hover:text-pink-600 transition"
            >
              <FaInstagram size={21} />
            </a>

            <a
              href="https://wa.me/918700137924"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full bg-pink-600 px-5 py-3 text-white hover:bg-pink-700 transition"
            >
              <FaWhatsapp />

              Order Now
            </a>

          </div>

          {/* Mobile */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden"
          >
            {menuOpen ? (
              <HiOutlineXMark size={30} />
            ) : (
              <HiOutlineBars3 size={30} />
            )}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-pink-100">

          <div className="flex flex-col px-6 py-5 gap-5">

            {navLinks.map((item) => (
              <NavLink
                key={item.title}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="font-medium text-gray-700"
              >
                {item.title}
              </NavLink>
            ))}

            <a
              href="https://instagram.com/navyariti.store"
              className="font-medium"
            >
              Instagram
            </a>

            <a
              href="https://wa.me/918700137924"
              className="rounded-full bg-pink-600 text-white text-center py-3"
            >
              Order on WhatsApp
            </a>

          </div>

        </div>
      )}

    </header>
  );
}

export default Navbar;