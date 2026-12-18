#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const { parseArgs } = require('node:util');
const { version } = require('./package.json');

const FILENAME = 'index.html';
const BANNER = [
  "                __",
  "               / _)",
  "      _/\\/\\/\\_/ /",
  "    _|         /",
  "  _|  (  | (  |        T-REX APPROVES THIS TEMPLATE",
  " /__.-'|_|--|_|",
  "",
  '+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+',
  '|      G O O G L E   A M P   T E M P L A T E     |',
  '+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+',
  '| A lightweight starter template for AMP projects',
  '|',
  `| Version: Beta-Mary ${version}`,
  '|',
  '| Open-source & community supported',
  '| GitHub: https://github.com/tborges/google-amp-template',
  '|',
  '+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+'
].join('\n');


function logBanner() {
  console.log(`\n${BANNER}`);
}

async function main() {
  const { values } = parseArgs({
    options: {
      force: { type: 'boolean', default: false },
      canonical: { type: 'string' },
      'measurement-id': { type: 'string' }
    }
  });
  let html = await fs.promises.readFile(path.join(__dirname, FILENAME), 'utf8');
  if (values.canonical !== undefined) {
    const url = new URL(values.canonical);
    if (!['http:', 'https:'].includes(url.protocol)) {
      throw new Error('Use an absolute HTTP or HTTPS canonical URL.');
    }
    const href = url.href.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
    html = html.replace('rel="canonical" href="./index.html"', () => `rel="canonical" href="${href}"`);
  }
  const id = values['measurement-id'];
  if (id !== undefined) {
    if (!/^G-[A-Z0-9]+$/.test(id)) throw new Error('Expected a GA4 measurement ID such as G-ABC1234567.');
    const config = { vars: { gtag_id: id, config: { [id]: { groups: 'default' } } } };
    html = html.replace('  </head>', '    <script async custom-element="amp-analytics" src="https://cdn.ampproject.org/v0/amp-analytics-0.1.js"></script>\n  </head>');
    html = html.replace('  </body>', `    <amp-analytics type="gtag" data-credentials="include">
      <script type="application/json">${JSON.stringify(config)}</script>
    </amp-analytics>
  </body>`);
  }

  const directory = path.resolve('amp');
  const destination = path.join(directory, FILENAME);
  await fs.promises.mkdir(directory, { recursive: true });
  const staging = await fs.promises.mkdtemp(path.join(directory, '.amp-'));
  const stagedFile = path.join(staging, FILENAME);
  try {
    await fs.promises.writeFile(stagedFile, html);
    if (values.force) {
      await fs.promises.rename(stagedFile, destination);
    } else {
      await fs.promises.link(stagedFile, destination);
    }
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error(`${destination} already exists. Pass --force to replace it.`);
    throw error;
  } finally {
    await fs.promises.rm(staging, { recursive: true, force: true });
  }
  logBanner();
  console.log(`Created ${destination}`);
}

if (require.main === module) {
  main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
