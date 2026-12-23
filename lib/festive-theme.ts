/** Festive studio theme runs until the start of 1 January 2027 in South Africa. */
export const FESTIVE_THEME_EXPIRES_AT = "2027-01-01T00:00:00+02:00";

export function isFestiveThemeActive(now: Date = new Date()): boolean {
  return now.getTime() < Date.parse(FESTIVE_THEME_EXPIRES_AT);
}

export const festiveThemeInitScript = `
(function () {
  try {
    var expiresAt = Date.parse("${FESTIVE_THEME_EXPIRES_AT}");
    if (Date.now() < expiresAt) {
      document.documentElement.setAttribute("data-festive", "on");
    } else {
      document.documentElement.removeAttribute("data-festive");
    }
  } catch (e) {}
})();
`;
