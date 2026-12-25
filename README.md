# n8n-nodes-german-b2b 🇩🇪⚡📦

[![npm version](https://img.shields.io/npm/v/n8n-nodes-german-b2b.svg)](https://www.npmjs.com/package/n8n-nodes-german-b2b)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

Official **n8n Community Node** for the German & DACH B2B Data & Compliance Suite. Direct, turnkey access to the 6 most essential German enterprise datasets and compliance tools via Apify:

1. 🏢 **B2B Directory Leads (11880 & Gelbe Seiten)** – Extract verified local businesses, crafts (Handwerker) with phone, address, and domain.
2. 🕵️ **Impressum & CEO Enricher (§ 5 DDG)** – Automated CEO discovery, corporate legal entity resolution, HRB number and VAT ID extraction.
3. 🏛️ **Handelsregister & Insolvency KYB** – Official German Commercial Register checks and federal insolvency court filings (insolvenzbekanntmachungen.de).
4. 📋 **Public Tenders (Bund.de)** – Monitor German government procurement, tenders, and contracts.
5. 🏠 **Real Estate Foreclosures (ZVG-Portal)** – Official judicial foreclosure auctions, appraisals, and property valuations.
6. 🧾 **E-Invoice (ZUGFeRD & XRechnung)** – Generate, extract, and validate EU standard EN 16931 & Factur-X compliant e-invoices in PDF/A-3 and CII XML. *(Need a turnkey Make/n8n/ERP setup with 0 € upfront deposit? [Reserve a January Done-For-You slot](https://e-rechnung-cloud.de/#integrations-packages).)*

---

## 🎥 48-Second Live Video Showcase (1080p HD)

[![Watch German B2B Data Suite Live Video Showcase](https://raw.githubusercontent.com/andregrunert-ctrl/german-b2b-data-suite/main/docs/b2b_showcase_banner.png)](https://youtu.be/ERydgz1hGk8)

*Automate German B2B lead generation, GDPR-compliant impressum enrichment (§ 5 DDG), real-time Handelsregister (XJustiz) & insolvency KYB audits, ZVG foreclosures, and public tenders via n8n workflows.*

> 💡 **Looking for E-Invoicing?** Watch our [45-second ZUGFeRD & XRechnung Live Demo](https://youtu.be/xkDNnPjQxRo) on YouTube.

> 🚀 **Try it live without coding in the Apify Cloud:** Run all 6 German B2B Actors & 13 Public Tasks directly in your browser with $5/month free Starter credits at [**apify.com/AGrunert**](https://apify.com/agrunert).

> 📊 **No-Code Alternative: Offizielles Google Sheets™ Add-on (für Sales, HR & Makler):**  
> Kein n8n-Server nötig — Firmen-Domains in Spalte A direkt in Google Sheets™ mit Geschäftsführer, E-Mail, Telefon & HRB-Nummer anreichern: [**1-Klick-Installation im Google Workspace™ Marketplace →**](https://workspace.google.com/marketplace/app/dach_b2b_enricher/702312024427) · [**Kostenlosen 10-Domains-Trial-Key holen →**](https://grunertandre.gumroad.com/l/dach-b2b-sheets-trial) · [**Pro-Abo (29 €/Monat) →**](https://grunertandre.gumroad.com/l/dach-b2b-sheets-enricher)

---

## 🚀 Installation

### In your n8n Instance (Community Nodes UI)

1. Go to **Settings > Community Nodes** in your self-hosted or cloud n8n instance.
2. Select **Install a community node**.
3. Enter `n8n-nodes-german-b2b` and confirm.

### Via Docker / Manual Install

In your n8n root directory:
```bash
npm install n8n-nodes-german-b2b
```

---

## 🔑 Authentication & Zero-Config Instant Trial

> 🎁 **Zero-Config Instant-Trial (no account, no token required!):** Select **Impressum & CEO Enricher (§ 5 DDG)** and click *Execute step* immediately — you get **3 free live checks/month per IP** with zero setup!

You have **two** options for production volume:

1. **DACH B2B License Key (no Apify account needed — Impressum & optional KYB):** Get a [free 10-credit 0 € trial key](https://grunertandre.gumroad.com/l/dach-b2b-sheets-trial) or the [29 €/month Pro flatrate (2,000 credits)](https://grunertandre.gumroad.com/l/dach-b2b-sheets-enricher) and paste it into the **DACH B2B License Key** field.
2. **Apify API Token (all 6 actors):** Get your free personal token at [**Apify Console > Settings > Integrations**](https://console.apify.com/account/integrations) (`$5/month` free credits) and paste it into **Apify API Token** (`apify_api_...`). Browse & test all **6 Actors and 13 ready-to-run Public Tasks** at [**apify.com/agrunert**](https://apify.com/agrunert).

---

## 💡 Available Resources & Operations

| Resource | Operation | Apify Actor Store Link |
| :--- | :--- | :--- |
| **B2B Directory Leads** | Search Directory Leads | [`AGrunert/german-b2b-leads-directory-scraper`](https://apify.com/AGrunert/german-b2b-leads-directory-scraper) |
| **Impressum & CEO Enricher** | Enrich Domains | [`AGrunert/german-impressum-b2b-lead-enricher`](https://apify.com/AGrunert/german-impressum-b2b-lead-enricher) |
| **Handelsregister & Insolvency KYB** | Verify Company | [`AGrunert/german-company-kyb-insolvency-scraper`](https://apify.com/AGrunert/german-company-kyb-insolvency-scraper) |
| **Public Tenders (Bund.de)** | Search Tenders | [`AGrunert/german-public-tenders-vergabe-scraper`](https://apify.com/AGrunert/german-public-tenders-vergabe-scraper) |
| **Real Estate Foreclosures (ZVG)** | Search Foreclosures | [`AGrunert/german-real-estate-foreclosure-zvg-scraper`](https://apify.com/AGrunert/german-real-estate-foreclosure-zvg-scraper) |
| **E-Invoice Suite** | Generate E-Invoice, Extract XML, Validate | [`AGrunert/german-e-invoice-zugferd-xrechnung-suite`](https://apify.com/AGrunert/german-e-invoice-zugferd-xrechnung-suite) |

### 🎯 13 Ready-to-Run Public Store Tasks (Try in Browser Without Coding)

| Actor | Public Store Demo Task |
| :--- | :--- |
| **B2B Leads** | [German Crafts, Solar & Construction Lead Finder](https://apify.com/agrunert/german-b2b-leads-directory-scraper/examples/german-crafts-trades-lead-finder) · [German B2B Domains Finder](https://apify.com/agrunert/german-b2b-leads-directory-scraper/examples/german-b2b-domains-for-impressum-enrichment) |
| **Impressum (§ 5 DDG)** | [Impressum & CEO Extractor](https://apify.com/agrunert/german-impressum-b2b-lead-enricher/examples/german-b2b-impressum-contact-extractor) · [Impressum to Handelsregister & VAT](https://apify.com/agrunert/german-impressum-b2b-lead-enricher/examples/impressum-to-handelsregister-kyb-enricher) |
| **KYB & Insolvency** | [Full KYB Audit](https://apify.com/agrunert/german-company-kyb-insolvency-scraper/examples/full-kyb-audit) · [Fast Insolvency Screener](https://apify.com/agrunert/german-company-kyb-insolvency-scraper/examples/fast-insolvency-screener) · [Bulk KYB Batch Check](https://apify.com/agrunert/german-company-kyb-insolvency-scraper/examples/bulk-kyb-batch-check) |
| **Public Tenders** | [IT, Software & AI Tenders](https://apify.com/agrunert/german-public-tenders-vergabe-scraper/examples/german-it-software-public-tenders) · [Construction & Facility Tenders](https://apify.com/agrunert/german-public-tenders-vergabe-scraper/examples/german-construction-facility-tenders) |
| **Foreclosures (ZVG)** | [German Foreclosures Sample Search](https://apify.com/agrunert/german-real-estate-foreclosure-zvg-scraper/examples/german-foreclosures-sample-search) · [High-Value Foreclosures (> 250k EUR)](https://apify.com/agrunert/german-real-estate-foreclosure-zvg-scraper/examples/high-value-commercial-residential-foreclosures) |
| **E-Invoice (ZUGFeRD)** | [Generate ZUGFeRD / Factur-X Sample](https://apify.com/agrunert/german-e-invoice-zugferd-xrechnung-suite/examples/generate-german-e-invoice-sample) · [Validate & Extract E-Invoice](https://apify.com/agrunert/german-e-invoice-zugferd-xrechnung-suite/examples/validate-extract-e-invoice) |

> 🤖 **Using AI Agents (Claude Desktop / Cursor / Windsurf)?** Install our official Python MCP server directly from PyPI: `pip install german-b2b-mcp` or `uvx german-b2b-mcp` ([`german-b2b-data-suite`](https://github.com/andregrunert-ctrl/german-b2b-data-suite)).

---

## 🛠️ Typical Use Cases

* **DACH Lead Generation & Instant KYB**: Discover 50 roofers in Berlin, enrich them with their § 5 DDG CEO and phone, and verify that no active insolvency filings exist before feeding into HubSpot or Salesforce.
* **Tender Alerts**: Daily cron workflow querying Bund.de for "Cloud" and "KI" tenders, routing new bids to Slack with direct tender document links.
* **Foreclosure Deal Flow**: Alert real estate investors on high-yield multi-family houses (Mehrfamilienhäuser) with appraisal value > €500k.
* **Automated E-Invoicing**: Turn CRM deals into legally compliant ZUGFeRD 2.2 / XRechnung 3.0 PDF/A-3 invoices sent to clients automatically.

---

## 📄 License

MIT © [Andre Grunert](https://github.com/andregrunert-ctrl)
