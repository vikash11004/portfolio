import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

// Read script.js and admin.js
const scriptJs = await readFile(path.join(root, 'script.js'), 'utf8');
const adminJs = await readFile(path.join(root, 'admin.js'), 'utf8');

// Helper to extract function by name
function extractFunction(source, funcName) {
  const start = source.indexOf(`function ${funcName}(`);
  assert.ok(start !== -1, `Could not find function ${funcName}`);
  let depth = 0;
  let inFunc = false;
  let end = -1;
  for (let i = start; i < source.length; i++) {
    if (source[i] === '{') {
      depth++;
      inFunc = true;
    } else if (source[i] === '}') {
      depth--;
      if (inFunc && depth === 0) {
        end = i + 1;
        break;
      }
    }
  }
  assert.ok(end !== -1, `Could not extract full body for ${funcName}`);
  return source.slice(start, end);
}

// Sandbox to test formatChatMarkdown
const chatParserCode = extractFunction(scriptJs, 'formatChatMarkdown');
const formatChatMarkdown = new Function(`${chatParserCode}; return formatChatMarkdown;`)();

// Sandbox to test formatGvenMarkdown
const adminParserCode = extractFunction(adminJs, 'formatGvenMarkdown');
const formatGvenMarkdown = new Function(`
  function escapeHtml(value) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(value || '').replace(/[&<>"']/g, c => map[c]);
  }
  ${adminParserCode};
  return formatGvenMarkdown;
`)();

// 1. Test Headings (no more raw hashtags)
const headingSamples = [
  '### Technical Skills',
  '###Technical Skills',
  '## Experience Overview',
  '#### Minor Heading'
];

for (const sample of headingSamples) {
  const chatOut = formatChatMarkdown(sample);
  const adminOut = formatGvenMarkdown(sample);

  assert.doesNotMatch(chatOut, /###/, `chatOut should not contain raw ### for: ${sample}`);
  assert.match(chatOut, /<h[345] class="ai-chat-heading/);
  assert.doesNotMatch(adminOut, /###/, `adminOut should not contain raw ### for: ${sample}`);
  assert.match(adminOut, /<h[345] class="ai-chat-heading/);
}

// 2. Test Markdown Tables
const tableMarkdown = `
Here is the project matrix:

| Project | Role | Year |
| :--- | :---: | ---: |
| FinPath | Lead Engineer | 2024 |
| Xpenso | Full Stack Developer | 2023 |

Let me know if you would like more details!
`;

const chatTableOut = formatChatMarkdown(tableMarkdown);
const adminTableOut = formatGvenMarkdown(tableMarkdown);

for (const out of [chatTableOut, adminTableOut]) {
  assert.match(out, /<div class="ai-chat-table-wrapper"><table class="ai-chat-table">/);
  assert.match(out, /<th style="text-align: left;">Project<\/th>/);
  assert.match(out, /<th style="text-align: center;">Role<\/th>/);
  assert.match(out, /<th style="text-align: right;">Year<\/th>/);
  assert.match(out, /<td style="text-align: left;">FinPath<\/td>/);
  assert.match(out, /<td style="text-align: center;">Lead Engineer<\/td>/);
  assert.match(out, /<td style="text-align: right;">2024<\/td>/);
  assert.doesNotMatch(out, /\|---/);
  assert.match(out, /<p>Here is the project matrix:<\/p>/);
  assert.match(out, /<p>Let me know if you would like more details!<\/p>/);
}

// 3. Test Lists, Code & Quotes
const richMarkdown = `
### Summary
1. Built with **React** & Node.js
2. Certified in \`ServiceNow CAD\`
- First bullet item
- Second bullet item with [Resume Link](https://example.com/resume.pdf)

\`\`\`javascript
const gven = "ready";
\`\`\`

> GVEN is always live.
`;

const chatRichOut = formatChatMarkdown(richMarkdown);
assert.match(chatRichOut, /<h4 class="ai-chat-heading ai-chat-heading--h4">Summary<\/h4>/);
assert.match(chatRichOut, /<ol class="ai-chat-list ai-chat-list--ordered">/);
assert.match(chatRichOut, /<ul class="ai-chat-list">/);
assert.match(chatRichOut, /<code class="ai-chat-inline-code">ServiceNow CAD<\/code>/);
assert.match(chatRichOut, /<pre class="ai-chat-code-block"><code>const gven = &quot;ready&quot;;<\/code><\/pre>|<pre class="ai-chat-code-block"><code>const gven = "ready";<\/code><\/pre>/);
assert.match(chatRichOut, /<blockquote class="ai-chat-blockquote">GVEN is always live\.<\/blockquote>/);
assert.match(chatRichOut, /download="Vikash-Thyadi-Resume\.pdf"/);

// 4. Verify System Prompts in script.js include chat formatting guidelines
assert.match(scriptJs, /Formatting & Style Rules for Chat:/);
assert.match(scriptJs, /When presenting tabular comparisons/);
assert.match(scriptJs, /For section headings, use ### Heading or bold text/);

console.log('✓ All GVEN markdown parser tests passed successfully (headings, tables, lists, code, quotes)!');
