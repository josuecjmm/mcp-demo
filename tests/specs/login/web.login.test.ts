import { browser } from '@wdio/globals';
import LoginPage from '../../screenobjects/LoginPage.js';
import InventoryPage from '../../screenobjects/InventoryPage.js';
import { getCredentials } from '../../../utils/envLoader.js';

describe('Login', () => {
    const { username, password } = getCredentials();

    beforeEach(async () => {
        await LoginPage.open();
    });

    it('should login successfully with valid credentials', async () => {
        await LoginPage.login(username, password);

        await expect(browser).toHaveUrl(
            expect.stringContaining('/inventory.html')
        );

        const title = await InventoryPage.getTitleText();
        expect(title).toBe('Products');
    });

    it('should show error message with invalid credentials', async () => {
        await LoginPage.login(username, 'wrong_password');

        const errorText = await LoginPage.getErrorText();
        expect(errorText).toContain(
            'Username and password do not match any user in this service'
        );
    });
});
