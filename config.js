// Hub configuration. Safe to commit: an OAuth client ID and a Sheet ID are not secrets.
// Access is controlled by who the Google Sheet is shared with.
window.SIQ_CONFIG = {
  // Google Cloud → APIs & Services → Credentials → OAuth client ID (type: Web application).
  // Authorized JavaScript origin: https://sibillela.github.io
  clientId: '',

  // The data workbook: https://docs.google.com/spreadsheets/d/<sheetId>/edit
  sheetId: '1JK8Dikhs2DtoH_BQGXkMTon-1NPGELGzfBoVVDEHImg',

  // true shows a "View sample data" button on the sign-in screen (no Google account needed).
  allowSampleData: false,

  // Data older than this many days (from Meta → as_of) is flagged as stale.
  staleAfterDays: 7,

  // Signed-in sessions end after this many idle minutes.
  idleMinutes: 30
};
