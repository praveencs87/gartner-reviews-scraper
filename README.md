# Gartner Reviews Scraper

**Scrape Gartner Peer Insights to extract verified B2B software reviews, sentiment analysis (pros/cons), and enterprise demographics.**

The Gartner Reviews Scraper is an enterprise-grade data extraction tool engineered for B2B SaaS companies, product marketing managers, and competitive intelligence analysts who need highly structured, verified peer reviews.

## What can this Crawler do?

- ✅ **B2B Sentiment Analysis** - Extract structured Pros and Cons from verified enterprise users to analyze feature sentiment and product gaps.
- ✅ **Demographic Profiling** - Capture the reviewer's Role, Industry, and Company Size to understand exactly *who* is using a competitor's software.
- ✅ **Competitor Benchmarking** - Scrape overall ratings and headlines to track competitor reputation over time.
- ✅ **Export formats** - JSON, CSV, Excel, HTML.

## Why scrape Gartner Peer Insights?

Gartner Peer Insights is the gold standard for B2B software reviews. Unlike other platforms, Gartner verifies the identity of every reviewer, ensuring the data is strictly from actual enterprise users.

- 🎯 **Competitive Intelligence** - Analyze what enterprise users hate about your competitor's software (via the "Cons" extraction) to inform your own product roadmap and marketing copy.
- 💰 **Sales Enablement** - Equip your sales team with objective, third-party data on where competitors fail in specific industries.
- 📈 **Brand Monitoring** - Automate the tracking of your own product's reviews to quickly identify and address negative sentiment.

## What data can you extract?

| Data Field | Description | Example |
|------------|-------------|---------|
| **url** | Origin URL | "https://www.gartner.com/reviews/..." |
| **productName** | Target Software | "Salesforce Service Cloud" |
| **reviewerRole**| Job Title | "Director of Customer Success" |
| **reviewerIndustry**| Vertical | "Financial Services" |
| **companySize** | Employee Count | "10,000+ Employees" |
| **rating** | Overall Score | "4.5" |
| **headline** | Review Summary | "Powerful but steep learning curve" |
| **pros** | Positive Sentiment| "Deep integration with AWS..." |
| **cons** | Negative Sentiment| "UI is dated and difficult for new reps."|
| **date** | Review Date | "October 12, 2026" |

## How to use

1. **Click "Try for free"** to start.
2. **Enter your input** - Provide Gartner Peer Insights product review URLs (e.g. `https://www.gartner.com/reviews/market/crm-customer-engagement-center/vendor/salesforce`).
3. **Configure options** - Set the maximum number of reviews to extract.
4. **Proxy Settings** - **Crucial:** Gartner employs advanced enterprise WAFs. **Apify Residential proxies (US or EU) are absolutely mandatory.**
5. **Start the scraper** - Click Start.

## Cost to scrape

This actor operates on a Pay-Per-Event (PPE) model reflecting the extremely high value of verified B2B enterprise data:
- You pay **$0.05 per 1,000 runs** (Start event).
- You pay **$5.00 per 1,000 reviews** extracted ($0.005 per event).

## Is it legal?

Extracting public review data is a common practice for market research. Ensure you respect the platform's concurrency limits and use residential proxies to emulate legitimate user traffic.

---

**License**: Apache-2.0 | **Version**: 1.0
