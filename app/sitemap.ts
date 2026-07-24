import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { return [{ url: "https://joydigital.com.br", lastModified: new Date(), changeFrequency: "monthly", priority: 1 }]; }
