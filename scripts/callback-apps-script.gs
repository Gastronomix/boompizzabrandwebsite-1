/*
 * Google Apps Script behind the "Request a Callback" form in the Franchise
 * modal (CALLBACK_WEB_APP_URL in src/components/FranchiseModal.tsx).
 *
 * This file is a copy for reference; the live code runs in Apps Script. After
 * changing it there, publish with Deploy → Manage deployments → edit → New
 * version, so the web app URL stays the same.
 *
 * Each request is appended to the tab below as:
 *   A: Name | B: Phone Number | C: City | D: Message | E: Timestamp
 */

const SHEET_ID = '1hubVu0pPrmdk3f00_6vaCaVdiAKk59baAIiNZbtURqM';
const TAB_GID = 1898197581; // the "gid" in the Sheet link: the tab requests are written to

function getTargetSheet() {
  const sheet = SpreadsheetApp.openById(SHEET_ID)
    .getSheets()
    .find(s => s.getSheetId() === TAB_GID);
  if (!sheet) throw new Error('Callback tab not found (gid ' + TAB_GID + ')');
  return sheet;
}

function doPost(e) {
  try {
    const sheet = getTargetSheet();
    const data = (e && e.parameter) || {};

    const name = (data.name || '').toString().trim();
    const phone = (data.phone || '').toString().trim();
    const city = (data.city || '').toString().trim();
    const message = (data.message || '').toString().trim();

    // Basic server-side validation
    if (!name || !phone || !city) {
      return ContentService
        .createTextOutput(JSON.stringify({
          success: false,
          error: 'Missing required fields: name, phone, city'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    sheet.appendRow([
      name,                    // A: Name
      phone,                   // B: Phone Number
      city,                    // C: City
      message,                 // D: Message (optional)
      new Date().toISOString() // E: Timestamp
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: err.message || 'Unknown error'
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Open the web app URL in a browser to check it is live and can reach the tab.
function doGet() {
  try {
    const sheet = getTargetSheet();
    return ContentService
      .createTextOutput('Callback API is live. Writing to tab: ' + sheet.getName())
      .setMimeType(ContentService.MimeType.TEXT);
  } catch (err) {
    return ContentService
      .createTextOutput('Callback API error: ' + err.message)
      .setMimeType(ContentService.MimeType.TEXT);
  }
}
