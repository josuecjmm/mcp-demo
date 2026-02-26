import { config as dotenvConfig } from 'dotenv';

dotenvConfig();

export const sharedConfig: Partial<WebdriverIO.Config> = {
    runner: 'local',
    maxInstances: 1,
    logLevel: 'error',
    waitforTimeout: 10000,
    connectionRetryTimeout: 30000,
    connectionRetryCount: 3,
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60 * 1000
    },
    afterTest: async function (
        test: { title: string },
        _context: unknown,
        { error, passed }: { error?: Error; passed: boolean }
    ) {
        if (!passed || error) {
            await browser.takeScreenshot();
        }
    }
};
