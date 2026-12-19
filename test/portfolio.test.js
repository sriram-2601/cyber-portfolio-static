const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('protfolio HTML has no template placeholders and links valid stylesheet', () => {
  const root = path.resolve(__dirname, '..');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

  assert.ok(!html.includes('[Your '), 'Placeholder text still exists');
  assert.ok(!html.includes('href="#"'), 'Dead # link still exists');
  assert.ok(html.includes('href="styles.css"'));
  assert.ok(fs.existsSync(path.join(root, 'styles.css')));
});
