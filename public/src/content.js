// Local, self-hosted assets (no third-party image hosts).
export const assets = {
  hero: '/assets/hero-skyline.webp',
  'ai-data': '/assets/technology/ai-data.webp',
  'quantum-computing': '/assets/technology/quantum-computing.webp',
  energy: '/assets/technology/energy.webp',
  'smart-mobility': '/assets/technology/smart-mobility.webp',
  'smart-cities': '/assets/technology/smart-cities.webp',
  biotech: '/assets/technology/biotech.webp',
  robotics: '/assets/technology/robotics.webp',
  space: '/assets/technology/space.webp',
  innovation: '/assets/technology/innovation.webp'
};
const episodeId = 'when-gpus-meet-quantum-computing';
export const characters = [
  { id: 'dali', slug: 'connect-the-systems', name: "Connect the systems", role: 'Lens', tagline: "Connects the systems.", focus: ['Smart Mobility', 'Energy', 'Future Systems'], description: "Looks at how technology, infrastructure and human needs work together as one system.", perspective: "What happens when technologies stop working alone?", technologies: ['smart-mobility', 'energy', 'smart-cities'], episodes: ['when-mobility-meets-energy', 'when-stations-become-a-network', 'when-parking-goes-underground', 'when-data-centers-heat-our-homes', 'when-the-city-breathes', 'when-nothing-goes-to-waste', 'the-city-we-build-for-our-children', 'when-cars-feel-the-road', 'when-roads-repair-themselves', 'when-roads-talk-back'] },
  { id: 'sofia', slug: 'explore-intelligence', name: "Explore intelligence", role: 'Lens', tagline: "Explores intelligence.", focus: ['AI', 'Data', 'Digital Intelligence'], description: "Looks at how intelligence, data and human creativity can work together to help people think and decide better.", perspective: "How can AI and data help people think and decide better?", technologies: ['ai-data', 'robotics', 'innovation'], episodes: [episodeId, 'when-data-centers-heat-our-homes', 'when-nothing-goes-to-waste', 'the-city-we-build-for-our-children', 'when-cars-feel-the-road', 'when-roads-repair-themselves', 'when-roads-talk-back'] },
  { id: 'leo', slug: 'push-the-science', name: "Push the science", role: 'Lens', tagline: "Pushes the science.", focus: ['Quantum Computing', 'Advanced Science', 'Future Computing'], description: "Looks beyond the limits of today\u2019s computing and science, following the evidence.", perspective: "What becomes possible beyond the limits we know today?", technologies: ['quantum-computing', 'space'], episodes: [episodeId] },
  { id: 'maya', slug: 'care-for-life', name: "Care for life", role: 'Lens', tagline: "Cares for life.", focus: ['Biotech', 'Health', 'Human Longevity'], description: "Looks at health, biology and life itself, working with nature rather than against it.", perspective: "How do we live longer, healthier lives, with nature rather than against it?", technologies: ['biotech'], episodes: ['when-the-city-breathes'] },
  { id: 'ethan', slug: 'challenge-the-idea', name: "Challenge the idea", role: 'Lens', tagline: "Challenges the assumptions.", focus: ['Risk & Ethics', 'Economics & Scalability', 'Technology Adoption', 'Critical Thinking'], description: "Questions assumptions, exposes trade-offs and tests whether an idea can work responsibly in the real world.", perspective: "But what are we missing?", technologies: ['innovation'], episodes: [episodeId, 'when-mobility-meets-energy', 'when-stations-become-a-network', 'when-parking-goes-underground', 'when-data-centers-heat-our-homes', 'when-the-city-breathes', 'when-nothing-goes-to-waste', 'the-city-we-build-for-our-children', 'when-cars-feel-the-road', 'when-roads-repair-themselves', 'when-roads-talk-back'] }
].map(character => ({ ...character, portrait: null, path: '/who-we-are/#' + character.slug }));
// The Founding Minds are an idea, not five people: each former character is now one of five lenses (decided 26 Dec 2026).

