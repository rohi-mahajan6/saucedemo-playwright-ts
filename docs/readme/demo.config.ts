// Records the README demo: one checkout test in Chromium, headed, with video.
//
// npx playwright test -c docs/readme/demo.config.ts --project=chromium --headed
//
// Then convert the checkout test's video.webm under test-results-demo/ to docs/readme/demo.gif
// with ffmpeg.
import { defineConfig } from '@playwright/test';
import base from '../../playwright.config';

export default defineConfig(base, {
  testDir: '../../tests',
  outputDir: '../../test-results-demo',
  // The login setup step runs first, as in a normal run.
  grep: [/authenticate as standard_user/, /user can buy two products and totals add up/],
  reporter: [['list']],
  use: {
    video: { mode: 'on', size: { width: 1280, height: 720 } },
    viewport: { width: 1280, height: 720 },
    // Slowed down so each step is visible in the recording; the test itself is unchanged.
    launchOptions: { slowMo: 300 },
  },
});
