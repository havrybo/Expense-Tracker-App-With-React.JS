import { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
  testDir: './tests',
  timeout: 30000,
  retries: 0,
  reporter: [
    ['line'],
    ...(process.env.RP_API_KEY ? [['@reportportal/agent-js-playwright', {
      apiKey: process.env.RP_API_KEY,
      endpoint: process.env.RP_ENDPOINT,
      project: process.env.RP_PROJECT,
      launch: process.env.RP_LAUNCH,
      attributes: [
        {
          key: 'agent',
          value: 'playwright',
        },
        {
          value: 'example',
        },
      ],
      description: 'Expense Tracker E2E Tests',
    }]] as [string, any][] : []),
  ],
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:8081',
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'on-first-retry',
  },
};

export default config;
