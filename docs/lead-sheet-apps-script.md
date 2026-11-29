# Lead sheet: copy every contact form enquiry to Google Sheets

The site emails every enquiry, as before. When `LEAD_SHEET_WEBHOOK_URL` is set in Vercel,
it also adds a row to the **Stellix Soft leads** sheet (columns: Date, Name, Company,
Work email, Source, How they found us, What they need, Budget range, Status, Next step,
Next step date, Notes). Spam is dropped before this step; vendor pitches arrive with
status "not a fit".

## One-time setup (owner, about 3 minutes)

1. Open the sheet, then **Extensions → Apps Script**.
2. Replace the code with the script below. Change `CHANGE_ME` to a long random string.
3. **Deploy → New deployment → Web app.** Execute as: *Me*. Who has access: *Anyone*.
   Approve the permission prompt (it only asks for this spreadsheet).
4. Copy the web app URL. In Vercel → stellix-soft-website → Settings → Environment Variables
   (Production), add `LEAD_SHEET_WEBHOOK_URL` = that URL and `LEAD_SHEET_SECRET` = the same
   random string. Redeploy.
5. Send one test from /contact and check that a row appears.

```js
const SECRET = "CHANGE_ME";

function doPost(e) {
  const body = JSON.parse(e.postData.contents || "{}");
  if (body.secret !== SECRET || !Array.isArray(body.row)) {
    return ContentService.createTextOutput("forbidden");
  }
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow(body.row.slice(0, 12));
  return ContentService.createTextOutput("ok");
}
```
