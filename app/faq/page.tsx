"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { trackCtaClick } from "@/lib/dataLayer";

const faqs = [
  {
    question: "What services does Strada Properties offer?",
    answer:
      "Strada Properties is a full-service real estate brokerage and consultancy firm. We help clients discover luxury properties, compounds, and investment opportunities across Egypt. Our services include property search assistance, market consultation, price negotiations, and end-to-end transaction support.",
  },
  {
    question: "Is Strada Properties a developer or a brokerage?",
    answer:
      "Strada Properties is a real estate brokerage and consultancy firm operating under Sky Holding Group. We are not a developer — we partner with Egypt's top developers to bring you the best property options from multiple projects and locations.",
  },
  {
    question: "Do I have to pay Strada Properties for your services?",
    answer:
      "No. Our brokerage services are completely free for buyers. We earn our commission from the developers, so you get expert guidance and support at no additional cost to you.",
  },
  {
    question: "What areas do you cover in Egypt?",
    answer:
      "We cover all major real estate markets in Egypt, including the New Administrative Capital, North Coast (Sahel), New Cairo, 6th of October City, Ain Sokhna, Sheikh Zayed, Mostakbal City, and more. Browse our areas page to see all available locations.",
  },
  {
    question: "How do I schedule a property viewing?",
    answer:
      "You can schedule a viewing by contacting us through our website's contact form, calling us at +20 110 007 9891, or reaching out via WhatsApp. Our team will arrange a convenient time for you to visit the property.",
  },
  {
    question: "Can I buy a property as a foreign national?",
    answer:
      "Yes, foreign nationals can purchase property in Egypt with certain regulations. The rules vary depending on the type and location of the property. Our team can guide you through the specific requirements and legal processes for foreign buyers.",
  },
  {
    question: "What payment plans are available?",
    answer:
      "Payment plans vary by developer and project. Most developers in Egypt offer installment plans ranging from 5 to 10 years, with down payments starting from 5% to 20%. Contact us for specific payment details on any property you're interested in.",
  },
  {
    question: "How accurate are the prices shown on the website?",
    answer:
      "We strive to keep all pricing up to date. However, property prices are subject to change by developers without prior notice. We recommend contacting our sales team to confirm the latest pricing and availability for any property you're interested in.",
  },
  {
    question: "Do you offer after-sales support?",
    answer:
      "Yes, Strada Properties provides after-sales support to ensure a smooth property ownership experience. We can assist with unit delivery follow-ups, resale inquiries, and connecting you with relevant service providers.",
  },
  {
    question: "How do I contact Strada Properties?",
    answer:
      "You can reach us through multiple channels: Call us at +20 110 007 9891, email us at sales@strada-properties.com, message us on WhatsApp, or visit our office at One Kattameya, 215, Maadi Kattameya Ringroad, Cairo, Egypt.",
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-gray-50 transition-colors duration-200"
      >
        <span className="text-base md:text-lg font-semibold text-[#013344] pr-4">
          {question}
        </span>
        <ChevronDown
          className={`h-5 w-5 text-[#05596B] shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="px-6 pb-5 text-gray-600 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#013344] py-24 lg:py-32">
        <div className="absolute inset-0 bg-linear-to-b from-[#013344]/90 to-[#013344]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg md:text-xl text-gray-300">
            Find answers to common questions about our services
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-12 md:py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              />
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-12 text-center bg-gray-50 rounded-xl p-8">
            <h2 className="text-xl font-bold text-[#013344] mb-3">
              Still have questions?
            </h2>
            <p className="text-gray-600 mb-6">
              Our team is here to help. Reach out to us for personalized
              assistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="tel:+201100079891"
                onClick={() => {
                  trackCtaClick({
                    cta_type: "phone",
                    cta_location: "faq_page",
                    page_type: "faq",
                  });
                }}
                className="bg-[#E3A325] hover:bg-[#d39822] text-white font-semibold py-3 px-8 rounded-md transition-all duration-300"
              >
                Call Us
              </a>
              <a
                href="https://wa.me/201100079891?text=Hi%2C%20I%20have%20a%20question"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackCtaClick({
                    cta_type: "whatsapp",
                    cta_location: "faq_page",
                    page_type: "faq",
                  });
                }}
                className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-md transition-all duration-300"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
