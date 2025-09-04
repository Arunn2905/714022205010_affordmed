import { logger } from './services.logger';

const URLS_KEY = 'URLS_DB_V1';
const CLICKS_KEY = 'CLICKS_DB_V1';

export function loadUrls() {
  try {
    const data = JSON.parse(localStorage.getItem(URLS_KEY) || '[]');
    logger.info('loadUrls', { count: data.length });
    return data;
  } catch (e) {
    logger.error('loadUrls_failed', { error: String(e) });
    return [];
  }
}

export function saveUrls(urls) {
  try {
    localStorage.setItem(URLS_KEY, JSON.stringify(urls));
    logger.info('saveUrls', { count: urls.length });
  } catch (e) {
    logger.error('saveUrls_failed', { error: String(e) });
  }
}

export function loadClicks() {
  try {
    const data = JSON.parse(localStorage.getItem(CLICKS_KEY) || '{}');
    logger.info('loadClicks', { keys: Object.keys(data).length });
    return data;
  } catch (e) {
    logger.error('loadClicks_failed', { error: String(e) });
    return {};
  }
}

export function saveClicks(clicks) {
  try {
    localStorage.setItem(CLICKS_KEY, JSON.stringify(clicks));
    logger.info('saveClicks', { keys: Object.keys(clicks).length });
  } catch (e) {
    logger.error('saveClicks_failed', { error: String(e) });
  }
}