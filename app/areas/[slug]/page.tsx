import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { fetchAreaBySlug, fetchCompoundsByAreaSlug } from "@/app/api/fetchers";
import { ContactButtons } from "@/components/shared/contact-buttons";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { AreaNewLaunchesSlider } from "@/components/shared/new-launches-slider";
import { AreaCompoundsGrid } from "@/components/shared/compounds-grid";
import { generatePageMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/structured-data";
import { PageTrackingSetter } from "@/contexts/tracking-context";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = await fetchAreaBySlug(slug);
  if (!area) return {};

  return generatePageMetadata({
    title: `${area.name} - Properties & Compounds`,
    description:
      area.description ||
      `Explore luxury properties and compounds in ${area.name}, Egypt. Find your dream home with Strada Properties.`,
    keywords: [
      area.name,
      `properties in ${area.name}`,
      `compounds in ${area.name}`,
      `real estate ${area.name}`,
    ],
    path: `/areas/${slug}`,
  });
}

export default async function AreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = await fetchAreaBySlug(slug);
  if (!area) notFound();

  const allCompounds = await fetchCompoundsByAreaSlug(slug);
  const newLaunches = allCompounds.filter((c) => c.isNewLaunch);
  const regularCompounds = allCompounds.filter((c) => !c.isNewLaunch);
  const totalProperties = allCompounds.reduce(
    (acc, c) => acc + (c.properties?.length || 0),
    0,
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.strada-properties.com" },
    { name: "Areas", url: "https://www.strada-properties.com/areas" },
    {
      name: area.name,
      url: `https://www.strada-properties.com/areas/${slug}`,
    },
  ]);

  return (
    <main className="min-h-screen w-full bg-white relative pt-20 pb-28 md:pb-12">
      <PageTrackingSetter
        page_type="area_page"
        location={area.name}
        area_name={area.name}
        area_id={area.documentId || String(area.id)}
      />
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "#ffffff",
          backgroundImage: `
        radial-gradient(
          circle at top right,
          rgba(56, 193, 182, 0.5),
          transparent 70%
        )
      `,
          filter: "blur(80px)",
          backgroundRepeat: "no-repeat",
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="max-w-7xl mx-auto px-4 pt-8 pb-6 relative z-10">
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{area.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold mb-1 sm:mb-2 text-[#05596B]">
              {area.name}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {allCompounds.length} Compounds • {totalProperties} Properties
            </p>
          </div>
          <ContactButtons
            phoneNumber="+201100079891"
            compoundName={area.name}
            ctaLocation="area_page"
          />
        </div>

        {newLaunches.length > 0 && (
          <section className="mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-[#05596B]">
              New Launches
            </h2>
            <AreaNewLaunchesSlider compounds={newLaunches} />
          </section>
        )}

        <section className="mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-[#05596B]">
            All Compounds
          </h2>
          <AreaCompoundsGrid compounds={regularCompounds} />
        </section>

        {area.description && (
          <section className="bg-white rounded-xl p-4 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-[#05596B]">
              About {area.name}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {area.description}
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
