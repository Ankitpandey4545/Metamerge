 import Image from "next/image";
import NavMotion from "./NavMotion";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="px-8 py-0 text-[#0A66C2] bg-white">
      <div className="flex items-center justify-between">

        {/* Logo */}
        <Link href="/">
          <Image
            src="/assets/logo.jpeg"
            alt="logo"
            width={150}
            height={40}
            className="object-contain cursor-pointer"
          />
        </Link>

        {/* Mobile Menu Toggle */}
        <input id="menu-toggle" type="checkbox" className="hidden peer" />
        <label
          htmlFor="menu-toggle"
          className="md:hidden text-2xl cursor-pointer"
        >
          ☰
        </label>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-25 font-semibold">

          <Link href="/">
            <NavMotion>Home</NavMotion>
          </Link>

          {/* Services Dropdown */}
          <div className="relative group">
            <NavMotion>Services</NavMotion>
            <ul className="absolute left-0 mt-2 w-56 bg-white shadow-lg rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-50">
              <li className="px-4 py-2 hover:bg-blue-50 cursor-pointer">
                Digital marketing services
              </li>
              <li className="px-4 py-2 hover:bg-blue-50 cursor-pointer">
                Website development
              </li>
              <li className="px-4 py-2 hover:bg-blue-50 cursor-pointer">
                WhatsApp Business API
              </li>
              <li className="px-4 py-2 hover:bg-blue-50 cursor-pointer">
                Meta Ads
              </li>
            </ul>
          </div>

          {/* Contact Page Link */}
          <Link href="/contact">
            <NavMotion>Contact-Us</NavMotion>
          </Link>

          <NavMotion>Downloads</NavMotion>

          <Link href="/pricing">
            <NavMotion>Pricing</NavMotion>
          </Link>

          {/* Book Demo - WhatsApp */}
          <li>
            <a
              href="https://wa.me/918187944832?text=Hello%20I%20want%20to%20book%20a%20demo"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-[#0A66C2] text-white px-5 py-2 rounded-lg font-semibold hover:bg-[#084a91] transition">
                Book Demo
              </button>
            </a>
          </li>
        </ul>
      </div>

      {/* Mobile Menu */}
      <ul className="hidden peer-checked:flex flex-col items-center gap-6 py-6 font-semibold bg-white shadow-md md:hidden">

        <Link href="/">
          <li className="cursor-pointer hover:text-[#0A66C2] transition">
            Home
          </li>
        </Link>

        <li className="cursor-pointer hover:text-[#0A66C2] transition">
          Services
        </li>

        <Link href="/contact">
          <li className="cursor-pointer hover:text-[#0A66C2] transition">
            Contact-Us
          </li>
        </Link>

        <li className="cursor-pointer hover:text-[#0A66C2] transition">
          Downloads
        </li>

        <Link href="/pricing">
          <li className="cursor-pointer hover:text-[#0A66C2] transition">
            Pricing
          </li>
        </Link>

        {/* Mobile Book Demo */}
        <li>
          <a
            href="https://wa.me/918187944832?text=Hello%20I%20want%20to%20book%20a%20demo"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-[#0A66C2] text-white px-5 py-2 rounded-lg font-semibold hover:bg-[#084a91] transition">
              Book Demo
            </button>
          </a>
        </li>
      </ul>
    </nav>
  );
}
