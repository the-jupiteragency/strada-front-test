"use client";

import { Phone } from "lucide-react";
import { pushToDataLayer } from "@/lib/dataLayer";
import { useTracking } from "@/contexts/tracking-context";

export function ContactPhoneLink() {
  const { trackingData } = useTracking();

  const handleClick = () => {
    pushToDataLayer({
      cta_type: "phone",
      cta_location: "contact_page",
      project_name: trackingData.project_name || "",
      project_id: trackingData.project_id || "",
      page_type: "contact",
    });
  };

  return (
    <a
      href="tel:+201100079891"
      onClick={handleClick}
      className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-md rounded-xl hover:bg-white/20 transition-all duration-300 group"
    >
      <div className="p-3 bg-[#8DD3E5] rounded-lg group-hover:scale-110 transition-transform">
        <Phone className="h-5 w-5 text-[#013344]" />
      </div>
      <div>
        <p className="text-sm text-gray-300">Call us</p>
        <p className="text-white font-semibold">+20 110 007 9891</p>
      </div>
    </a>
  );
}
