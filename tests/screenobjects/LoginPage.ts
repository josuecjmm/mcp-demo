import { $ } from '@wdio/globals';
import BasePage from './BasePage.js';

class LoginPage extends BasePage {
    get inputUsername() {
        return $('#user-name');
    }

    get inputPassword() {
        return $('#password');
    }

    get buttonLogin() {
        return $('#login-button');
    }

    get errorMessage() {
        return $('h3[data-test="error"]');
    }

    /**
     * Perform login with the given credentials.
     * @param username - Username to enter
     * @param password - Password to enter
     */
    async login(username: string, password: string): Promise<void> {
        await this.setValue(await this.inputUsername, username);
        await this.setValue(await this.inputPassword, password);
        await this.click(await this.buttonLogin);
    }

    /**
     * Retrieve the error message text displayed on failed login.
     * @returns Error message string
     */
    async getErrorText(): Promise<string> {
        return this.getText(await this.errorMessage);
    }

    async open(): Promise<void> {
        await super.open('/');
    }
}

export default new LoginPage();
