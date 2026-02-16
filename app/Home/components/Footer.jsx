 export default function Footer() {
  return (
    <footer className="bg-[#0A66C2] text-white mt-20">
      <div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-4 gap-10">

        {/* LEFT SIDE */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Metamerge</h2>
          <p className="text-sm leading-7 text-gray-200">
            METAMERGE PVT LTD provides powerful WhatsApp bulk messaging and
            automation software to help businesses grow faster. Our secure and
            scalable solutions maximize customer reach, engagement, and
            conversions. We transform business communication into measurable
            results.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-xl font-semibold mb-4 ">Quick Links</h3>
          <ul className="space-y-2 text-gray-200">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Pricing</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* OUR SERVICES */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Our Services</h3>
          <ul className="space-y-2 text-gray-200">
            <li className="hover:text-white cursor-pointer">
              WhatsApp Bulk Messaging
            </li>
            <li className="hover:text-white cursor-pointer">
              WhatsApp Automation
            </li>
            <li className="hover:text-white cursor-pointer">
              Website Development
            </li>
            <li className="hover:text-white cursor-pointer">
              Digital Marketing
            </li>
            <li className="hover:text-white cursor-pointer">
              Lead Generation
            </li>
          </ul>
        </div>

        {/* CONTACT INFO */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Info</h3>
          <p className="text-gray-200 mb-2">
            B-334, Plot A-4, Sector 132, Noida, Uttar Pradesh, 201301
          </p>
          <p className="text-gray-200 mb-2">
            metamerge745@gmail.com
          </p>
          <p className="text-gray-200">
            +91 8187944832
          </p>
        </div>

      </div>

      <div className="border-t border-white/20 text-center py-4 text-sm text-gray-200">
        © 2026 Metamerge. All rights reserved.
      </div>
    </footer>
  );
}
