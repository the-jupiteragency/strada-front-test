export interface DataLayerEvent {
  event?: string;
  page_type?: string;
  project_name?: string | null;
  project_id?: string | null;
  property_name?: string | null;
  property_id?: string | null;
  property_type?: string | null;
  location?: string | null;
  cta_type?: "whatsapp" | "phone";
  cta_location?: string;
  form_name?: string;
  [key: string]: any;
}

export interface CtaClickParams {
  cta_type: "whatsapp" | "phone";
  cta_location: string;
  project_name?: string;
  project_id?: string;
  page_type?: string;
}

export interface PageDataParams {
  page_type: string;
  project_name?: string;
  project_id?: string;
  property_name?: string;
  property_id?: string;
  property_type?: string;
  location?: string;
  developer_name?: string;
  developer_id?: string;
  area_name?: string;
  area_id?: string;
}

export interface FormSuccessParams {
  form_name: string;
  page_type: string;
  location?: string;
  [key: string]: any;
}

declare global {
  interface Window {
    dataLayer: Record<string, any>[];
  }
}

/**
 * Safely push object to browser window.dataLayer
 */
export function pushToDataLayer(data: DataLayerEvent): void {
  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(data);
  }
}

/**
 * Track Call Us and WhatsApp CTAs consistently with event: 'cta_click'
 */
export function trackCtaClick(params: CtaClickParams): void {
  pushToDataLayer({
    event: "cta_click",
    cta_type: params.cta_type,
    cta_location: params.cta_location,
    project_name: params.project_name || "",
    project_id: params.project_id || "",
    page_type: params.page_type || "other",
  });
}

/**
 * Cleanly publish page-level data layer information for Project and Property pages.
 * Clears any residual CTA or Form variables so GTM summary and dataLayer remain pure.
 */
export function trackPageData(data: PageDataParams): void {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];

  // Step 1: Wipe transient interaction variables from GTM active data model
  window.dataLayer.push({
    cta_type: undefined,
    cta_location: undefined,
    form_name: undefined,
    meeting_date: undefined,
    meeting_time: undefined,
    property_name: undefined,
    property_id: undefined,
    property_type: undefined,
    project_name: undefined,
    project_id: undefined,
    developer_name: undefined,
    developer_id: undefined,
    area_name: undefined,
    area_id: undefined,
    location: undefined,
  });

  // Step 2: Push clean, structured page data (the 7 mandatory fields + optional area/dev)
  const payload: Record<string, any> = {
    event: "page_data",
    page_type: data.page_type,
    project_name: data.project_name || null,
    project_id: data.project_id || null,
    property_name: data.property_name || null,
    property_id: data.property_id || null,
    property_type: data.property_type || null,
    location: data.location || null,
  };

  if (data.developer_name) payload.developer_name = data.developer_name;
  if (data.developer_id) payload.developer_id = data.developer_id;
  if (data.area_name) payload.area_name = data.area_name;
  if (data.area_id) payload.area_id = data.area_id;

  window.dataLayer.push(payload);
}

/**
 * Signal successful form submissions with event: 'contact_form_success'
 */
export function trackFormSuccess({
  form_name = "contact_us",
  page_type = "contact",
  location = "",
  ...rest
}: FormSuccessParams): void {
  pushToDataLayer({
    event: "contact_form_success",
    form_name,
    page_type,
    location,
    ...rest,
  });
}
