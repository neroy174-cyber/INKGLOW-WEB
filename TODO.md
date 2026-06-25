# TODO - Firestore migration (INKGLOW products)

- [ ] Create Firebase config + initialization modules (read-only UI, only data layer changes)
- [ ] Update `products.js` to fetch products from Firestore and render identical cards/modals
- [ ] Update `admin.html` inline admin logic to CRUD products in Firestore (create/update/delete) instead of localStorage
- [ ] Add Firebase error handling + loading state while preserving layout (minimal DOM changes)
- [ ] Remove storefront dependency on `inkglow_products` localStorage for product data
- [ ] Add scripts inclusion for Firebase SDK in both `index.html` and `admin.html` (no design changes)
- [ ] Verify WhatsApp ordering + modal details continue to work
- [ ] Provide setup instructions for inserting `firebaseConfig` values (after Firebase project creation)

