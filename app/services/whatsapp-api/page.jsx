
import Link from "next/link";
import Image from "next/image";

export default function WhatsAppAPI() {
  return (
    <main className="bg-white">

      {/* ================= HERO SECTION ================= */}
      <section className="px-6 sm:px-8 lg:px-20 py-16 lg:py-24 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-green-600 leading-tight">
              Official WhatsApp Business API Integration
            </h1>

            <p className="text-gray-600 text-base sm:text-lg lg:text-xl">
              Automate conversations, send bulk campaigns, verify your business,
              and manage customer support with the power of WhatsApp Business API.
              Scale communication like enterprise brands.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://wa.me/918187944832?text=Hello%20I%20want%20WhatsApp%20Business%20API"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition w-full sm:w-auto">
                  Get API Access
                </button>
              </a>

              <Link href="/contact">
                <button className="border border-green-600 text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition w-full sm:w-auto">
                  Talk to Expert
                </button>
              </Link>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative w-full h-[350px] xl:h-[420px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/whatsapp-api.jpg"
                alt="WhatsApp Business API"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

        </div>
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section className="px-6 sm:px-8 lg:px-20 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-600">
            Powerful Features
          </h2>
          <p className="mt-4 text-gray-600">
            Everything you need to automate and scale your communication.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            "Official WhatsApp API Setup",
            "Green Tick Verification",
            "Bulk Broadcast Campaigns",
            "Automated Chatbots",
            "CRM Integration",
            "Multi-Agent Support System"
          ].map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
              <h3 className="font-semibold text-lg mb-3 text-green-600">
                {feature}
              </h3>
              <p className="text-gray-600 text-sm">
                Enterprise-grade communication tools designed for high-volume businesses.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= USE CASES ================= */}
      <section className="px-6 sm:px-8 lg:px-20 py-16">
        <div className="max-w-6xl mx-auto text-center space-y-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-600">
            Use Cases
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              "Lead Generation & Follow-Ups",
              "Order Confirmations & Notifications",
              "Customer Support Automation"
            ].map((usecase, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold text-lg mb-2">{usecase}</h3>
                <p className="text-gray-600 text-sm">
                  Improve engagement and reduce response time with automation.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS SECTION ================= */}
      <section className="bg-green-600 text-white py-16 px-6 sm:px-8 lg:px-20">
        <div className="max-w-6xl mx-auto text-center space-y-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
            Our Integration Process
          </h2>

          <div className="grid md:grid-cols-4 gap-8 text-left">
            {[
              "Business Verification",
              "API Setup & Configuration",
              "Chatbot & Campaign Setup",
              "Testing & Go Live"
            ].map((step, index) => (
              <div key={index} className="space-y-3">
                <div className="text-3xl font-bold text-green-200">
                  0{index + 1}
                </div>
                <h3 className="font-semibold text-lg">{step}</h3>
                <p className="text-sm text-green-100">
                  Smooth onboarding process with full technical assistance.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BENEFITS SECTION ================= */}
      <section className="py-16 px-6 sm:px-8 lg:px-20 bg-gray-50">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {[
            { value: "95%", label: "Open Rate" },
            { value: "Instant", label: "Message Delivery" },
            { value: "Secure", label: "End-to-End Encryption" },
            { value: "24/7", label: "Automation Support" }
          ].map((benefit, index) => (
            <div key={index}>
              <h3 className="text-3xl sm:text-4xl font-bold text-green-600">
                {benefit.value}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-gray-600">
                {benefit.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-16 px-6 sm:px-8 lg:px-20 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-600">
            Ready to Automate Your Business on WhatsApp?
          </h2>

          <p className="text-gray-600">
            Get official API access and start scaling conversations today.
          </p>

          <a
            href="https://wa.me/918187944832?text=Hello%20I%20want%20WhatsApp%20API%20integration"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition">
              Start Now
            </button>
          </a>
        </div>
      </section>

    </main>
  );
}