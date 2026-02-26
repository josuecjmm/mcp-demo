import { sharedConfig } from './wdio.shared.conf.js';

const isHeadless = process.env.HEADLESS !== 'false';

export const config: WebdriverIO.Config = {
    ...sharedConfig,
    specs: ['../tests/specs/**/*.test.ts'],
    suites: {
        login: ['../tests/specs/login/web.*.test.ts']
    },
    capabilities: [
        {
            browserName: 'chrome',
            'goog:chromeOptions': {
                args: [
                    '--disable-prompt-on-repost',
                    '--window-size=1920,1080',
                    ...(isHeadless
                        ? ['--headless', '--disable-gpu', '--no-sandbox']
                        : ['--start-maximized'])
                ]
            }
        }
    ]
};
