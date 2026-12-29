import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/products";
import metrosData from "@/data/metros.json";
import { SUBSTRATE_PLAYBOOKS } from "@/data/substrates";
import { INGREDIENT_GUIDES } from "@/data/ingredients";
import { TROUBLESHOOTING_GUIDES } from "@/data/guides";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-28T00:00:00.000Z");

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/products`, lastModified, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/how-it-works`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/calculator`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/gfrc-calculator`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/surface-checker`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/trade`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/learn`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/training`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/specs`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/sds`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/supply-finder`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    {
      url: `${SITE_URL}/compare/microcement-vs-tadelakt-vs-tile`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/compare/california-quartz-countertop-ban-alternatives`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/compare/semco-xbond-vs-surecrete-vs-calten`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/compare/premixed-microcement-vs-concentrate`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    { url: `${SITE_URL}/legal/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/legal/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    {
      url: `${SITE_URL}/legal/shipping-returns`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    { url: `${SITE_URL}/legal/warranty`, lastModified, changeFrequency: "yearly", priority: 0.4 },
  ];

  const ingredientRoutes: MetadataRoute.Sitemap = INGREDIENT_GUIDES.map(
    (item) => ({
      url: `${SITE_URL}/where-to-buy/${item.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.88,
    })
  );

  const guideRoutes: MetadataRoute.Sitemap = TROUBLESHOOTING_GUIDES.map(
    (item) => ({
      url: `${SITE_URL}/guides/${item.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.88,
    })
  );

  const substrateRoutes: MetadataRoute.Sitemap = SUBSTRATE_PLAYBOOKS.map(
    (sub) => ({
      url: `${SITE_URL}/over/${sub.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  const metroRoutes: MetadataRoute.Sitemap = metrosData.map((metro) => ({
    url: `${SITE_URL}/supply-houses/${metro.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...coreRoutes,
    ...ingredientRoutes,
    ...guideRoutes,
    ...substrateRoutes,
    ...metroRoutes,
  ];
}
