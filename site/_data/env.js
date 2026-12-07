// Where the site is hosted, e.g. "/mcmillan-genealogy/" on GitHub Pages.
// Only the 404 page needs it; every other page uses relative links.
const base = (process.env.SITE_BASE || "/").replace(/\/?$/, "/");
export default { base };
