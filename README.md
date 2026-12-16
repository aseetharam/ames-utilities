# Home Utilities Analytics PWA

A zero-build Progressive Web App designed for GitHub Pages that reads and updates a private Google Sheet through a token-protected Google Apps Script Web App (`/exec`).

## Architecture & Privacy
- **No private data in GitHub**: Your `/exec` URL, secret token, and cached utility history are stored exclusively in browser `localStorage`. The repository contains only static code and a small synthetic demo dataset.
- **CORS-safe token transport**: All read and write calls use `POST` with `Content-Type: text/plain;charset=utf-8` and pass the secret token inside the JSON body rather than URL query parameters, avoiding both CORS preflight failures and query-string log exposure.
- **Sheet layout preservation**: `apps-script/Code.gs` skips blank separator rows and repeated yearly headers when reading, updates existing `(Year, Month)` rows in place while preserving column J formulas, and automatically appends a formatted 12-month block when you enter a new year.

## 1. Set Up Google Apps Script
1. Open your private Google Sheet and go to **Extensions > Apps Script**.
2. Replace the default code with the contents of `apps-script/Code.gs`.
3. Open **Project Settings > Script Properties** and add two properties:
   - `API_TOKEN`: A long random string (for example, output of `openssl rand -hex 24`).
   - `SHEET_NAME`: The exact tab name containing your utilities data (if omitted, the first tab is used).
4. Click **Deploy > New deployment > Web app**:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
5. Authorize the script and copy the resulting `https://script.google.com/macros/s/.../exec` URL.

## 2. Host on GitHub Pages
1. Push the contents of this folder to a GitHub repository.
2. In GitHub, open **Settings > Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
3. Open your GitHub Pages URL in Chrome, Edge, or Safari, click **Settings** in the app header, paste your `/exec` URL and `API_TOKEN`, and click **Save & Sync**.
4. Install the PWA to your phone or desktop via the browser's **Install App** / **Add to Home Screen** prompt.
