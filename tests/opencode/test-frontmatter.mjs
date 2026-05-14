import assert from 'assert';
import { extractAndStripFrontmatter } from '../../.opencode/plugins/superpowers.js';

const runTests = () => {
  console.log('Running frontmatter extraction tests...');

  // Test 1: Valid frontmatter
  {
    const content = '---\ntitle: Hello\nauthor: Jules\n---\nBody content';
    const { frontmatter, content: body } = extractAndStripFrontmatter(content);
    assert.deepStrictEqual(frontmatter, { title: 'Hello', author: 'Jules' });
    assert.strictEqual(body, 'Body content');
    console.log('  [PASS] Valid frontmatter');
  }

  // Test 2: Missing frontmatter
  {
    const content = 'Just content without frontmatter';
    const { frontmatter, content: body } = extractAndStripFrontmatter(content);
    assert.deepStrictEqual(frontmatter, {});
    assert.strictEqual(body, content);
    console.log('  [PASS] Missing frontmatter');
  }

  // Test 3: Quoted values
  {
    const content = '---\ntitle: "Double Quoted"\nauthor: \'Single Quoted\'\n---\nBody';
    const { frontmatter, content: body } = extractAndStripFrontmatter(content);
    assert.deepStrictEqual(frontmatter, { title: 'Double Quoted', author: 'Single Quoted' });
    assert.strictEqual(body, 'Body');
    console.log('  [PASS] Quoted values');
  }

  // Test 4: Malformed frontmatter (missing closing dashes)
  {
    const content = '---\ntitle: Hello\nBody without closing dashes';
    const { frontmatter, content: body } = extractAndStripFrontmatter(content);
    assert.deepStrictEqual(frontmatter, {});
    assert.strictEqual(body, content);
    console.log('  [PASS] Malformed frontmatter (missing closing)');
  }

  // Test 5: Empty values and lines without colons
  {
    const content = '---\nkey1: \nkey2: value\nno-colon-line\n---\nBody';
    const { frontmatter, content: body } = extractAndStripFrontmatter(content);
    // key1 is empty string, key2 is 'value', no-colon-line is ignored
    assert.deepStrictEqual(frontmatter, { key1: '', key2: 'value' });
    assert.strictEqual(body, 'Body');
    console.log('  [PASS] Empty values and lines without colons');
  }

  // Test 6: Content containing dashes
  {
    const content = '---\ntitle: Dashes\n---\nBody with ---\nmore dashes\n---';
    const { frontmatter, content: body } = extractAndStripFrontmatter(content);
    assert.deepStrictEqual(frontmatter, { title: 'Dashes' });
    assert.strictEqual(body, 'Body with ---\nmore dashes\n---');
    console.log('  [PASS] Content containing dashes');
  }

  // Test 7: Multiple colons in a line
  {
    const content = '---\nkey: value:with:colons\n---\nBody';
    const { frontmatter, content: body } = extractAndStripFrontmatter(content);
    assert.deepStrictEqual(frontmatter, { key: 'value:with:colons' });
    assert.strictEqual(body, 'Body');
    console.log('  [PASS] Multiple colons in a line');
  }

  console.log('All frontmatter tests passed!');
};

try {
  runTests();
} catch (error) {
  console.error('Test failed!');
  console.error(error);
  process.exit(1);
}
