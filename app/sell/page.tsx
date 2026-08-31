import type { Metadata } from "next";
import { BreadcrumbCustom } from "@/components/shared/breadcrumb-custom";
import { SellForm } from "@/components/sell/sell-form";
import {
  fetchAllAreas,
  fetchCompounds,
  fetchUniquePropertyTypes,
} from "@/app/api/fetchers";
import { generatePageMetadata } from "@/lib/metadata";
import { PageTrackingSetter } from "@/contexts/tracking-context";

export const metadata: Metadata = generatePageMetadata({
  title: "Sell Your Property With Strada Properties",
  description:
    "List and sell your property in Egypt with Strada Properties. Get connected with thousands of serious buyers, expert pricing advice, and dedicated property consultants.",
  keywords: [
    "sell property Egypt",
    "list property for sale",
    "real estate brokerage Egypt",
    "sell apartment New Cairo",
    "sell villa North Coast",
    "sell townhouse Zayed",
  ],
  path: "/sell",
});

export const revalidate = 3600;

export default async function SellPage() {
  const [areasData, compoundsData, propertyTypesData] = await Promise.all([
    fetchAllAreas().catch(() => []),
    fetchCompounds().catch(() => []),
    fetchUniquePropertyTypes().catch(() => []),
  ]);

  const areas = areasData.map((a) => ({
    id: a.id || a.documentId,
    name: a.name,
    slug: a.slug,
  }));

  const compounds = compoundsData.map((c) => ({
    id: c.id || c.documentId,
    name: c.name,
    slug: c.slug,
    areaSlug: c.area?.slug || null,
    areaName: c.area?.name || null,
  }));

  const propertyTypes =
    propertyTypesData.length > 0
      ? propertyTypesData
      : [
          "Apartment",
          "Standalone Villa",
          "Townhouse",
          "Twinhouse",
          "Duplex",
          "Penthouse",
          "Studio",
          "Chalet",
          "Clinic",
          "Office",
          "Commercial Retail",
          "Other",
        ];

  const steps = [
    {
      step: "1",
      title: "List Your Property Details",
      description: "Add All The Information Related To Your Property",
    },
    {
      step: "2",
      title: "One Of Our Agents Will Call You",
      description: "We Will Help You Find The Best Buyer",
    },
    {
      step: "3",
      title: "Meet With Serious Buyers",
      description: "Final Step To Sell Your Property",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F8FAFC] py-8 sm:py-12 relative overflow-hidden">
      <PageTrackingSetter page_type="sell" />
      {/* Background Gradient */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: "#ffffff",
          backgroundImage: `
            radial-gradient(
              circle at top right,
              rgba(56, 193, 182, 0.35),
              transparent 65%
            ),
            radial-gradient(
              circle at bottom left,
              rgba(1, 51, 68, 0.08),
              transparent 50%
            )
          `,
          filter: "blur(60px)",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        <BreadcrumbCustom paths={[{ title: "Sell Property" }]} className="mb-6" />

        {/* Top Header with House Illustration */}
        <div className="text-center mb-10 sm:mb-12">
          {/* House Illustration with Hanging SALE Tag */}
          <div className="inline-flex items-center justify-center mb-4">
            <svg
              className="w-20 h-20 sm:w-24 sm:h-24 text-[#013344]"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Roof */}
              <path
                d="M60 14L15 52H27V100C27 102.2 28.8 104 31 104H89C91.2 104 93 102.2 93 100V52H105L60 14Z"
                fill="#013344"
              />
              {/* Chimney */}
              <path d="M80 24V40H90V16L80 24Z" fill="#05596B" />
              {/* Inner Door */}
              <path
                d="M48 68C48 61.4 53.4 56 60 56C66.6 56 72 61.4 72 68V104H48V68Z"
                fill="#FFFFFF"
              />
              <circle cx="53" cy="82" r="2.5" fill="#013344" />
              {/* Windows */}
              <circle cx="60" cy="38" r="7" fill="#8DD3E5" />
              {/* Sale Tag Hanging */}
              <g transform="translate(68, 48)">
                {/* String */}
                <line
                  x1="6"
                  y1="0"
                  x2="16"
                  y2="10"
                  stroke="#38C1B6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Tag Body */}
                <rect
                  x="8"
                  y="10"
                  width="44"
                  height="22"
                  rx="4"
                  fill="#38C1B6"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <circle cx="13" cy="21" r="2.5" fill="#FFFFFF" />
                <text
                  x="33"
                  y="25"
                  fill="#013344"
                  fontSize="10"
                  fontWeight="900"
                  letterSpacing="0.5"
                  textAnchor="middle"
                  fontFamily="sans-serif"
                >
                  SALE
                </text>
              </g>
            </svg>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#013344] tracking-tight">
            Sell Your Property With Strada
          </h1>
          <p className="text-gray-600 mt-2 text-sm sm:text-base max-w-xl mx-auto">
            Get the best market value with our expert team and extensive network of verified buyers.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {steps.map((item) => (
            <div
              key={item.step}
              className="bg-[#eef4f8] hover:bg-[#e4eff5] transition-colors rounded-2xl p-5 sm:p-6 flex items-center gap-4 sm:gap-5 border border-blue-50/50 shadow-xs"
            >
              {/* Circle Step Badge */}
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white flex flex-col items-center justify-center shrink-0 shadow-xs">
                <span className="text-lg sm:text-xl font-extrabold text-[#013344] leading-none">
                  {item.step}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase leading-none mt-1">
                  Step
                </span>
              </div>

              {/* Text Info */}
              <div className="min-w-0">
                <h3 className="font-bold text-sm sm:text-base text-gray-900 leading-tight mb-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 leading-snug">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Form Container */}
        <SellForm
          areas={areas}
          compounds={compounds}
          propertyTypes={propertyTypes}
        />
      </div>
    </main>
  );
}
