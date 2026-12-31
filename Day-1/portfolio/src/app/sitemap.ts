import type { MetadataRoute } from "next";
import { profile } from "@/contents/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: profile.url }];
}
