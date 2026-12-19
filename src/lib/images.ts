/*
  All photos: Unsplash (free Unsplash License, commercial use allowed, no attribution required).
  These are STAND-IN photos. Replace each `src` with Bhoomi Nirman's own project photos
  (put files in /public/images and use "/images/your-file.jpg") before launch.
*/
const u = (id: string, w = 2000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export type Img = { src: string; alt: string };

export const img = {
  waterPark: { src: u("photo-1781735562676-46df9b3bbf59"), alt: "Water park with colourful slides and pools" },
  waterSlides: { src: u("photo-1781914745792-bb52a85fc3e2"), alt: "Water slide tower over a blue pool" },
  waterParkPalms: { src: u("photo-1739295194212-0602c4d1e797"), alt: "Water park slide with palm trees" },
  waterParkWide: { src: u("photo-1642717841683-c0323214617c"), alt: "Water park with multiple water slides" },
  slideRide: { src: u("photo-1646207683942-971653b6f6c2"), alt: "Rider coming down a water slide" },
  kidsPlay: { src: u("photo-1785769395773-90cc5378a253"), alt: "Children playing in a water play area" },
  infinityPool: { src: u("photo-1758192838598-a1de4da5dcaf"), alt: "Infinity pool at sunset with palm trees" },
  infinityBay: { src: u("photo-1543489822-c49534f3271f"), alt: "Infinity pool overlooking a blue bay" },
  infinitySunset: { src: u("photo-1772064901616-00264a6c4104"), alt: "Infinity edge pool at sunset" },
  resortPool: { src: u("photo-1623718649591-311775a30c43"), alt: "Resort swimming pool with palm trees" },
  resortLoungers: { src: u("photo-1775152928511-a18ed5197827"), alt: "Resort pool with loungers and umbrellas" },
  gardenPool: { src: u("photo-1787237849351-5dcba5f478c4"), alt: "Swimming pool in a landscaped garden" },
  patioPool: { src: u("photo-1787237876710-286560d4ff2f"), alt: "Swimming pool with stone patio and umbrellas" },
  rooftopPool: { src: u("photo-1783667711521-aaf123ca2f55"), alt: "Rooftop pool area with loungers" },
  water: { src: u("photo-1562016600-ece13e8ba570"), alt: "Rippling clear blue pool water" },
  hotelMountain: { src: u("photo-1445019980597-93fa8acb246c"), alt: "Luxury hotel pool with mountain view" },
  hotelCourtyard: { src: u("photo-1760261799672-2469a6c4c6f3"), alt: "Hotel courtyard with pool and palm trees" },
  hotelLobby: { src: u("photo-1758448721149-aa0ce8e1b2c9"), alt: "Modern hotel lobby with reception" },
  banquet: { src: u("photo-1763429338698-439aa108e7fb"), alt: "Banquet hall set for an event" },
  chandeliers: { src: u("photo-1542665952-14513db15293"), alt: "Banquet hall chandeliers" },
  villa: { src: u("photo-1613490493576-7fde63acd811"), alt: "Modern white villa" },
  villaPool: { src: u("photo-1580587771525-78b9dba3b914"), alt: "Modern house with pool" },
  villaDusk: { src: u("photo-1757524492552-d47a66a2b63e"), alt: "Modern house with large windows at dusk" },
  house: { src: u("photo-1721815693498-cc28507c0ba2"), alt: "Two storey house with balconies" },
  office: { src: u("photo-1486406146926-c627a92ad1ab"), alt: "Commercial high-rise buildings" },
  officeGlass: { src: u("photo-1554469384-e58fac16e23a"), alt: "Glass office tower" },
  officeModern: { src: u("photo-1781919293919-693ee10fb06c"), alt: "Modern office building" },
  construction: { src: u("photo-1541888946425-d81bb19240f5"), alt: "Construction team on site" },
  concrete: { src: u("photo-1774931363306-5a896cd4dd02"), alt: "Workers pouring concrete" },
  frame: { src: u("photo-1587582423116-ec07293f0395"), alt: "Worker in hard hat on building frame" },
  crane: { src: u("photo-1535732759880-bbd5c7265e3f"), alt: "Tower crane" },
  siteTeam: { src: u("photo-1768926968986-a88590ce5025"), alt: "Site engineers in hard hats and safety vests" },
  interior: { src: u("photo-1618221195710-dd6b41faaea6"), alt: "Designed living room interior" },
  interiorModern: { src: u("photo-1774199496664-a9690967be5a"), alt: "Modern living room with large windows" },
  industrial: { src: u("photo-1578776349090-de61da00ff1a"), alt: "Industrial building" },
  factory: { src: u("photo-1717386255773-1e3037c81788"), alt: "Industrial machinery inside a factory" },
  wavePool: { src: "/images/wave-pool.jpg", alt: "Crowded wave pool with rolling waves at a water park" },
  filtrationPlant: { src: "/images/filtration-plant.jpg", alt: "Pool filtration plant with sand filter, pump, heater and valve manifold beside a swimming pool" },
  lazyRiver: { src: u("photo-1775807319100-caeac311698f"), alt: "Lazy river at a tropical resort" },
  splashPad: { src: u("photo-1787825672720-75dcc003caa2"), alt: "Children's water playground with slides" },
  luxVilla: { src: u("photo-1613977257363-707ba9348227"), alt: "Modern white villa with swimming pool" },
  luxHousePool: { src: u("photo-1781795414968-8ece31826420"), alt: "Luxury house with pool and landscaping" },
  bungalow: { src: u("photo-1711114378455-b1f479d94a19"), alt: "Bungalow with a swimming pool" },
  apartments: { src: u("photo-1784853879843-f3c5aacf2569"), alt: "Modern apartment building with balconies" },
  mall: { src: u("photo-1772760224872-db7c8f49404a"), alt: "Modern shopping mall interior" },
  showroom: { src: u("photo-1692406069831-0bb7ea297645"), alt: "Car showroom interior" },
  restaurant: { src: u("photo-1517248135467-4c7edcad34c4"), alt: "Restaurant interior" },
  commercialGreen: { src: u("photo-1780417819796-c28f3951a39c"), alt: "Modern commercial building with trees" },
  // Kids activity photos supplied by Bhoomi Nirman
  tyrePlayground: { src: "/images/kids/tyre-playground.jpg", alt: "Kids playground frame with colourful tyre climbing ramps" },
  tyreClimbingNet: { src: "/images/kids/tyre-climbing-net.jpg", alt: "Children climbing a colourful tyre climbing wall" },
  tyreSwingingBridge: { src: "/images/kids/tyre-swinging-bridge.jpg", alt: "Rope adventure course with a tyre swinging bridge" },
  playgroundSwingLadder: { src: "/images/kids/playground-swing-ladder.jpg", alt: "Playground with swing ladder, monkey bars and swing" },
  kidsRopeBridge: { src: "/images/kids/kids-rope-bridge.jpg", alt: "Young children crossing a rope bridge in an adventure park" },
} satisfies Record<string, Img>;

/** Card / hero photo + 3-photo gallery per service page. */
export const serviceImages: Record<string, { cover: Img; gallery: [Img, Img, Img] }> = {
  "water-park-construction": { cover: img.waterPark, gallery: [img.wavePool, img.lazyRiver, img.splashPad] },
  "swimming-pool-construction": { cover: img.infinityBay, gallery: [img.infinityPool, img.gardenPool, img.filtrationPlant] },
  "resort-hotel-construction": { cover: img.resortPool, gallery: [img.hotelMountain, img.hotelLobby, img.banquet] },
  "residential-construction": { cover: img.luxVilla, gallery: [img.luxHousePool, img.bungalow, img.apartments] },
  "commercial-construction": { cover: img.commercialGreen, gallery: [img.mall, img.showroom, img.restaurant] },
  "kids-playground-equipment": { cover: img.playgroundSwingLadder, gallery: [img.tyrePlayground, img.kidsRopeBridge, img.tyreClimbingNet] },
  "kids-rope-adventure": { cover: img.tyreSwingingBridge, gallery: [img.tyreClimbingNet, img.tyrePlayground, img.kidsRopeBridge] },
};

const kidsGallery = [img.tyreClimbingNet, img.tyreSwingingBridge, img.kidsRopeBridge, img.tyrePlayground, img.playgroundSwingLadder];

/** Optional full photo gallery shown on a service page. */
export const serviceShowcase: Record<string, Img[]> = {
  "kids-playground-equipment": kidsGallery,
  "kids-rope-adventure": kidsGallery,
};

export const otherServiceImages: Record<string, Img> = {
  "Interior & Exterior Designing": img.interior,
  "Industrial & Infrastructure Development": img.industrial,
};

export const heroSlides = [
  { tag: "Water Parks", title: "Turnkey Waterpark Engineering", text: "Wave pools, slide towers, lazy rivers & filtration.", href: "/services/water-park-construction", image: img.waterPark },
  { tag: "Water Slides", title: "Thrill & Family Slide Towers", text: "High-speed, body, float & multi-lane slide systems.", href: "/services/water-park-construction", image: img.waterSlides },
  { tag: "Swimming Pools", title: "Infinity & Overflow Pools", text: "Commercial, resort & residential RCC pool systems.", href: "/services/swimming-pool-construction", image: img.infinityPool },
  { tag: "Resorts & Hotels", title: "Hospitality & Aquatic Resorts", text: "Luxury resorts, leisure decks & banquet destinations.", href: "/services/resort-hotel-construction", image: img.hotelMountain },
  { tag: "Residential", title: "Villas & Custom Residences", text: "Bungalows, duplexes, farmhouses & turnkey homes.", href: "/services/residential-construction", image: img.luxVilla },
  { tag: "Commercial", title: "Commercial & Corporate Spaces", text: "Malls, offices, showrooms & business complexes.", href: "/services/commercial-construction", image: img.officeGlass },
];

export type ProjectPhoto = { image: Img; title: string; scope: string; own?: boolean };

/*
  Portfolio photos for /projects. Entries marked `own: true` are Bhoomi Nirman's photos;
  the rest are Unsplash stand-ins to be swapped for real project photos before launch.
*/
export const projectImages: Record<string, ProjectPhoto[]> = {
  "Water Parks": [
    { image: img.waterParkWide, title: "Multi-Attraction Water Park", scope: "Slides, pools & master planning" },
    { image: img.wavePool, title: "Wave Pool", scope: "RCC wave basin & wave system", own: true },
    { image: img.waterParkPalms, title: "Slide Tower", scope: "Slide installation & foundations" },
    { image: img.waterSlides, title: "Water Slide Complex", scope: "Multi-lane slides & splash pool" },
    { image: img.lazyRiver, title: "Lazy River", scope: "Circulation & landscaping" },
    { image: img.slideRide, title: "Body Slide", scope: "Slide fabrication & landing pool" },
    { image: img.splashPad, title: "Kids Splash Zone", scope: "Water play structure" },
    { image: img.kidsPlay, title: "Family Water Play Area", scope: "Splash pad & safety surfacing" },
    { image: img.waterPark, title: "Family Water Park", scope: "Turnkey design & construction" },
  ],
  "Swimming Pools": [
    { image: img.infinitySunset, title: "Infinity Edge Pool", scope: "Overflow edge & lighting" },
    { image: img.infinityPool, title: "Resort Infinity Pool", scope: "Infinity pool & stone deck" },
    { image: img.filtrationPlant, title: "Filtration Plant", scope: "Sand filter, pump & valve manifold", own: true },
    { image: img.patioPool, title: "Patio Pool", scope: "RCC pool with stone patio" },
    { image: img.gardenPool, title: "Garden Pool", scope: "Landscaped residential pool" },
    { image: img.rooftopPool, title: "Rooftop Pool", scope: "Waterproofed rooftop pool" },
    { image: img.infinityBay, title: "Sea-View Infinity Pool", scope: "Infinity edge & overflow tank" },
  ],
  "Kids Play & Adventure": [
    { image: img.tyrePlayground, title: "Tyre Playground", scope: "Tyre climbing ramps & play frame", own: true },
    { image: img.tyreClimbingNet, title: "Tyre Climbing Wall", scope: "Climbing net & tyre wall", own: true },
    { image: img.tyreSwingingBridge, title: "Tyre Swinging Bridge", scope: "Rope adventure course", own: true },
    { image: img.playgroundSwingLadder, title: "Swing Ladder & Monkey Bars", scope: "Playground equipment", own: true },
    { image: img.kidsRopeBridge, title: "Kids Rope Bridge", scope: "Rope adventure activity", own: true },
  ],
  "Resorts & Hotels": [
    { image: img.hotelCourtyard, title: "Hotel Courtyard Pool", scope: "Pool & courtyard landscaping" },
    { image: img.resortLoungers, title: "Resort Pool Deck", scope: "Pool deck & loungers" },
    { image: img.resortPool, title: "Resort Pool", scope: "Swimming pool & landscaping" },
    { image: img.hotelMountain, title: "Hill Resort Pool", scope: "Pool with mountain view" },
    { image: img.hotelLobby, title: "Hotel Lobby", scope: "Interiors & finishing" },
    { image: img.banquet, title: "Banquet Hall", scope: "Hall construction & interiors" },
  ],
  Residential: [
    { image: img.luxHousePool, title: "Luxury Home with Pool", scope: "Home & private pool" },
    { image: img.bungalow, title: "Bungalow", scope: "Bungalow & pool construction" },
    { image: img.luxVilla, title: "Modern Villa", scope: "Villa with swimming pool" },
    { image: img.villaPool, title: "Villa Pool", scope: "Private pool & deck" },
    { image: img.villa, title: "White Villa", scope: "Turnkey residential construction" },
    { image: img.villaDusk, title: "Contemporary Home", scope: "Design & construction" },
    { image: img.house, title: "Family Residence", scope: "Two-storey home" },
    { image: img.apartments, title: "Apartment Building", scope: "Residential block" },
  ],
  Commercial: [
    { image: img.mall, title: "Shopping Mall", scope: "Commercial interiors" },
    { image: img.commercialGreen, title: "Commercial Building", scope: "Civil & structural work" },
    { image: img.officeModern, title: "Office Building", scope: "Commercial construction" },
    { image: img.officeGlass, title: "Glass Office Tower", scope: "Facade & structure" },
    { image: img.showroom, title: "Showroom", scope: "Showroom fit-out" },
    { image: img.restaurant, title: "Restaurant", scope: "Interior fit-out" },
  ],
};

export const pageHeroImages = {
  about: img.construction,
  services: img.waterParkWide,
  process: img.siteTeam,
  projects: img.infinityBay,
  careers: img.frame,
  contact: img.water,
};

/**
 * Optional hero background video. Put your own clip at public/videos/hero.mp4
 * (MP4/H.264, 1920×1080, under ~8 MB, no sound) and set this to "/videos/hero.mp4".
 * Leave empty to use the auto-sliding photos above.
 */
export const heroVideo: string =
  "/videos/bhoominirmanvideo.mp4";
