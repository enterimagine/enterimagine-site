// IMAGINE article link check (no dependencies). Copied into the publication repo as .github/check-links.mjs.
// Runs in the deploy workflow next to "verify", so the results are on the run page before the owner approves.
//   node .github/check-links.mjs
// 1. Internal: every link inside public/universe/*/index.html that points at the site must exist in public/.
//    A link to a draft or private document (claude.ai, Google Docs, OneDrive, ...) is an error.
// 2. External: every outside link on the article pages (mostly references) is opened once (GET, redirects followed).
//    broken  = 404, 410, other 4xx, 5xx or a site that does not exist -> error annotation, job fails (red)
//              Some sites (nippon.com, epa.gov) answer 404 to cloud servers only: open those by hand.
//    blocked = 401, 403, 405, 406, 429, 451, 999, a timeout or a refused connection: the site turns away
//              automated checks (often from cloud servers); check by hand -> warning
// The deploy job does not depend on this job: a red link check is a signal to look before approving.
import { readFile, readdir, access } from 'node:fs/promises';
import { join } from 'node:path';

const site = 'public';
const draft = /^https?:\/\/([a-z0-9-]+\.)*(claude\.ai|docs\.google\.com|drive\.google\.com|sharepoint\.com|onedrive\.live\.com|1drv\.ms|notion\.so)\//i;
const own = /^https?:\/\/(www\.)?enterimagine\.com(\/|$)/i;
const social = /^https?:\/\/(www\.)?(x\.com|twitter\.com|instagram\.com|youtube\.com|youtu\.be|tiktok\.com|linkedin\.com)\//i;
const decode = s => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');

