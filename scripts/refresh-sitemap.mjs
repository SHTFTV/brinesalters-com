import { readdirSync,readFileSync,statSync,writeFileSync } from "node:fs";
import { join } from "node:path";
const out=new URL("../dist",import.meta.url).pathname,files=[];
const walk=d=>readdirSync(d).forEach(n=>{const p=join(d,n);statSync(p).isDirectory()?walk(p):n==="index.html"&&files.push(p)});walk(out);
const urls=files.map(f=>readFileSync(f,"utf8").match(/<link rel="canonical" href="([^"]+)/)?.[1]).filter(Boolean).sort();
writeFileSync(join(out,"sitemap.xml"),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${u}</loc><lastmod>${["https://brinesalters.com/guides/burnaby-commercial-ice-checks-before-opening/","https://brinesalters.com/guides/winter-invoice-site-code-reconciliation/","https://brinesalters.com/","https://brinesalters.com/guides/"].includes(u)?"2026-12-16":u.includes("contractor-apply")||u.includes("plowwow-winter-contractor-backup-capacity")||u==="https://brinesalters.com/privacy/"||u.includes("first-frost-fraser-valley-brine-salter-ready")||u.includes("why-municipalities-use-brine-strata-properties")||u.includes("thanksgiving-snow-2026-canadian-cities-winter-readiness")||u==="https://brinesalters.com/"||u==="https://brinesalters.com/guides/"?"2026-10-12":"2026-09-29"}</lastmod></url>`).join("")}</urlset>`);
console.log(`Refreshed sitemap with ${urls.length} URLs.`);
