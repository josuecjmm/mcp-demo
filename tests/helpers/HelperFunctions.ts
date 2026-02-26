import { getBaseUrl } from '../../utils/envLoader.js';

/**
 * Builds a full URL from the base URL and optional path segment.
 * @param path - Route path to append (e.g. '/inventory.html')
 * @returns Full URL string
 */
export const buildUrl = (path: string = ''): string => {
    const base = getBaseUrl().replace(/\/$/, '');
    return `${base}${path}`;
};

/**
 * Pauses execution for the given milliseconds.
 * Prefer explicit waits over this whenever possible.
 * @param ms - Milliseconds to wait
 */
export const pause = async (ms: number): Promise<void> => {
    await browser.pause(ms);
};
