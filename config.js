// Public config — no secrets (Client IDs and web-app URLs are public).
// Apps Script backend (auth-sankhacooray-appscript) /exec endpoint:
window.AUTH_API_BASE =
  "https://script.google.com/macros/s/AKfycbycqFHitkAFCLYaXkHPsuZEVOukL2at0pieC8KQEg2xYifpasVlQBQN4IEeFXQQ_nIukg/exec";

// "Sign in with Google" OAuth Client ID (bsc2fast's Google Cloud).
// IMPORTANT: add https://auth.sankhacooray.com to that client's authorized
// JavaScript origins, or sign-in will fail with origin_mismatch.
window.GOOGLE_CLIENT_ID = "493333437594-ec0vo8e856vcrk9gfb139aehdd5nvc0a.apps.googleusercontent.com";
