import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Staattinen vienti: `npm run build` tuottaa valmiin sivuston out/-kansioon,
  // jonka voi siirtää mille tahansa web-palvelimelle (esim. FTP:llä).
  output: "export",
  // Tuottaa /about/index.html -rakenteen, joka toimii tavallisella Apache-palvelimella.
  trailingSlash: true,
  images: {
    // Kuvaoptimointi vaatii Node-palvelimen, joten kuvat tarjoillaan sellaisenaan.
    unoptimized: true,
  },
};

export default nextConfig;
