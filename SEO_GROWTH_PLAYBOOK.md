# ECED Inc. — Launch & Off-Page SEO Growth Playbook

This playbook complements the on-site technical SEO already built into `www.ecedinc.com` (JSON-LD `Organization`/`LocalBusiness`/`WholesaleStore`/`OfferCatalog`/`FAQPage` schema, SSR-rendered catalog & MIL-SPEC HTML, canonical tags, `robots.txt`, `sitemap.xml`, OpenGraph/Twitter preview cards, security headers, and `/llms.txt`).

Execute these launch and off-page steps in order to build domain authority and capture Page-1 rankings for high-intent aerospace & defense procurement searches (`AS9120B distributor`, `WOSB electronic components`, `D38999 connectors`, `M22759 / M27500 / BMS13 wire & cable`, and all 37 stocked manufacturers).

---

## 1. Day-1 Launch & Canonical DNS Checklist

- [ ] **Enforce a single canonical host (`https://www.ecedinc.com`)**: Configure 301 permanent redirects from `http://ecedinc.com`, `https://ecedinc.com`, and `http://www.ecedinc.com` directly to `https://www.ecedinc.com/` so all link equity consolidates under one canonical URL.
- [ ] **Verify HTTPS & HSTS**: Ensure valid SSL/TLS on both apex (`ecedinc.com`) and `www.ecedinc.com`.
- [ ] **Smoke-test crawl endpoints post-deploy**:
  - `https://www.ecedinc.com/robots.txt`
  - `https://www.ecedinc.com/sitemap.xml`
  - `https://www.ecedinc.com/manifest.webmanifest`
  - `https://www.ecedinc.com/opengraph-image`
  - `https://www.ecedinc.com/llms.txt`
  - `https://www.ecedinc.com/AS-Certificate-2023.pdf`
- [ ] **Validate Rich Results**: Run `https://www.ecedinc.com/` and `https://www.ecedinc.com/line-card` through [Google Rich Results Test](https://search.google.com/test/rich-results) and [Schema.org Validator](https://validator.schema.org/) to confirm 0 schema errors.

---

## 2. Search Engine Indexing & Monitoring (Week 1)

### Google Search Console (`search.google.com/search-console`)
1. Add a **Domain property** (`ecedinc.com`) via DNS TXT verification (covers both apex and `www`).
2. Submit `https://www.ecedinc.com/sitemap.xml`.
3. Use **URL Inspection → Request Indexing** on:
   - `https://www.ecedinc.com/`
   - `https://www.ecedinc.com/line-card`
4. Monitor **Core Web Vitals**, **Page Indexing**, and **Search Queries** monthly to track impressions/clicks on MIL-SPEC codes (`D38999`, `M22759`, `M27500`, `BMS13`) and manufacturer queries.

### Bing Webmaster Tools (`bing.com/webmasters`)
> Bing's index directly powers **ChatGPT Search**, **Microsoft Copilot**, **DuckDuckGo**, and **Yahoo**—critical for B2B procurement and AI-assisted sourcing!
1. Import your verified Google Search Console property directly into Bing Webmaster Tools.
2. Submit `https://www.ecedinc.com/sitemap.xml`.
3. Confirm Bingbot crawls `/` and `/line-card` with 0 errors.

---

## 3. Local & B2B Entity Authority: Google Business Profile (Week 1–2)

Create or claim and fully optimize the **Google Business Profile** for ECED Inc.:
- **Business Name:** `East Coast Electronics & Data (ECED Inc.)`
- **Address (exact NAP match):** `118 Switzgable Drive, Brodheadsville, PA 18322`
- **Primary Phone:** `570-992-1111`
- **Website:** `https://www.ecedinc.com`
- **Primary Category:** `Electronic Parts Supplier` (Secondary: `Aerospace Company`, `Wholesaler`)
- **Service Area:** United States (nationwide) + Worldwide shipping
- **Business Description:** Include `AS9120B`, `ISO 9001:2015`, `Woman-Owned Small Business (WOSB) since 1993`, `MIL-SPEC wire & cable (M22759, M27500, BMS13)`, `D38999 connectors`, `GIDEP Member`, and `SAE AS5553 counterfeit prevention`.
- **Attributes & Media:** Enable the **Woman-owned** business attribute; upload the official ECED logo and certification badge graphics; link directly to `/line-card` in a Business Profile update post.

---

## 4. High-Authority Aerospace, Defense & WOSB Backlinks (Month 1–2)

Ensure exact NAP consistency (`East Coast Electronics & Data, Inc.` | `118 Switzgable Drive, Brodheadsville, PA 18322` | `570-992-1111` | `https://www.ecedinc.com`) on every high-trust procurement registry:

1. **SAM.gov & SBA Small Business Search (DSBS / WOSB Profile)**
   - Keep NAICS codes (e.g., `423690` Other Electronic Parts and Equipment Merchant Wholesalers), CAGE code, AS9120B/ISO 9001:2015 certification notes, capability statement link (`https://www.ecedinc.com/line-card`), and keyword list (MIL-SPEC codes & top manufacturers) completely up to date.
2. **IAQG OASIS Database**
   - Verify ECED Inc.'s active AS9120B listing points directly to `https://www.ecedinc.com`.
3. **GIDEP (Government-Industry Data Exchange Program)**
   - Ensure member profile details match Brodheadsville, PA HQ and `www.ecedinc.com`.
4. **Thomasnet (`thomasnet.com`)**
   - Claim/optimize ECED's free supplier profile with full product categories, MIL-SPEC capabilities, WOSB badge, AS9120B certification, and link to `https://www.ecedinc.com` and `/line-card`.
5. **ECIA / TrustedParts & Aerospace Directories**
   - Verify listings on ECIA, D&B Hoovers, LinkedIn Company Page, and local Pennsylvania procurement centers (PA APEX Accelerator / PTAC & Pocono Mountains Economic Development directories).
6. **LinkedIn Company Page**
   - Set official website to `https://www.ecedinc.com`, pin a post linking to the printable `/line-card` and AS9120B certificate, and list key specializations (`AS9120B`, `MIL-SPEC Wire & Cable`, `D38999 Connectors`, `WOSB`).

---

## 5. Ongoing Quarterly SEO Compounding (Optional Next Phase)

Once the core domain is indexed and ranking, the highest-leverage next organic growth move (zero disruption to the homepage) is adding dedicated, indexable specification/manufacturer landing pages under `/capabilities/*` (for example `/specs/d38999`, `/specs/m22759`, `/specs/m27500`, `/specs/bms13`) that link directly to the RFQ modal—capturing exact part-series buyers searching Google for specific MIL-SPEC wire and connector specs.
