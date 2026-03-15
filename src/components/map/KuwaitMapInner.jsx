"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, GeoJSON, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const KUWAIT_CENTER = [29.3759, 47.9774];
const DEFAULT_ZOOM = 9;

// Color scale for choropleth (low -> high)
const CHOROPLETH_SCALE = [
  "#f7fcf5",
  "#c7e9c0",
  "#74c476",
  "#238b45",
  "#005a32",
];

function getColor(value, min, max) {
  if (value == null || min === max) return CHOROPLETH_SCALE[2];
  const ratio = (value - min) / (max - min);
  const idx = Math.min(
    Math.floor(ratio * CHOROPLETH_SCALE.length),
    CHOROPLETH_SCALE.length - 1
  );
  return CHOROPLETH_SCALE[idx];
}

function FitBounds({ geojsonData }) {
  const map = useMap();

  useEffect(() => {
    if (!geojsonData || !geojsonData.features?.length) return;
    // Build bounds from GeoJSON
    const L = require("leaflet");
    const layer = L.geoJSON(geojsonData);
    const bounds = layer.getBounds();
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [20, 20] });
    }
  }, [geojsonData, map]);

  return null;
}

export default function KuwaitMapInner({
  geojsonData,
  onAreaClick,
  selectedArea,
}) {
  // Compute value range for choropleth colouring
  let min = 0;
  let max = 1;
  if (geojsonData?.features?.length) {
    const values = geojsonData.features
      .map((f) => f.properties?.value)
      .filter((v) => v != null);
    if (values.length) {
      min = Math.min(...values);
      max = Math.max(...values);
    }
  }

  function styleFeature(feature) {
    const value = feature.properties?.value;
    const isSelected =
      selectedArea && feature.properties?.slug === selectedArea;
    return {
      fillColor: getColor(value, min, max),
      weight: isSelected ? 3 : 1,
      opacity: 1,
      color: isSelected ? "#D4AF37" : "#007A3D",
      fillOpacity: isSelected ? 0.8 : 0.55,
    };
  }

  function onEachFeature(feature, layer) {
    const name = feature.properties?.name || "Unknown";
    const value = feature.properties?.value;
    const valueLabel =
      value != null ? value.toLocaleString() : "N/A";

    layer.bindPopup(
      `<div style="font-family:sans-serif;min-width:120px">
        <strong style="font-size:14px">${name}</strong><br/>
        <span style="color:#6b7280;font-size:12px">${feature.properties?.label || "Value"}: ${valueLabel}</span>
      </div>`
    );

    layer.on({
      mouseover: (e) => {
        const target = e.target;
        target.setStyle({ weight: 3, fillOpacity: 0.8 });
        target.openPopup();
      },
      mouseout: (e) => {
        const target = e.target;
        target.setStyle(styleFeature(feature));
        target.closePopup();
      },
      click: () => {
        if (onAreaClick) onAreaClick(feature);
      },
    });
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700">
      <MapContainer
        center={KUWAIT_CENTER}
        zoom={DEFAULT_ZOOM}
        scrollWheelZoom
        style={{ height: 500, width: "100%" }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {geojsonData && (
          <>
            <GeoJSON
              data={geojsonData}
              style={styleFeature}
              onEachFeature={onEachFeature}
            />
            <FitBounds geojsonData={geojsonData} />
          </>
        )}
      </MapContainer>
    </div>
  );
}
