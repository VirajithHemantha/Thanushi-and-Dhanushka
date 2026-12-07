/**
 * Tharushi & Dhanushka — RSVP + Wishes → Google Sheets
 *
 * Creates the "RSVP" and "Wishes" sheets (with headers) automatically the first
 * time they are needed. Wishes are only stored; nothing is ever read back out.
 *
 * Deploy: Extensions → Apps Script → paste this file → Deploy → New deployment
 *   → type "Web app", Execute as "Me", Who has access "Anyone" → copy the /exec URL
 *   into the site's GOOGLE_SCRIPT_URL environment variable.
 */

const SPREADSHEET_ID = "18VRiCkpKWaOyiGHdJyQtS1Ez-V15-t6-XbMV4jC3vuQ";
const TIME_ZONE = "Asia/Colombo";

const SHEETS = {
  rsvp: {
    name: "RSVP",
    headers: ["Timestamp", "Name", "Attending", "Number of Guests", "Invited As"],
    widths: [170, 220, 110, 150, 220],
  },
  wish: {
    name: "Wishes",
    headers: ["Timestamp", "Name", "Wish", "Invited As"],
    widths: [170, 220, 480, 220],
  },
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const config = SHEETS[data.type];
    if (!config) return json_({ ok: false, error: "Unknown type" });

    const name = clean_(data.name, 100);
    if (!name) return json_({ ok: false, error: "Name is required" });

    const sheet = getSheet_(config);
    const timestamp = Utilities.formatDate(new Date(), TIME_ZONE, "yyyy-MM-dd HH:mm:ss");
    const invitedAs = clean_(data.invitedAs, 100);

    let row;
    if (data.type === "rsvp") {
      const attending = data.attending === true;
      const guests = attending ? Math.min(20, Math.max(1, parseInt(data.guests, 10) || 1)) : 0;
      row = [timestamp, name, attending ? "Yes" : "No", guests, invitedAs];
    } else {
      const message = clean_(data.message, 1000, true);
      if (!message) return json_({ ok: false, error: "Wish is required" });
      row = [timestamp, name, message, invitedAs];
    }

    sheet.appendRow(row);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Health check only — deliberately does NOT return any RSVPs or wishes.
function doGet() {
  return json_({ ok: true, service: "wedding-rsvp" });
}

/** Returns the sheet, creating it with a styled, frozen header row if it doesn't exist. */
function getSheet_(config) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(config.name);
  if (!sheet) sheet = ss.insertSheet(config.name);

  if (sheet.getLastRow() === 0) {
    const header = sheet.getRange(1, 1, 1, config.headers.length);
    header
      .setValues([config.headers])
      .setFontWeight("bold")
      .setBackground("#4A6151")
      .setFontColor("#FFFFFF")
      .setHorizontalAlignment("center");
    sheet.setFrozenRows(1);
    config.widths.forEach(function (w, i) {
      sheet.setColumnWidth(i + 1, w);
    });
    if (config.name === SHEETS.wish.name) sheet.getRange("C:C").setWrap(true);
  }
  return sheet;
}

/** Trims, caps length and stops a value being treated as a spreadsheet formula. */
function clean_(value, max, keepLines) {
  if (typeof value !== "string") return "";
  let s = keepLines ? value.trim() : value.replace(/\s+/g, " ").trim();
  s = s.slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Optional: run once from the editor to create both sheets right away (and grant permissions). */
function setup() {
  getSheet_(SHEETS.rsvp);
  getSheet_(SHEETS.wish);
}
