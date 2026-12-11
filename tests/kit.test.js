import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const kit = path.join(root, 'kit');

function read(p) {
  return fs.readFileSync(p, 'utf8');
}

const pages = [
  'loan-log.html',
  'repayment-plan-comparison.html',
  'forgiveness-form-tracker.html',
  'payment-calendar.html',
];

describe('kit files exist', () => {
  test('all four HTML pages exist', () => {
    for (const page of pages) {
      assert.ok(fs.existsSync(path.join(kit, page)), `missing ${page}`);
    }
  });

  test('shared stylesheet exists', () => {
    assert.ok(fs.existsSync(path.join(kit, 'styles.css')));
  });

  test('markdown guides exist', () => {
    const guides = fs.readdirSync(kit).filter((f) => f.endsWith('.md'));
    assert.ok(guides.length >= 3, `expected 3+ markdown guides, found ${guides.length}`);
  });

  test('README, LICENSE, and package.json exist', () => {
    assert.ok(fs.existsSync(path.join(root, 'README.md')));
    assert.ok(fs.existsSync(path.join(root, 'LICENSE')));
    assert.ok(fs.existsSync(path.join(root, 'package.json')));
  });
});

describe('HTML pages', () => {
  test('each page has title, credit, education disclaimer, and form inputs', () => {
    for (const page of pages) {
      const html = read(path.join(kit, page));
      assert.ok(/<title>[\s\S]*<\/title>/.test(html), `${page}: missing <title>`);
      assert.ok(/Asdale Dynamics, LLC/.test(html), `${page}: missing credit`);
      assert.ok(/education only.*not financial advice/i.test(html), `${page}: missing disclaimer`);
      assert.ok(/<form/.test(html), `${page}: missing form`);
      assert.ok(/<input/.test(html), `${page}: missing inputs`);
      assert.ok(/href="styles.css"/.test(html), `${page}: missing stylesheet link`);
    }
  });

  test('each page is a complete HTML document', () => {
    for (const page of pages) {
      const html = read(path.join(kit, page));
      assert.ok(/<!DOCTYPE html>/i.test(html), `${page}: missing doctype`);
      assert.ok(/<\/html>/i.test(html), `${page}: missing closing html tag`);
    }
  });
});

describe('Markdown guides', () => {
  test('3+ docs with 3000+ words combined', () => {
    const guides = fs.readdirSync(kit).filter((f) => f.endsWith('.md'));
    let words = 0;
    for (const g of guides) {
      const text = read(path.join(kit, g));
      words += text.split(/\s+/).filter((t) => t.length > 0).length;
    }
    assert.ok(words >= 3000, `expected 3000+ guide words, found ${words}`);
  });

  test('local links resolve to existing files', () => {
    const guides = fs.readdirSync(kit).filter((f) => f.endsWith('.md'));
    const linkRe = /\[([^\]]*)\]\(([^)"]+)\)/g;
    for (const g of guides) {
      const text = read(path.join(kit, g));
      let match;
      while ((match = linkRe.exec(text)) !== null) {
        const target = match[2];
        if (target.startsWith('http')) continue; // external links are fine
        const resolved = path.join(kit, target);
        assert.ok(fs.existsSync(resolved), `${g}: broken local link ${target}`);
      }
    }
  });
});
