import { browser } from '@wdio/globals';
import type { ChainablePromiseElement } from 'webdriverio';
import { buildUrl } from '../helpers/HelperFunctions.js';

type WdioElement = WebdriverIO.Element | ChainablePromiseElement;

/**
 * Resolves a ChainablePromiseElement or Element to a concrete Element.
 */
const resolveElement = async (
    element: WdioElement
): Promise<WebdriverIO.Element> => {
    return (await element) as WebdriverIO.Element;
};

export default class BasePage {
    /**
     * Navigate to a specific path relative to BASE_URL.
     * @param path - Route path (e.g. '/inventory.html')
     */
    async open(path: string = ''): Promise<void> {
        await browser.url(buildUrl(path));
    }

    /**
     * Wait for an element to be displayed on screen.
     * @param element - WebdriverIO element
     * @param timeout - Max wait time in ms
     */
    async waitForDisplayed(
        element: WdioElement,
        timeout: number = 10000
    ): Promise<void> {
        const el = await resolveElement(element);
        await el.waitForDisplayed({ timeout });
    }

    /**
     * Click an element after waiting for it to be displayed.
     * @param element - WebdriverIO element
     */
    async click(element: WdioElement): Promise<void> {
        await this.waitForDisplayed(element);
        const el = await resolveElement(element);
        await el.click();
    }

    /**
     * Set a value on an input element after waiting for it to be displayed.
     * @param element - WebdriverIO element
     * @param value - Text value to set
     */
    async setValue(element: WdioElement, value: string): Promise<void> {
        await this.waitForDisplayed(element);
        const el = await resolveElement(element);
        await el.setValue(value);
    }

    /**
     * Safely check if an element is displayed without throwing.
     * @param element - WebdriverIO element
     * @returns true if element is currently displayed
     */
    async getIsDisplayed(element: WdioElement): Promise<boolean> {
        try {
            const el = await resolveElement(element);
            return await el.isDisplayed();
        } catch {
            return false;
        }
    }

    /**
     * Get the text content of an element.
     * @param element - WebdriverIO element
     * @returns Text string
     */
    async getText(element: WdioElement): Promise<string> {
        await this.waitForDisplayed(element);
        const el = await resolveElement(element);
        return el.getText();
    }
}
