# HIVE & CO — Frontend Demonstration

A responsive React/Vite frontend demonstration built on the supplied HIVE & CO starter project and the 25-screen Figma/PDF prototype. This version focuses on a more complete customer-facing demonstration: account entry, a My Hive dashboard, sample donations, a persistent browser cart, demo order history and a working visual carousel.

https://hlamalanemarhanele-afk.github.io/hive-co2/


## Project status

**Frontend demonstration only — not production commerce software.**

The project deliberately simulates selected customer journeys with browser-local data. It does not connect to a server, database, payment gateway, email provider, delivery service or AI provider. The interface labels these boundaries rather than pretending that integrations are live.

## 1. Technology

- React 18 — component-based interface and state.
- JavaScript ES modules — demo interactions and state management.
- Vite 5 — development server and production bundler.
- CSS — responsive layout, typography, design system and transitions.
- Lucide React — interface icons.
- Browser `localStorage` — demonstration persistence on the current browser/device only.

## 2. Run the project

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local address printed by Vite (normally `http://localhost:5173`).

Build and preview:

```bash
npm run build
npm run preview
```

Do not copy `node_modules` or `dist` into source-control handovers. They are generated locally by npm and Vite.

## 3. Project structure

```text
hive-co-react/
├── public/
│   └── assets/
│       ├── icons/             # HIVE logos
│       ├── images/            # Hero, product, donation and try-on images
│       ├── decor-leaf-hex.png
│       └── decor-leaves-yellow.png
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   └── Notice.jsx
│   ├── data/
│   │   └── catalog.js         # Sample products and auctions
│   ├── App.jsx                # Demo flows, state and page sections
│   ├── main.jsx               # React entry point
│   └── styles.css              # Global and responsive styles
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

### Where to make changes
- `src/App.jsx`: customer journey, demo login/registration, dashboard, cart, donations, orders and carousel.
- `src/components/Header.jsx`: navigation, cart shortcut, My Hive and logout controls.
- `src/components/Footer.jsx`: footer content and UluntuXD credit.
- `src/components/Notice.jsx`: reusable integration notice.
- `src/data/catalog.js`: illustrative catalogue and auction data.
- `src/styles.css`: colours, typography, spacing, responsive breakpoints and component styling.
- `public/assets/`: images and logos. Keep assets organised and reference them with `/assets/...` paths.

## 4. Demonstration features

| Feature | What works in this demo | What is still required for production |
|---|---|---|
| Navigation | Responsive navigation and anchor links | Confirm final information architecture and add routing if needed |
| Login | Seeded demo account login | Backend authentication, password hashing, verification and sessions |
| Registration | Creates a local demo profile | Secure account API, validation, email verification and database |
| My Hive | Displays profile, sample points, donations and order history | User API, roles and persistent database |
| Logout | Clears the current demo login | Server-side session/token revocation |
| Gallery | Product cards, category filters and search | Catalogue API, inventory and admin tools |
| Product details | Detail modal and add-to-bag action | Product API, stock and verified provenance |
| Shopping bag | Add/remove, quantity changes and browser persistence | Server-side cart and price/stock validation |
| Checkout | Captures sample delivery details and creates a demo order | Order API, delivery integration and payment gateway |
| Donations | Saves a sample donation and displays its status in My Hive | Donation API, image upload, review workflow and notifications |
| AI Try-On carousel | Previous/next controls switch between supplied preview images | AI/virtual try-on provider and backend integration |
| AI Try-On generation | Clearly marked as not configured | Provider selection, credentials, consent, retention and safety controls |
| Auctions | Sample auction cards and bid increment preview | Authenticated server-side bids, concurrency control and auction rules |
| Digital Passport | Static sample garment information | Verified provenance and impact data |

### Seeded demo account

- Email: `demo@hiveandco.co.za`
- Password: any non-empty value

The login is intentionally a demo shortcut and does not authenticate a real person. It opens the seeded Hlamalane Marhanele profile.

A visitor can also use **Create account** to create a local demonstration profile. The demo registration checks that the password is at least six characters and that both password entries match. No password is sent to a server or stored by this application.

## 5. Browser persistence

The demo uses `localStorage` for these keys:

- `hive-demo-user` — currently logged-in demonstration profile.
- `hive-demo-cart` — shopping bag contents.
- `hive-demo-donations` — sample donation submissions and statuses.
- `hive-demo-orders` — sample order history.

This means the demo data remains after refreshing the same browser on the same device. It is not a shared account, cannot be accessed from another device and is not secure storage. Clearing site data or browser storage removes it.

Logout removes the current demo user from the local session. Cart, sample donations and sample orders remain in the browser so the next demo login can still inspect the demonstration records. A production implementation must scope all records to authenticated user IDs on the backend.

## 6. Checkout and payments

The demo checkout accepts delivery details and can create a **sample order record**. It does not collect card details and does not process a payment. The order is explicitly labelled as a demo order.

Before enabling real payments, the client/implementation team must:

1. Select a payment provider suitable for the business (for example PayFast, subject to merchant onboarding and business requirements).
2. Create and configure a merchant account and sandbox/live environments.
3. Create payment requests on the backend, not directly from the browser.
4. Keep merchant secrets in server-side environment variables.
5. Verify signed server-to-server payment notifications, amounts, order references and transaction status.
6. Handle retries, duplicate notifications, cancellations, refunds and failed payments.
7. Never store raw card numbers or CVVs in the HIVE application.

## 7. Backend and database work required

A production implementation needs an API and persistent database. The eventual development team should agree on the backend framework, database, hosting and API contracts.

Suggested backend domains:

### Identity and profiles
- Registration, login, logout and password reset.
- Password hashing (Argon2id or BCrypt), email verification and session lifecycle.
- Customer, creator and administrator roles.
- Profile information, addresses and personalisation preferences.
- Server-side access control for every protected operation.

### Catalogue and creators
- Products, categories, sizes, stock, prices and images.
- Creator profiles, stories and collections.
- Search, filtering and pagination.
- Digital Passport garment origin, maker and material records.

### Cart, orders and delivery
- Server-side cart and authoritative price calculation.
- Stock reservation and order creation.
- Order history and status changes.
- Delivery address validation, courier rates, labels and tracking.

### Donations
- Donation submission, garment condition/type and description.
- Secure photo upload and storage.
- Drop-off/collection preferences and available collection points.
- Review/approval workflow, status history and notifications.

### Auctions
- Auction setup, start/end times, minimum bids and status.
- Authenticated bid submission.
- Server-side increment and eligibility checks.
- Atomic/transaction-safe updates to prevent simultaneous bids overwriting each other.
- Winner notification and payment workflow.

### Rewards, impact and messaging
- Auditable points ledger and redemption rules.
- Verified impact calculations, not client-side-only values.
- Email notifications and creator/customer messaging if included in scope.

## 8. External services to configure

| Service | Purpose | Future setup |
|---|---|---|
| Payment gateway | Real online payments | Merchant account, sandbox/live credentials, server notification URL |
| Email provider | Verification, password reset and transactional email | Provider account, verified sender/domain, templates and API key |
| Image/file storage | Product, profile and donation photos | Storage account, access rules, upload validation and retention |
| AI virtual try-on | Generate a try-on image | Approved provider, commercial terms, backend API proxy, consent and retention policy |
| Delivery provider | Shipping rates and parcel tracking | Courier account, API credentials, service areas and webhooks |
| Maps/location | Collection points or delivery maps, if required | Provider account and restricted API key |

Never put private API credentials in React source code or `VITE_` environment variables. Values bundled into a frontend can be inspected by visitors. Secret credentials belong on the backend.

## 9. Suggested environment variables

No environment variables are currently required by the demo.

A future frontend may use a public API base URL:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

The backend should manage secrets separately, for example:

```env
DATABASE_URL=
DATABASE_USERNAME=
DATABASE_PASSWORD=
SESSION_SECRET=
PAYMENT_PROVIDER_ID=
PAYMENT_PROVIDER_KEY=
PAYMENT_PASSPHRASE=
EMAIL_PROVIDER_API_KEY=
AI_PROVIDER_API_KEY=
STORAGE_ACCESS_KEY=
STORAGE_SECRET_KEY=
```

These are examples only. The receiving team should define the final variable names and secret-management process.

## 10. Security and privacy handover

Before production launch, the implementing team should address:

- Secure password hashing and account recovery.
- HTTP-only secure session cookies or another reviewed authentication approach.
- Server-side authorisation and ownership checks on all customer records.
- Input validation, output encoding and parameterised database queries.
- Rate limiting for login, registration, uploads and bidding.
- CSRF protection where cookie-based authentication is used.
- Upload size/type validation and private storage for personal images.
- Payment notification signature and amount verification.
- Audit logs for admin actions, auction bids and payment state changes.
- HTTPS, backups, monitoring, dependency updates and vulnerability response.
- POPIA-aligned transparency, purpose limitation, access controls, retention and data-subject processes.
- Explicit consent and deletion/retention rules for photos sent to an AI try-on provider.

Browser storage is not an authentication or security boundary. Do not reuse this demo login design in production.

## 11. Visual and responsive notes

The warm cream, deep teal and lime palette is retained from the starter direction. This refinement increases body copy, form labels, footer text and brand credit readability; improves ticker sizing/alignment; adds visible logged-in navigation and logout; and adds working previous/next controls to the Try-On visual carousel.

The footer credit currently reads **“Designed & developed with ♥ by UluntuXD”**. Confirm the client's preferred credit wording before public release.

The Google Fonts import in `src/styles.css` uses DM Sans and Playfair Display. If external font loading is not permitted, remove the import and use the provided system fallbacks.

## 12. Known limitations

- Frontend-only demonstration; there is no backend API or database.
- Sample product, auction, profile, points and impact values are illustrative.
- Demo account and registration are not secure authentication.
- Local storage is device/browser-specific and can be edited by the user.
- Demo donation and order statuses are not reviewed or fulfilled by HIVE staff.
- Checkout does not process payment.
- Auction bids are previews and are not submitted.
- Try-On carousel changes supplied images; it does not generate AI try-on results.
- No email, image storage, delivery, maps, payment, messaging or AI provider is connected.
- No admin dashboard is included.

## 13. Recommended handover sequence

1. Confirm the client-approved screens and interaction requirements against the prototype.
2. Confirm whether the existing UX Shop code/services can be reused and under what ownership/licensing conditions.
3. Agree on backend stack, database, hosting and environments.
4. Define data models and API contracts.
5. Implement authentication, roles and user profiles.
6. Implement catalogue, cart, order and payment workflows.
7. Implement donations, review workflow and notifications.
8. Implement auctions, rewards, Digital Passports and creator features.
9. Select and integrate AI, email, storage and delivery providers.
10. Complete security, accessibility, responsive and end-to-end testing.
11. Replace all sample data and local demo state with server-backed data before production.



## 14. Updated customer journey and access rules

The frontend now follows a member-first selection journey:

- Visitors can explore the homepage, gallery, product details, collections and auction previews without signing in.
- Product selection actions (Add to Bag / Buy Now) require a demo account.
- When a guest attempts to select a product, the app opens login/registration and retains the intended action.
- After successful login, a first-time profile is offered the HIVE personalisation flow. The user can choose **Get started** or **Skip for now**.
- Personalisation includes the prototype's style choices (Bold Minimalism, Boho Flair, Urban Chic, Minimalist Zen, Retro Pop, Modern Elegance, Rustic Charm and Urban Minimalism) and interest choices (Accessories, Outerwear, Gifts, Denim, Activewear, Babywear, Unique, Vintage, Edgy, Boho and Formal).
- Preferences are stored in browser local storage for this demo. Returning users who have completed onboarding do not see it again.
- After login/onboarding, the original product-selection action is resumed and the item is added to the bag.
- Donation form details remain on the page when a guest is asked to log in before submitting the donation.
- Auction preview/bid interaction also prompts for login before opening the bid preview.

### Guest and member behaviour

| Action | Guest | Signed-in demo member |
|---|---|---|
| Browse gallery | Allowed | Allowed |
| Search and filter | Allowed | Allowed |
| View product details | Allowed | Allowed |
| Add to bag / Buy Now | Login required; intended action is resumed after login/onboarding | Allowed |
| View shopping bag | Allowed | Allowed |
| Continue to checkout | Login required | Allowed |
| Submit donation | Login required; entered form remains available | Allowed |
| View auction preview / bid controls | Login required | Allowed |
| View My Hive | Login/register prompt | Dashboard |

## 15. Personalisation and account storage

The first-time onboarding flow mirrors the supplied prototype. A user may skip it. The selected preferences are stored under `hive-demo-preferences` in localStorage. This is demonstration persistence only; production preferences must be stored against the authenticated user record in the backend and be editable from account settings.

## 16. Payment demonstration

Checkout now separates delivery details from the payment preview. The payment screen shows disabled card fields and a disabled Pay button with a payment-gateway configuration notice. No card number or CVV is collected. A separate **Create sample order without payment** action is available so the demonstration can still show an order record in My Hive without implying that payment succeeded.
