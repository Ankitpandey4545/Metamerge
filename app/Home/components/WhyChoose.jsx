export default function WhyChoose() {
  return (
    <section className="px-8 py-20 bg-[#f8fafc]">
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0A66C2]">
          Why Our Software Solution Different From Others
        </h2>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* Card 1 */}
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
          <h3 className="text-xl font-semibold mb-3 text-[#0A66C2]">
            Trust & Reliability
          </h3>
          <p className="text-gray-600 leading-7">
            Our software is built with secure architecture and reliable
            performance to ensure uninterrupted business communication and
            long-term stability for your operations.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
          <h3 className="text-xl font-semibold mb-3 text-[#0A66C2]">
            24×7 Support
          </h3>
          <p className="text-gray-600 leading-7">
            Our dedicated support team is available round the clock to help
            you resolve issues quickly and keep your marketing running without
            delays.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
          <h3 className="text-xl font-semibold mb-3 text-[#0A66C2]">
            Own Development
          </h3>
          <p className="text-gray-600 leading-7">
            Our software is developed in-house, allowing us to provide better
            customization, faster updates, and continuous improvements based
            on business needs.
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
          <h3 className="text-xl font-semibold mb-3 text-[#0A66C2]">
            Software Development
          </h3>
          <p className="text-gray-600 leading-7">
            We build scalable and modern software solutions designed to
            automate processes, improve efficiency, and accelerate business
            growth.
          </p>
        </div>

      </div>
    </section>
  );
}
