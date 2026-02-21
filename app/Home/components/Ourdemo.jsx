 export default function Ourdemo() {
  return (
    <div className="max-w-7xl mx-auto px-8 py-16">

      {/* Heading */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-[#0A66C2]">
          Our Demo
        </h2>
        <p className="text-gray-600 mt-2">
          Watch our software demo videos
        </p>

        {/* YouTube Channel Button */}
        <div className="mt-6 flex justify-center">
          <a
            href="https://youtube.com/@metamerge-b3x?si=hHuZGzHxGeNn4HrI"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0A66C2]  text-white px-4 py-2 rounded-lg font-semibold transition"
          >
            Visit our YouTube Channel
          </a>
        </div>
      </div>

      {/* Videos Section */}
      <div className="grid md:grid-cols-2 gap-10">

        {/* Desktop App (replaced Window Based) */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          <h3 className="text-2xl font-semibold mb-4 text-center">
            Window Based
          </h3>

          <div className="w-full aspect-video">
            <iframe
              className="w-full h-full rounded-lg"
              src="https://www.youtube.com/embed/VP1rFacoOb0"
              title="Desktop App Demo"
              allowFullScreen
            ></iframe>
          </div>

          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              Demo of our desktop application features and setup.
            </p>
            <a
              href="https://youtube.com/@metamerge-b3x?si=hHuZGzHxGeNn4HrI"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-sm text-[#0A66C2] font-medium hover:underline"
            >
              More videos on our channel
            </a>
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

          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              See how our cloud solution works and how to get started.
            </p>
            <a
              href="https://youtube.com/@metamerge-b3x?si=hHuZGzHxGeNn4HrI"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-sm text-[#0A66C2] font-medium hover:underline"
            >
              More videos on our channel
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
