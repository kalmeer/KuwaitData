"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Leaflet requires `window`, so we dynamically import the entire map inner component
// with SSR disabled. This file is safe to import from server components — it renders
// a loading skeleton on the server and only hydrates the map on the client.

const MapInner = dynamic(() => import("./KuwaitMapInner"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[500px] w-full items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-800">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Loading map...
      </p>
    </div>
  ),
});

/**
 * KuwaitMap — interactive Leaflet choropleth map.
 *
 * @param {object} props
 * @param {object} [props.geojsonData] — GeoJSON FeatureCollection
 * @param {function} [props.onAreaClick] — callback(feature)
 * @param {string} [props.selectedArea] — slug of the currently selected area
 */
export default function KuwaitMap({ geojsonData, onAreaClick, selectedArea }) {
  return (
    <MapInner
      geojsonData={geojsonData}
      onAreaClick={onAreaClick}
      selectedArea={selectedArea}
    />
  );
}
