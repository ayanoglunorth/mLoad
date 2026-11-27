const test = require('node:test');
const assert = require('node:assert');
const { isSupportedUrl, isValidFormatId } = require('../lib/url');

test('accepts supported hosts and their subdomains', () => {
  assert.ok(isSupportedUrl('https://www.youtube.com/watch?v=abc'));
  assert.ok(isSupportedUrl('https://youtu.be/abc'));
  assert.ok(isSupportedUrl('https://vimeo.com/123'));
});

test('rejects look-alike hosts, other schemes and internal targets', () => {
  assert.equal(isSupportedUrl('https://youtube.com.evil.test/x'), false);
  assert.equal(isSupportedUrl('https://evilyoutube.com/x'), false);
  assert.equal(isSupportedUrl('https://evil.test/?u=youtube.com'), false);
  assert.equal(isSupportedUrl('file:///etc/passwd'), false);
  assert.equal(isSupportedUrl('http://127.0.0.1:3001/api/health'), false);
  assert.equal(isSupportedUrl('not a url'), false);
});

test('format ids are limited to plain identifiers', () => {
  assert.ok(isValidFormatId('137+140'));
  assert.ok(isValidFormatId('hls-1080p'));
  assert.equal(isValidFormatId('--exec rm'), false);
  assert.equal(isValidFormatId(['a']), false);
});
