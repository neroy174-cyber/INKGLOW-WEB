# Firestore setup (INKGLOW)

This project migrates products from `localStorage` to **Firebase Firestore**.

## 1) Create Firebase project
- Create a Firebase project in the Firebase console.
- Enable **Cloud Firestore**.

## 2) Create a Web app and get `firebaseConfig`
- Firebase Console → Project settings → Add app → Web.
- Copy the `firebaseConfig` object.

## 3) Paste config
Open:
- `firebase.js`

Replace placeholders:
- `PASTE_YOUR_API_KEY`
- `PASTE_YOUR_AUTH_DOMAIN`
- `PASTE_YOUR_PROJECT_ID`
- `PASTE_YOUR_STORAGE_BUCKET`
- `PASTE_YOUR_MESSAGING_SENDER_ID`
- `PASTE_YOUR_APP_ID`

## 4) Firestore collection name
Default collection used by the app:
- `inkglow_products`

Documents contain fields:
- `id`
- `name`
- `price`
- `description`
- `image`

## 5) Admin CRUD
Open `admin.html` and add/update/delete products.
These operations will persist in Firestore.

## 6) Storefront rendering
Open `index.html`. It fetches all docs from the `inkglow_products` collection and renders the product grid.

## Notes
- This implementation uses Firebase Web SDK v10 via CDN.
- No UI/layout changes are intended; only data layer changes.

