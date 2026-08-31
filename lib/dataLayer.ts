export interface DataLayerEvent {
  event?: string;
  page_type?: string;
  project_name?: string;
  project_id?: string;
  property_name?: string;
  property_id?: string;
  property_type?: string;
  location?: string;
  area_name?: string;
  area_id?: string;
  developer_name?: string;
  developer_id?: string;
  cta_type?: "whatsapp" | "phone";
  cta_location?: string;
  form_name?: string;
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
