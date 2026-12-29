// Manda pro R2 as fotos que ainda não estão lá. Rode depois de montar.mjs e antes de publicar.
import { readFileSync } from 'node:fs';
const base = `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/r2/buckets/imnotkiq-fotos/objects`, auth = { Authorization: 'Bearer ' + process.env.CLOUDFLARE_API_TOKEN };
const tem = new Set(); let cursor = '';
do { const r = await (await fetch(`${base}?per_page=1000${cursor ? '&cursor=' + encodeURIComponent(cursor) : ''}`, { headers: auth })).json(); if (!r.success) throw new Error(JSON.stringify(r.errors)); r.result.forEach(o => tem.add(o.key)); cursor = r.result_info?.is_truncated ? r.result_info.cursor : ''; } while (cursor);
const falta = JSON.parse(readFileSync('gerado/balde.json', 'utf8')).filter(x => !tem.has(x.k));
while (falta.length) await Promise.all(falta.splice(0, 6).map(async x => { const r = await fetch(`${base}/${x.k}`, { method: 'PUT', headers: { ...auth, 'Content-Type': x.tipo }, body: readFileSync('public/' + x.f) }); if (!r.ok) throw new Error(x.f + ' ' + r.status + ' ' + await r.text()); console.log('enviada', x.f); }));
console.log('R2 em dia');
