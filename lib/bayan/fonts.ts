import {
  IBM_Plex_Mono,
  IBM_Plex_Sans_Arabic,
  Readex_Pro,
} from "next/font/google";

export const plexArabic = IBM_Plex_Sans_Arabic({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--f-sans",
});

export const readex = Readex_Pro({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--f-display",
});

export const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--f-mono",
});

export const bayanFontClasses = `${plexArabic.variable} ${readex.variable} ${plexMono.variable}`;
