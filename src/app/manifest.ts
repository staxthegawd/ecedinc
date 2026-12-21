import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "East Coast Electronics & Data (ECED Inc.)",
    short_name: "ECED Inc.",
    description:
      "AS9120B / ISO 9001:2015 certified Woman-Owned Small Business distributor of military, aerospace, and commercial electronic components, connectors, wire, and cable since 1993.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B1D33",
    theme_color: "#00529B",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
