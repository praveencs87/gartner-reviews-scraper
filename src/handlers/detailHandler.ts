import { Actor } from 'apify';
import { ScraperInput, OutputData, SELECTORS } from '../config.js';

export async function handleReviewCards(
    context: any,
    input: ScraperInput,
    state: { extractedCount: number }
): Promise<void> {
    const { page, request, log } = context;

    log.info(`Extracting Gartner Reviews from: ${request.url}`);

    try {
        await page.waitForSelector(SELECTORS.REVIEW_CARD, { timeout: 15000 });
    } catch (e) {
        log.warning(`Timeout waiting for review cards on ${request.url}`);
    }

    const productName = await page.locator(SELECTORS.PRODUCT_NAME).first().textContent().catch(() => '') || '';
    const cards = await page.locator(SELECTORS.REVIEW_CARD).all();
    
    log.info(`Found ${cards.length} review cards on page.`);

    for (const card of cards) {
        if (input.maxItems && state.extractedCount >= input.maxItems) {
            log.info('Max items reached. Stopping extraction.');
            break;
        }

        const rating = await card.locator(SELECTORS.CARD_RATING).first().textContent().catch(() => '') || '';
        const headline = await card.locator(SELECTORS.CARD_HEADLINE).first().textContent().catch(() => '') || '';
        const reviewerRole = await card.locator(SELECTORS.CARD_ROLE).first().textContent().catch(() => '') || '';
        const reviewerIndustry = await card.locator(SELECTORS.CARD_INDUSTRY).first().textContent().catch(() => '') || '';
        const companySize = await card.locator(SELECTORS.CARD_COMPANY_SIZE).first().textContent().catch(() => '') || '';
        
        const pros = await card.locator(SELECTORS.CARD_PROS).first().textContent().catch(() => '') || '';
        const cons = await card.locator(SELECTORS.CARD_CONS).first().textContent().catch(() => '') || '';
        const date = await card.locator(SELECTORS.CARD_DATE).first().textContent().catch(() => '') || '';

        const data: OutputData = {
            url: request.url,
            productName: productName.trim(),
            reviewerRole: reviewerRole.trim(),
            reviewerIndustry: reviewerIndustry.trim(),
            companySize: companySize.trim(),
            rating: rating.replace(/[^0-9.]/g, '').trim(), // Ensure clean rating number
            headline: headline.trim(),
            pros: pros.trim(),
            cons: cons.trim(),
            date: date.trim(),
            scrapedAt: new Date().toISOString(),
        };

        if (data.headline || data.pros || data.cons) {
            await Actor.pushData(data);
            await Actor.charge({ eventName: 'review-extracted', count: 1 });
            state.extractedCount++;
            log.info(`✅ SAVED Review (${state.extractedCount}/${input.maxItems || 'unlimited'})`);
        }
    }
}
