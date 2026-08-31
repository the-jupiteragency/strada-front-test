"use client";

import { FaWhatsapp } from "react-icons/fa6";
import { pushToDataLayer } from "@/lib/dataLayer";
import { useTracking } from "@/contexts/tracking-context";

interface FloatingWhatsAppProps {
  phoneNumber?: string;
}

export function FloatingWhatsApp({
  phoneNumber = "+201100079891",
}: FloatingWhatsAppProps) {
  const { trackingData } = useTracking();

  const cleanPhone = phoneNumber.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    "Hi, I'm interested in your properties."
  )}`;

  const handleClick = () => {
    pushToDataLayer({
      cta_type: "whatsapp",
      cta_location: "floating_button",
      project_name: trackingData.project_name || "",
      project_id: trackingData.project_id || "",
      page_type: trackingData.page_type || "other",
    });
  };

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label="Contact us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all duration-300 group"
    >
      <FaWhatsapp className="w-7 h-7" />
      <span className="sr-only">WhatsApp Chat</span>
    </a>
  );
}
