 import Image from "next/image";

export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 pt-8 pb-16 mt-0 bg-gradient-to-r from-blue-50 to-blue-100">
 
      <div className="md:w-1/2 space-y-3">
        <h1 className="text-4xl md:text-5xl font-bold text-[#0A66C2]">
          Turn WhatsApp into your strongest sales engine with METAMERGE
        </h1>
        <p className="text-gray-600 text-lg">
          METAMERGE PVT LTD provides powerful WhatsApp bulk messaging and automation software to help businesses grow faster. Our secure and scalable solutions maximize customer reach, engagement, and conversions. We transform business communication into measurable results.
        </p>
        <button className="bg-[#0A66C2] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#084a91] transition">
          Get Started
        </button>
        <button className="bg-[#0A66C2] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#084a91] transition ml-5">
          View pricing
        </button>
      </div>
 
      <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
        <Image
          src="/assets/image.png"
          alt="Hero Image"
          width={400}
          height={300}
         
        />
      </div>
    </section>
  );
}


