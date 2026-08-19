"use client";

import Link from "next/link";
import Image from "@/components/ui/NextImage";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import type { Developer } from "@/app/api/types";

interface PartnerItem {
  name: string;
  slug: string;
  logo: string;
}

const fallbackPartners: PartnerItem[] = [
  { name: "Modon Developments", slug: "modon", logo: "/logo/logo1.svg" },
  {
    name: "Hassan Allam Properties",
    slug: "hassan-allam",
    logo: "/logo/logo2.svg",
  },
  {
    name: "Palm Hills Developments",
    slug: "palm-hills",
    logo: "/logo/logo3.svg",
  },
  { name: "SODIC", slug: "sodic", logo: "/logo/logo4.svg" },
  { name: "Madinet Masr (MNHD)", slug: "mnhd", logo: "/logo/logo5.svg" },
  {
    name: "Hyde Park Developments",
    slug: "hyde-park",
    logo: "/logo/logo6.svg",
  },
  { name: "Madaar Development", slug: "madaar", logo: "/logo/logo7.svg" },
  { name: "Ora Developers", slug: "ora-developments", logo: "/logo/logo8.svg" },
  { name: "Marakez", slug: "marakez", logo: "/logo/logo9.svg" },
  { name: "La Vista Developments", slug: "lavista", logo: "/logo/logo10.svg" },
  { name: "Mountain View", slug: "mountain-view", logo: "/logo/logo11.svg" },
  { name: "Emaar Misr", slug: "emaar-misr", logo: "/logo/logo12.svg" },
];

interface LogoSliderProps {
  developers?: Developer[];
}

export function LogoSlider({ developers }: LogoSliderProps) {
  const partnerItems: PartnerItem[] =
    developers && developers.length > 0
      ? developers
          .filter((d) => Boolean(d.slug && (d.logo?.url || d.name)))
          .map((d) => ({
            name: d.name,
            slug: d.slug,
            logo: d.logo?.url || "/logo/logo1.svg",
          }))
      : fallbackPartners;

  return (
    <div className="w-full overflow-hidden py-4">
      <InfiniteSlider gap={40} speed={45} speedOnHover={0} className="py-2">
        {partnerItems.map((item, index) => (
          <Link
            key={`${item.slug}-${index}`}
            href={`/developers/${item.slug}`}
            className="group flex items-center justify-center p-3 h-[110px] w-[170px]   hover:scale-105 transition-all duration-300 cursor-pointer"
            title={`View ${item.name} projects`}
          >
            <div className="relative h-16 w-[130px] flex items-center justify-center">
              <Image
                src={item.logo}
                alt={item.name}
                fill
                className="object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                sizes="130px"
                loading="lazy"
              />
            </div>
          </Link>
        ))}
      </InfiniteSlider>
    </div>
  );
}
