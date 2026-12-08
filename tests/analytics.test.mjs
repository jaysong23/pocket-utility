import test from 'node:test';
import assert from 'node:assert/strict';
import { trackToolView, trackToolUse, resetAnalyticsState } from '../src/analytics.mjs';

test('analytics pushes deduplicated tool_view and privacy-safe tool_use events to dataLayer', () => {
  const prevWin = globalThis.window;
  const prevDoc = globalThis.document;
  try {
    const dataLayer = [];
    globalThis.window = { dataLayer, location: { pathname: '/weeknumber/' } };
    globalThis.document = { querySelector: () => ({ content: '/' }) };
    resetAnalyticsState();

    const v1 = trackToolView('weeknumber', '날짜·시간', 'ko');
    assert.deepEqual(v1, {
      event: 'tool_view',
      tool_id: 'weeknumber',
      tool_category: 'date_time',
      language: 'ko',
      page_path: '/weeknumber/'
    });
    // Same route/lang/path is deduplicated
    assert.equal(trackToolView('weeknumber', '날짜·시간', 'ko'), null);
    assert.equal(dataLayer.length, 1);

    // Changing tool fires a new tool_view
    globalThis.window.location.pathname = '/en/pixel-converter/';
    const v2 = trackToolView('pixel-converter', '계산·변환', 'en');
    assert.equal(v2.tool_id, 'pixel-converter');
    assert.equal(v2.tool_category, 'calculators');
    assert.equal(v2.language, 'en');

    // tool_use strips disallowed/PII keys and keeps allowlisted metadata
    const u1 = trackToolUse('webp', 'convert', {
      output_format: 'avif',
      file_count: 3,
      filename: 'secret.jpg',
      rawText: 'private content',
      url: 'https://private.internal/token'
    });
    assert.deepEqual(u1, {
      event: 'tool_use',
      tool_id: 'webp',
      action: 'convert',
      language: 'en',
      output_format: 'avif',
      file_count: 3
    });
    assert.equal('filename' in u1, false);
    assert.equal('rawText' in u1, false);
    assert.equal('url' in u1, false);
    assert.equal(dataLayer.length, 3);
  } finally {
    if (prevWin === undefined) delete globalThis.window;
    else globalThis.window = prevWin;
    if (prevDoc === undefined) delete globalThis.document;
    else globalThis.document = prevDoc;
    resetAnalyticsState();
  }
});

test('analytics is a safe no-op without window (SSR)', () => {
  const prevWin = globalThis.window;
  try {
    delete globalThis.window;
    assert.equal(trackToolView('weeknumber', '날짜·시간', 'ko'), null);
    assert.equal(trackToolUse('weeknumber', 'search'), null);
  } finally {
    if (prevWin !== undefined) globalThis.window = prevWin;
  }
});
