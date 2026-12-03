// Hub configuration. Safe to commit: an OAuth client ID and a Sheet ID are not secrets.
// Access is controlled by who the Google Sheet is shared with.
window.SIQ_CONFIG = {
  // Google Cloud → APIs & Services → Credentials → OAuth client ID (type: Web application).
  // Authorized JavaScript origin: https://sibillela.github.io
  clientId: '26892165614-ht0htl5cq6ol0pf0vup8vfs3ds7oks08.apps.googleusercontent.com',

  // The data workbook: https://docs.google.com/spreadsheets/d/<sheetId>/edit
  sheetId: '1JK8Dikhs2DtoH_BQGXkMTon-1NPGELGzfBoVVDEHImg',

  // true shows a "View sample data" button on the sign-in screen (no Google account needed).
  allowSampleData: true,

  // Opens from the yellow Feedback button in the sidebar (test-user feedback sheet).
  feedbackUrl: 'https://docs.google.com/spreadsheets/d/1E0a0qLV90LaykG2PPWnKKUbyS8EABhG2nhl-7nyVreg/edit',

  // Data older than this many days (from Meta → as_of) is flagged as stale.
  staleAfterDays: 7,

  // Signed-in sessions end after this many idle minutes.
  idleMinutes: 30
};
