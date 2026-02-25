 "use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {

  const handleWhatsApp = () => {
    const message = "Hello METAMERGE, I want to know more about your WhatsApp services.";
    const phoneNumber = "918187944832"; // without +
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 pt-8 pb-16 bg-gradient-to-r from-blue-50 to-blue-100">

      <div className="md:w-1/2 space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-[#0A66C2] leading-tight">
          Turn WhatsApp into your strongest sales engine with METAMERGE
        </h1>

        <p className="text-gray-600 text-lg">
          METAMERGE PVT LTD provides powerful WhatsApp bulk messaging and automation software to help businesses grow faster.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">

          {/* WhatsApp Button */}
          <button
            onClick={handleWhatsApp}
            className="bg-[#0A66C2] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#084a91] transition"
          >
            Get Started
          </button>

          {/* Plans Button */}
          <Link href="/plans">
            <button className="bg-white border border-[#0A66C2] text-[#0A66C2] px-6 py-3 rounded-lg font-semibold hover:bg-[#0A66C2] hover:text-white transition">
              View Plans
            </button>
          </Link>

        </div>
      </div>

      <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
        <Image
          src="/assets/image.png"
          alt="Hero Image"
          width={450}
          height={350}
          className="object-contain"
        />
      </div>

    </section>
  );
}