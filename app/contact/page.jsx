 "use client";

import { MapPin, Mail, Phone } from "lucide-react";

export default function ContactPage() {

  const sendToWhatsApp = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const name = formData.get("name");
    const phone = formData.get("phone");
    const email = formData.get("email");
    const industry = formData.get("industry");
    const source = formData.get("source");
    const requirement = formData.get("requirement");
    const note = formData.get("note");

    const message = `
New Contact Form Submission

Name: ${name}
Phone: ${phone}
Email: ${email}
Industry: ${industry}
Found Us: ${source}
Requirement: ${requirement}
Message: ${note}
    `;

    // ⚠️ Apna WhatsApp number yaha daalo (country code ke sath, bina + ke)
    const whatsappNumber = "918187944832";

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="px-8 py-10 max-w-7xl mx-auto">

      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-[#0A66C2] mb-4">
          Contact Us
        </h1>
        <p className="text-xl text-gray-600">
          LET'S GET IN TOUCH
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">

        {/* FORM */}
        <div>
          <form onSubmit={sendToWhatsApp} className="space-y-5">

            <input name="name" type="text" placeholder="Name *" required
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#0A66C2]" />

            <input name="phone" type="text" placeholder="Phone"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#0A66C2]" />

            <input name="email" type="email" placeholder="Email Address"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#0A66C2]" />

            <input name="industry" type="text" placeholder="Industry / Business Type *" required
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#0A66C2]" />

            <select name="source"
              className="w-full border rounded-lg px-4 py-3">
              <option>Google</option>
              <option>Facebook / Instagram Ad</option>
              <option>Friend / Referral</option>
              <option>YouTube Video</option>
              <option>Website Visit</option>
              <option>Others</option>
            </select>

            <select name="requirement"
              className="w-full border rounded-lg px-4 py-3">
              <option>Bulk WhatsApp Marketing Software</option>
              <option>Website Design & Development</option>
              <option>WhatsApp Marketing Tool</option>
              <option>Facebook Ads Service (Meta Ads)</option>
              <option>Lead Generation Services</option>
              <option>Data Scraping Services</option>
            </select>

            <textarea name="note" rows="4" placeholder="Any Other Query *" required
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#0A66C2]" />

            <button
              type="submit"
              className="w-full bg-[#0A66C2] text-white py-3 rounded-lg font-semibold hover:bg-[#084a91] transition"
            >
              Submit
            </button>

          </form>
        </div>

        {/* CONTACT INFO */}
        <div>
          <h2 className="text-2xl font-bold text-[#0A66C2] mb-6">
            OUR CONTACT
          </h2>

          <div className="space-y-8 text-gray-700">

            <div className="flex items-start gap-4">
              <MapPin className="text-[#0A66C2]" size={25} />
              <div>
                <h3 className="font-semibold text-lg">Address</h3>
                <p>C-86 Alpha 1 Greater Noida 201310</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="text-[#0A66C2]" size={25} />
              <div>
                <h3 className="font-semibold text-lg">Email Address</h3>
                <p>metamerge745@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="text-[#0A66C2]" size={25} />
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