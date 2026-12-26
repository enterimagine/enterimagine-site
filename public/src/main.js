import { initializeNavigation } from './navigation.js';
import { characters, technologies, episodes } from './content.js';
import { homeEpisodeCard, homeArticleCard, homeDomainCard, homeLensTile, escapeHtml as e } from './components.js';
import { published } from './routes.js';
import { homeData } from './home-data.js';

initializeNavigation();
const latest = episodes.filter(x => published.episodes.has(x.id)).sort((a, b) => b.number - a.number)[0];
const fill = (selector, html) => { const node = document.querySelector(selector); if (node) node.innerHTML = html; };
fill('#home-stats', [[homeData.episodeCount, 'Episodes'], [homeData.articleCount, 'Science articles'], [technologies.length, 'Technology domains'], [characters.length, 'Lenses']]
  .map(([n, label]) => '<li><span class="rd-stat-number">' + e(n) + '</span><span class="rd-stat-label">' + e(label) + '</span></li>').join(''));
const heroLink = document.querySelector('#hero-episode');
if (heroLink && latest) { heroLink.href = latest.path + '#video'; heroLink.firstChild.textContent = 'Watch Episode ' + String(latest.number).padStart(3, '0') + ' '; }
if (latest) fill('#featured-episode', homeEpisodeCard(latest));
fill('#latest-articles', homeData.latestArticles.map(homeArticleCard).join(''));
fill('#technology-cards', technologies.map(homeDomainCard).join(''));
fill('#mind-cards', characters.map(homeLensTile).join(''));
