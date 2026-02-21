 "use client";

import { useState } from "react";
import Image from "next/image";

export default function Page() {
  const [activePlan, setActivePlan] = useState("window");

  return (
    <div className=" py-2 px-6">

      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <Image
          src="/assets/logo.jpeg"
          alt="Company Logo"
          width={220}
          height={80}
          className="object-contain"
          priority
        />

        <p className="text-2xl font-bold text-[#0A66C2] ">
          Choose the perfect plan for your WhatsApp Marketing
        </p>

        {/* Toggle Buttons */}
        <div className="mt-6 flex justify-center gap-4">
          <button
            onClick={() => setActivePlan("window")}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              activePlan === "window"
                ? "bg-[#0A66C2] text-white"
                : "border-2 border-[#0A66C2] text-[#0A66C2]"
            }`}
          >
            Window Based Software
          </button>

          <button
            onClick={() => setActivePlan("cloud")}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              activePlan === "cloud"
                ? "bg-[#0A66C2] text-white"
                : "border-2 border-[#0A66C2] text-[#0A66C2]"
            }`}
          >
            Cloud Based Software
          </button>
        </div>
      </div>

      {/* ============================= */}
      {/* WINDOW BASED PLANS (SAME) */}
      {/* ============================= */}

      {activePlan === "window" && (
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">

          {/* Starter */}
          <div className="bg-white rounded-2xl shadow-md p-8 border">
            <h2 className="text-2xl font-semibold mb-2">Starter</h2>
            <p className="text-4xl font-bold mb-2">
              ₹999 <span className="text-base text-gray-500">/ year</span>
            </p>
            <p className="text-gray-500 mb-6">Best for beginners</p>

            <ul className="space-y-2 text-sm text-gray-700">
              <li>✔ 1 WhatsApp Device</li>
              <li>✔ WhatsApp Bulk Messages</li>
              <li>✔ Contacts List</li>
              <li>✔ Interactive Templates</li>
              <li>✔ Send Single Message</li>
              <li>✔ Campaign Reports</li>
              <li>✔ Opt-Out Management</li>
              <li>✔ Auto Reply</li>

              <li className="text-gray-400">✖ Chatbot</li>
              <li className="text-gray-400">✖ Group Grabber</li>
              <li className="text-gray-400">✖ Manage Group</li>
              <li className="text-gray-400">✖ Call Responder</li>
              <li className="text-gray-400">✖ Follow Up</li>
              <li className="text-gray-400">✖ WhatsApp Warmer</li>
              <li className="text-gray-400">✖ Live Chat</li>
              <li className="text-gray-400">✖ AI Chatbot</li>
            </ul>

            <a
              href="https://wa.me/918787054829?text=Hi%20I%20want%20to%20buy%20Starter%20Plan"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 block w-full bg-gray-800 text-white py-3 rounded-lg hover:bg-black transition text-center"
            >
              Buy Now
            </a>
          </div>

          {/* Professional */}
          <div className="bg-white rounded-2xl shadow-xl p-10 border-2 border-blue-600 relative scale-105">
            <span className="absolute top-0 right-0 bg-blue-600 text-white text-xs px-4 py-1 rounded-bl-xl rounded-tr-2xl">
              Most Popular
            </span>

            <h2 className="text-2xl font-semibold mb-2 text-blue-600">
              Professional
            </h2>

            <p className="text-4xl font-bold mb-2">
              ₹1,499 <span className="text-base text-gray-500">/ year</span>
            </p>
            <p className="text-gray-500 mb-6">Perfect for agencies</p>

            <ul className="space-y-2 text-sm text-gray-700">
              <li>✔ 10 WhatsApp Device</li>
              <li>✔ WhatsApp Bulk Messages</li>
              <li>✔ Contacts List</li>
              <li>✔ Interactive Templates</li>
              <li>✔ Send Single Message</li>
              <li>✔ Campaign Reports</li>
              <li>✔ Opt-Out Management</li>
              <li>✔ Auto Reply</li>
              <li>✔ Chatbot</li>
              <li>✔ Group Grabber</li>
              <li>✔ Manage Group</li>
              <li>✔ WhatsApp Warmer</li>
              <li>✔ Call Responder</li>

              <li className="text-gray-400">✖ Follow Up</li>
              <li className="text-gray-400">✖ Live Chat</li>
              <li className="text-gray-400">✖ AI Chatbot</li>
            </ul>

            <a
              href="https://wa.me/918787054829?text=Hi%20I%20want%20to%20buy%20Professional%20Plan"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 block w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition text-center"
            >
              Buy Now
            </a>
          </div>

          {/* Enterprise */}
          <div className="bg-white rounded-2xl shadow-md p-8 border">
            <h2 className="text-2xl font-semibold mb-2">Enterprise</h2>
            <p className="text-4xl font-bold mb-2">
              ₹24,99 <span className="text-base text-gray-500">/ year</span>
            </p>
            <p className="text-gray-500 mb-6">High volume businesses</p>

            <ul className="space-y-2 text-sm text-gray-700">
              <li>✔ 20 WhatsApp Device</li>
              <li>✔ WhatsApp Bulk Messages</li>
              <li>✔ Contacts List</li>
              <li>✔ Interactive Templates</li>
              <li>✔ Send Single Message</li>
              <li>✔ Campaign Reports</li>
              <li>✔ Opt-Out Management</li>
              <li>✔ Auto Reply</li>
              <li>✔ Chatbot</li>
              <li>✔ Group Grabber</li>
              <li>✔ Manage Group</li>
              <li>✔ Call Responder</li>
              <li>✔ Follow Up</li>
              <li>✔ WhatsApp Warmer</li>
              <li>✔ Live Chat</li>
              <li>✔ AI Chatbot</li>
            </ul>

            <a
              href="https://wa.me/918787054829?text=Hi%20I%20want%20to%20buy%20Enterprise%20Plan"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 block w-full bg-gray-800 text-white py-3 rounded-lg hover:bg-black transition text-center"
            >
              Buy Now
            </a>
          </div>

        </div>
      )}

      {/* ============================= */}
      {/* CLOUD BASED PLANS */}
      {/* ============================= */}

      {activePlan === "cloud" && (
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">

          {[
            {
              title: "Starter",
              price: "₹1,499",
              desc: "Cloud based basic",
              device: "1 WhatsApp Device",
            },
            {
              title: "Professional",
              price: "₹24,99",
              desc: "Cloud based pro",
              device: "2 WhatsApp Device",
            },
            {
              title: "Enterprise",
              price: "₹34,99",
              desc: "Cloud enterprise",
              device: "5 WhatsApp Device",
            },
          ].map((plan, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-md p-8 border">
              <h2 className="text-2xl font-semibold mb-2">{plan.title}</h2>

              <p className="text-4xl font-bold mb-2">
                {plan.price}{" "}
                <span className="text-base text-gray-500">/ year</span>
              </p>

              <p className="text-gray-500 mb-6">{plan.desc}</p>

              <ul className="space-y-2 text-sm text-gray-700">
                <li>✔ {plan.device}</li>
                <li>✔ WhatsApp Bulk Messages</li>
                <li>✔ Phonebook Limit</li>
                <li>✔ Interactive Templates</li>
                <li>✔ Send Single Message</li>
                <li>✔ Chatbot</li>
                <li>✔ Campaign Reports</li>
                <li>✔ List Message Template</li>
                <li>✔ Poll Template</li>
                <li>✔ API Access</li>
                <li>✔ Call Responder</li>
                <li>✔ Auto Responder</li>
              </ul>

              <a
                href={`https://wa.me/918787054829?text=Hi%20I%20want%20to%20buy%20${plan.title}%20Cloud%20Plan`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition text-center"
              >
                Buy Now
              </a>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}
