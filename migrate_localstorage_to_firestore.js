/**
 * One-time migration utility:
 * 1) Reads all products from localStorage key "inkglow_products".
 * 2) Uploads every product to Firestore collection "inkglow_products".
 * 3) Prevents duplicate uploads using the existing product id.
 * 4) Shows progress + success/error counts.
 * 5) Run once from admin.html (or any environment where Firestore is writable).
 * 6) Remove this file after migration.
 *
 * IMPORTANT:
 * - This file does not modify any UI.
 * - It only performs data migration.
 */

(async () => {
  try {
    const legacyRaw = localStorage.getItem('inkglow_products');

    let legacyProducts = null;
    try {
      legacyProducts = JSON.parse(legacyRaw || 'null');
    } catch {
      legacyProducts = null;
    }

    if (!Array.isArray(legacyProducts) || legacyProducts.length === 0) {
      console.log('[migration] No legacy products found in localStorage under "inkglow_products". Nothing to migrate.');
      return;
    }

    const mod = await import('./firestoreRuntime.js');
    const { createProduct, fetchAllProducts } = mod;

    // Fetch existing Firestore product ids once to prevent duplicates.
    const existing = await fetchAllProducts();
    const existingIdSet = new Set(existing.map((p) => String(p?.id ?? '')));

    console.log(`[migration] Starting migration: ${legacyProducts.length} legacy product(s). Firestore already has ${existingIdSet.size} product id(s).`);

    let success = 0;
    let skipped = 0;
    let failed = 0;

    for (let i = 0; i < legacyProducts.length; i++) {
      const p = legacyProducts[i] || {};

      // Deterministic id strategy:
      // - Prefer existing p.id
      // - If missing, create a stable id from (name+image+price) + index as fallback.
      const fallbackStable = `${String(p?.name ?? '')}|${String(p?.image ?? '')}|${String(p?.price ?? '')}`;
      const id = String(p?.id ?? (`legacy_${fallbackStable}_${i}`));

      if (!id || id === 'undefined' || id === 'null') {
        failed++;
        console.error('[migration] Invalid/missing product id at index', i, p);
        continue;
      }

      if (existingIdSet.has(id)) {
        skipped++;
        if (i % 10 === 0) console.log(`[migration] Progress: ${i + 1}/${legacyProducts.length} (skipped: ${skipped}, success: ${success}, failed: ${failed})`);
        continue;
      }

      try {
        await createProduct({
          id,
          name: String(p?.name ?? ''),
          price: Number.isFinite(Number(p?.price)) ? Number(p.price) : 0,
          description: String(p?.description ?? ''),
          image: String(p?.image ?? ''),
        });

        success++;
        existingIdSet.add(id);

        if (i % 10 === 0) console.log(`[migration] Progress: ${i + 1}/${legacyProducts.length} (skipped: ${skipped}, success: ${success}, failed: ${failed})`);
      } catch (e) {
        failed++;
        console.error('[migration] Failed to migrate product at index', i, 'id:', id, e);
      }
    }

    console.log(`[migration] Completed. Total legacy: ${legacyProducts.length}. Success: ${success}, Skipped(duplicate): ${skipped}, Failed: ${failed}.`);
  } catch (err) {
    console.error('[migration] Migration script crashed:', err);
  }
})();

