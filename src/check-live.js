// Compares the live site with src/config.js. Run after every deploy: npm run check:live
// Fails if a page is missing, redirects, is noindexed, or its canonical is not the address it was served from.
const C = require('./config');
const get = (u) => fetch(u, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
(async () => {
  const bad = []; const sm = await get(C.url + '/sitemap.xml');
  if (sm.status !== 200) { console.log(`FAIL sitemap.xml: ${sm.status}`); process.exit(1); }
  const urls = [...(await sm.text()).matchAll(/<loc>([^<]+)</g)].map((m) => m[1]);
  const off = urls.filter((u) => !u.startsWith(C.url + '/')); if (off.length) bad.push(`${off.length} sitemap URLs are not on ${C.url}`);
  const q = urls.map((u) => new URL(u).pathname); let ok = 0;
  await Promise.all(Array.from({ length: 6 }, async () => { while (q.length) { const p = q.shift(); try { const r = await get(C.url + p); const h = await r.text(); const c = (h.match(/rel="canonical" href="([^"]+)"/) || [])[1]; if (r.status !== 200) bad.push(`${p}: ${r.status}`); else if (c !== C.url + p) bad.push(`${p}: canonical ${c}`); else if (/name="robots" content="[^"]*noindex/.test(h)) bad.push(`${p}: noindex`); else ok++; } catch (e) { bad.push(`${p}: ${e.message}`); } } }));
  for (const d of C.oldDomains) { try { const r = await get(`https://${d}/aboutus.html`); const l = r.headers.get('location') || ''; if (![301, 308].includes(r.status) || !l.startsWith(C.url)) bad.push(`old domain ${d}: ${r.status} ${l || '(no redirect)'}`); } catch (e) { bad.push(`old domain ${d}: ${e.message}`); } }
  console.log(`${ok} of ${urls.length} live pages correct on ${C.url}`); console.log(bad.length ? `PROBLEMS (${bad.length}):\n  ` + bad.slice(0, 30).join('\n  ') : 'LIVE CHECK PASSED'); process.exitCode = bad.length ? 1 : 0;
})();
