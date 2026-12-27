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
