# Bulk Shopify Store Product Catalog, Variant Pricing & Stock Spy

Extract **1,000 to 50,000+ normalized Shopify product records** across hundreds of competitor Shopify stores in seconds — zero headless browser overhead and zero expensive proxy consumption.

## Key Data Extracted per Shopify Product

- **Pricing & Discount Intelligence:** `minPrice`, `maxPrice`, `compareAtPrice`, and exact `discountPercent`.
- **Inventory & Catalog Metadata:** `inStock` boolean across variants, `variantsCount`, `skus`, `vendor`, `productType`, and `tags`.
- **Creative & Merchandising Assets:** `primaryImageUrl`, up to 8 high-resolution `imageUrls`, clean `descriptionPlain`, `publishedAt`, `updatedAt`, and direct `productUrl`.
- **Fair Pay-Per-Event Billing:** Charged strictly per extracted product (`SHOPIFY_PRODUCT_EXTRACTED`) — non-Shopify or unreachable domains incur `$0` event charges.

## Sample Output JSON

```json
{
  "storeDomain": "www.allbirds.com",
  "productId": 782194012,
  "title": "Men's Tree Runners",
  "vendor": "Allbirds",
  "productType": "Shoes",
  "minPrice": 98,
  "maxPrice": 98,
  "compareAtPrice": 110,
  "discountPercent": 11,
  "inStock": true,
  "variantsCount": 14,
  "productUrl": "https://www.allbirds.com/products/mens-tree-runners"
}
```

---

## 🔗 Related Bulk B2B Cloud APIs & Free Tools by [@dutran917](https://apify.com/dutran917)

- **[Bulk B2B Website Email, Social & Tech Stack Enricher](https://apify.com/dutran917/b2b-website-contact-tech-enricher)** — Enrich 100–10,000+ company domains with verified emails, socials, CMS & missing ad pixels (`$5.00 / 1,000` domains).
- **[Bulk Shopify Store Product Catalog, Pricing & Stock Spy](https://apify.com/dutran917/shopify-product-catalog-price-spy)** — Extract complete product catalogs, variant prices, discounts & stock from 1–500+ Shopify stores (`$1.50 / 1,000` products).
- **[Bulk Website & Docs Sitemap-to-Markdown RAG Extractor](https://apify.com/dutran917/sitemap-to-markdown-rag-extractor)** — Convert documentation sites & sitemaps into clean, token-counted LLM Markdown for RAG & Vector DBs (`$3.00 / 1,000` pages).
- **[AI-SEO / GEO Citation Auditor & llms.txt Bulk Generator](https://apify.com/dutran917/apify-geo-llmstxt-auditor)** — Audit 16 AI crawlers, score GEO readiness (0–100) & generate `/llms.txt` in bulk (`$15.00 / 1,000` pages).
- **[YouTube Outlier Video, Viral Velocity & Hook Formula Finder](https://apify.com/dutran917/apify-youtube-outlier-analyzer)** — Extract 3x–20x breakout YouTube outlier videos & title hook formulas without an API key (`$5.00 / 1,000` outliers).
- **[Free Creator Calculators & Full B2B API Comparison Matrix](https://dutran917.github.io/tools/apify-b2b-cloud-apis/)** • **[Structured Pricing (`/pricing.md`)](https://dutran917.github.io/tools/pricing.md)**
