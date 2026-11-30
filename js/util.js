import { REFERENCIAS } from './referencias.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const linkRef = (id) => {
  const r = REFERENCIAS[id];
  return `<a class="ref" href="${r.url}" target="_blank" rel="noopener" title="${esc(r.titulo)}">NTRS ${id}</a>`;
};

export const refCompleta = (id) => {
  const r = REFERENCIAS[id];
  return `${esc(r.autores)}. <i>${esc(r.titulo)}</i>. ${esc(r.tipo)}. <a href="${r.url}" target="_blank" rel="noopener">ntrs.nasa.gov/citations/${id}</a>`;
};