// Broad editorial labels, not predictions of deployment dates.
const domain = (id, name, shortDescription, characters, relatedTechnologies, maturity, horizon) => ({
  id, name, shortDescription, description: shortDescription, image: assets[id],
  characters, relatedTechnologies, maturity, horizon,
  episodes: ({ 'ai-data': [episodeId, 'when-data-centers-heat-our-homes', 'the-city-we-build-for-our-children', 'when-cars-feel-the-road', 'when-roads-talk-back'], 'quantum-computing': [episodeId], energy: ['when-mobility-meets-energy', 'when-stations-become-a-network', 'when-data-centers-heat-our-homes', 'when-the-city-breathes', 'the-city-we-build-for-our-children'], 'smart-mobility': ['when-mobility-meets-energy', 'when-parking-goes-underground', 'when-cars-feel-the-road', 'when-roads-talk-back'], 'smart-cities': ['when-stations-become-a-network', 'when-parking-goes-underground', 'when-data-centers-heat-our-homes', 'when-the-city-breathes', 'when-nothing-goes-to-waste', 'the-city-we-build-for-our-children', 'when-cars-feel-the-road', 'when-roads-repair-themselves', 'when-roads-talk-back'], biotech: ['when-the-city-breathes'], robotics: ['when-nothing-goes-to-waste', 'when-roads-repair-themselves'], innovation: ['when-nothing-goes-to-waste', 'when-roads-repair-themselves'] })[id] || [],
  path: '/explore/' + id + '/'
});
export const technologies = [
  domain('ai-data', 'AI & Data', 'Intelligence, creativity and new ways to solve problems.', ['sofia'], ['quantum-computing', 'robotics', 'innovation'], 'Established tools; evolving capabilities', 'Today and beyond'),
  domain('quantum-computing', 'Quantum Computing', 'Exploring a different way to compute the seemingly impossible.', ['leo'], ['ai-data', 'biotech', 'energy'], 'Emerging research', 'Experimental and longer term'),
  domain('energy', 'Energy', 'Cleaner power and the systems that could sustain our future.', ['dali'], ['smart-cities', 'smart-mobility'], 'Deployed and developing systems', 'Today and beyond'),
  domain('smart-mobility', 'Smart Mobility', 'Connecting people and places with more thoughtful movement.', ['dali'], ['energy', 'smart-cities'], 'Deployed and developing systems', 'Today and beyond'),
  domain('smart-cities', 'Smart Cities', 'Technology working together for more livable places.', ['dali'], ['energy', 'smart-mobility', 'ai-data'], 'Varies by city and system', 'Today and beyond'),
  domain('biotech', 'Biotech', 'Understanding life to imagine healthier human futures.', ['maya'], ['ai-data', 'quantum-computing'], 'Established science; emerging applications', 'Today and longer term'),
  domain('robotics', 'Robotics', 'Exploring how people and machines could work together.', ['sofia'], ['ai-data', 'smart-mobility'], 'Deployed tools; emerging capabilities', 'Today and beyond'),
  domain('space', 'Space', 'New horizons for discovery, science and human possibility.', ['leo'], ['robotics', 'energy'], 'Active exploration; speculative habitats', 'Today and longer term'),
  domain('innovation', 'Innovation', 'Connecting bold ideas with responsible real-world possibilities.', ['sofia', 'ethan'], ['ai-data', 'biotech', 'energy'], 'Varies by idea', 'Today and beyond')
];
export const episodes = [{
  id: episodeId, slug: episodeId, title: 'When GPUs Meet Quantum Computing',
  hook: 'What could become possible when two different ways of computing work together?',
  summary: 'Explore what could become possible when GPU-driven classical computing and emerging quantum computing are combined in hybrid systems.',
  number: 1, videoUrl: 'https://youtu.be/xQNSC8A-gUE', videoId: 'xQNSC8A-gUE', videoProvider: 'youtube',
  status: 'Published on YouTube',
  musicCredit: { attribution: '“Discovery” by Scott Buckley — released under CC BY 4.0.',
    website: 'https://www.scottbuckley.com.au', trackUrl: 'https://www.scottbuckley.com.au/library/discovery/',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    adaptation: 'Music excerpt edited, ducked beneath narration, and faded.' }, technologies: ['ai-data', 'quantum-computing'],
  characters: ['sofia', 'leo'], supportingCharacters: ['ethan'],
  classification: { maturity: 'Emerging research', horizon: 'Near-term experiments; longer-term possibilities' },
  applications: ['Drug discovery', 'Materials science', 'Optimization', 'Energy systems', 'Climate modeling', 'AI / scientific discovery'],
  currentReality: 'GPUs support AI and scientific computing. Quantum computing remains an emerging field, and hybrid approaches are being explored.',
  futurePossibility: 'Could hybrid systems help us discover better medicines, new materials or more efficient energy systems?',
  realismNotes: 'Where would a quantum approach offer a useful advantage and what would it cost? Error correction, scale, economics, adoption and ethics all matter. These applications are possibilities to explore, not promised breakthroughs.',
  whatIfQuestion: 'What if different ways of computing could open new possibilities for human wellbeing?',
  artwork: '/assets/episodes/when-gpus-meet-quantum-computing.webp',
  artworkAlt: 'Illustrative GPU server racks linked by streams of light to a quantum computer, from IMAGINE Episode 001',
  relatedEpisodes: [], path: '/episodes/' + episodeId + '/'
}, {
  "id": "when-mobility-meets-energy",
  "slug": "when-mobility-meets-energy",
  "number": 2,
  "title": "When Mobility Meets Energy",
  "hook": "What if mobility helped balance the grid?",
  "summary": "Electric mobility changes when and where we need electricity. Explore how battery swapping, storage and smart charging could connect reliable transport with a more flexible energy system.",
  "videoProvider": "youtube",
  "videoId": "P87-QVoEYeo",
  "videoUrl": "https://youtu.be/P87-QVoEYeo",
  "status": "Published on YouTube",
  "artwork": "/assets/episodes/when-mobility-meets-energy.webp",
  "artworkAlt": "Illustrative battery-swap station with rooftop solar and an electric car, from IMAGINE Episode 002",
  "perspectiveLabel": "Editorial perspectives",
  "characters": [
    "dali"
  ],
  "supportingCharacters": [
    "ethan"
  ],
  "technologies": [
    "smart-mobility",
    "energy"
  ],
  "classification": {
    "maturity": "Operating systems; emerging integration",
    "horizon": "Today and future possibilities"
  },
  "applications": [
    "Reliable electric transport",
    "Flexible battery charging",
    "Energy storage",
    "Coordinated infrastructure"
  ],
  "currentReality": "Electric vehicles, charging infrastructure and compatible battery-swapping systems already operate. The ability to provide grid services depends on each installation, its equipment and permissions.",
  "futurePossibility": "Could coordinated stations charge batteries when supply is available and support the grid while keeping enough packs ready for drivers?",
  "realismNotes": "A battery cannot serve every need at once. Ready packs, safety, battery wear, cost and grid permissions determine whether a combined system is useful. Smart charging is another source of flexibility.",
  "whatIfQuestion": "What if keeping us moving could also help balance the grid?",
  "musicCredit": {
    "attribution": "“Discovery” by Scott Buckley. Released under Creative Commons Attribution 4.0 International (CC BY 4.0).",
    "website": "https://www.scottbuckley.com.au/",
    "trackUrl": "https://www.scottbuckley.com.au/library/discovery/",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "adaptation": "Music excerpt edited, ducked beneath narration, and faded."
  },
  "relatedEpisodes": [
    "when-gpus-meet-quantum-computing"
  ],
  "path": "/episodes/when-mobility-meets-energy/"
}, {
  "id": "when-stations-become-a-network",
  "slug": "when-stations-become-a-network",
  "number": 3,
  "title": "When Stations Become a Network",
  "hook": "What if stations could work together?",
  "summary": "One battery-swap station can store energy and give some back. Episode 003 asks what happens when many stations act as one: a network that keeps drivers moving while helping a grid under new pressure from AI and renewable power.",
  "videoProvider": "youtube",
  "videoId": "VZLM67NbZdQ",
  "videoUrl": "https://youtu.be/VZLM67NbZdQ",
  "status": "Published on YouTube",
  "artwork": "/assets/episodes/when-stations-become-a-network.webp",
  "artworkAlt": "Illustrative network of connected Energy Ports at night, from IMAGINE Episode 003",
  "perspectiveLabel": "Editorial perspectives",
  "characters": [
    "dali"
  ],
  "supportingCharacters": [
    "ethan"
  ],
  "technologies": [
    "energy",
    "smart-cities"
  ],
  "classification": {
    "maturity": "Operating pilots; emerging networks",
    "horizon": "Today and future possibilities"
  },
  "applications": [
    "Grid balancing",
    "Virtual power plants",
    "Local renewable storage",
    "Battery health and recycling"
  ],
  "currentReality": "Networks of battery-swap stations already take part in grid services in parts of China, responding to dispatch signals within seconds while continuing to serve drivers.",
  "futurePossibility": "Could coordinated stations become a distributed power reserve for cities, absorbing surplus solar and wind and smoothing sudden swings in demand?",
  "realismNotes": "Energy Ports are a concept, not an existing product. Grid rules, open battery standards, safety, battery wear and cost decide whether such networks can grow beyond pilots.",
  "whatIfQuestion": "What if thousands of small stations could act together as one power plant?",
  "relatedEpisodes": [
    "when-mobility-meets-energy"
  ],
  "path": "/episodes/when-stations-become-a-network/"
}, {
  "id": "when-parking-goes-underground",
  "slug": "when-parking-goes-underground",
  "number": 4,
  "title": "When Parking Goes Underground",
  "hook": "What if the best parking space is the one you never see?",
  "summary": "Surface parking takes up some of the most valuable land in our cities. Episode 004 imagines a glass pavilion on a city square: you drive in, step out, and the whole bay sinks below the street. Underground, a loop of ten self-moving bays keeps charging and brings your car back up, already facing the exit.",
  "videoProvider": "youtube",
  "videoId": "1jCs3TcN6uo",
  "videoUrl": "https://youtu.be/1jCs3TcN6uo",
  "status": "Published on YouTube",
  "artwork": "/assets/episodes/when-parking-goes-underground.webp",
  "artworkAlt": "Illustrative glass parking pavilion with an underground loop of car bays, from IMAGINE Episode 004",
  "perspectiveLabel": "Editorial perspectives",
  "characters": [
    "dali"
  ],
  "supportingCharacters": [
    "ethan"
  ],
  "technologies": [
    "smart-cities",
    "smart-mobility"
  ],
  "classification": {
    "maturity": "Automated parking operating; loop pavilion is a concept",
    "horizon": "Today and future possibilities"
  },
  "applications": [
    "Automated and mechanical parking",
    "License plate recognition",
    "Charging while parked",
    "Streets and squares returned to people"
  ],
  "currentReality": "Automated and mechanical parking systems already operate in cities today, and license plate recognition is standard at many parking garages.",
  "futurePossibility": "Could a drive-in, walk-away pavilion with a self-moving underground loop free city squares for trees, walkways and people while cars keep charging below?",
  "realismNotes": "The self-moving loop pavilion, its charging rail and the space figures shown are an IMAGINE concept, not an existing product. Digging costs, groundwater, fire safety and rescue access are real challenges that would need to be solved.",
  "whatIfQuestion": "What if the best parking space is the one you never see?",
  "relatedEpisodes": [
    "when-stations-become-a-network",
    "when-mobility-meets-energy"
  ],
  "path": "/episodes/when-parking-goes-underground/"
}, {
  "id": "when-data-centers-heat-our-homes",
  "slug": "when-data-centers-heat-our-homes",
  "number": 5,
  "title": "When Data Centers Heat Our Homes",
  "hook": "What if the cloud kept you warm?",
  "summary": "Almost every watt a server uses ends up as heat. Most of it is blown into the sky while homes nearby burn gas to stay warm. Episode 005 follows the heat and imagines a neighborhood built around its own data center: servers on the lower floors, homes above and a warm-water loop to the blocks around it.",
  "videoProvider": "youtube",
  "videoId": "DrPa-LhUmhE",
  "videoUrl": "https://youtu.be/DrPa-LhUmhE",
  "status": "Published on YouTube",
  "artwork": "/assets/episodes/when-data-centers-heat-our-homes.webp",
  "artworkAlt": "Illustrative cutaway of a data tower with servers on the lower floors and warm homes above on a snowy square, from IMAGINE Episode 005",
  "perspectiveLabel": "Editorial perspectives",
  "characters": [
    "dali",
    "sofia"
  ],
  "supportingCharacters": [
    "ethan"
  ],
  "technologies": [
    "energy",
    "smart-cities",
    "ai-data"
  ],
  "classification": {
    "maturity": "Data-center heat reuse operating; data tower is a concept",
    "horizon": "Today and future possibilities"
  },
  "applications": [
    "Data-center heat reuse",
    "District heating networks",
    "Heat pumps",
    "Seasonal heat storage"
  ],
  "currentReality": "Data-center heat already warms homes through district heating in Denmark, Finland and Sweden. In Odense about 9,000 homes are heated this way. EU and German rules now push large data centers to reuse their heat.",
  "futurePossibility": "Could a neighborhood be designed around its own data center, with servers below, homes above, a warm-water loop to the blocks around it and summer heat stored under the square for winter?",
  "realismNotes": "The data tower, its warm-water loop, the seasonal heat store and the Energy Port backup are an IMAGINE concept, not an existing project. A strong grid connection, safe separation of servers, batteries and homes and a backup heat source if the data center leaves are real challenges.",
  "whatIfQuestion": "What if the cloud kept you warm?",
  "musicCredit": {
    "attribution": "“Discovery” by Scott Buckley. Released under Creative Commons Attribution 4.0 International (CC BY 4.0).",
    "website": "https://www.scottbuckley.com.au/",
    "trackUrl": "https://www.scottbuckley.com.au/library/discovery/",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "adaptation": "Music excerpt edited, ducked beneath narration, and faded."
  },
  "relatedEpisodes": [
    "when-the-city-breathes",
    "when-parking-goes-underground"
  ],
  "path": "/episodes/when-data-centers-heat-our-homes/"
}, {
  "id": "when-the-city-breathes",
  "slug": "when-the-city-breathes",
  "number": 6,
  "title": "When the City Breathes",
  "hook": "What if every building were alive?",
  "summary": "Heatwaves bake the streets and summer storms overflow the drains. Episode 006 brings three living buildings together in one neighborhood: algae panels and trees on the walls, every roof and square catching rain and a cistern under the square that waters the plants and cools the servers.",
  "videoProvider": "youtube",
  "videoId": "xO_9WemSmPA",
  "videoUrl": "https://youtu.be/xO_9WemSmPA",
  "status": "Published on YouTube",
  "artwork": "/assets/episodes/when-the-city-breathes.webp",
  "artworkAlt": "Illustrative aerial view at dusk of a green glass tower topped with trees beside a square with fountains, from IMAGINE Episode 006",
  "perspectiveLabel": "Editorial perspectives",
  "characters": [
    "dali",
    "maya"
  ],
  "supportingCharacters": [
    "ethan"
  ],
  "technologies": [
    "smart-cities",
    "energy",
    "biotech"
  ],
  "classification": {
    "maturity": "Algae façades, forest towers and water squares exist; the breathing district is a concept",
    "horizon": "Today and future possibilities"
  },
  "applications": [
    "Algae façades",
    "Trees on buildings",
    "Water squares",
    "Rainwater reuse"
  ],
  "currentReality": "In Hamburg an apartment building grows algae in its glass panels, in Milan two towers carry more than seven hundred trees and in Rotterdam a square holds up to 1.8 million liters of storm water. Each exists today, but separately.",
  "futurePossibility": "Could one neighborhood do all three at once: algae and trees on every wall, rain caught by every roof and square and stored water that cools the streets and the servers?",
  "realismNotes": "Algae façades are still expensive and delicate and the Hamburg building delivered about half of its design output. Trees on towers need cranes, watering and constant care. No building can make all its own water, so the city's pipes stay as backup. The breathing district is an IMAGINE concept, not an existing project.",
  "whatIfQuestion": "What if every building were alive?",
  "musicCredit": {
    "attribution": "“Discovery” by Scott Buckley. Released under Creative Commons Attribution 4.0 International (CC BY 4.0).",
    "website": "https://www.scottbuckley.com.au/",
    "trackUrl": "https://www.scottbuckley.com.au/library/discovery/",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "adaptation": "Music excerpt edited, ducked beneath narration, and faded."
  },
  "relatedEpisodes": [
    "when-data-centers-heat-our-homes",
    "when-nothing-goes-to-waste"
  ],
  "path": "/episodes/when-the-city-breathes/"
},
{
  "id": "when-nothing-goes-to-waste",
  "slug": "when-nothing-goes-to-waste",
  "number": 7,
  "title": "When Nothing Goes to Waste",
  "hook": "What if a city never threw anything away?",
  "summary": "Every week trucks haul our trash out of town and most of it is never used again. Episode 007 imagines one loop under the streets: robot pods deliver parcels to every building, carry waste and broken things back to a recovery hub and send materials back to the makers.",
  "videoProvider": "youtube",
  "videoId": "1UxO2BE_eug",
  "videoUrl": "https://youtu.be/1UxO2BE_eug",
  "status": "Published on YouTube",
  "artwork": "/assets/episodes/when-nothing-goes-to-waste.webp",
  "artworkAlt": "Illustrative evening street where people look down through a glowing glass panel in the pavement at robot pods in a tunnel below, from IMAGINE Episode 007",
  "perspectiveLabel": "Editorial perspectives",
  "characters": [
    "dali",
    "sofia"
  ],
  "supportingCharacters": [
    "ethan"
  ],
  "technologies": [
    "smart-cities",
    "robotics",
    "innovation"
  ],
  "classification": {
    "maturity": "Vacuum waste collection, recycling robots and CO₂-storing concrete exist; the robot loop is a concept",
    "horizon": "Today and future possibilities"
  },
  "applications": [
    "Underground waste collection",
    "Recycling robots",
    "Buildings as material banks",
    "CO₂-storing concrete"
  ],
  "currentReality": "In parts of Stockholm trash already travels underground through vacuum pipes. Apple's recycling robot Daisy can take apart about two hundred iPhones an hour. New concrete can lock captured carbon dioxide into stone.",
  "futurePossibility": "Could one loop under the streets deliver everything a building needs and bring back everything it no longer uses, so a town keeps its materials in use?",
  "realismNotes": "Tunnels are costly and far easier to build in a new district than under an old city; in Switzerland, planning for the Cargo sous terrain freight tunnels was paused in 2025 because its private funding was not secured. Most products are not yet designed to be taken apart and some waste will always leave town. The robot loop and recovery hub are an IMAGINE concept; zero waste is a direction, not a promise.",
  "whatIfQuestion": "What if a city never threw anything away?",
  "musicCredit": {
    "attribution": "“Discovery” by Scott Buckley. Released under Creative Commons Attribution 4.0 International (CC BY 4.0).",
    "website": "https://www.scottbuckley.com.au/",
    "trackUrl": "https://www.scottbuckley.com.au/library/discovery/",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "adaptation": "Music excerpt edited, ducked beneath narration, and faded."
  },
  "relatedEpisodes": [
    "when-the-city-breathes",
    "the-city-we-build-for-our-children"
  ],
  "path": "/episodes/when-nothing-goes-to-waste/"
},
{
  "id": "the-city-we-build-for-our-children",
  "slug": "the-city-we-build-for-our-children",
  "number": 8,
  "title": "The City We Build for Our Children",
  "hook": "What city would you build for your children?",
  "summary": "Over seven episodes we imagined a city piece by piece. Episode 008 puts it all together: we follow Mia through one day in 2050 in a small city of five thousand people where every loop is closed.",
  "videoProvider": "youtube",
  "videoId": "wEknSOCv54Y",
  "videoUrl": "https://youtu.be/wEknSOCv54Y",
  "status": "Published on YouTube",
  "artwork": "/assets/episodes/the-city-we-build-for-our-children.webp",
  "artworkAlt": "Illustrative view at sunrise from a child’s bedroom window over a green city of planted towers and a car-free park, from IMAGINE Episode 008",
  "perspectiveLabel": "Editorial perspectives",
  "characters": [
    "dali",
    "sofia"
  ],
  "supportingCharacters": [
    "ethan"
  ],
  "technologies": [
    "smart-cities",
    "energy",
    "ai-data"
  ],
  "classification": {
    "maturity": "Car-free centers and test cities exist; the closed-loop city is a blueprint",
    "horizon": "Today and future possibilities"
  },
  "applications": [
    "Car-free city centers",
    "Flexible data center power",
    "Shared heat and water loops",
    "An AI conductor with people in charge"
  ],
  "currentReality": "In Pontevedra, Spain, the center gave its streets back to people: car traffic fell by about seventy percent and most children walk to school, many of them on their own. Test cities such as Toyota’s Woven City in Japan have just welcomed their first residents.",
  "futurePossibility": "Could one small city join computing, movement, power, heat, water and materials into loops that close, with one AI conductor balancing them hour by hour?",
  "realismNotes": "No city works like this yet. A city like this needs strong privacy and security, a backup for when the AI fails and residents who decide together how it runs. The city shown here is an IMAGINE blueprint to aim for, not an existing project.",
  "whatIfQuestion": "What city would you build for your children?",
  "musicCredit": {
    "attribution": "“Discovery” by Scott Buckley. Released under Creative Commons Attribution 4.0 International (CC BY 4.0).",
    "website": "https://www.scottbuckley.com.au/",
    "trackUrl": "https://www.scottbuckley.com.au/library/discovery/",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "adaptation": "Music excerpt edited, ducked beneath narration, and faded."
  },
  "relatedEpisodes": [
    "when-nothing-goes-to-waste",
    "when-cars-feel-the-road"
  ],
  "path": "/episodes/the-city-we-build-for-our-children/"
},
{
  "id": "when-cars-feel-the-road",
  "slug": "when-cars-feel-the-road",
  "number": 9,
  "title": "When Cars Feel the Road",
  "hook": "What if every car helped fix the road?",
  "summary": "A car hits a pothole it never saw coming and the repair crew comes weeks later. Episode 009 starts the road network arc: cars that already feel every bump share what they find, building one live map of the road surface for the city.",
  "videoProvider": "youtube",
  "videoId": "-DfnZyEwDgs",
  "videoUrl": "https://youtu.be/-DfnZyEwDgs",
  "status": "Published on YouTube",
  "artwork": "/assets/episodes/when-cars-feel-the-road.webp",
  "artworkAlt": "Illustrative rainy night street where a car splashes through a pothole under old streetlights, from IMAGINE Episode 009",
  "perspectiveLabel": "Editorial perspectives",
  "characters": [
    "dali",
    "sofia"
  ],
  "supportingCharacters": [
    "ethan"
  ],
  "technologies": [
    "smart-mobility",
    "smart-cities",
    "ai-data"
  ],
  "classification": {
    "maturity": "Road-scanning suspensions and pothole reporting exist; the shared road map is a concept",
    "horizon": "Today and future possibilities"
  },
  "applications": [
    "Road-reading suspensions",
    "Pothole reporting by robotaxis",
    "A live road-surface map",
    "Early crack sealing"
  ],
  "currentReality": "Since 2013 some luxury cars have scanned the road ahead with a stereo camera to prepare their suspension. Since April 2026, Waymo robotaxis in five US metro areas flag potholes to road departments through Waze for Cities.",
  "futurePossibility": "Could every car add to one live map of the road surface, so crews seal a crack weeks before it becomes a hole?",
  "realismNotes": "The building blocks exist, but nobody has joined them yet. Carmakers each keep their own road data. A road map is also a map of where people drive, so it must stay anonymous and shared only with consent. Finding damage is easier than paying to fix it. The shared road map is an IMAGINE scenario, not an existing service.",
  "whatIfQuestion": "What if every car helped fix the road?",
  "musicCredit": {
    "attribution": "“Discovery” by Scott Buckley. Released under Creative Commons Attribution 4.0 International (CC BY 4.0).",
    "website": "https://www.scottbuckley.com.au/",
    "trackUrl": "https://www.scottbuckley.com.au/library/discovery/",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "adaptation": "Music excerpt edited, ducked beneath narration, and faded."
  },
  "relatedEpisodes": [
    "the-city-we-build-for-our-children",
    "when-roads-repair-themselves"
  ],
  "path": "/episodes/when-cars-feel-the-road/"
},
{
  "id": "when-roads-repair-themselves",
  "slug": "when-roads-repair-themselves",
  "number": 10,
  "title": "When Roads Repair Themselves",
  "hook": "What if roads could repair themselves?",
  "summary": "Every pothole starts as a crack. Episode 010 continues the road network arc: trucks and robots that find and seal cracks, asphalt that heals when heated and a repair loop that fixes the road before the pothole ever forms.",
  "videoProvider": "youtube",
  "videoId": "vMWfAR8mA7c",
  "videoUrl": "https://youtu.be/vMWfAR8mA7c",
  "status": "Published on YouTube",
  "artwork": "/assets/episodes/when-roads-repair-themselves.webp",
  "artworkAlt": "Illustrative quiet street at night where a glowing line runs along a crack in the asphalt as it closes, from IMAGINE Episode 010",
  "perspectiveLabel": "Editorial perspectives",
  "characters": [
    "dali",
    "sofia"
  ],
  "supportingCharacters": [
    "ethan"
  ],
  "technologies": [
    "smart-cities",
    "robotics",
    "innovation"
  ],
  "classification": {
    "maturity": "Crack-sealing robots and self-healing asphalt are in trials; the repair loop is a concept",
    "horizon": "Today and future possibilities"
  },
  "applications": [
    "AI pothole detection",
    "Crack-sealing robots",
    "Self-healing asphalt",
    "Early, low-cost repair"
  ],
  "currentReality": "In Moreton Bay, Australia, cameras on the council’s recycling trucks spot potholes and send them to the repair crews. In England, a robot called ARRES finds cracks with AI and seals them. In the Netherlands, a test road was laid with asphalt containing fine steel fibers that an induction coil can heat to close the cracks.",
  "futurePossibility": "Could a crack felt by a car tonight be sealed by a small robot the same night, before winter frost turns it into a hole?",
  "realismNotes": "The robot trials are small and rules still limit machines working alone on public roads. Self-healing asphalt works on test stretches and in labs, not yet across whole cities. Britain alone has a road repair backlog of about £16 billion, so money and crews still decide what gets fixed. The repair loop is an IMAGINE scenario, not an existing service.",
  "whatIfQuestion": "What if roads could repair themselves?",
  "musicCredit": {
    "attribution": "“Discovery” by Scott Buckley. Released under Creative Commons Attribution 4.0 International (CC BY 4.0).",
    "website": "https://www.scottbuckley.com.au/",
    "trackUrl": "https://www.scottbuckley.com.au/library/discovery/",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "adaptation": "Music excerpt edited, ducked beneath narration, and faded."
  },
  "relatedEpisodes": [
    "when-cars-feel-the-road",
    "when-roads-talk-back"
  ],
  "path": "/episodes/when-roads-repair-themselves/"
},
{
  "id": "when-roads-talk-back",
  "slug": "when-roads-talk-back",
  "number": 11,
  "title": "When Roads Talk Back",
  "hook": "What if the road could warn you before you see the danger?",
  "summary": "The road learned to see, then to heal. Episode 011 continues the road network arc: roadworks, cars and traffic lights that talk to each other, so a warning reaches you before the danger does.",
  "videoProvider": "youtube",
  "videoId": "YfFTTyjFn88",
  "videoUrl": "https://youtu.be/YfFTTyjFn88",
  "status": "Published on YouTube",
  "artwork": "/assets/episodes/when-roads-talk-back.webp",
  "artworkAlt": "Illustrative empty street at night where glowing rings spread across the asphalt like a signal, from IMAGINE Episode 011",
  "perspectiveLabel": "Lenses",
  "characters": [
    "dali",
    "sofia"
  ],
  "supportingCharacters": [
    "ethan"
  ],
  "technologies": [
    "smart-mobility",
    "smart-cities",
    "ai-data"
  ],
  "classification": {
    "maturity": "Roadside radios and car-to-car warnings exist; the fully connected road is a concept",
    "horizon": "Today and future possibilities"
  },
  "applications": [
    "Roadworks warnings by radio",
    "Car-to-car hazard alerts",
    "Shared slippery-road alerts",
    "Green lights ahead for ambulances"
  ],
  "currentReality": "On German motorways, about a thousand roadworks trailers carry small radios that warn approaching cars directly, with no internet needed. More than two million Volkswagens can hear those warnings and pass on their own, up to 800 meters away.",
  "futurePossibility": "Could the live road map talk back: suspension ready for the pothole, a gentle slowdown before the ice and a school street that warns of a child behind a parked bus?",
  "realismNotes": "Europe's roadside radios and the US choice of C-V2X use different systems and many warnings still stay inside one brand's own cloud. Every message must be trusted so no one can fake a red light, location data must stay anonymous and coverage is still patchy. The fully connected road is an IMAGINE scenario, not an existing service.",
  "whatIfQuestion": "What if the road could warn you before you see the danger?",
  "musicCredit": {
    "attribution": "“Discovery” by Scott Buckley. Released under Creative Commons Attribution 4.0 International (CC BY 4.0).",
    "website": "https://www.scottbuckley.com.au/",
    "trackUrl": "https://www.scottbuckley.com.au/library/discovery/",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "adaptation": "Music excerpt edited, ducked beneath narration, and faded."
  },
  "relatedEpisodes": [
    "when-roads-repair-themselves",
    "when-cars-feel-the-road"
  ],
  "path": "/episodes/when-roads-talk-back/"
}];
export const characterById = Object.fromEntries(characters.map(item => [item.id, item]));
export const technologyById = Object.fromEntries(technologies.map(item => [item.id, item]));
