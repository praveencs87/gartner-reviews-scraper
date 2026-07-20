export interface ScraperInput {
    startUrls: Array<{ url: string }>;
    maxItems?: number;
    proxyConfiguration?: {
        useApifyProxy?: boolean;
        apifyProxyGroups?: string[];
        apifyProxyCountry?: string;
    };
}

export interface OutputData {
    url: string;
    productName: string;
    reviewerRole: string;
    reviewerIndustry: string;
    companySize: string;
    rating: string;
    headline: string;
    pros: string;
    cons: string;
    date: string;
    scrapedAt: string;
}

export const SELECTORS = {
    // Gartner review lists usually load directly on the product page or have a specific tab
    REVIEW_CARD: '.review-card-container, div[data-test="review-card"]',
    PAGINATION_NEXT: 'button[aria-label="Next"], .pagination-next',

    // Within a review card
    CARD_RATING: '.rating-stars-container, [data-test="rating"]',
    CARD_HEADLINE: '.review-headline, h3[data-test="headline"]',
    CARD_ROLE: '.reviewer-role, [data-test="reviewer-role"]',
    CARD_INDUSTRY: '.reviewer-industry, [data-test="reviewer-industry"]',
    CARD_COMPANY_SIZE: '.reviewer-company-size, [data-test="company-size"]',
    
    // Pros/Cons are often structured in specific blocks
    CARD_PROS: '.pros-content, [data-test="pros"]',
    CARD_CONS: '.cons-content, [data-test="cons"]',
    
    CARD_DATE: '.review-date, [data-test="review-date"]',
    
    // Page level
    PRODUCT_NAME: 'h1.product-title, [data-test="product-name"]'
};

export const CONFIG = {
    MAX_RETRIES: 5, 
    REQUEST_TIMEOUT: 60000,
    MAX_CONCURRENCY: 2, // Gartner WAF is very strict
};
