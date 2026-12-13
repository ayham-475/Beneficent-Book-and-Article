```markdown
# Wahat Al-Fikr (واحة الفكر) — Online Bookstore & Digital Publishing Platform

**Wahat Al-Fikr** is a full-stack digital publishing and e-commerce platform built for readers (`B2C`), independent authors, and publishing houses. It combines catalog discovery across books and articles, direct digital/physical purchasing, author self-publishing workflows, community reviews and ratings, author royalty/earnings tracking, and a strict Third Normal Form (`3NF`) relational database architecture.

---

## 1. Current State & What Has Been Built

The core backend, relational database schema, and primary storefront/publishing workflows are functional, with ongoing enhancements to reader engagement and editorial moderation tools.

### Completed & Developed So Far
- **Core Database & Connection Layer (`config/database.php`):**
  - Centralized Oracle Database (`OCI8` / `PDO_OCI`) connection handler with prepared statements, transaction commits/rollbacks for order processing, and UTF-8 (`AL32UTF8`) encoding support for bilingual Arabic and English content.
  - Designed around strict `3NF` normalization principles to eliminate insertion, update, and deletion anomalies across multi-author works, editions, and order line items.
- **Auth & Role-Based Session Engine (`includes/auth.php`):**
  - Session lifecycle management handling user registration, secure password hashing, role resolution (`guest`, `reader`, `author`, `admin`), account status enforcement, and route protection guards.
- **Author & Publisher Workspace (`author/`):**
  - **Manuscript & Book Submission (`author/publish.php`):** Workflow for uploading book/article metadata, cover artwork, pricing, ISBN/edition details, and sample previews, routed through editorial review before public listing.
  - **Sales & Royalty Ledger (`author/earnings.php`):** Tracks per-title unit sales, platform commission splits, net author earnings, and withdrawal/payout history.
- **Reader Storefront & Library (`store/` & `reader/`):**
  - **Catalog & Discovery (`index.php`, `browse.php`):** Search and filtering by category, author, publication type (Book vs. Article), language, and rating, paired with interactive reviews and star ratings.
  - **Cart, Checkout & My Library (`cart.php`, `checkout.php`, `reader/library.php`):** Order booking pipeline that validates item availability, records atomic order transactions, grants immediate digital access in the buyer's personal library, and tracks physical order fulfillment statuses.

### Next Up on the Roadmap
- **Editorial Moderation Queue (`admin/reviews.php`):** Streamlined dashboard for administrators to approve/reject pending book and article submissions and moderate user-submitted reviews.
- **Advanced Recommendation & Reading Lists:** Curated reading lists, wishlist synchronization, and category-based recommendations driven by user purchase and rating history.
- **RESTful API Layer (`api/v1/`):** Exposing JSON endpoints to support future mobile client integration alongside the web storefront.

---

## 2. Project Folder Structure (Target & Active Layout)

```text
├── .env                                        # Local database credentials & app config (gitignored)
├── .env.example                                # Template environment variables
├── database/
│   ├── schema_3nf.sql                          # Oracle DDL scripts (tables, constraints, sequences, triggers)
│   └── seed_data.sql                           # Sample categories, authors, books, and articles
├── config/
│   └── database.php                            # Oracle DB connection & transaction helpers
├── includes/
│   ├── auth.php                                # Session management & role-based access control
│   ├── functions.php                           # Validation, sanitization, and formatting helpers
│   ├── header.php                              # Adaptive navigation header (Guest / Reader / Author)
│   └── footer.php                              # Shared footer & scripts
├── public/
│   ├── assets/                                 # CSS, JS, and UI icons
│   └── uploads/                                # Book covers & downloadable digital files
├── store/
│   ├── index.php                               # Public landing page & featured publications
│   ├── browse.php                              # Catalog search & category filtering
│   ├── details.php                             # Single book/article view, preview & reviews
│   ├── cart.php                                # Shopping cart management
│   └── checkout.php                            # Order confirmation & booking flow
├── reader/
│   ├── library.php                             # Purchased digital books & articles
│   └── orders.php                              # Order history & status tracking
├── author/
│   ├── dashboard.php                           # Author overview & publication stats
│   ├── publish.php                             # Submit new book or article
│   └── earnings.php                            # Sales breakdown & royalty balance
└── admin/
    └── moderate.php                            # Content approval & user management

