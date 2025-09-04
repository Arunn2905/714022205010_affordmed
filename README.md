# URL Shortener (React + Vite + Material UI)

**How to run**

```bash
npm install
npm run dev  # runs at http://localhost:3000
```

**What it does**

- Shorten up to **5 URLs** at once.
- Optional **validity in minutes** (defaults to 30).
- Optional **custom shortcode** (alphanumeric, `_` or `-`, 4–16 chars). Uniqueness enforced.
- **Client-side routing & redirect**: visiting `http://localhost:3000/<code>` will redirect to the long URL and record analytics.
- **Statistics page** lists:
  - Short URL, created & expiry datetime
  - **Total clicks**
  - **Click details**: timestamp, source (referrer), coarse location (via Geolocation API if permitted), user agent.
- **Mandatory Logging Integration**: All app operations (create, save, load, redirect, clicks) use a custom `logger` middleware (no direct `console.log`). Logs are persisted to `sessionStorage` under `APP_LOGS`.

**Code Structure**

```
src/
  App.jsx
  main.jsx
  theme.js
  components.CopyField.jsx
  components.ClickTable.jsx
  components.ResultCard.jsx
  components.UrlInputRow.jsx
  pages.RedirectPage.jsx
  pages.ShortenerPage.jsx
  pages.StatsPage.jsx
  services.logger.js
  services.storage.js
  services.shortenerService.js
  utils.validation.js
```

This is a pure frontend app using `localStorage` for persistence.