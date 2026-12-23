import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseFeed, readParams, searchQuery } from '../src/lib/arxiv.js';
import { markdownToHtml } from '../src/lib/markdown.js';

const FEED = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title type="html">ArXiv Query: search_query=all:attention</title>
  <opensearch:totalResults xmlns:opensearch="http://a9.com/-/spec/opensearch/1.1/">1234</opensearch:totalResults>
  <entry>
    <id>http://arxiv.org/abs/1706.03762v7</id>
    <published>2017-06-12T17:57:34Z</published>
    <title>Attention Is All
  You Need</title>
    <summary>  Tokens &lt;a&gt; &amp; b. </summary>
    <author><name>Ashish Vaswani</name></author>
    <author><name>Noam Shazeer</name></author>
    <category term="cs.CL" scheme="http://arxiv.org/schemas/atom"/>
    <category term="cs.LG" scheme="http://arxiv.org/schemas/atom"/>
  </entry>
</feed>`;

test('reads papers from an arXiv feed', () => {
  const { total, papers } = parseFeed(FEED);
  assert.equal(total, 1234);
  assert.equal(papers.length, 1);
  assert.deepEqual(papers[0], {
    id: '1706.03762v7',
    title: 'Attention Is All You Need',
    summary: 'Tokens <a> & b.',
    published: '2017-06-12T17:57:34Z',
    authors: ['Ashish Vaswani', 'Noam Shazeer'],
    categories: ['cs.CL', 'cs.LG'],
    url: 'https://arxiv.org/abs/1706.03762v7',
    pdfUrl: 'https://arxiv.org/pdf/1706.03762v7',
  });
});

test('an empty feed gives no papers', () => {
  assert.deepEqual(parseFeed('<feed></feed>'), { total: 0, papers: [] });
});

test('search settings are checked and limited', () => {
  assert.equal(readParams({ q: '  ' }), null);
  assert.equal(readParams({ q: 'x'.repeat(201) }), null);
  assert.deepEqual(
    readParams({ q: 'rl', max: '999', start: '-5', sort: 'x' }),
    {
      query: 'rl',
      max: 50,
      start: 0,
      sort: 'relevance',
    }
  );
});

test('a search asks for every word, and leaves arXiv syntax alone', () => {
  assert.equal(
    searchQuery('attention is all you need?'),
    'all:attention AND all:all AND all:you AND all:need'
  );
  assert.equal(
    searchQuery('"sensor faults" for robots'),
    'all:"sensor faults" AND all:robots'
  );
  assert.equal(
    searchQuery('in-context learning'),
    'all:"in-context" AND all:learning'
  );
  assert.equal(searchQuery('au:hinton'), 'au:hinton');
  assert.equal(searchQuery('the'), 'all:the');
});

test('HTML in an answer is shown as text, never run', () => {
  const html = markdownToHtml('Hi <img src=x onerror="alert(1)"> **there**');
  assert.ok(!html.includes('<img'));
  assert.ok(html.includes('<strong>there</strong>'));
});

test('lists, headings and code keep their shape', () => {
  assert.equal(
    markdownToHtml('## Title\n- a\n- b\n1. c\n\n```\nx *y*\n```'),
    '<h2>Title</h2><ul><li>a</li><li>b</li></ul><ol><li>c</li></ol><pre><code>x *y*</code></pre>'
  );
});
