import Link from "next/link";
import Image from "next/image";

export default function MetaAds() {
  return (
    <main className="bg-white">

      {/* ================= HERO SECTION ================= */}
      <section className="px-6 sm:px-8 lg:px-20 py-16 lg:py-24 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-purple-700 leading-tight">
              Performance-Driven Meta Ads Campaigns
            </h1>

            <p className="text-gray-600 text-base sm:text-lg lg:text-xl">
              Scale your business with high-converting Facebook & Instagram ads.
              We create data-backed campaigns that generate quality leads and maximize ROI.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://wa.me/918187944832?text=Hello%20I%20want%20Meta%20Ads%20service"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-800 transition w-full sm:w-auto">
                  Launch Campaign
                </button>
              </a>

              <Link href="/contact">
                <button className="border border-purple-700 text-purple-700 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition w-full sm:w-auto">
                  Talk to Expert
                </button>
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="hidden lg:block">
            <div className="relative w-full h-[350px] xl:h-[420px] rounded-2xl overflow-hidden shadow-xl bg-purple-100">
              <Image
                src="/images/meta-ads.jpg"
                alt="Meta Ads Marketing"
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
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-purple-700">
            Our Meta Ads Services
          </h2>
          <p className="mt-4 text-gray-600">
            Complete campaign management focused on growth & profitability.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            "Campaign Strategy & Planning",
            "Creative Ad Design",
            "Audience Targeting & Retargeting",
            "Conversion Tracking Setup",
            "A/B Testing & Optimization",
            "Performance Reporting"
          ].map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
              <h3 className="font-semibold text-lg mb-3 text-purple-700">
                {item}
              </h3>
              <p className="text-gray-600 text-sm">
                Data-driven execution designed to maximize return on ad spend (ROAS).
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FUNNEL SECTION ================= */}
      <section className="px-6 sm:px-8 lg:px-20 py-16">
        <div className="max-w-6xl mx-auto text-center space-y-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-purple-700">
            Our Funnel Strategy
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              "Awareness Stage",
              "Engagement Stage",
              "Conversion Stage"
            ].map((step, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold text-lg mb-2">{step}</h3>
                <p className="text-gray-600 text-sm">
                  Structured campaign approach guiding users from discovery to purchase.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATS SECTION ================= */}
      <section className="bg-purple-700 text-white py-16 px-6 sm:px-8 lg:px-20">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {[
            { value: "4X+", label: "Average ROAS" },
            { value: "200+", label: "Campaigns Managed" },
            { value: "1M+", label: "Ad Spend Managed" },
            { value: "98%", label: "Client Retention" }
          ].map((stat, index) => (
            <div key={index}>
              <h3 className="text-3xl sm:text-4xl font-bold">{stat.value}</h3>
              <p className="mt-2 text-sm sm:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-16 px-6 sm:px-8 lg:px-20 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-purple-700">
            Ready to Scale Your Business with Meta Ads?
          </h2>

          <p className="text-gray-600">
            Let’s build profitable ad campaigns that consistently generate leads and sales.
          </p>

          <a
            href="https://wa.me/918187944832?text=Hello%20I%20want%20Meta%20Ads%20campaign"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-800 transition">
              Start Advertising
            </button>
          </a>
        </div>
      </section>

    </main>
  );
}