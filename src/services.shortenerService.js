import { v4 as uuidv4 } from 'uuid';
import { logger } from './services.logger';
import { loadUrls, saveUrls, loadClicks, saveClicks } from './services.storage';
import { isValidUrl, isValidMinutes, isValidShortcode } from './utils.validation';

function generateCode(existing) {
  let code;
  const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const maxRetries = 1000;
  let retries = 0;

  do {
    code = Array.from({ length: 7 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('');
    retries++;
  } while (existing.has(code) && retries < maxRetries);

  if (retries === maxRetries) {
    throw new Error('Failed to generate a unique code after maximum retries.');
  }

  return code;
}

export async function getAll() {
  return await loadUrls();
}

export async function createShortUrls(requests) {
  const urls = await loadUrls();
  const existingCodes = new Set(urls.map(u => u.code));
  const results = [];

  for (const req of requests) {
    const { longUrl, minutes, preferred } = req;

    if (!isValidUrl(longUrl)) {
      results.push({ ok: false, error: 'Invalid URL', input: req });
      continue;
    }
    if (!isValidMinutes(minutes)) {
      results.push({ ok: false, error: 'Validity must be a positive integer (minutes)', input: req });
      continue;
    }
    if (!isValidShortcode(preferred)) {
      results.push({ ok: false, error: 'Shortcode must be 4-16 chars alphanumeric/_/-', input: req });
      continue;
    }

    let code = preferred && preferred.length ? preferred : generateCode(existingCodes);
    if (existingCodes.has(code)) {
      results.push({ ok: false, error: 'Shortcode already taken', input: req });
      continue;
    }

    const now = Date.now();
    const validMinutes = minutes && String(minutes).trim() !== '' ? parseInt(minutes, 10) : 30;
    const record = {
      id: uuidv4(),
      code,
      longUrl,
      createdAt: now,
      expiresAt: now + validMinutes * 60 * 1000,
      totalClicks: 0,
    };

    urls.push(record);
    existingCodes.add(code);
    logger.info('short_url_created', { code, longUrl, minutes: validMinutes });
    results.push({ ok: true, data: record });
  }

  await saveUrls(urls);
  return results;
}

export async function findByCode(code) {
  const urls = await loadUrls();
  return urls.find(u => u.code === code) || null;
}

export async function recordClick(code, meta) {
  const urls = await loadUrls();
  const item = urls.find(u => u.code === code);
  if (!item) return;

  item.totalClicks += 1;
  await saveUrls(urls);

  const clicks = await loadClicks();
  clicks[code] = clicks[code] || [];
  clicks[code].push({
    ts: Date.now(),
    ...meta,
  });
  await saveClicks(clicks);
  logger.info('click_recorded', { code });
}

export async function getClicks(code) {
  const clicks = await loadClicks();
  return clicks[code] || [];
}