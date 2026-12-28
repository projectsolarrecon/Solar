import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const { CONTEXT, BRANCH, HEAD, PULL_REQUEST, NETLIFY_PRERENDER_ENABLED } = process.env;
assert.equal(NETLIFY_PRERENDER_ENABLED, 'false');
if (CONTEXT === 'branch-deploy') {
  assert.equal(BRANCH, 'solar2/integration');
  assert.equal(PULL_REQUEST, 'false');
} else {
  assert.equal(CONTEXT, 'deploy-preview');
  assert.equal(PULL_REQUEST, 'true');
  assert.equal(HEAD, 'solar2/pr01-readiness');
}

// Gate publication on the same checks used in the local review.
const run = (cmd, args) => execFileSync(cmd, args, { stdio: 'inherit' });
run('bun', ['install', '--frozen-lockfile']);
for (const project of ['app', 'node']) {
  run('./node_modules/.bin/tsc', ['-p', 'tsconfig.' + project + '.json', '--noEmit']);
}
run('npm', ['run', 'build']);

// Only the React application and public assets belong on the review host.
// Keep production output, publishing tools and form registrations separate.
const output = 'review-site';
const read = file => readFileSync('dist/' + file, 'utf8');
const write = (file, body) => writeFileSync(output + '/' + file, body, { flag: 'wx' });
mkdirSync(output);
for (const asset of ['assets', 'favicon.ico', 'solar-favicon.png', 'solar-project-logo.png',
  'starry-night-hero-cropped.jpg', 'starry-night-hero-v2.jpg', 'starry-night-hero.jpg',
  'starry-sunset-hero-final.jpg', '_redirects']) {
  cpSync('dist/' + asset, output + '/' + asset, { recursive: true });
}
const html = read('index.html');
const head = html.slice(0, html.indexOf('</head>'));
assert(head.includes('type="module"') && head.includes('/assets/'));
assert(!/<form|data-netlify|<body/i.test(head));
write('index.html', head + `
  <meta name="robots" content="noindex,nofollow">
  <script src="/review.js"></script>
</head>
<body>
  <div role="status">SOLAR preview · Forms disabled · Do not enter personal information</div>
  <div id="root"></div>
</body></html>`);
write('review.js', `
// Route metadata may replace the initial robots value after React mounts.
function protectRobots() {
  for (const tag of document.head.querySelectorAll('meta[name="robots"]')) {
    if (tag.content !== 'noindex,nofollow') tag.content = 'noindex,nofollow';
  }
}
new MutationObserver(protectRobots).observe(document.head, {
  childList: true, subtree: true, attributes: true, attributeFilter: ['content', 'name']
});
protectRobots();
document.addEventListener('submit', event => {
  event.preventDefault();
  event.stopImmediatePropagation();
}, true);
function freezeForms() {
  for (const el of document.querySelectorAll('[data-solar-form="newsletter"] input, [data-solar-form="newsletter"] button')) el.disabled = true;
  for (const form of document.forms) {
    if (form.method !== 'post' && !form.querySelector('input[type="email"], textarea')) continue;
    for (const control of form.elements) control.disabled = true;
  }
}
new MutationObserver(freezeForms).observe(document, { childList: true, subtree: true });
`);
write('robots.txt', 'User-agent: *\\nAllow: /\\n');
write('_headers', `/*
  X-Robots-Tag: noindex, nofollow
  Cache-Control: no-store
  Referrer-Policy: no-referrer
  Content-Security-Policy: default-src 'self'; connect-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; form-action 'none'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'
`);
