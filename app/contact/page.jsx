 import { MapPin, Mail, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="px-8 py-1 max-w-7xl mx-auto">

     
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-[#0A66C2] mb-4">
          Contact Us
        </h1>
        <p className="text-xl text-gray-600">
          LET'S GET IN TOUCH
        </p>
      </div>

     
      <div className="grid md:grid-cols-2 gap-12">

     
        <div >
          <form className="space-y-5">

            <div>
              <label className="font-semibold">* Name</label>
              <input
                type="text"
                placeholder="Name"
                className="w-full mt-2 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#0A66C2]"
              />
            </div>

            <div>
              <label className="font-semibold">Phone</label>
              <input
                type="text"
                placeholder="Phone"
                className="w-full mt-2 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#0A66C2]"
              />
            </div>

            <div>
              <label className="font-semibold">Email Address</label>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full mt-2 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#0A66C2]"
              />
            </div>

            <div>
              <label className="font-semibold">
                * Industry / Business Type
              </label>
              <input
                type="text"
                placeholder="Industry / Business Type"
                className="w-full mt-2 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#0A66C2]"
              />
            </div>

            <div>
              <label className="font-semibold">
                Where You Found Us
              </label>
              <select className="w-full mt-2 border rounded-lg px-4 py-3 outline-none">
                <option>Google</option>
                <option>Facebook / Instagram Ad</option>
                <option>Friend / Referral</option>
                <option>YouTube Video</option>
                <option>Website Visit</option>
                <option>Others</option>
              </select>
            </div>

            <div>
              <label className="font-semibold">
                Choose Your Requirement
              </label>
              <select className="w-full mt-2 border rounded-lg px-4 py-3 outline-none">
                <option>Bulk WhatsApp Marketing Software</option>
                <option>Website Design & Development</option>
                <option>WhatsApp Marketing Tool</option>
                <option>Facebook Ads Service (Meta Ads)</option>
                <option>Lead Generation Services</option>
                <option>Data Scraping Services</option>
              </select>
            </div>

            <div>
              <label className="font-semibold">* Note</label>
              <textarea
                placeholder="Any Other Query."
                rows="4"
                className="w-full mt-2 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#0A66C2]"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#0A66C2] text-white py-3 rounded-lg font-semibold hover:bg-[#084a91] transition"
            >
              Submit
            </button>

          </form>
        </div>
 
        <div >

          <h2 className="text-2xl font-bold text-[#0A66C2] mb-6">
            OUR CONTACT
          </h2>

          <div className="space-y-8 text-gray-700">

            {/* Address */}
            <div className="flex items-start gap-4">
              <MapPin className="text-[#0A66C2] mt-1" size={25} />
              <div>
                <h3 className="font-semibold text-lg">Address</h3>
                <p>
                  B-334, Plot A-4, Sector 132, Noida, Uttar Pradesh, 201301
                </p>
              </div>
            </div>

         
            <div className="flex items-start gap-4">
              <Mail className="text-[#0A66C2] mt-1" size={25} />
              <div>
                <h3 className="font-semibold text-lg">Email Address</h3>
                <p>metamerge745@gmail.com</p>
              </div>
            </div>
 
            <div className="flex items-start gap-4">
              <Phone className="text-[#0A66C2] mt-1" size={25} />
              <div>
                <h3 className="font-semibold text-lg">Call Us</h3>
                <p>+91 8187944832</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
