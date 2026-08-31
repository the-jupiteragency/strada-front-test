"use client";

import { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PhoneInput } from "@/components/ui/phone-input";
import { toast } from "sonner";
import { Loader2, CheckCircle2 } from "lucide-react";

import { pushToDataLayer } from "@/lib/dataLayer";
import { getStoredUtmParams } from "@/lib/utm";

const sellFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  location: z.string().min(1, "Please select a location"),
  compound: z.string().optional(),
  propertyType: z.string().min(1, "Please select a property type"),
  description: z.string().optional(),
});

type SellFormValues = z.infer<typeof sellFormSchema>;

export interface AreaOption {
  id: number | string;
  name: string;
  slug: string;
}

export interface CompoundOption {
  id: number | string;
  name: string;
  slug: string;
  areaSlug?: string | null;
  areaName?: string | null;
}

interface SellFormProps {
  areas?: AreaOption[];
  compounds?: CompoundOption[];
  propertyTypes?: string[];
}

const DEFAULT_PROPERTY_TYPES = [
  "Apartment",
  "Standalone Villa",
  "Townhouse",
  "Twinhouse",
  "Duplex",
  "Penthouse",
  "Studio",
  "Chalet",
  "Cabin",
  "Clinic",
  "Office",
  "Commercial Retail",
  "Other",
];

export function SellForm({
  areas = [],
  compounds = [],
  propertyTypes = DEFAULT_PROPERTY_TYPES,
}: SellFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<SellFormValues>({
    resolver: zodResolver(sellFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      location: "",
      compound: "",
      propertyType: "",
      description: "",
    },
  });

  const selectedLocation = form.watch("location");

  // Filter compounds by selected location if applicable
  const filteredCompounds = useMemo(() => {
    if (!selectedLocation || selectedLocation === "other") return compounds;
    const matched = compounds.filter(
      (c) =>
        c.areaSlug?.toLowerCase() === selectedLocation.toLowerCase() ||
        c.areaName?.toLowerCase() === selectedLocation.toLowerCase()
    );
    return matched.length > 0 ? matched : compounds;
  }, [selectedLocation, compounds]);

  async function onSubmit(values: SellFormValues) {
    try {
      setIsLoading(true);
      const utmParams = getStoredUtmParams();

      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          type: "sell",
          utm_params: utmParams,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit property details");
      }

      pushToDataLayer({
        event: "sell_form_success",
        form_name: "sell_property",
        page_type: "sell",
        location: values.location || "",
        property_type: values.propertyType || "",
        ...utmParams,
      });

      setIsSubmitted(true);
      toast.success(
        "Your property details have been submitted! Our agent will contact you shortly."
      );
      form.reset();
    } catch (error: any) {
      console.error("Sell form submission error:", error);
      toast.error(
        error.message || "Failed to submit form. Please try again later."
      );
    } finally {
      setIsLoading(false);
    }
  }

  if (isSubmitted) {
    return (
      <div className="bg-[#eef4f8] rounded-2xl p-8 sm:p-12 text-center space-y-4 max-w-3xl mx-auto shadow-xs border border-blue-50">
        <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-bold text-[#013344]">
          Thank You For Listing Your Property!
        </h3>
        <p className="text-gray-600 max-w-md mx-auto">
          We have received your property details. One of our property advisors
          will review your request and contact you within 24 hours.
        </p>
        <Button
          onClick={() => setIsSubmitted(false)}
          className="bg-[#05596B] hover:bg-[#013344] text-white px-8 py-2.5 rounded-lg mt-4 font-semibold"
        >
          Submit Another Property
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-[#eef4f8] rounded-2xl p-6 sm:p-10 max-w-4xl mx-auto shadow-xs border border-blue-50">
      <div className="mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-[#013344] mb-1.5">
          Complete The Form
        </h2>
        <p className="text-xs sm:text-sm text-gray-500">
          Your privacy is important to us. We won&apos;t publish or share your
          information with anyone
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
          {/* Row 1: Name and Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      placeholder="Your Name"
                      className="h-12 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#05596B] focus-visible:border-[#05596B]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs text-red-500" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="[&_input]:h-12 [&_input]:bg-white [&_input]:border [&_input]:border-gray-200 [&_input]:rounded-r-lg [&_button]:h-12 [&_button]:bg-white [&_button]:border [&_button]:border-gray-200 [&_button]:rounded-l-lg">
                      <PhoneInput
                        placeholder="Phone Number"
                        defaultCountry="EG"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage className="text-xs text-red-500" />
                </FormItem>
              )}
            />
          </div>

          {/* Row 2: Location and Compound */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="h-12 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 focus:ring-1 focus:ring-[#05596B] focus:border-[#05596B] w-full">
                        <SelectValue placeholder="Location" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="max-h-60 bg-white">
                      {areas.length > 0 ? (
                        areas.map((area) => (
                          <SelectItem key={area.id} value={area.name}>
                            {area.name}
                          </SelectItem>
                        ))
                      ) : (
                        <>
                          <SelectItem value="New Cairo">New Cairo</SelectItem>
                          <SelectItem value="Sheikh Zayed">Sheikh Zayed</SelectItem>
                          <SelectItem value="6th of October">6th of October</SelectItem>
                          <SelectItem value="New Capital">New Capital</SelectItem>
                          <SelectItem value="North Coast">North Coast</SelectItem>
                          <SelectItem value="Ain Sokhna">Ain Sokhna</SelectItem>
                          <SelectItem value="El Gouna">El Gouna</SelectItem>
                          <SelectItem value="Mostakbal City">Mostakbal City</SelectItem>
                          <SelectItem value="Shorouk City">Shorouk City</SelectItem>
                          <SelectItem value="Other">Other Location</SelectItem>
                        </>
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-xs text-red-500" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="compound"
              render={({ field }) => (
                <FormItem>
                  <Select onValueChange={field.onChange} value={field.value || ""}>
                    <FormControl>
                      <SelectTrigger className="h-12 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 focus:ring-1 focus:ring-[#05596B] focus:border-[#05596B] w-full">
                        <SelectValue placeholder="Compound (Optional)" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="max-h-60 bg-white">
                      <SelectItem value="Standalone / Outside Compound">
                        Standalone / Outside Compound
                      </SelectItem>
                      {filteredCompounds.map((compound) => (
                        <SelectItem key={compound.id} value={compound.name}>
                          {compound.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-xs text-red-500" />
                </FormItem>
              )}
            />
          </div>

          {/* Row 3: Property Type */}
          <FormField
            control={form.control}
            name="propertyType"
            render={({ field }) => (
              <FormItem>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-12 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 focus:ring-1 focus:ring-[#05596B] focus:border-[#05596B] w-full">
                      <SelectValue placeholder="Property Type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-h-60 bg-white">
                    {propertyTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage className="text-xs text-red-500" />
              </FormItem>
            )}
          />

          {/* Row 4: Description */}
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea
                    placeholder="Description (e.g. Area in sqm, number of bedrooms, floor, finishing status, expected price...)"
                    rows={4}
                    className="bg-white border border-gray-200 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#05596B] focus-visible:border-[#05596B] resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs text-red-500" />
              </FormItem>
            )}
          />

          {/* Row 5: Submit Button */}
          <div className="pt-2 flex justify-center">
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-64 h-12 bg-[#013344] hover:bg-[#05596B] text-white font-semibold text-base rounded-lg transition-all shadow-md active:scale-98"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Submitting...</span>
                </div>
              ) : (
                "Submit"
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
