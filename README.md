# havesome-store

The storefront includes a browser-local preview bag and optional catalog JSON import.
Use **Catalog preview tools** on the collection page to download an example.
Imported and illustrative products are for review only and cannot be purchased.
The preview bag does not submit orders or payments.

`catalog-snapshot.js` contains a customer-facing copy of the existing product catalog
for display when the live feed cannot load. Availability must be checked before launch.
The snapshot includes product images and enabled variants. The preview bag can show
the image gallery and select a variant without submitting an order.

Run `node --test catalog-preview.test.cjs` to check catalog import behavior.
