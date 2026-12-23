/* Merit Group Inc. — site configuration.
   Fill these in once the company details and form integration are confirmed.
   Nothing here is invented: empty values show honest "not connected yet" messages. */
window.MERIT_CONFIG = {
  // HTTPS endpoint that accepts a multipart/form POST and answers 2xx on success
  // (for example a Formspree / Basin / Getform endpoint, or your own backend).
  // While empty, forms validate but report that they are not connected. They never fake a success.
  FORM_ENDPOINT: "",
  // Demo mode: forms show a success message but send NOTHING. Set to false before launch.
  DEMO_MODE: true,
  // Optional: Cloudflare Turnstile site key for stronger spam protection.
  TURNSTILE_SITEKEY: "",
  // Confirmed company details (leave empty until verified).
  CONTACT_EMAIL: "",
  CONTACT_PHONE: "",
  LINKEDIN_URL: "",
  // Optional analytics: set to a script URL (for example a privacy-friendly analytics snippet).
  ANALYTICS_SRC: ""
};
