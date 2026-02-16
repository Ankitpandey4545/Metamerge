export default function PricingPage() {
  return (
    <div className="px-8 py-16 max-w-7xl mx-auto">

      {/* Heading Section */}
      <div className="text-center mb-14">
        <h1 className="text-5xl font-bold text-[#0A66C2] mb-4">
          Pricing Plans
        </h1>
        <p className="text-xl text-gray-600">
          Flexible plans for WhatsApp Marketing Software
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 gap-8">

        {/* Single PC */}
        <div className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-xl transition">
          <h2 className="text-2xl font-bold text-[#0A66C2] mb-3">
            Single PC
          </h2>
          <p className="text-gray-600 mb-6">
            Perfect for small businesses and individual users who want
            WhatsApp marketing from a single system.
          </p>

          <ul className="text-gray-600 space-y-2 mb-6">
            <li>✔ Bulk WhatsApp Messaging</li>
            <li>✔ Contact Management</li>
            <li>✔ Easy Setup</li>
            <li>✔ One System License</li>
          </ul>

          <button className="bg-[#0A66C2] text-white px-6 py-3 rounded-lg hover:bg-[#084a91] transition">
            Get Started
          </button>
        </div>

        {/* Window Based */}
        <div className="bg-white shadow-lg rounded-xl p-8 text-center border-2 border-[#0A66C2] hover:shadow-xl transition">
          <h2 className="text-2xl font-bold text-[#0A66C2] mb-3">
            Window Based
          </h2>
          <p className="text-gray-600 mb-6">
            Ideal for businesses managing campaigns from office systems with
            advanced control and performance.
          </p>

          <ul className="text-gray-600 space-y-2 mb-6">
            <li>✔ Advanced Automation</li>
            <li>✔ Multi Campaign Support</li>
            <li>✔ High Speed Messaging</li>
            <li>✔ Priority Support</li>
          </ul>

          <button className="bg-[#0A66C2] text-white px-6 py-3 rounded-lg hover:bg-[#084a91] transition">
            Get Started
          </button>
        </div>

        {/* Cloud Based */}
        <div className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-xl transition">
          <h2 className="text-2xl font-bold text-[#0A66C2] mb-3">
            Cloud Based
          </h2>
          <p className="text-gray-600 mb-6">
            Access your WhatsApp marketing software from anywhere with cloud
            infrastructure and scalable performance.
          </p>

          <ul className="text-gray-600 space-y-2 mb-6">
            <li>✔ Access Anywhere</li>
            <li>✔ Cloud Automation</li>
            <li>✔ Team Access</li>
            <li>✔ Secure Backup</li>
          </ul>

          <button className="bg-[#0A66C2] text-white px-6 py-3 rounded-lg hover:bg-[#084a91] transition">
            Get Started
          </button>
        </div>

      </div>
    </div>
  );
}
