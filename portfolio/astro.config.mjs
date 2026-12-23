// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },
  fonts: [{
    provider: fontProviders.local(),
    name: "PixelifySans",
    cssVariable: "--font-pixelify-sans",
    options: {
    variants: [
      {
        src: ["./src/assets/fonts/pixelify-sans/PixelifySans-Regular.ttf"],
        weight: 400,
        style: "normal"
      },
      {
        src: ["./src/assets/fonts/pixelify-sans/PixelifySans-Medium.ttf"],
        weight: 500,
        style: "normal"
      },
      {
        src: ["./src/assets/fonts/pixelify-sans/PixelifySans-SemiBold.ttf"],
        weight: 600,
        style: "normal"
      },
      {
        src: ["./src/assets/fonts/pixelify-sans/PixelifySans-Bold.ttf"],
        weight: 700,
        style: "normal"
      }]
      }
    }],

  integrations: [react()]
});

