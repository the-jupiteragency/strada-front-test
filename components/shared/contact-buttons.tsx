"use client";

import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ContactButtonsProps {
  phoneNumber: string;
  compoundName: string;
  className?: string;
  showFixedMobile?: boolean;
}

export function ContactButtons({
  phoneNumber,
  compoundName,
  className,
  showFixedMobile = true,
}: ContactButtonsProps) {
  const whatsappMessage = encodeURIComponent(
    `Hi, I'm interested in ${compoundName}. Can you provide more details?`,
  );
  const cleanPhone = phoneNumber.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${whatsappMessage}`;

  return (
    <>
      {/* Desktop / Inline Layout */}
      <div className={cn("hidden md:flex gap-3", className)}>
        <Button
          asChild
          className="flex-1 bg-[#E9E8E9] hover:bg-[#E9E8E9]/80 text-[#05596B] text-lg lg:text-xl font-bold h-12 rounded-xl shadow-xs transition-transform active:scale-95"
          size="lg"
        >
          <a href={`tel:${phoneNumber}`}>
            <Phone className="mr-2 h-5 w-5 lg:h-6 lg:w-6" />
            Call Us
          </a>
        </Button>
        <Button
          asChild
          className="flex-1 bg-[#25D366] hover:bg-[#20bd5a] text-white text-lg lg:text-xl font-bold h-12 rounded-xl shadow-xs transition-transform active:scale-95"
          size="lg"
        >
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <FaWhatsapp className="mr-2 h-5 w-5 lg:h-6 lg:w-6" />
            WhatsApp
          </a>
        </Button>
      </div>

      {/* Fixed Mobile Bottom Bar */}
      {showFixedMobile && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-gray-200/90 p-6 px-4 shadow-[0_-4px_25px_rgba(0,0,0,0.12)] pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
          <div className="flex gap-3 max-w-lg mx-auto">
            <Button
              asChild
              className="flex-1 bg-[#E9E8E9] hover:bg-[#dcdbdc] text-[#05596B] text-base font-bold h-12 rounded-xl shadow-sm transition-transform active:scale-95"
              size="lg"
            >
              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center justify-center"
              >
                <Phone className="mr-2 h-5 w-5 text-[#05596B]" />
                Call Us
              </a>
            </Button>
            <Button
              asChild
              className="flex-1 bg-[#25D366] hover:bg-[#20bd5a] text-white text-base font-bold h-12 rounded-xl shadow-sm transition-transform active:scale-95"
              size="lg"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center"
              >
                <FaWhatsapp className="mr-2 h-5 w-5" />
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
