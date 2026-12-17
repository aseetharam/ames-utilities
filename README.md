# Ames utility bills (PWA)

A phone-first dashboard for electricity, water, sewer, storm water and recycling
bills. Static site (no build step) plus a Google Apps Script backend that stores one
row per bill in a private Google Sheet.

```
index.html              the whole app (charts, bill entry, import/export)
manifest.webmanifest    install metadata
sw.js                   offline cache for the app's own files
icons/                  home-screen icons
apps-script/Code.gs     Google Sheet backend (deploy as a web app)
```

## 1. Sheet and script

Use a personal Google account. A Workspace account may block "Anyone" web apps.

1. Create a new Google Sheet. Leave sharing as Restricted.
2. Extensions > Apps Script. Replace the editor contents with `apps-script/Code.gs`.
3. Select the `setup` function and click Run. Approve the permission prompt.
   This creates the `Bills` and `History` tabs with their header rows.
4. Open the execution log and copy the value after `TOKEN:`.
5. Deploy > New deployment > type Web app.
   - Execute as: Me
   - Who has access: Anyone
6. Copy the web app URL (it ends in `/exec`).

After editing `Code.gs` later, use Deploy > Manage deployments > Edit > New version,
so the URL stays the same.

## 2. Host on GitHub Pages

1. Create a repository and push `index.html`, `manifest.webmanifest`, `sw.js` and
   `icons/`. Including `apps-script/` is optional; it holds no secret.
2. Settings > Pages > Deploy from a branch > `main` / root.
3. Open `https://<user>.github.io/<repo>/` on the phone.
4. Add to Home Screen (Chrome: Install app; Safari: Share > Add to Home Screen).

## 3. Connect and load the history

1. In the app: Bills > Connection. Paste the web app URL and token, then
   "Save and test connection". It should report "Connected."
2. Load the existing bills, either way:
   - Bills > Import bills: choose `ames_utility_bills.tsv`, Check rows, Import.
   - Or paste the TSV into the `Bills` tab of the sheet (header in row 1) and reopen the app.
3. Load the long-term table (Year, Month, Electric, Water, Yard Water, Gas (TH),
   Electric+Water, Gas, Internet, Total) the same way: paste it into Bills > Import
   bills, or straight into the `History` tab.

## Monthly use

1. On the city utility site: Billing History > open the Billing Statement > save the
   page as text, or select all and copy.
2. In the app: Bills > Add a bill from the city website. Choose the file or paste,
   then Read statement.
3. The form fills in and reports whether the line items add up to the bill amount.
   Save.

4. Bills > Monthly history, gas and internet: pick the bill month and enter gas
   therms, the gas bill and internet. The city figures for that month come from the
   saved statement, so those fields can stay blank.

Several statement files can be selected at once. A bill whose date is already on
file is replaced, not duplicated.

## How data moves

- The sheet is the source of truth. Its columns are the same 41 columns as the
  original spreadsheet, so it stays readable and editable by hand. Derived columns
  (kWh/day, all-in $/kWh, sum of line items, check) are rewritten on every save.
- The `History` tab holds one row per bill month, keyed on Year + Month. It feeds
  the Long term tab. Where a month also has a detailed bill, the bill's kWh, water
  and amount are used and the History values for those three are ignored.
- The app keeps a copy of all bills on the device, so charts open instantly and
  work offline.
- A change made offline is queued on the device and sent when the connection
  returns. The header shows "N waiting to sync" until then.
- Rows are matched on Bill Date. Edits made directly in the sheet appear in the app
  the next time it opens or returns to the foreground.

## Updating the app

Edit `index.html`, then bump `VERSION` in `sw.js` (for example `utility-v2`) and
push. Phones pick up the new copy on the second launch after the push.

## Security notes

- Anyone can load the site, which is an empty app. Reading or writing bills
  requires the token.
- The token is a password for this sheet's `Bills` tab. It is stored in the
  browser's local storage on each device, never in the repository. If a device is
  lost, run `resetToken` in the script editor and enter the new token on the others.
- A saved statement file contains the utility account number and session links.
  The app reads only the bill figures, but do not commit those files to the repo.
- On iOS, a Home Screen app has its own storage, so enter the connection settings
  after installing.

## Conventions used in the charts

- Each bill is assigned to the month containing the midpoint of its electric read
  period (the Dec 17 bill is "Nov" service).
- Long-term charts use usage per bill, not per day, because months before the
  detailed bills have no read dates.
- Water usage is labelled cubic feet. Change `WU` near the top of the script in
  `index.html` if the unit is different.
