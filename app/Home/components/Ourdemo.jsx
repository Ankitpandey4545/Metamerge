export default function Ourdemo() {
  return (
    <div className="max-w-7xl mx-auto px-8 py-16">

      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-[#0A66C2]">
          Our Demo
        </h2>
        <p className="text-gray-600 mt-2">
          Watch our software demo videos
        </p>
      </div>

      {/* Videos Section */}
      <div className="grid md:grid-cols-2 gap-10">

        {/* Window Based */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          <h3 className="text-2xl font-semibold mb-4 text-center">
            Window Based
          </h3>

          <div className="w-full aspect-video">
            <iframe
              className="w-full h-full rounded-lg"
              src="https://www.youtube.com/embed/pgaWErjfQmI"
              title="Window Based Demo"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Cloud Based */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          <h3 className="text-2xl font-semibold mb-4 text-center">
            Cloud Based
          </h3>

          <div className="w-full aspect-video">
            <iframe
              className="w-full h-full rounded-lg"
              src="https://www.youtube.com/embed/MQAl3md3IM4"
              title="Cloud Based Demo"
              allowFullScreen
            ></iframe>
          </div>
        </div>

      </div>
    </div>
  );
}
