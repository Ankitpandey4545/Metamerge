import Link from "next/link";
import Image from "next/image";

export default function WebsiteDevelopment() {
  return (
    <main className="bg-white">

      {/* ================= HERO SECTION ================= */}
      <section className="px-6 sm:px-8 lg:px-20 py-16 lg:py-24 bg-gradient-to-br from-indigo-50 to-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-indigo-700 leading-tight">
              High-Performance Website Development
            </h1>

            <p className="text-gray-600 text-base sm:text-lg lg:text-xl">
              We design and develop fast, secure, and scalable websites that
              convert visitors into customers. From business websites to
              enterprise web applications — we build solutions that grow with you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://wa.me/918187944832?text=Hello%20I%20want%20website%20development"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-800 transition w-full sm:w-auto">
                  Get Free Quote
                </button>
              </a>

              <Link href="/contact">
                <button className="border border-indigo-700 text-indigo-700 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition w-full sm:w-auto">
                  Talk to Expert
                </button>
              </Link>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative w-full h-[350px] xl:h-[420px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/website-development.jpg"
                alt="Website Development"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}
      <section className="px-6 sm:px-8 lg:px-20 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-indigo-700">
            Our Website Development Services
          </h2>
          <p className="mt-4 text-gray-600">
            Complete web development solutions tailored to your business needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            "Business Website Development",
            "E-Commerce Website Development",
            "Custom Web Applications",
            "Landing Page Development",
            "Website Redesign & Optimization",
            "Website Maintenance & Support"
          ].map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
              <h3 className="font-semibold text-lg mb-3 text-indigo-700">
                {service}
              </h3>
              <p className="text-gray-600 text-sm">
                Scalable and secure solutions built with modern technologies and best coding practices.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= TECH STACK ================= */}
      <section className="px-6 sm:px-8 lg:px-20 py-16">
        <div className="max-w-6xl mx-auto text-center space-y-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-indigo-700">
            Technologies We Use
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 text-sm sm:text-base">
            {[
              "Next.js",
              "React.js",
              "Node.js",
              "MongoDB",
              "Tailwind CSS",
              "WordPress",
              "Shopify",
              "Laravel"
            ].map((tech, index) => (
              <div key={index} className="bg-gray-100 py-4 rounded-lg font-medium">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= DEVELOPMENT PROCESS ================= */}
      <section className="bg-indigo-700 text-white py-16 px-6 sm:px-8 lg:px-20">
        <div className="max-w-6xl mx-auto text-center space-y-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
            Our Development Process
          </h2>

          <div className="grid md:grid-cols-4 gap-8 text-left">
            {[
              "Requirement Analysis",
              "UI/UX Design",
              "Development & Testing",
              "Deployment & Support"
            ].map((step, index) => (
              <div key={index} className="space-y-3">
                <div className="text-3xl font-bold text-indigo-200">
                  0{index + 1}
                </div>
                <h3 className="font-semibold text-lg">{step}</h3>
                <p className="text-sm text-indigo-100">
                  Structured workflow ensuring quality, performance, and timely delivery.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATS SECTION ================= */}
      <section className="py-16 px-6 sm:px-8 lg:px-20 bg-gray-50">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {[
            { value: "250+", label: "Websites Delivered" },
            { value: "99%", label: "Client Satisfaction" },
            { value: "100%", label: "Mobile Responsive" },
            { value: "24/7", label: "Technical Support" }
          ].map((stat, index) => (
            <div key={index}>
              <h3 className="text-3xl sm:text-4xl font-bold text-indigo-700">
                {stat.value}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-gray-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-16 px-6 sm:px-8 lg:px-20 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-indigo-700">
            Ready to Build Your Dream Website?
          </h2>

          <p className="text-gray-600">
            Let’s create a high-converting, fast, and secure website for your business.
          </p>

          <a
            href="https://wa.me/918187944832?text=Hello%20I%20want%20to%20build%20a%20website"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-800 transition">
              Start Your Project
            </button>
          </a>
        </div>
      </section>

    </main>
  );
}