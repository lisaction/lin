'use strict';

// The browser and the optional snapshot command use exactly the same markup.
if (typeof document === 'undefined') {
  globalThis.window = {};
  require('./data/site-data.js');
}
const { profile, publications, service } = window.SITE_DATA;
const esc = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

function entry(p) {
  const links = [['Code', p.code], ['PDF', p.pdf], ['arXiv', p.arxiv], ['Slides', p.slides]].filter(([, url]) => url);
  const authors = p.authors.map(a => a === profile.name ? `<strong>${esc(a)}</strong>` : esc(a)).join(', ');
  const tag = p.tag ? ` <span class="tag" data-tag="${esc(p.tag)}">${esc(p.tag)}</span>` : '';
  const actions = links.length
    ? ` <span class="actions">${links.map(([label, u]) => `<a href="${esc(u)}" aria-label="${label}: ${esc(p.title)}">${label}</a>`).join(' ')}</span>`
    : '';
  return `<article class="entry">
  <h3>${esc(p.title)}</h3>
  <p class="authors">${authors}</p>
  <div class="entry-foot">
    <span class="venue">${esc(p.venue)}</span>${tag}${actions}
  </div>
</article>`;
}

const regions = {
  contact: `Email: ${esc(profile.email)}`,
  intro: `<h1 id="name">${esc(profile.name)}</h1>
    <div id="bio">${profile.bio.map(text => `<p>${esc(text).replace(
      /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
    )}</p>`).join('\n')}</div>`,
  entries: publications.map(entry).join('\n'),
  'service-list': service.map(s => `<div class="service-group">
  <h3>${esc(s.role)}</h3>
  <ul>${s.items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>
</div>`).join('\n')
};

if (typeof document === 'undefined') {
  const fs = require('node:fs');
  const file = `${__dirname}/index.html`;
  let html = fs.readFileSync(file, 'utf8');
  for (const [id, markup] of Object.entries(regions)) {
    const region = new RegExp(`(<!-- site:${id} -->)[\\s\\S]*?(<!-- /site:${id} -->)`);
    if (!region.test(html)) throw new Error(`Missing snapshot region: ${id}`);
    html = html.replace(region, (_, start, end) => `${start}\n${markup}\n${end}`);
  }
  const now = new Date();
  const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const monthYear = now.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  html = html.replace(
    /(Last updated )<time datetime="[^"]*">[^<]*<\/time>/,
    `$1<time datetime="${ym}">${monthYear}</time>`
  );
  fs.writeFileSync(file, html);
} else {
  const byId = id => document.getElementById(id);
  for (const [id, markup] of Object.entries(regions)) byId(id).innerHTML = markup;

  const theme = byId('theme');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  const syncTheme = dark => {
    theme.setAttribute('aria-pressed', dark);
    theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    theme.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  };
  syncTheme((root.dataset.theme || (system.matches ? 'dark' : 'light')) === 'dark');
  system.addEventListener('change', () => {
    if (!root.dataset.theme) syncTheme(system.matches);
  });
  theme.onclick = () => {
    const dark = theme.getAttribute('aria-pressed') === 'false';
    root.dataset.theme = dark ? 'dark' : 'light';
    syncTheme(dark);
    localStorage.setItem('lin-theme', root.dataset.theme);
  };
  theme.hidden = false;
}
