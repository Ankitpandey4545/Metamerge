"use client";
import { useState } from "react";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What does Metamerge do?",
      answer:
        "Metamerge provides advanced WhatsApp marketing and automation software that helps businesses reach customers faster, automate communication, and increase engagement and conversions through smart messaging solutions.",
    },
    {
      question: "Is Metamerge software safe to use?",
      answer:
        "Yes, our software is built with secure architecture and follows industry standards to ensure data safety, reliable performance, and smooth business communication.",
    },
    {
      question: "Do you provide customer support?",
      answer:
        "Yes, we provide 24×7 customer support to help businesses resolve technical issues and ensure uninterrupted marketing operations.",
    },
    {
      question: "Can Metamerge software be customized?",
      answer:
        "Yes, since our software is developed in-house, we can provide customization based on business requirements and marketing needs.",
    },
    {
      question: "Who can use Metamerge software?",
      answer:
        "Our software is suitable for startups, agencies, e-commerce businesses, service providers, and any organization looking to automate customer communication and marketing.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="px-8 py-20 bg-white">
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0A66C2]">
          Frequently Asked Questions
        </h2>
      </div>

      {/* FAQ List */}
      <div className="max-w-4xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border rounded-lg shadow-sm"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full text-left px-6 py-4 font-semibold flex justify-between items-center"
            >
              {faq.question}
              <span className="text-xl">
                {openIndex === index ? "-" : "+"}
              </span>
            </button>

            {openIndex === index && (
              <div className="px-6 pb-4 text-gray-600 leading-7">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