```

---

## 3. Database & Domain Architecture (5 Core Pillars)

The platform data model is engineered in strict **Third Normal Form (3NF)** across **5 interconnected domains**:

| Domain | Core Tables | Architectural & Business Role |
| --- | --- | --- |
| **1. Identity & Roles** | `users`, `roles`, `user_roles`, `author_profiles` | Separates core authentication credentials from role assignments (`reader`, `author`, `admin`) and extended author biographies/payout details. |
| **2. Publications & Taxonomy** | `categories`, `publications`, `publication_editions`, `publication_authors`, `tags`, `publication_tags` | Distinguishes abstract works (`publications`—books or articles) from specific formats/editions (`digital`, `print`), resolving many-to-many author and tag relationships cleanly. |
| **3. Reader Engagement** | `reviews`, `wishlists`, `reading_progress` | Stores verified user ratings and comments, saved wishlists, and bookmark/progress tracking without duplicating publication metadata. |
| **4. Orders & Fulfillment** | `carts`, `cart_items`, `orders`, `order_items`, `library_access` | Captures point-in-time unit prices on `order_items`, records order booking status, and unlocks persistent digital access rights upon completion. |
| **5. Author Royalties & Ledger** | `author_wallets`, `royalty_transactions`, `payout_requests` | Calculates platform vs. author revenue shares per completed order item and maintains an auditable ledger of balances and payouts. |

---

## 4. Environment Variables

Create a `.env` file in the project root:

```env
# Oracle Database Configuration
DB_HOST=localhost
DB_PORT=1521
DB_SERVICE_NAME=XEPDB1
DB_USERNAME=bookstore_user
DB_PASSWORD=your_secure_password
DB_CHARSET=AL32UTF8

# Application Settings
APP_NAME="واحة الفكر | Wahat Al-Fikr"
APP_URL=http://localhost/online-bookstore
APP_ENV=local

```

* **Restart after edits:** Restart Apache/PHP (`XAMPP` or PHP built-in server) after modifying `.env` or `php.ini` extensions.
* **Oracle Extension:** Ensure `extension=oci8_19` or `extension=pdo_oci` is enabled in your `php.ini` file.

---

## 5. Local Setup & Running the Project

1. **Initialize the Oracle Database schema:**
```bash
sqlplus bookstore_user/your_secure_password@localhost:1521/XEPDB1 @database/schema_3nf.sql
sqlplus bookstore_user/your_secure_password@localhost:1521/XEPDB1 @database/seed_data.sql

```


* Verify that all sequences, primary keys, foreign keys, and check constraints compile without errors.


2. **Configure environment and upload permissions:**
```bash
cp .env.example .env

```


* Update `.env` with your local Oracle credentials and ensure `public/uploads/` has write permissions for cover images and digital manuscripts.


3. **Run the local PHP server (or place inside `htdocs` in XAMPP):**
```bash
php -S localhost:8000 -t public

```



---

## 6. Engineering Rules & Troubleshooting Notes for Developers

* **Strict 3NF Integrity:** Never store derived totals (such as average ratings or total order amounts) as mutable columns without transactional sync; compute aggregates via queries/views or maintain them strictly inside atomic database transactions.
* **Prepared Statements Only:** All queries interacting with Oracle Database must use bound parameters (`oci_bind_by_name` or PDO prepared statements) to prevent SQL injection and handle Arabic/English text safely.
* **Historical Price Preservation:** Always copy the active edition price into `order_items.unit_price` at checkout so future price updates by an author never alter historical invoices or royalty calculations.
* **Oracle Connection Troubleshooting:** If PHP throws `Call to undefined function oci_connect()`, verify that the Oracle Instant Client path is added to your system `PATH` and matches your PHP architecture (`x64` vs `x86`).

```

```