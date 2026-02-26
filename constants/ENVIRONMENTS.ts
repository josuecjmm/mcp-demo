export enum ENVIRONMENTS {
    PRODUCTION = 'Production',
    STAGING = 'Staging',
    LOCAL = 'Local'
}

export const ENVIRONMENT_URLS: Record<string, string> = {
    [ENVIRONMENTS.PRODUCTION]: 'https://www.saucedemo.com',
    [ENVIRONMENTS.STAGING]: 'https://www.saucedemo.com',
    [ENVIRONMENTS.LOCAL]: 'http://localhost:3000'
};
