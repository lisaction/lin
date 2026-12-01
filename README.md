# Lin’s research homepage

A static English-language academic profile. No framework, package install, or build step is required. The biography, research areas, projects, and BibTeX citations are readable without JavaScript.

## Edit the site

- `data/site-data.js` — the content source. Update `profile` for affiliation, biography, interests, and the email address displayed as plain text beneath the portrait.
- `areas` in that file controls the research cards. To add a paper, copy the commented preprint example into `publications`. Give it a unique BibTeX `key`, authors in citation order, a numeric year, topic, venue, summary, and at least one persistent source link (`arxiv`, `code`, or `pdf`). `slides` is optional. Entries appear in array order; topics, available project years, and citations are derived from the records.
- `index.html` — the semantic page, including a committed HTML snapshot for readers without JavaScript and for search engines. It also contains the footer date and page metadata.
- `script.js` — data rendering, theme preference, publication filters, and clipboard controls. **After editing the data, run `node script.js` once and commit the refreshed `index.html` too.** The command only replaces marked content regions; GitHub Pages does not need Node.
- `styles.css` — typography, layout, light/dark palettes, and print rules. `pic/Avatar.jpeg` is the portrait; keep the filename and case or update the image path in the HTML.

## Preview

From the repository root, run `python3 -m http.server 8000` and open <http://localhost:8000/>. The theme follows the system until a visitor chooses a preference. Printing includes every project regardless of the active filters. Copying citations requires HTTPS or localhost and browser clipboard permission.

## Publish on GitHub Pages

Commit the page, stylesheet, scripts, and portrait and push to your publishing branch. In **Settings → Pages → Build and deployment**, select **Deploy from a branch**, then that branch and **/ (root)**. Save and open the URL shown by GitHub. All asset paths are relative, so the same files work at a user-site root or a project-site subpath.
