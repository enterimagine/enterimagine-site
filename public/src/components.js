import { characterById, technologyById, episodes } from './content.js';
import { entityUrl, published } from './routes.js';
export const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const e = escapeHtml;
export const tags = items => '<ul class="tags">' + items.map(item => '<li>' + e(item) + '</li>').join('') + '</ul>';
export const image = (src, alt, className = '') => '<img class="' + e(className) + '" src="' + e(src) + '" alt="' + e(alt) + '" loading="lazy" decoding="async">';
// Every episode reference shows its picture: own artwork, or the quantum lab image for Episode 001.
export const episodeImage = episode => image(episode.artwork || technologyById['quantum-computing'].image, episode.artworkAlt || (episode.artwork ? episode.title : 'IMAGINE quantum computing laboratory'));
export const episodeMedia = episode => '<span class="connection-media">' + episodeImage(episode) + '</span>';
// One stroke icon per lens of the Founding Minds (no portraits: the minds are an idea, not people).
export const LENS_ICONS = {
  dali: '<circle cx="8" cy="8" r="4"/><circle cx="28" cy="8" r="4"/><circle cx="18" cy="28" r="4"/><path d="M12 8h12M10 11l6 13M26 11l-6 13"/>',
  sofia: '<rect x="9" y="9" width="18" height="18" rx="3"/><path d="M14 9V4M22 9V4M14 32v-5M22 32v-5M9 14H4M9 22H4M32 14h-5M32 22h-5"/>',
  leo: '<circle cx="18" cy="18" r="3"/><ellipse cx="18" cy="18" rx="14" ry="6"/><ellipse cx="18" cy="18" rx="14" ry="6" transform="rotate(60 18 18)"/><ellipse cx="18" cy="18" rx="14" ry="6" transform="rotate(120 18 18)"/>',
  maya: '<path d="M18 32C8 25 4 18 6 12a6 6 0 0 1 12-1 6 6 0 0 1 12 1c2 6-2 13-12 20Z"/><path d="M10 18h5l2-4 3 8 2-4h4"/>',
  ethan: '<circle cx="16" cy="16" r="10"/><path d="M23.5 23.5 32 32"/><path d="M13 13a3 3 0 1 1 4 3v2M16 21v.5"/>'
};
export const lensIcon = id => '<svg class="lens-icon" viewBox="0 0 36 36" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" focusable="false">' + (LENS_ICONS[id] || '') + '</svg>';
const lensLinks = ids => ids.map(id => '<a href="' + e(entityUrl('characters', characterById[id])) + '">' + e(characterById[id].name) + '</a>');
export function characterCard(mind) {
  return `<article class="mind-card lens-card${mind.id === 'ethan' ? ' lens-challenge' : ''}" id="lens-${e(mind.slug)}">
    <div class="lens-mark">${lensIcon(mind.id)}</div>
    <div class="card-copy"><h3><a href="${e(entityUrl('characters', mind))}">${e(mind.name)}</a></h3>
    <p class="mind-question">“${e(mind.perspective)}”</p>
    <p class="focus">${e(mind.id === 'ethan' ? 'Every theme' : mind.technologies.map(id => technologyById[id].name).join(' · '))}</p></div></article>`;
}
export function technologyCard(technology, index) {
  return `<article class="technology-card" id="technology-${e(technology.id)}">
    <div class="technology-visual">${image(technology.image, 'IMAGINE vision of ' + technology.name)}<span class="card-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span></div>
    <div class="card-copy"><h3>${published.technologies.has(technology.id) ? '<a href="' + e(entityUrl('technologies', technology)) + '">' + e(technology.name) + '</a>' : e(technology.name)}</h3><p>${e(technology.shortDescription)}</p>
    <p class="associated">Lens: ${lensLinks(technology.characters).join(' &amp; ')}</p>
    <details><summary>Explore ${e(technology.name)}</summary><p><strong>Where we are:</strong> ${e(technology.maturity)}.</p><p><strong>Horizon:</strong> ${e(technology.horizon)}.</p><p class="detail-label">Connected technologies</p><ul class="detail-links">${technology.relatedTechnologies.map(id => '<li><a href="' + e(entityUrl('technologies', technologyById[id])) + '">' + e(technologyById[id].name) + '</a></li>').join('')}</ul>${technology.episodes.length ? '<a href="' + e(episodes.find(item => item.id === technology.episodes[0]).path) + '">Discover the featured episode →</a>' : ''}</details></div></article>`;
}
export function episodeFeature(episode) {
  return `<article class="episode-feature"><div class="episode-media">${episode.artwork ? image(episode.artwork, episode.artworkAlt || episode.title) : image(technologyById['quantum-computing'].image, 'IMAGINE quantum computing laboratory')}</div>
    <div class="episode-copy">${tags(episode.technologies.map(id => technologyById[id].name))}
    <h2 id="episode-title"><a href="${e(entityUrl('episodes', episode))}">${e(episode.title)}</a></h2><p class="lead">${e(episode.hook)}</p><p>${e(episode.summary)}</p>
    <p>Seen through: ${lensLinks([...episode.characters, ...episode.supportingCharacters]).join(' · ')}</p>
    <p class="episode-status">${e(episode.status)}</p>
    <p><a class="button" href="${e(episode.path)}#video">Watch Episode ${String(episode.number).padStart(3, '0')} <span aria-hidden="true">↗</span></a></p>
    <details class="episode-details"><summary>Explore the episode idea</summary>
    <h3>Current reality</h3><p>${e(episode.currentReality)}</p><h3>Future possibility</h3><p>${e(episode.futurePossibility)}</p>
    ${tags(episode.applications)}<h3>The reality check</h3><p>${e(episode.realismNotes)}</p>
    <p class="classification">${e(episode.classification.maturity)} · ${e(episode.classification.horizon)}</p><p class="what-if">${e(episode.whatIfQuestion)}</p></details></div></article>`;
}