const errors = [], warnings = [], rows = [];
const external = new Map(); // url -> [pages]
const dirs = (await readdir(join(site, 'universe'), { withFileTypes: true })).filter(d => d.isDirectory()).map(d => d.name);
for (const slug of dirs) {
  const page = '/universe/' + slug + '/';
  const html = await readFile(join(site, 'universe', slug, 'index.html'), 'utf8');
  const main = html.replace(/<header class="site-header[\s\S]*?<\/header>/, '').replace(/<footer[\s\S]*$/, '');
  for (const m of main.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const href = decode(m[1]);
    if (draft.test(href)) { errors.push(`${page}: link to a draft or private document: ${href}`); continue; }
    if (href.startsWith('#') || href.startsWith('mailto:')) continue;
    if (href.startsWith('/') || own.test(href)) {
      const path = href.replace(own, '/').split(/[?#]/)[0];
      const file = join(site, path.endsWith('/') ? path + 'index.html' : path);
      try { await access(file); } catch { errors.push(`${page}: internal link goes nowhere: ${href}`); }
      continue;
    }
    if (social.test(href) || !/^https?:\/\//.test(href)) continue;
    if (!external.has(href)) external.set(href, []);
    external.get(href).push(page);
  }
}

// Links that fail only for cloud servers but were opened by hand and work. Listed with the date of that check;
// they count as warnings, so a red job always means a new problem. Re-check them now and then.
const verifiedByHand = new Map([
  ['https://ntrs.nasa.gov/api/citations/20250011718/downloads/2026_SciTech_Dragonfly_EDL_Wright%20Paper_v2.pdf', '2027-01-02'],
  ['https://www.jstage.jst.go.jp/article/cpb/65/4/65_c16-00874/_html/-char/en', '2027-01-02'],
  ['https://quantum-journal.org/papers/q-2026-11-10-2265/', '2027-01-01'],
  ['https://ntrs.nasa.gov/citations/20260002161', '2026-12-31'],
  ['https://ntrs.nasa.gov/citations/20210026481', '2026-12-31'],
  ['https://ntrs.nasa.gov/api/citations/20250009407/downloads/EDS_ESA%20Newsletter%20paper%202025_Final_WithAuthors.pdf', '2026-12-31'],
  ['https://ntrs.nasa.gov/api/citations/20260002644/downloads/Stirling_TRA_NETS2026%2004142026.pdf', '2026-12-31'],
  ['https://www.uibk.ac.at/en/newsroom/2026/quantum-simulators-get-error-bars/', '2026-12-31'],
  ['https://ntrs.nasa.gov/api/citations/20240010471/downloads/TFAWS%20Johnson.pdf', '2026-12-31'],
  ['https://ntrs.nasa.gov/citations/20260007469', '2026-12-31'],
  ['https://ntrs.nasa.gov/api/citations/20240014584/downloads/BEACON%20Final.pdf', '2026-12-31'],
  ['https://www.research-in-germany.org/idw-news/en_US/2026/7/2026-07-08_Spain_s_First_Autonomous_On-Demand_Bus_Begins_Regular_Passenger_Service_at_Mercamadrid_Through_MOBILITIES_FOR_EU.html', '2026-12-30'],
  ['https://www.solarthermalworld.org/news/seasonal-pit-heat-storage-cost-benchmark-30-eurm3', '2026-12-29'],
  ['https://www.nature.com/articles/s41589-026-02300-3', '2026-12-28'],
  ['https://www.natureasia.com/en/info/press-releases/detail/9459', '2026-12-28'],
  ['https://www.natureasia.com/ja-jp/nature/659/8142/s41586-026-11228-6/%E8%87%AA%E5%BE%8B%E7%9A%84%E3%81%AA%E7%94%9F%E4%BD%93%E5%88%86%E5%AD%90%E6%93%8D%E4%BD%9C%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AEAI%E3%83%8D%E3%82%A4%E3%83%86%E3%82%A3%E3%83%96%E5%AE%9F%E9%A8%93%E5%AE%A4', '2026-12-27'],
  ['https://idsa.in/publisher/issuebrief/a-helium-shock-to-indias-quantum-technology-ambitions', '2026-12-27'],
  ['https://files.gao.gov/reports/GAO-26-108053/index.html', '2026-12-27'],
  ['https://www.canhealth.com/2021/10/20/worlds-first-delivery-of-lungs-by-drone/', '2026-12-27'],
  ['https://doi.org/10.1038/s41586-026-10941-6', '2026-12-27'],
  ['https://www.natureasia.com/en/info/press-releases/detail/9428', '2026-12-27'],
  ['https://kingcounty.gov/en/dept/dnrp/waste-services/hazardous-waste-program/news-events/news/2026-03-27-2026-legislative-recap', '2026-12-26'],
  ['https://www.nature.com/articles/s41586-023-05878-z.pdf', '2026-12-25'],
  ['https://doi.org/10.1038/s41586-026-11065-7', '2026-12-25'],
  ['https://www.nature.com/articles/s41550-026-02946-y', '2026-12-25'],
  ['https://www.nature.com/articles/s41598-026-53585-2', '2026-12-25'],
  ['https://www.nature.com/articles/s41598-026-63471-6', '2026-12-25'],
  ['https://doi.org/10.1038/s41467-025-65208-x', '2026-12-25'],
  ['https://link.springer.com/article/10.1007/s10894-025-00491-6', '2026-12-25'],
  ['https://iea.org/news/supply-concentration-export-restrictions-and-declining-investment-put-critical-mineral-security-at-risk', '2026-12-25'],
  ['https://ops.fhwa.dot.gov/WZ/wzdx/index.htm', '2026-12-23'],
  ['https://ops.fhwa.dot.gov/Wz/resources/facts_stats.htm', '2026-12-23'],
  ['https://news.uzh.ch/en/articles/media/2023/Drone-race.html', '2026-12-23'],
  ['https://www.greenbuildingafrica.co.za/iea-pvps-fact-sheet-reveals-4-to-7-performance-losses-globally-from-soiled-solar-panels/', '2026-12-20'],
  ['https://battery-tech.net/battery-markets-news/catl-rolls-out-supercharging-and-battery-swap-network/', '2026-12-20'],
  ['https://www.fhwa.dot.gov/publications/research/safety/08051/', '2026-12-19'],
  ['https://www.fhwa.dot.gov/publications/research/safety/03050/02.cfm', '2026-12-19'],
  ['https://svs.gsfc.nasa.gov/14774/', '2026-11-25'],
  ['https://epa.gov/climate-indicators/closer-look-heat-related-workplace-deaths', '2026-11-09'],
  ['https://www.fda.gov/drugs/guidances-drugs/development-new-stereoisomeric-drugs', '2026-11-09'],
  ['https://www.nrel.gov/pv/cell-efficiency.html', '2026-11-14'],
  ['https://www.nippon.com/en/news/yjj2026042100297/', '2026-11-09'],
  ['https://www.nippon.com/en/news/yjj2026100200125/', '2026-11-09'],
  ['https://new.abb.com/news/detail/128070/abb-and-cosmic-use-ai-powered-robots-to-rebuild-homes-in-los-angeles-area', '2026-11-20'],
  ['https://wis-wander.weizmann.ac.il/node/8073', '2026-11-21'],
  ['https://pangea.stanford.edu/ERE/pdf/IGAstandard/SGW/2025/Titov.pdf', '2026-11-22'],
  ['https://materialssciences.lbl.gov/2026/11/03/competing-mechanisms-toughen-refractory-medium-entropy-alloys-at-20-k/', '2026-11-22'],
  ['https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease', '2026-11-22'],
  ['https://land.copernicus.eu/pan-european/european-ground-motion-service', '2026-11-23'],
  ['https://www.sanidad.gob.es/normativa/docs/2026.07.01_CPP_PRD_Aguas_residuales_urbanas.pdf', '2026-11-23'],
  ['https://www.fda.gov/media/194320/download', '2026-12-24'],
  ['https://www.nature.com/articles/pj200766', '2026-12-24']
]);
const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
async function probe(url) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(25000),
        headers: { 'user-agent': ua, accept: 'text/html,application/xhtml+xml,application/pdf,*/*;q=0.8', 'accept-language': 'en-US,en;q=0.9' } });
      await res.body?.cancel();
      if (res.status >= 500 && attempt === 0) continue;
      return res.status;
    } catch (err) {
      const code = err.cause?.code || '';
      if (attempt === 1) return err.name === 'TimeoutError' ? 'timeout' : /ENOTFOUND|EAI_AGAIN|ERR_INVALID_URL/.test(code) ? 'no such site' : 'connection refused';
    }
  }
}
const urls = [...external.keys()];
const results = new Array(urls.length);
let next = 0;
await Promise.all(Array.from({ length: 8 }, async () => {
  while (next < urls.length) { const i = next++; results[i] = await probe(urls[i]); }
}));
urls.forEach((url, i) => {
  const status = results[i], pages = external.get(url).join(', ');
  const blocked = verifiedByHand.has(url) || status === 'timeout' || status === 'connection refused' || [401, 403, 405, 406, 429, 451, 999].includes(status);
  const ok = typeof status === 'number' && status < 400;
  const verdict = ok ? 'ok' : verifiedByHand.has(url) ? 'blocked (opened by hand ' + verifiedByHand.get(url) + ')' : blocked ? 'blocked (check by hand)' : 'BROKEN';
  if (!ok) (blocked ? warnings : errors).push(`${pages}: ${status} ${url}`);
  rows.push(`| ${verdict} | ${status} | ${url} | ${pages} |`);
});

for (const e of errors) console.log('::error title=Article link::' + e);
for (const w of warnings) console.log('::warning title=Article link (site blocks automated checks)::' + w);
const summary = [`## Article links`, ``,
  `${dirs.length} article pages, ${urls.length} outside links: ${rows.filter(r => r.startsWith('| ok')).length} ok, ${warnings.length} blocked (check by hand), ${errors.length} broken or wrong.`, ``,
  ...(errors.length ? ['### Broken or wrong', ...errors.map(e => '- ' + e), ''] : []),
  `| Result | Status | Link | Page |`, `|---|---|---|---|`, ...rows.filter(r => !r.startsWith('| ok')), ...rows.filter(r => r.startsWith('| ok'))].join('\n');
if (process.env.GITHUB_STEP_SUMMARY) await (await import('node:fs/promises')).appendFile(process.env.GITHUB_STEP_SUMMARY, summary + '\n');
console.log(summary);
if (errors.length) process.exitCode = 1;
