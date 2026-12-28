import {mkdirSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const {CONTEXT, BRANCH, PULL_REQUEST} = process.env;
assert.equal(CONTEXT, 'branch-deploy');
assert.equal(BRANCH, 'solar2/integration');
assert.equal(PULL_REQUEST, 'false');
assert.equal(process.env.NETLIFY_PRERENDER_ENABLED, 'false', 'Preview requires the prerender build override');
mkdirSync('preview-check');
const files = {
  '_headers': "/*\n  X-Robots-Tag: noindex, nofollow\n  Cache-Control: no-store\n  Content-Security-Policy: default-src 'none'; form-action 'none'; frame-ancestors 'none'; base-uri 'none'\n",
  'index.html': '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>SOLAR preview check</title><h1>SOLAR preview check</h1></html>',
  '404.html': '<!doctype html><html lang="en"><meta name="robots" content="noindex,nofollow"><title>Not found</title><h1>Not found</h1></html>'
};
for (const [file,body] of Object.entries(files)) writeFileSync('preview-check/'+file,body,{flag:'wx'});
