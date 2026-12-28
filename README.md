# Shopify Price & Catalog Scraper (Bulk Variant Pricing, Discounts & Stock)

> **Actively Maintained • n8n / Make / MCP Ready • Zero Browser Overhead (`$1.50 / 1,000` Products)**

Extract **1,000 to 50,000+ normalized Shopify product records** across **1 to 500+ Shopify stores** in seconds — including min/max variant prices, compare-at markdown percentages, live stock status, SKUs, vendors, product tags, and high-res images.

---

## 💰 Transparent Pay-Per-Event Pricing (3,300+ Products Free With Monthly Apify Credit)

| Event | Unit Price | 1,000 Products | 3,300 Products |
|---|---|---|---|
| `SHOPIFY_PRODUCT_EXTRACTED` | **$0.0015 / product** (`$1.50 / 1k`) | **$1.50** | **~$4.95** *(covered by Apify's free $5/mo credit)* |
| Non-Shopify / Offline URLs | **$0.00** | **$0.00** | **$0.00** |

---

## 📦 Sample JSON Output

```json
{
  "storeDomain": "www.allbirds.com",
  "productId": 782194012,
  "title": "Men's Tree Runners",
  "handle": "mens-tree-runners",
  "vendor": "Allbirds",
  "productType": "Shoes",
  "minPrice": 98,
  "maxPrice": 98,
  "compareAtPrice": 110,
  "discountPercent": 11,
  "inStock": true,
  "variantsCount": 14,
  "skus": ["TR2MJBW080", "TR2MJBW090"],
  "primaryImageUrl": "https://cdn.shopify.com/s/files/1/1104/4168/products/TR2MJBW_SHOE_ANGLE.png",
  "productUrl": "https://www.allbirds.com/products/mens-tree-runners",
  "extractedAt": "2026-12-28T02:18:30.105Z"
}
```

---

## 🔌 Connect to n8n, Make.com, Google Sheets & MCP

- **n8n / Make Price-Drop Alerts:** Schedule daily → **Apify: Run Actor (`dutran917/shopify-product-catalog-price-spy`)** on competitor stores → filter `discountPercent >= 15` or newly launched `publishedAt` items → push alerts to Slack, Telegram, or Google Sheets.
- **Claude / Cursor MCP:** Connect `https://mcp.apify.com?actors=dutran917/shopify-product-catalog-price-spy` with header `Authorization: Bearer YOUR_APIFY_API_TOKEN`.
- **Direct REST API (`cURL`):**
```bash
curl -X POST "https://api.apify.com/v2/acts/dutran917~shopify-product-catalog-price-spy/run-sync-get-dataset-items?token=YOUR_APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"storeUrls":["https://www.allbirds.com"],"maxProductsPerStore":100,"onlyInStock":true}'
```

---

## 🔗 Companion B2B Cloud APIs & Free Tools by [@dutran917](https://apify.com/dutran917)
- **[AI-SEO & llms.txt Auditor](https://apify.com/dutran917/apify-geo-llmstxt-auditor)** (`$15.00 / 1k` pages)
- **[YouTube Outlier & Hook Finder](https://apify.com/dutran917/apify-youtube-outlier-analyzer)** (`$5.00 / 1k` outliers)
- **[B2B Email & Ad Pixel Enricher](https://apify.com/dutran917/b2b-website-contact-tech-enricher)** (`$5.00 / 1k` domains)
- **[Sitemap to Markdown RAG Crawler](https://apify.com/dutran917/sitemap-to-markdown-rag-extractor)** (`$3.00 / 1k` pages)
- **[Full B2B API Guide](https://dutran917.github.io/tools/apify-b2b-cloud-apis/)** • **[Structured Pricing (`/pricing.md`)](https://dutran917.github.io/tools/pricing.md)**
