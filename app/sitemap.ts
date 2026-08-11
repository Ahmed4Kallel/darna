import type { MetadataRoute } from "next";
import { ROOMS } from "@/lib/rooms";

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const roomPages = ROOMS.map((room) => ({
    url: `${siteUrl}${room.path === "/" ? "" : room.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: room.path === "/" ? 1 : 0.8,
  }));

  return [
    ...roomPages,
    {
      url: `${siteUrl}/fin`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${siteUrl}/la-maison`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
  ];
}