// Progressive enhancement: no iframe, YouTube artwork or third-party script before a deliberate click.
export function episodePlayer(episode) {
  if (episode.videoProvider !== 'youtube' || !/^[A-Za-z0-9_-]{11}$/.test(episode.videoId || '') ||
      episode.videoUrl !== 'https://youtu.be/' + episode.videoId) return '';
  const id = 'player-' + episode.id;
  const credit = episode.musicCredit;
  return `<section class="episode-watch" id="video" aria-labelledby="video-title">
    <p class="eyebrow">${e(episode.status)} · EnterImagine</p><h2 id="video-title">Watch the conversation.</h2>
    <div class="episode-player" data-episode-player data-video-id="${e(episode.videoId)}" data-video-title="${e(episode.title)}">
      <div class="episode-player-frame" id="${e(id)}" data-player-frame>
        <div class="episode-player-preview" data-player-preview>${image(episode.artwork || technologyById[episode.technologies[1]].image, episode.artworkAlt || 'IMAGINE quantum computing laboratory — episode artwork')}
          <button class="button episode-load" type="button" data-player-load aria-controls="${e(id)}" aria-describedby="video-privacy" hidden>Load YouTube player <span aria-hidden="true">▶</span></button>
        </div>
      </div>
      <p class="player-privacy" id="video-privacy">The player connects to YouTube/Google only when you load it. Playback may use cookies or other storage. You can also watch directly on YouTube.</p>
      <div class="episode-player-actions"><a class="text-link" href="${e(episode.videoUrl)}" rel="external">Watch on YouTube <span aria-hidden="true">↗</span></a>
        <button class="text-link episode-unload" type="button" data-player-close hidden>Close YouTube player</button></div>
    </div>
    ${credit ? `<details class="episode-music-credit"><summary>Music credit &amp; license</summary><p>${e(credit.attribution)}<br><a href="${e(credit.website)}">www.scottbuckley.com.au</a><br>Track: <a href="${e(credit.trackUrl)}">${e(credit.trackUrl)}</a><br>License: <a href="${e(credit.licenseUrl)}">${e(credit.licenseUrl)}</a><br>${e(credit.adaptation)}</p></details>` : ''}
  </section>`;
}

// Homepage (desktop redesign, 26 Dec 2026): content first, larger type, image cards.
const arrow = '<span aria-hidden="true">→</span>';
export function homeEpisodeCard(episode) {
  return '<a class="rd-episode" href="' + e(episode.path) + '#video"><span class="rd-episode-media">' + image(episode.artwork, episode.artworkAlt || episode.title) +
    '<span class="rd-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg></span>' +
    '<span class="rd-badge">Episode ' + String(episode.number).padStart(3, '0') + ' · Latest</span></span>' +
    '<span class="rd-episode-copy"><span class="rd-card-title">' + e(episode.title) + '</span><span class="rd-card-text">' + e(episode.hook) + '</span>' +
    '<span class="rd-card-meta">' + episode.technologies.map(id => e(technologyById[id].name)).join(' · ') + '</span></span></a>';
}
export function homeArticleCard(article) {
  return '<a class="rd-article" href="' + e(article.path) + '"><span class="rd-article-media">' + image(article.image, 'IMAGINE ' + article.domain + ' domain art') + '</span>' +
    '<span class="rd-article-copy"><span class="rd-kicker">' + e(article.domain) + '</span><span class="rd-article-title">' + e(article.title) + '</span><span class="rd-card-text">' + e(article.summary) + '</span></span></a>';
}
export function homeDomainCard(technology, index) {
  const href = published.technologies.has(technology.id) ? entityUrl('technologies', technology) : '/explore/';
  return '<a class="rd-domain" href="' + e(href) + '"><span class="rd-domain-media">' + image(technology.image, 'IMAGINE vision of ' + technology.name) + '</span>' +
    '<span class="rd-domain-copy"><span class="rd-domain-head"><span class="rd-card-title">' + e(technology.name) + '</span><span class="rd-number">' + String(index + 1).padStart(2, '0') + '</span></span>' +
    '<span class="rd-card-text">' + e(technology.shortDescription) + '</span></span></a>';
}
export function homeLensTile(mind) {
  return '<a class="rd-lens' + (mind.id === 'ethan' ? ' is-challenge' : '') + '" href="' + e(mind.path) + '"><span class="rd-lens-mark">' + lensIcon(mind.id) + '</span>' +
    '<span class="rd-lens-name">' + e(mind.name) + '</span><span class="rd-lens-question">“' + e(mind.perspective) + '”</span></a>';
}
