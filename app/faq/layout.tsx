import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";

export const metadata: Metadata = generatePageMetadata({
  title: "FAQ - Frequently Asked Questions | Strada Properties",
  description:
    "Find answers to frequently asked questions about Strada Properties services, property buying process, payment plans, and more.",
  keywords: [
    "FAQ",
    "frequently asked questions",
    "real estate questions",
    "property buying Egypt",
    "Strada Properties FAQ",
  ],
  path: "/faq",
});

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
