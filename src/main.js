import { Actor } from 'apify';

async function safeCharge(eventName, count = 1) {
  if (!count || count <= 0) return;
  try {
    if (typeof Actor.charge === 'function') {
      await Actor.charge({ eventName, count });
    }
  } catch (err) {
    console.log(`[Charge Info] ${eventName} (${count}): ${err.message}`);
  }
}

function stripHtml(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchProductsPage(origin, page) {
  const url = `${origin}/products.json?limit=250&page=${page}`;
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        Accept: 'application/json',
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) return { ok: false, status: res.status, products: [], finalOrigin: origin };
    const finalOrigin = new URL(res.url || url).origin;
    const data = await res.json();
    return { ok: true, status: res.status, products: Array.isArray(data?.products) ? data.products : [], finalOrigin };
  } catch {
    return { ok: false, status: 0, products: [], finalOrigin: origin };
  }
}

await Actor.init();

try {
  const input = (await Actor.getInput()) || {};
  const rawStores =
    Array.isArray(input.storeUrls) && input.storeUrls.length > 0 ? input.storeUrls : ['https://www.allbirds.com'];
  const maxProductsPerStore = Math.min(10000, Math.max(10, Number(input.maxProductsPerStore || 250)));
  const onlyInStock = Boolean(input.onlyInStock);

  for (const rawStore of rawStores) {
    let entry;
    try {
      const clean = /^https?:\/\//i.test(String(rawStore).trim())
        ? String(rawStore).trim()
        : `https://${String(rawStore).trim()}`;
      entry = new URL(clean);
    } catch {
      continue;
    }

    let origin = entry.origin;
    let page = 1;
    let extractedForStore = 0;

    while (extractedForStore < maxProductsPerStore && page <= 45) {
      const pageRes = await fetchProductsPage(origin, page);
      if (!pageRes.ok || pageRes.products.length === 0) break;
      origin = pageRes.finalOrigin;
      const storeDomain = new URL(origin).hostname;

      const batch = [];
      for (const p of pageRes.products) {
        if (extractedForStore >= maxProductsPerStore) break;
        const variants = Array.isArray(p.variants) ? p.variants : [];
        const prices = variants.map((v) => parseFloat(v.price)).filter((n) => !Number.isNaN(n) && n >= 0);
        const compares = variants
          .map((v) => parseFloat(v.compare_at_price))
          .filter((n) => !Number.isNaN(n) && n > 0);
        const inStock = variants.some((v) => v.available === true);
        if (onlyInStock && !inStock) continue;

        const minPrice = prices.length ? Math.min(...prices) : 0;
        const maxPrice = prices.length ? Math.max(...prices) : 0;
        const compareAtPrice = compares.length ? Math.max(...compares) : null;
        const discountPercent =
          compareAtPrice && compareAtPrice > minPrice
            ? Math.round(((compareAtPrice - minPrice) / compareAtPrice) * 100)
            : 0;

        const images = (Array.isArray(p.images) ? p.images : []).map((im) => im.src).filter(Boolean);
        const skus = variants.map((v) => v.sku).filter(Boolean);

        batch.push({
          storeDomain,
          productId: p.id,
          title: p.title,
          handle: p.handle,
          vendor: p.vendor || '',
          productType: p.product_type || '',
          tags: Array.isArray(p.tags)
            ? p.tags
            : String(p.tags || '')
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean),
          minPrice,
          maxPrice,
          compareAtPrice,
          discountPercent,
          inStock,
          variantsCount: variants.length,
          skus: skus.slice(0, 15),
          primaryImageUrl: images[0] || null,
          imageUrls: images.slice(0, 8),
          descriptionPlain: stripHtml(p.body_html).slice(0, 400),
          publishedAt: p.published_at || null,
          updatedAt: p.updated_at || null,
          productUrl: `${origin}/products/${p.handle}`,
          scrapedAt: new Date().toISOString(),
        });
        extractedForStore++;
      }

      if (batch.length > 0) {
        await Actor.pushData(batch);
        await safeCharge('SHOPIFY_PRODUCT_EXTRACTED', batch.length);
      }

      if (pageRes.products.length < 250) break;
      page++;
    }

    console.log(`Extracted ${extractedForStore} Shopify products from ${origin}`);
  }
} finally {
  await Actor.exit();
}
