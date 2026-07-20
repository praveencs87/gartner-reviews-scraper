import { PlaywrightCrawler } from 'crawlee';
import { Actor } from 'apify';
import { ScraperInput, CONFIG, SELECTORS } from './config.js';
import { handleReviewCards } from './handlers/detailHandler.js';

export async function createCrawler(input: ScraperInput) {
    const state = { extractedCount: 0 };
    
    const { chromium } = await import('playwright');
    
    return new PlaywrightCrawler({
        proxyConfiguration: await Actor.createProxyConfiguration(
            input.proxyConfiguration || { useApifyProxy: true }
        ),
        
        maxConcurrency: CONFIG.MAX_CONCURRENCY,
        maxRequestRetries: CONFIG.MAX_RETRIES,
        requestHandlerTimeoutSecs: CONFIG.REQUEST_TIMEOUT / 1000,
        
        browserPoolOptions: {
            useFingerprints: true, // Extremely important for Gartner
        },
        
        launchContext: {
            launcher: chromium,
            launchOptions: {
                headless: true,
                args: [
                    '--no-sandbox',
                    '--disable-setuid-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-blink-features=AutomationControlled',
                ],
            },
        },

        requestHandler: async (context: any) => {
            const { request, page, log } = context;
            
            if (input.maxItems && state.extractedCount >= input.maxItems) {
                log.info('Max items reached, skipping request.');
                return;
            }

            log.info(`Processing Gartner Reviews page: ${request.url}`);

            try {
                // Gartner is an SPA, wait for main content network idle
                await page.waitForLoadState('networkidle', { timeout: 20000 });
            } catch (e) {
                log.warning('Network idle timeout. Page might still be loading.');
            }

            // Extract cards on current page
            await handleReviewCards(context, input, state);

            // Handle "Load More" pagination common on Gartner review pages
            let hasNextPage = true;
            while (hasNextPage && (!input.maxItems || state.extractedCount < input.maxItems)) {
                try {
                    hasNextPage = await page.evaluate((selector: string) => {
                        const nextBtn = document.querySelector(selector);
                        if (nextBtn && !(nextBtn as HTMLButtonElement).disabled) {
                            (nextBtn as HTMLElement).click();
                            return true;
                        }
                        return false;
                    }, SELECTORS.PAGINATION_NEXT);
                    
                    if (hasNextPage) {
                        log.info('Clicked Next Page button, waiting for new reviews...');
                        // Wait for new cards to render (simple heuristic, wait for network)
                        await page.waitForTimeout(3000); 
                        await handleReviewCards(context, input, state);
                    } else {
                        log.info('No more pages found.');
                    }
                } catch (e) {
                    log.warning('Could not process pagination.');
                    hasNextPage = false;
                }
            }
        },

        failedRequestHandler: async ({ request, log }: any, error: any) => {
            log.error(`Request failed completely: ${request.url}`, {
                error: error.message,
            });
        },
    });
}
