import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";

export const metadata: Metadata = generatePageMetadata({
  title: "Terms and Conditions - Strada Properties",
  description:
    "Read the terms and conditions for using the Strada Properties website and services. Understand your rights and obligations when using our platform.",
  keywords: [
    "terms and conditions",
    "terms of service",
    "Strada Properties terms",
    "real estate terms",
  ],
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#013344] py-24 lg:py-32">
        <div className="absolute inset-0 bg-linear-to-b from-[#013344]/90 to-[#013344]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Terms &amp; Conditions
          </h1>
          <p className="text-lg md:text-xl text-gray-300">
            Last updated: August 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-20 px-4">
        <div className="max-w-4xl mx-auto prose prose-lg prose-gray">
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="text-gray-700 leading-relaxed">
                By accessing and using the Strada Properties website
                (strada-properties.com), you accept and agree to be bound by
                these Terms and Conditions. If you do not agree to these terms,
                please do not use our website or services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                2. Our Services
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Strada Properties is a real estate brokerage and consultancy
                firm operating under Sky Holding Group. We provide property
                listing services, real estate consultation, and brokerage
                services in the Egyptian real estate market. Our website serves
                as a platform for discovering properties, compounds, and
                developers.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                3. Property Information
              </h2>
              <p className="text-gray-700 leading-relaxed">
                While we make every effort to ensure the accuracy of property
                listings, prices, and details displayed on our website, Strada
                Properties does not guarantee that all information is complete,
                accurate, or up-to-date. Property prices, availability, and
                features are subject to change without notice. All property
                details should be verified directly with our sales team before
                making any purchasing decisions.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                4. User Responsibilities
              </h2>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>
                  You agree to provide accurate and truthful information when
                  contacting us or submitting inquiries.
                </li>
                <li>
                  You may not use our website for any unlawful or unauthorized
                  purpose.
                </li>
                <li>
                  You are responsible for maintaining the confidentiality of any
                  account information.
                </li>
                <li>
                  You agree not to reproduce, duplicate, or exploit any portion
                  of our website without express written permission.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                5. Intellectual Property
              </h2>
              <p className="text-gray-700 leading-relaxed">
                All content on this website, including but not limited to text,
                graphics, logos, images, and software, is the property of
                Strada Properties or its content suppliers and is protected by
                Egyptian and international copyright laws. You may not use,
                reproduce, or distribute any content without prior written
                consent.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                6. Limitation of Liability
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Strada Properties shall not be held liable for any direct,
                indirect, incidental, or consequential damages arising from the
                use of our website or services. We do not guarantee uninterrupted
                or error-free access to our website.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                7. Third-Party Links
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Our website may contain links to third-party websites or
                services. Strada Properties is not responsible for the content,
                privacy practices, or policies of any third-party sites.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                8. Modifications to Terms
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Strada Properties reserves the right to modify these terms at
                any time. Changes will be effective immediately upon posting on
                the website. Your continued use of the website constitutes
                acceptance of the updated terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                9. Governing Law
              </h2>
              <p className="text-gray-700 leading-relaxed">
                These terms shall be governed by and construed in accordance
                with the laws of the Arab Republic of Egypt. Any disputes
                arising from these terms shall be subject to the exclusive
                jurisdiction of Egyptian courts.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                10. Contact Information
              </h2>
              <p className="text-gray-700 leading-relaxed">
                If you have any questions about these Terms and Conditions,
                please contact us at:
              </p>
              <ul className="list-none mt-3 text-gray-700 space-y-1">
                <li>
                  <strong>Email:</strong> sales@strada-properties.com
                </li>
                <li>
                  <strong>Phone:</strong> +20 110 007 9891
                </li>
                <li>
                  <strong>Address:</strong> One Kattameya, 215, Maadi Kattameya
                  Ringroad - Cairo, Egypt
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
