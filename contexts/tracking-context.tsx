"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { trackPageData } from "@/lib/dataLayer";

export interface PageTrackingData {
  page_type: string;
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
}

interface TrackingContextType {
  trackingData: PageTrackingData;
  setTrackingData: React.Dispatch<React.SetStateAction<PageTrackingData>>;
}

const defaultContext: TrackingContextType = {
  trackingData: { page_type: "other" },
  setTrackingData: () => {},
};

const TrackingContext = createContext<TrackingContextType>(defaultContext);

export function TrackingProvider({ children }: { children: React.ReactNode }) {
  const [trackingData, setTrackingData] = useState<PageTrackingData>({
    page_type: "other",
  });

  return (
    <TrackingContext.Provider value={{ trackingData, setTrackingData }}>
      {children}
    </TrackingContext.Provider>
  );
}

export function useTracking() {
  return useContext(TrackingContext);
}

/**
 * Component rendered by pages to populate page-level data into context and push to dataLayer
 */
export function PageTrackingSetter(data: PageTrackingData) {
  const { setTrackingData } = useTracking();

  useEffect(() => {
    setTrackingData(data);
    // Clean transient variables and push structured page-level data to dataLayer on mount / route view
    trackPageData(data);
  }, [
    data.page_type,
    data.project_name,
    data.project_id,
    data.property_name,
    data.property_id,
    data.property_type,
    data.location,
    data.area_name,
    data.area_id,
    data.developer_name,
    data.developer_id,
    setTrackingData,
  ]);

  return null;
}
