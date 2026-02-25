 import Image from "next/image";
import NavMotion from "./NavMotion";
import Link from "next/link";

export default function Navbar() {
  return (
    <>
      {/* ================= TOP BAR ================= */}
      <div className="bg-[#0A66C2] text-white text-xs sm:text-sm py-2 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:text-left">
          <a href="tel:8787054829" className="hover:underline">
            📞 Contact for Support:
            <span className="font-semibold ml-1">+91 7827944832</span>
          </a>
          <a href="tel:8787054829" className="hover:underline">
            📞 Contact to Sales Team:
            <span className="font-semibold ml-1">+91 7827944832</span>
          </a>
        </div>
      </div>

      {/* ================= MAIN NAVBAR ================= */}
      <nav className="bg-white shadow-sm px-4 sm:px-6 lg:px-12 py-3 relative">

        {/* Hidden Checkbox (Peer Must Be Top Level) */}
        <input id="menu-toggle" type="checkbox" className="hidden peer" />

        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Logo */}
          <Link href="/">
            <Image
              src="/assets/logo.jpeg"
              alt="logo"
              width={150}
              height={40}
              className="object-contain cursor-pointer w-[120px] sm:w-[140px] lg:w-[150px]"
            />
          </Link>

          {/* Hamburger Icon */}
          <label
            htmlFor="menu-toggle"
            className="md:hidden text-3xl cursor-pointer select-none"
          >
            ☰
          </label>

          {/* ================= DESKTOP MENU ================= */}
          <ul className="hidden md:flex items-center gap-6 lg:gap-25 font-semibold text-sm lg:text-base">

            <Link href="/">
              <NavMotion>Home</NavMotion>
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <NavMotion>Services</NavMotion>
              <ul className="absolute left-0 mt-3 w-56 bg-white   rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <li>
                  <Link href="/services/digital-marketing" className="block px-4 py-2 hover:bg-blue-50">
                    Digital Marketing Services
                  </Link>
                </li>
                <li>
                  <Link href="/services/website-development" className="block px-4 py-2 hover:bg-blue-50">
                    Website Development
                  </Link>
                </li>
                <li>
                  <Link href="/services/whatsapp-api" className="block px-4 py-2 hover:bg-blue-50">
                    WhatsApp Business API
                  </Link>
                </li>
                <li>
                  <Link href="/services/meta-ads" className="block px-4 py-2 hover:bg-blue-50">
                    Meta Ads
                  </Link>
                </li>
              </ul>
            </div>

            <Link href="/contact">
              <NavMotion>Contact-Us</NavMotion>
            </Link>

            <NavMotion>Downloads</NavMotion>

            <Link href="/plans">
              <NavMotion>Pricing</NavMotion>
            </Link>

            <li>
              <a
                href="https://wa.me/918187944832?text=Hello%20I%20want%20to%20book%20a%20demo"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="bg-[#0A66C2] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#084a91] transition">
                  Book Demo
                </button>
              </a>
            </li>
          </ul>
        </div>

        {/* ================= MOBILE MENU ================= */}
        <ul className="peer-checked:flex hidden flex-col items-center text-center gap-5 py-6 font-semibold bg-white shadow-md md:hidden text-sm transition-all duration-300">

          <Link href="/">
            <li className="cursor-pointer hover:text-[#0A66C2] transition">
              Home
            </li>
          </Link>

          <Link href="/services">
            <li className="cursor-pointer hover:text-[#0A66C2] transition">
              Services
            </li>
          </Link>

          <Link href="/contact">
            <li className="cursor-pointer hover:text-[#0A66C2] transition">
              Contact-Us
            </li>
          </Link>

          <li className="cursor-pointer hover:text-[#0A66C2] transition">
            Downloads
          </li>

          <Link href="/plans">
            <li className="cursor-pointer hover:text-[#0A66C2] transition">
              Pricing
            </li>
          </Link>

          <li>
            <a
              href="https://wa.me/918187944832?text=Hello%20I%20want%20to%20book%20a%20demo"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-[#0A66C2] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-[#084a91] transition">
                Book Demo
              </button>
            </a>
          </li>
        </ul>

      </nav>
    </>
  );
}