const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

test('packed CLI generates and protects a consumer page', t => {
  const root = path.resolve(__dirname, '..');
  const consumer = fs.mkdtempSync(path.join(os.tmpdir(), 'amp-consumer-'));
  t.after(() => fs.rmSync(consumer, { recursive: true, force: true }));
  function run(cmd, args, cwd = consumer) {
    const log = path.join(consumer, 'command.log');
    const fd = fs.openSync(log, 'w');
    try {
      execFileSync(cmd, args, { cwd, stdio: ['ignore', fd, fd] });
    } catch (error) {
      throw new Error(fs.readFileSync(log, 'utf8') || error.message, { cause: error });
    } finally {
      fs.closeSync(fd);
    }
    return fs.readFileSync(log, 'utf8');
  }
  const [{ filename }] = JSON.parse(run('npm', ['pack', '--json', '--pack-destination', consumer], root));
  fs.writeFileSync(path.join(consumer, 'package.json'), '{"name":"consumer","private":true}');
  run('npm', ['install', '--offline', '--no-audit', '--no-fund', './' + filename]);
  const generate = (...args) => run('npm', ['exec', '--offline', '--', 'google-amp-template', ...args]);
  const file = path.join(consumer, 'amp', 'index.html');
  generate();
  const html = fs.readFileSync(file, 'utf8');
  assert.equal(html, fs.readFileSync(path.join(root, 'amp/index.html'), 'utf8'));
  assert.match(html, /<link rel="canonical" href="\.\/index\.html">/);
  assert.doesNotMatch(html, /amp-analytics|aggregateRating|"@type":\s*"Product"/);
  const links = [...html.matchAll(/href="#([^"]+)"/g)];
  assert.equal(links.length, 4);
  for (const [, id] of links) assert.ok(html.includes(`id="${id}"`));

  fs.writeFileSync(file, 'consumer edits');
  assert.throws(() => generate(), /already exists/);
  assert.throws(() => generate('--force', '--measurement-id', 'invalid'), /GA4/);
  assert.equal(fs.readFileSync(file, 'utf8'), 'consumer edits');

  generate('--force', '--canonical', 'https://example.org/?a=1&b=2', '--measurement-id', 'G-TEST123456');
  const configured = fs.readFileSync(file, 'utf8');
  assert.match(configured, /href="https:\/\/example\.org\/\?a=1&amp;b=2"/);
  assert.match(configured, /custom-element="amp-analytics"/);
  const [, json] = configured.match(/<script type="application\/json">(.*?)<\/script>/);
  assert.equal(JSON.parse(json).vars.gtag_id, 'G-TEST123456');
});
