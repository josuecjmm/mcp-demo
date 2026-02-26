import { $ } from '@wdio/globals';
import BasePage from './BasePage.js';

class InventoryPage extends BasePage {
    get pageTitle() {
        return $('[data-test="title"]');
    }

    get inventoryList() {
        return $('[data-test="inventory-list"]');
    }

    /**
     * Verify the inventory page has fully loaded.
     * @returns true if the inventory list is displayed
     */
    async isPageLoaded(): Promise<boolean> {
        return this.getIsDisplayed(await this.inventoryList);
    }

    /**
     * Get the page title text (e.g. "Products").
     * @returns Title string
     */
    async getTitleText(): Promise<string> {
        return this.getText(await this.pageTitle);
    }
}

export default new InventoryPage();
