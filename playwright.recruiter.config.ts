import {defineConfig,devices} from '@playwright/test';
import base from './playwright.engineering.config';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

// macOS can protect the installed Firefox app-data folder. Give only the
// test browser its own app-data home; keep normal browser sandboxing enabled.
const firefoxLaunchOptions=process.platform==='darwin'?{env:{...process.env,CFFIXED_USER_HOME:mkdtempSync(join(tmpdir(),'eai-firefox-app-'))}}:undefined;
export default defineConfig({...base,
 testMatch:['**/recruiter-review.spec.ts'],globalTimeout:10*60*1000,
 reporter:[['list'],['json',{outputFile:'artifacts/recruiter-review/results.json'}],['html',{outputFolder:'artifacts/recruiter-review/html',open:'never'}]],
 outputDir:'test-results/recruiter-review',
 projects:[
  {name:'chromium-desktop',use:{...devices['Desktop Chrome']}},
  {name:'chromium-mobile',use:{browserName:'chromium',viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1}},
  {name:'firefox-desktop',use:{...devices['Desktop Firefox'],launchOptions:firefoxLaunchOptions}},
  {name:'firefox-narrow',use:{browserName:'firefox',launchOptions:firefoxLaunchOptions,viewport:{width:390,height:844},hasTouch:true,deviceScaleFactor:1}},
  {name:'webkit-desktop',use:{...devices['Desktop Safari']}},
  {name:'webkit-mobile',use:{...devices['iPhone 13'],deviceScaleFactor:1}},
 ],
});
