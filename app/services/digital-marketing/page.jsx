 import Link from "next/link";
 import Image from "next/image";

export default function DigitalMarketing() {
  return (
    <main className="bg-white">

      {/* ================= HERO SECTION ================= */}
      <section className="px-6 sm:px-8 lg:px-20 py-16 lg:py-24 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#0A66C2] leading-tight">
              Digital Marketing That Drives Real Growth
            </h1>

            <p className="text-gray-600 text-base sm:text-lg lg:text-xl">
              We help businesses scale with performance-driven strategies including SEO,
              paid advertising, social media marketing, and conversion optimization.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://wa.me/918187944832?text=Hello%20I%20want%20digital%20marketing%20services"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="bg-[#0A66C2] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#084a91] transition w-full sm:w-auto">
                  Get Free Consultation
                </button>
              </a>

              <Link href="/contact">
                <button className="border border-[#0A66C2] text-[#0A66C2] px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition w-full sm:w-auto">
                  Contact Us
                </button>
              </Link>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="bg-blue-100 h-[350px] xl:h-[400px] rounded-2xl flex items-center justify-center text-[#0A66C2] font-semibold">
              Marketing Illustration
            </div>
          </div>

        </div>
      </section>

      {/* ================= SERVICES GRID ================= */}
      <section className="px-6 sm:px-8 lg:px-20 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0A66C2]">
            Our Digital Marketing Services
          </h2>
          <p className="mt-4 text-gray-600 text-sm sm:text-base">
            Comprehensive solutions tailored to maximize your ROI.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          
          {[
            "Search Engine Optimization (SEO)",
            "Google Ads & PPC Campaigns",
            "Social Media Marketing",
            "Meta & Instagram Ads",
            "Content Marketing",
            "Conversion Rate Optimization"
          ].map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition"
            >
              <h3 className="font-semibold text-lg mb-3 text-[#0A66C2]">
                {service}
              </h3>
              <p className="text-gray-600 text-sm">
                Strategic execution focused on measurable growth and consistent lead generation.
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* ================= PROCESS SECTION ================= */}
      <section className="px-6 sm:px-8 lg:px-20 py-16">
        <div className="max-w-6xl mx-auto text-center space-y-12">

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0A66C2]">
            Our Process
          </h2>

          <div className="grid md:grid-cols-4 gap-8 text-left">
            {[
              "Market Research",
              "Strategy Planning",
              "Campaign Execution",
              "Performance Optimization"
            ].map((step, index) => (
              <div key={index} className="space-y-3">
                <div className="text-3xl font-bold text-blue-200">
                  0{index + 1}
                </div>
                <h3 className="font-semibold text-lg">{step}</h3>
                <p className="text-gray-600 text-sm">
                  We follow a structured process to ensure consistent and scalable growth.
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= STATS SECTION ================= */}
      <section className="bg-[#0A66C2] text-white py-16 px-6 sm:px-8 lg:px-20">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {[
            { value: "200+", label: "Projects Completed" },
            { value: "150+", label: "Happy Clients" },
            { value: "5X", label: "Average ROI" },
            { value: "24/7", label: "Support" }
          ].map((stat, index) => (
            <div key={index}>
              <h3 className="text-3xl sm:text-4xl font-bold">{stat.value}</h3>
              <p className="mt-2 text-sm sm:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="px-6 sm:px-8 lg:px-20 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center space-y-10">

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0A66C2]">
            Why Choose Us?
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {[
              "Data-Driven Strategy",
              "Transparent Reporting",
              "Dedicated Account Manager",
              "Affordable Pricing",
              "Latest Marketing Tools",
              "Scalable Campaign Structure"
            ].map((point, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow">
                <h3 className="font-semibold mb-2">{point}</h3>
                <p className="text-gray-600 text-sm">
                  We focus on measurable growth with complete transparency and optimization.
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-16 px-6 sm:px-8 lg:px-20 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0A66C2]">
            Ready to Scale Your Business?
          </h2>

          <p className="text-gray-600">
            Let’s build a powerful digital strategy that generates consistent revenue.
          </p>

          <a
            href="https://wa.me/918187944832?text=Hello%20I%20want%20to%20scale%20my%20business"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-[#0A66C2] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#084a91] transition">
              Start Now
            </button>
          </a>
        </div>
      </section>

    </main>
  );
}