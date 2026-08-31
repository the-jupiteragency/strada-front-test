import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "@/components/ui/NextImage";
import type { Metadata } from "next";
import {
  fetchDeveloperBySlug,
  fetchCompoundsByDeveloperSlug,
} from "@/app/api/fetchers";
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
import { ContactButtons } from "@/components/shared/contact-buttons";
import { generatePageMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/structured-data";
import { PageTrackingSetter } from "@/contexts/tracking-context";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const developer = await fetchDeveloperBySlug(slug);
  if (!developer) return {};

  return generatePageMetadata({
    title: `${developer.name} - Real Estate Developer in Egypt`,
    description:
      developer.description ||
      `Explore projects by ${developer.name}, a leading real estate developer in Egypt. Browse compounds, properties, and new launches.`,
    keywords: [
      developer.name,
      "real estate developer",
      "property developer Egypt",
      "construction company",
    ],
    path: `/developers/${slug}`,
    images: developer.logo
      ? [
          {
            url: developer.logo.url,
            width: 1200,
            height: 630,
            alt: developer.name,
          },
        ]
      : undefined,
  });
}

export default async function DeveloperDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const developer = await fetchDeveloperBySlug(slug);
  if (!developer) notFound();

  const allCompounds = await fetchCompoundsByDeveloperSlug(slug);
  const newLaunches = allCompounds.filter((c) => c.isNewLaunch);
  const regularCompounds = allCompounds.filter((c) => !c.isNewLaunch);
  const totalProperties = allCompounds.reduce(
    (acc, c) => acc + (c.properties?.length || 0),
    0,
  );

  const uniqueAreas = Array.from(
    new Map(
      allCompounds
        .filter((c) => c.area)
        .map((c) => [c.area!.documentId, c.area!]),
    ).values(),
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.strada-properties.com" },
    {
      name: developer.name,
      url: `https://www.strada-properties.com/developers/${slug}`,
    },
  ]);

  return (
    <main className="min-h-screen w-full bg-white relative pt-20 pb-28 md:pb-12">
      <PageTrackingSetter
        page_type="developer_page"
        developer_name={developer.name}
        developer_id={developer.documentId || String(developer.id)}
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
              <BreadcrumbPage>{developer.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="flex items-center gap-4 sm:gap-6">
            {developer.logo && (
              <div className="relative w-16 h-16 sm:w-24 sm:h-24 shrink-0">
                <Image
                  src={developer.logo.url}
                  alt={developer.name}
                  fill
                  className="object-contain rounded-full"
                  loading="lazy"
                  sizes="(max-width: 640px) 64px, 96px"
                />
              </div>
            )}
            <div>
              <h1 className="text-2xl sm:text-4xl font-bold mb-1 sm:mb-2 text-[#05596B]">
                {developer.name}
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {allCompounds.length} Compounds • {totalProperties} Properties
              </p>
            </div>
          </div>
          <ContactButtons
            phoneNumber="+201100079891"
            compoundName={developer.name}
            ctaLocation="developer_page"
          />
        </div>

        {uniqueAreas.length > 0 && (
          <section className="mb-8 sm:mb-12 bg-white rounded-xl p-4 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-[#05596B]">
              Developer Areas
            </h2>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {uniqueAreas.map((area) => (
                <Link
                  key={area.documentId}
                  href={`/areas/${area.slug}`}
                  className="px-4 py-2 sm:px-6 sm:py-3 bg-primary/10 hover:bg-primary/20 text-primary rounded-full text-xs sm:text-sm font-medium transition-colors"
                >
                  {area.name}
                </Link>
              ))}
            </div>
          </section>
        )}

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

        {developer.description && (
          <section className="bg-white rounded-xl p-4 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-[#05596B]">
              About {developer.name}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {developer.description}
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
