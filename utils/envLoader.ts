import { config } from 'dotenv';

config();

export const getBaseUrl = (): string => {
    return process.env.BASE_URL || 'https://www.saucedemo.com';
};

export const getCredentials = (): {
    username: string;
    password: string;
} => {
    return {
        username: process.env.STANDARD_USER || '',
        password: process.env.STANDARD_PASSWORD || ''
    };
};

export const isHeadless = (): boolean => {
    return process.env.HEADLESS !== 'false';
};
