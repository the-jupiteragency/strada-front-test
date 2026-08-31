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
  {
    name: "Al Ahly Sabbour",
    slug: "al-ahly-sabbour",
    logo: "/logo/al-ahly-sabbour.svg",
  },
  {
    name: "City Edge Developments",
    slug: "city-edge",
    logo: "/logo/city-edge.svg",
  },
  {
    name: "Emaar Misr",
    slug: "emaar-misr",
    logo: "/logo/emaar-misr.svg",
  },
  {
    name: "Hassan Allam Properties",
    slug: "hassan-allam",
    logo: "/logo/hassan-allam.svg",
  },
  {
    name: "Hyde Park Developments",
    slug: "hyde-park",
    logo: "/logo/hyde-park.svg",
  },
  {
    name: "Iwan Developments",
    slug: "iwan",
    logo: "/logo/iwan.svg",
  },
  {
    name: "LMD",
    slug: "lmd",
    logo: "/logo/lmd.svg",
  },
  {
    name: "Marakez",
    slug: "marakez",
    logo: "/logo/marakez.svg",
  },
  {
    name: "Ora Developers",
    slug: "ora-developments",
    logo: "/logo/ora.svg",
  },
  {
    name: "Palm Hills Developments",
    slug: "palm-hills",
    logo: "/logo/palm-hills.svg",
  },
  {
    name: "SODIC",
    slug: "sodic",
    logo: "/logo/sodic.svg",
  },
  {
    name: "Tatweer Misr",
    slug: "tatweer-misr",
    logo: "/logo/tatweer-misr.svg",
  },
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
