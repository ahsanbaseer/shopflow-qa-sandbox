# Functional requirements

| ID | Requirement / acceptance |
|---|---|
| AUTH-01 | Customer/customer demo password and admin/admin demo password authenticate; invalid credentials fail; blank required fields prevent submission. |
| AUTH-02 | Password visibility, remember me (localStorage), ordinary session (sessionStorage), logout, role-aware navigation and protected route denial. |
| CAT-01 | Twelve seed products, four categories, image-like local emoji, description, cents price, rating, stock and availability. Search name/description; filter category/min/max; sort name, price ascending/descending, rating. Empty and missing product states. |
| CART-01 | Guest/customer add, remove, increase/decrease; refresh persists; integer quantities 1–5 capped by stock; unavailable products cannot be added. Cart counter reflects units. |
| PRICE-01 | One active code; SAVE10, WELCOME20 thresholds; invalid and expired errors; shipping and tax per business rules. |
| CHECK-01 | Customer only; nonempty cart; steps information, address, mock payment, review, confirmation. Required names/email/street/city/postal, exactly five digits, terms accepted. Payment success/decline; no actual payment details. Duplicate order IDs rejected; submit guarded. |
| ORDER-01 | Customer history/details scoped to customer owner; pending cancellation restores stock; terminal states cannot transition. |
| ADMIN-01 | Admin dashboard metrics, product create/edit/delete confirmation, unique name case-insensitive, positive price, nonnegative integer stock, required descriptions/categories, rating 0–5, availability. Pending-order products cannot be deleted to preserve cancellation restoration. |
| ADMIN-02 | Search/filter orders; select permitted next state only. |
| RESET-01 | Confirmation resets inventory, orders, cart, discount, auth to seed. |
| QA-01 | Typecheck, lint, unit, production build and browser smoke commands; PR and main checks; main-only Pages deployment. |

The sandbox models a single customer identity and one admin. Owner filters are implemented, but a second customer login is not provided. All persistent data lives in browser storage. No real messages or payment transactions.
