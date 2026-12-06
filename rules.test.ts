import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countUnlockedRaw,
  evaluateAiRebuttal,
  getSiteUrlHash,
  parseDoseTrigger,
  resolveSiteFromLocation,
  resolveSiteFromPathOrUrl,
  resolveVaultExecution,
  verifyBackdoorKey,
  verifyBlogLock,
  verifyContradiction,
  verifyTerminalLogin,
} from './rules';

test('URL path and domain resolution maps each separate page accurately', () => {
  assert.equal(resolveSiteFromPathOrUrl('/'), 'search');
  assert.equal(resolveSiteFromPathOrUrl('/search'), 'search');
  assert.equal(resolveSiteFromPathOrUrl('/hoshiakari'), 'pharma');
  assert.equal(resolveSiteFromPathOrUrl('https://hoshiakari-pharma.jp/'), 'pharma');
  assert.equal(resolveSiteFromPathOrUrl('/cmsi'), 'cmsi');
  assert.equal(resolveSiteFromPathOrUrl('https://cmsi-gov-check.org/approved/apc1845'), 'cmsi');
  assert.equal(resolveSiteFromPathOrUrl('/akarin-blog'), 'akarin');
  assert.equal(resolveSiteFromPathOrUrl('/yodaka-bbs'), 'yodaka');
  assert.equal(resolveSiteFromPathOrUrl('/phosphor-girl'), 'phosphor');
  assert.equal(resolveSiteFromPathOrUrl('https://phosphor-girl.me/matches'), 'phosphor');
  assert.equal(resolveSiteFromPathOrUrl('/monitor/MP-04'), 'monitor');
  assert.equal(resolveSiteFromPathOrUrl('/eternal-tale/vault'), 'vault');
  assert.equal(resolveSiteFromPathOrUrl('https://unrelated.example.org'), null);

  assert.equal(getSiteUrlHash('pharma'), '#/hoshiakari');
  assert.equal(resolveSiteFromLocation('#/monitor/MP-04', '/my-repo/'), 'monitor');
  assert.equal(resolveSiteFromLocation('', '/my-repo/'), null);
  assert.equal(resolveSiteFromLocation('', '/phosphor-girl'), 'phosphor');
});

test('Act 1 blog lock and Act 2 terminal login validate exact credentials', () => {
  assert.equal(verifyBlogLock('123104'), true);
  assert.equal(verifyBlogLock('123103'), false);

  assert.equal(verifyTerminalLogin('MP-04', 'PHOSPHOR'), true);
  assert.equal(verifyTerminalLogin('MP-03', 'PHOSPHOR'), false);
});

test('Act 2 dose triggers and reality contradiction checks unlock raw data parts', () => {
  assert.equal(parseDoseTrigger('1845-stove-04'), '1845-STOVE-04');
  assert.equal(parseDoseTrigger('INVALID'), null);

  assert.equal(verifyContradiction('1845-STOVE-04', '4.2'), true);
  assert.equal(verifyContradiction('ROAST-B2-774', '遺体冷却搬出口'), true);
  assert.equal(verifyContradiction('TREE-STAR-019', '1012'), true);
});

test('Act 2 Dose-04 AI Grandma 3-phase rebuttal breaks AI and reveals Act 3 backdoor', () => {
  const p0 = evaluateAiRebuttal(0, '本来は緩和ケア薬');
  assert.equal(p0.matched, true);
  const p1 = evaluateAiRebuttal(p0.nextPhase, '思い出すため');
  assert.equal(p1.matched, true);
  const p2 = evaluateAiRebuttal(p1.nextPhase, '会社に殺された');
  assert.equal(p2.broken, true);
  assert.equal(verifyBackdoorKey('1231_DAWN_ENDLESS'), true);
});

test('Act 3 Vault execution resolves True End and Bad End B accurately', () => {
  const fullRaw = { raw1: true, raw2: true, raw3: true, raw4: true };
  assert.equal(countUnlockedRaw(fullRaw), 4);

  assert.equal(
    resolveVaultExecution(fullRaw, true, 'CMSI', 'CURTAIN-CALL-1845').ending,
    'BAD_B',
  );
  assert.equal(
    resolveVaultExecution(fullRaw, true, 'MEDIA', 'CURTAIN-CALL-1845').ending,
    'TRUE',
  );
});
