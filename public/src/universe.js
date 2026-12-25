import { characters, technologies, episodes } from './content.js';

// Editorial classifications apply to a named capability, never an entire field.
export const maturityLevels = [
  { id:'established', label:'Established', description:'Technology already widely deployed or operational.' },
  { id:'emerging', label:'Emerging', description:'Real systems and deployments exist, but capability or adoption is still developing.' },
  { id:'experimental', label:'Experimental', description:'Active research and prototypes exist, but practical utility remains uncertain or limited.' },
  { id:'imagined', label:'Imagined', description:'A speculative future scenario used by EnterImagine to explore what could become possible.' }
];
const capability = (status, scope, note) => ({status, scope, note});
export const capabilityProfiles = {
  'ai-data': [
    capability('established','GPUs for AI','GPU computing is used for AI training and inference; individual models still need evaluation.'),
    capability('imagined','AI as a dependable discovery partner','The broader future role explored here depends on reliable results and human oversight.')
  ],
  'quantum-computing': [
    capability('experimental','Useful quantum computation on selected problems','Research hardware and algorithms exist; practical advantage must be demonstrated for the specific task.'),
    capability('imagined','Transformative quantum-assisted discovery','Future breakthroughs are questions to explore, not established outcomes.')
  ],
  energy: [
    capability('emerging','Coordinated storage and smart-grid integration','Real systems exist; adoption, resilience and performance depend on the location and design.'),
    capability('imagined','Seamlessly adaptive clean-energy networks','A systems-level future scenario, not a claim that every grid operates this way.')
  ],
  'smart-mobility': [
    capability('established','Driver-assistance features','Available features assist drivers; they do not establish fully autonomous operation.'),
    capability('imagined','Seamless citywide autonomous mobility','A future scenario requiring validated safety, infrastructure and responsible adoption.')
  ],
  'smart-cities': [
    capability('emerging','Connected monitoring of urban infrastructure','Real deployments support selected services; capability and integration vary by city.'),
    capability('imagined','A city operating as one adaptive system','The coordinated future explored here requires governance, privacy and community participation.')
  ],
  biotech: [
    capability('experimental','New molecular treatment approaches under investigation','Research and clinical development are application-specific; safety and benefit require evidence.'),
    capability('imagined','Broad gains in healthy human longevity','An aspirational future scenario, not a demonstrated promise to reverse ageing.')
  ],
  robotics: [
    capability('established','Automation of defined industrial tasks','Robots operate in structured settings; this does not imply general physical intelligence.'),
    capability('imagined','Adaptable assistance across everyday environments','The wider collaboration imagined here depends on safe, dependable operation.')
  ],
  space: [
    capability('established','Satellite Earth observation','Operational observations support science and decisions on Earth.'),
    capability('imagined','Self-sustaining off-world habitats','A long-term exploration scenario with major engineering and resource constraints.')
  ],
  innovation: [
    capability('experimental','Cross-domain prototypes being evaluated','This label applies to early prototypes, not all innovation or a prediction of success.'),
    capability('imagined','Transformative cross-domain breakthroughs','New connections may open possibilities; their benefit must be tested.')
  ]
};
export const episodeCapabilities = {
  'when-gpus-meet-quantum-computing': [
    capability('established','GPUs for AI and scientific computing','Classical GPU workloads are already operational.'),
    capability('experimental','Large-scale useful GPU + quantum workflows','Tools and research exist; repeatable practical advantage is not assumed.'),
    capability('imagined','Transformative discovery breakthroughs','The potential applications in this episode remain possibilities to explore.')
  ],
  'when-mobility-meets-energy': [
    capability('established','Electric mobility and compatible battery swapping','Operating systems exist; compatibility and local infrastructure matter.'),
    capability('emerging','Coordinated storage and smart charging','Capabilities differ between installations.'),
    capability('experimental','Bidirectional grid services from swap stations','Equipment, permissions and operating conditions determine availability.'),
    capability('imagined','Networks balancing transport and grid needs together','An exploration, not a guaranteed outcome.')
  ],
  'when-stations-become-a-network': [
    capability('established','Battery-swap stations serving drivers','Operating networks exist in some regions; compatibility matters.'),
    capability('emerging','Swap stations providing grid services','Pilots and markets exist in parts of China; rules differ by country.'),
    capability('experimental','Coordinated station networks as virtual power plants','Scale, standards and permissions determine what is possible.'),
    capability('imagined','Energy Ports balancing cities, data centers and mobility','A concept, not an existing product.')
  ],
  'when-parking-goes-underground': [
    capability('established','Automated and mechanical parking systems','Operating in cities today; designs and capacity vary.'),
    capability('established','License plate recognition at parking garages','Standard at many garages; privacy rules differ by country.'),
    capability('imagined','A self-moving underground loop that charges while it rotates','An IMAGINE concept, not an existing product; digging, groundwater, fire safety and rescue access are real challenges.')
  ],
  'when-data-centers-heat-our-homes': [
    capability('established','Data-center heat in district heating networks','Operating in Denmark, Finland and Sweden; depends on a heat network nearby.'),
    capability('established','Heat pumps that raise server heat to heating temperature','Standard equipment; electricity use and cost vary.'),
    capability('emerging','Seasonal heat storage','Pilots and early projects; size, ground conditions and cost decide.'),
    capability('imagined','A data tower with servers below and homes above','An IMAGINE concept, not an existing project; grid capacity, safety separation and a backup heat source are real challenges.')
  ],
  'when-the-city-breathes': [
    capability('established','Water squares that store storm water','Operating in Rotterdam; size and drainage decide what they can hold.'),
    capability('established','Towers carrying hundreds of trees','Operating in Milan; cranes, watering and constant care are needed.'),
    capability('emerging','Algae façades that make heat and biomass','A building in Hamburg; still expensive and delicate, with about half of the design output delivered.'),
    capability('imagined','A breathing district that cools itself and reuses every drop of rain','An IMAGINE concept, not an existing project; the city\'s pipes stay as backup.')
  ],
  'when-nothing-goes-to-waste': [
    capability('established','Vacuum pipes that collect trash underground','Operating in parts of Stockholm; easier in new districts.'),
    capability('established','Robots that take products apart for recycling','Operating for some products; most products are not yet designed to be taken apart.'),
    capability('emerging','Concrete that stores captured carbon dioxide','Available today; how much carbon it stores varies by mix and project.'),
    capability('imagined','One robot loop for deliveries and returns with a recovery hub','An IMAGINE concept, not an existing project; tunnel cost and funding are real challenges.')
  ],
  'the-city-we-build-for-our-children': [
    capability('established','Car-free city centers where children walk to school','Operating in Pontevedra, Spain; car traffic in the center fell by about seventy percent.'),
    capability('emerging','Data centers that shift work to match the power supply','Used by some operators today; how much they can shift varies.'),
    capability('emerging','Test cities for connected living','Toyota’s Woven City has just welcomed its first residents.'),
    capability('imagined','One small city with every loop closed and an AI conductor','An IMAGINE blueprint, not an existing project; privacy, security and a backup for the AI are real challenges.')
  ],
  'when-cars-feel-the-road': [
    capability('established','Suspensions that read the road beneath the car','In production cars today; each carmaker keeps its own data.'),
    capability('emerging','Robotaxis that report potholes to road departments','Since April 2026 in five US metro areas, through Waze for Cities.'),
    capability('imagined','One shared live map of the road surface from every car','An IMAGINE scenario, not an existing service; anonymity, consent and repair funding are real challenges.')
  ],
  'when-roads-repair-themselves': [
    capability('established','AI cameras on council vehicles that find potholes','Operating in Moreton Bay, Australia.'),
    capability('emerging','Robots that find and seal cracks','Small trials in England; rules still limit machines working alone on public roads.'),
    capability('emerging','Self-healing asphalt','Test stretches and labs; not yet across whole cities.'),
    capability('imagined','A repair loop that seals every crack before it becomes a pothole','An IMAGINE scenario, not an existing service; money and crews still decide what gets fixed.')
  ],
  'when-roads-talk-back': [
    capability('established','Roadworks trailers that radio warnings to approaching cars','About a thousand on German motorways.'),
    capability('established','Cars that receive and pass on hazard warnings','More than two million Volkswagens, up to 800 meters away.'),
    capability('emerging','Pooled hazard alerts between carmakers and road authorities','Shared across Europe; many warnings still stay inside one brand’s cloud.'),
    capability('imagined','A fully connected road where every warning arrives before the danger','An IMAGINE scenario, not an existing service; trust, privacy and coverage are real challenges.')
  ]
};

