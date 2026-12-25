import { initializeNavigation } from './navigation.js';
import { characters, technologies, episodes, assets } from './content.js';
import { characterCard, technologyCard, episodeFeature } from './components.js';

document.querySelector('.hero-image').src = assets.hero;
document.querySelector('#mind-cards').innerHTML = characters.map(characterCard).join('');
document.querySelector('#technology-cards').innerHTML = technologies.map(technologyCard).join('');
document.querySelector('#featured-episode').innerHTML = episodeFeature([...episodes].sort((a, b) => b.number - a.number)[0]);

initializeNavigation();
