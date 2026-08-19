import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";

export const metadata: Metadata = generatePageMetadata({
  title: "Privacy Policy - Strada Properties",
  description:
    "Learn how Strada Properties collects, uses, and protects your personal information. Read our privacy policy for full details on data handling.",
  keywords: [
    "privacy policy",
    "data protection",
    "Strada Properties privacy",
    "personal information",
  ],
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#013344] py-24 lg:py-32">
        <div className="absolute inset-0 bg-linear-to-b from-[#013344]/90 to-[#013344]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Privacy Policy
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
                1. Introduction
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Strada Properties (&quot;we&quot;, &quot;our&quot;, or
                &quot;us&quot;) is committed to protecting your privacy. This
                Privacy Policy explains how we collect, use, disclose, and
                safeguard your information when you visit our website
                (strada-properties.com) or use our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                2. Information We Collect
              </h2>
              <h3 className="text-xl font-semibold text-[#05596B] mb-3">
                Personal Information
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                When you contact us or submit an inquiry, we may collect:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                <li>Full name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Property preferences and requirements</li>
                <li>Any other information you choose to provide</li>
              </ul>

              <h3 className="text-xl font-semibold text-[#05596B] mb-3">
                Automatically Collected Information
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                When you visit our website, we may automatically collect:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Browser type and version</li>
                <li>Operating system</li>
                <li>Pages visited and time spent on each page</li>
                <li>Referring website</li>
                <li>IP address</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                3. How We Use Your Information
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Respond to your inquiries and provide customer service</li>
                <li>
                  Match you with suitable property listings based on your
                  preferences
                </li>
                <li>
                  Send you relevant property updates and market information
                  (with your consent)
                </li>
                <li>Improve our website and services</li>
                <li>Comply with legal obligations</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                4. Information Sharing
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We do not sell, trade, or rent your personal information to
                third parties. We may share your information with trusted
                partners, including developers and property owners, solely to
                facilitate property transactions you have expressed interest in.
                We may also share information when required by law or to protect
                our legal rights.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                5. Data Security
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We implement appropriate technical and organizational measures
                to protect your personal information against unauthorized
                access, alteration, disclosure, or destruction. However, no
                method of transmission over the Internet or electronic storage
                is 100% secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                6. Cookies
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Our website uses cookies and similar tracking technologies to
                enhance your browsing experience. Cookies help us understand how
                you use our website and allow us to improve our services. You
                can control cookie settings through your browser preferences.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                7. Your Rights
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                You have the right to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Access the personal information we hold about you</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your personal information</li>
                <li>Opt out of marketing communications</li>
                <li>Withdraw consent for data processing</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                8. Data Retention
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We retain your personal information for as long as necessary to
                fulfill the purposes outlined in this policy, unless a longer
                retention period is required or permitted by law.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                9. Changes to This Policy
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We may update this Privacy Policy from time to time. Any
                changes will be posted on this page with an updated revision
                date. We encourage you to review this policy periodically.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#013344] mb-4">
                10. Contact Us
              </h2>
              <p className="text-gray-700 leading-relaxed">
                If you have questions or concerns about this Privacy Policy or
                our data practices, please contact us at:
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
