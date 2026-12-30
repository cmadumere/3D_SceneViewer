// Offline stand-in for https://js.arcgis.com/5.2/ : exposes $arcgis.import backed by a local esbuild bundle of @arcgis/core
const ready = import('http://localhost:8787/dist/test_entry.js');
window.$arcgis = { import: async (names) => { await ready; const M = window.__ARCGIS_MODS__; const one = n => { const k = String(n).replace(/\.js$/, '').split('/').pop(); if (!M[k]) throw new Error('offline shim: module not bundled: ' + n); return M[k]; }; return Array.isArray(names) ? names.map(one) : one(names); } };