// Curated intersections are editorial paths; they do not assert equal maturity or advantage.
export const intersections = [
  { technology:'ai-data', related:['quantum-computing','robotics'], context:'Different computing approaches and physical intelligence; useful hybrid quantum advantage remains a research question.' },
  { technology:'energy', related:['smart-mobility','smart-cities'], context:'Power, charging and urban infrastructure already intersect; deeper coordination varies by system.' },
  { technology:'biotech', related:['ai-data','quantum-computing'], context:'Data tools support biological research; quantum-assisted discovery is an experimental direction.' },
  { technology:'space', related:['robotics','energy'], context:'Exploration depends on autonomous tools and dependable power; off-world systems face distinct constraints.' },
  { technology:'innovation', related:technologies.filter(t=>t.id!=='innovation').map(t=>t.id), context:'An editorial lens across every domain. Each idea needs its own evidence and implementation path.' }
];
export const futureEpisodeCategories = ['energy','biotech','smart-mobility','robotics','space'];
export const hubDefinitions = [
  { kind:'hubs', entity:{id:'minds',name:'Who we are',path:'/who-we-are/',description:'The Founding Minds: a group of technology enthusiasts who want to future-proof the way we live, by connecting the technologies we already have.'} },
  { kind:'hubs', entity:{id:'explore',name:'Explore the Universe',path:'/explore/',description:'Nine technology domains. Countless human possibilities. Discover the connections that could shape what comes next.'} },
  { kind:'hubs', entity:{id:'episodes',name:'Episodes',path:'/episodes/',description:'What If? explorations where technology, imagination and human possibility meet.'} }
];
export function universeConnections(kind, entity) {
  let mindIds=[], technologyIds=[], episodeIds=[];
  if (kind==='characters') {
    technologyIds=entity.technologies;
    episodeIds=entity.episodes;
    mindIds=episodes.filter(ep=>episodeIds.includes(ep.id)).flatMap(ep=>[...ep.characters,...ep.supportingCharacters]);
  } else if (kind==='technologies') {
    episodeIds=entity.episodes;
    technologyIds=entity.relatedTechnologies;
    mindIds=[...entity.characters,...episodes.filter(ep=>episodeIds.includes(ep.id)).flatMap(ep=>[...ep.characters,...ep.supportingCharacters])];
  } else if (kind==='episodes') {
    mindIds=[...entity.characters,...entity.supportingCharacters];
    technologyIds=entity.technologies;
    episodeIds=entity.relatedEpisodes;
  }
  const pick=(collection, ids, limit)=>[...new Set(ids)].filter(id=>id!==entity.id).slice(0,limit).map(id=>collection.find(item=>item.id===id));
  return {characters:pick(characters,mindIds,3),technologies:pick(technologies,technologyIds,3),episodes:pick(episodes,episodeIds,1)};
}
