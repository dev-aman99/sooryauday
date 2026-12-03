export const CATEGORIES = [
  "All Articles",
  "Commercial Drones",
  "Precision Agriculture",
  "Public Sector",
  "Technology & AI",

];

export const BLOG_POSTS = [
  {
    slug: "commercial-drones-infrastructure-2026",
    category: "Commercial Drones",
    featured: true,
    title: "How Commercial Drones are Transforming Infrastructure and Industrial Safety in 2026",
    excerpt:
      "From automated corridor mapping to high-voltage thermal inspections, discover how enterprise drone fleets are minimizing human risk and driving exponential operational savings across critical national assets.",
    image: "/infrastructure.png",
    date: "November 14, 2026",
    readTime: "5 min read",
    author: "Sooryauday Insights Team",
    authorRole: "Enterprise Solutions & Robotics",
    content: [
      {
        type: "lead",
        text: "The landscape of infrastructure maintenance and industrial safety has undergone a monumental shift. In 2026, enterprise drone fleets powered by onboard AI, RTK positioning, and thermal multispectral sensors are no longer novelty tools—they are mandatory operational backbone infrastructure for energy utilities, transport networks, and heavy industries.",
      },
      {
        type: "heading",
        text: "Eliminating Human Risk in High-Hazard Environments",
      },
      {
        type: "paragraph",
        text: "Traditionally, inspecting high-voltage transmission lines, suspension bridges, or flare stacks in petrochemical refineries required human technicians to climb hundreds of feet or suspend themselves from ropes. Every manual inspection carried severe occupational hazards and required costly facility shutdowns.",
      },
      {
        type: "paragraph",
        text: "Commercial UAVs equipped with optical zoom and calibrated radiometrics allow certified remote pilots to inspect critical weld joints, insulators, and heat signatures from safe stand-off distances. What once took days of scaffolding and risky climbs can now be captured with sub-millimeter precision in a 20-minute autonomous waypoint mission.",
      },
      {
        type: "quote",
        text: "Autonomous aerial robotics do not just lower inspection budgets by up to 60%; they ensure that every single field engineer returns home safely at the end of their shift.",
        cite: "Sooryauday Technical Advisory Board",
      },
      {
        type: "heading",
        text: "Real-Time Digital Twins and Automated Defect Detection",
      },
      {
        type: "paragraph",
        text: "Modern commercial drones do more than simply shoot high-definition video. As the drone traverses its programmed flight path, photogrammetry algorithms convert high-overlap imagery into geo-referenced 3D mesh digital twins in real time. Maintenance engineers can measure structural deflection, track crack propagation, and cross-reference historic scans to detect hairline stress fractures before catastrophic failures occur.",
      },
      {
        type: "list",
        items: [
          "Centimetre-accurate RTK geolocation for year-over-year defect tracking.",
          "High-contrast thermal radiometric analysis identifying overheating junctions and pipeline leaks.",
          "Instant automated reporting directly integrated with enterprise asset management (EAM) platforms.",
          "Over 75% reduction in asset downtime during statutory compliance audits.",
        ],
      },
      {
        type: "heading",
        text: "The Road Ahead for Enterprise Drone Operations",
      },
      {
        type: "paragraph",
        text: "With recent regulatory advancements in automated BVLOS (Beyond Visual Line of Sight) corridors and dock-based autonomous charging stations, infrastructure inspections are shifting toward fully continuous automated monitoring. As sovereign energy grids and transport highways expand, the integration of aerial intelligence remains the single most impactful lever for resilience, speed, and workplace safety.",
      },
    ],
  },
  {
    slug: "multispectral-imaging-crop-health",
    category: "Precision Agriculture",
    title: "Multispectral Imaging for Crop Health",
    excerpt:
      "Early detection of nutrient deficiencies, pest hotspots, and water stress through multispectral mapping allows farmers to intervene with targeted action.",
    image: "/agriculture.webp",
    date: "November 10, 2026",
    readTime: "4 min read",
    author: "Agronomy Research Lab",
    authorRole: "Agricultural Remote Sensing",
    content: [
      {
        type: "lead",
        text: "Human eyes can only perceive the visible red, green, and blue spectrum. However, the true biological health of crops is revealed in the invisible Near-Infrared (NIR) and RedEdge bands. Next-generation multispectral sensors mounted on agricultural drones are rewriting the rules of crop health diagnostics.",
      },
      {
        type: "heading",
        text: "Understanding NDVI and Plant Reflectance",
      },
      {
        type: "paragraph",
        text: "Healthy green vegetation absorbs red light for photosynthesis while vigorously reflecting near-infrared energy from internal leaf cellular structures. By calculating the Normalized Difference Vegetation Index (NDVI), agronomists can diagnose plant stress up to two weeks before visual symptoms manifest on the surface.",
      },
      {
        type: "quote",
        text: "Catching fungal infection or nitrogen starvation 14 days earlier is the exact difference between a bumper harvest and a 30% yield write-off.",
        cite: "Lead Agronomist, Sooryauday Agri-Solutions",
      },
      {
        type: "heading",
        text: "From Spatial Maps to Targeted Prescription Spraying",
      },
      {
        type: "paragraph",
        text: "Rather than applying blanket prophylactic pesticide or fertilizer over hundreds of acres, NDVI multispectral health maps generate variable-rate application (VRA) flight prescriptions. These digital maps load directly into precision sprayers like the Spraycopter, targeting micro-zones with surgical exactness and eliminating up to 40% of unnecessary chemical inputs.",
      },
      {
        type: "list",
        items: [
          "Identification of early-stage root rot, leaf blight, and pest colonies.",
          "Precise soil moisture and irrigation uniformity mapping.",
          "Direct variable-rate prescription files compatible with automated spray drones.",
          "Substantial savings in chemical expenditures and protection of groundwater tables.",
        ],
      },
    ],
  },
  {
    slug: "smart-city-governance-aerial-robotics",
    category: "Public Sector",
    title: "Smart City Governance: How Aerial Robotics Support Urban Planning & Emergency Response",
    excerpt:
      "Municipalities and public sector agencies are adopting real-time aerial surveillance and 3D terrain modeling to respond faster to civic emergencies and optimize town planning.",
    image: "/public.webp",
    date: "November 05, 2026",
    readTime: "6 min read",
    author: "Public Sector Division",
    authorRole: "Smart Cities & Governance",
    content: [
      {
        type: "lead",
        text: "Rapid urbanization presents municipal administrators with monumental logistics challenges. From traffic congestion and illegal construction encroachments to stormwater drainage planning and disaster management, aerial robotics provide civil authorities with actionable birds-eye clarity.",
      },
      {
        type: "heading",
        text: "3D Spatial Modeling for Municipal Cadastral Surveys",
      },
      {
        type: "paragraph",
        text: "Traditional ground surveys of sprawling urban wards often take months, resulting in outdated master plans. High-altitude mapping UAVs capture thousands of high-resolution images within hours, generating sub-centimetre digital surface models (DSM) and accurate cadastral property boundaries for automated tax assessments and municipal records.",
      },
      {
        type: "heading",
        text: "Rapid Response in Flooding and Civic Emergencies",
      },
      {
        type: "paragraph",
        text: "During monsoon flash floods or urban fire incidents, standard response vehicles are often blocked by inundated roads and collapsed structures. First-responder drones equipped with zoom cameras and public address speakers provide dispatch command centers with live situational streams, identifying stranded citizens and safe evacuation channels in seconds.",
      },
      {
        type: "list",
        items: [
          "Rapid flood inundation modeling and stormwater overflow prediction.",
          "Zero-latency video feeds to police and municipal disaster command rooms.",
          "Automated detection of unauthorized structural encroachments along civic easements.",
          "Enhanced public safety during large crowd gatherings and urban festivals.",
        ],
      },
    ],
  },
  {
    slug: "precision-spraying-cost-reduction",
    category: "Commercial Drones",
    title: "Precision Spraying with Spraycopter",
    excerpt:
      "Case studies across Indian farmland show that micronized droplet spraying, guided by RTK centimetre-level GPS, can reduce chemical runoff while improving coverage by up to 35%.",
    image: "/spraying.jpg",
    date: "October 28, 2026",
    readTime: "5 min read",
    author: "Field Operations Team",
    authorRole: "Precision Agronomy",
    content: [
      {
        type: "lead",
        text: "Traditional manual spraying with knapsack tanks is slow, exhausting, and hazardous for farm laborers. More critically, uneven hand spraying causes severe chemical runoff, wasting expensive agrochemicals and degrading the soil ecosystem.",
      },
      {
        type: "heading",
        text: "Centrifugal Atomization and Downwash Canopy Penetration",
      },
      {
        type: "paragraph",
        text: "The Spraycopter utilizes high-torque brushless motors paired with centrifugal rotary atomizers. The powerful downward thrust generated by the drone's carbon-fiber propellers turns droplets into a fine mist and pushes them deep into the crop canopy, coating both the tops and undersides of leaves where pests shelter.",
      },
      {
        type: "quote",
        text: "What used to take a team of 4 laborers an entire grueling day under the blazing sun is completed by a single drone flight in just 7 to 8 minutes.",
        cite: "Field Operations Lead, Punjab Agricultural Cluster",
      },
      {
        type: "heading",
        text: "Measurable Farm Economics",
      },
      {
        type: "paragraph",
        text: "By ensuring uniform coverage and eliminating drift, farmers report an average 30% to 35% reduction in pesticide expenditures and up to 90% water conservation compared to flood irrigation spraying. This dual economic and ecological dividend is transforming commercial farming profitability across India.",
      },
    ],
  },
  {
    slug: "bvlos-autonomous-aerial-logistics",
    category: "Technology & AI",
    title: "Autonomous BVLOS Operations: The Frontier of Aerial Logistics and Inspection",
    excerpt:
      "Beyond Visual Line of Sight (BVLOS) technology powered by 4G/5G failover networks and onboard computer vision is unlocking long-range pipeline and border surveillance missions.",
    image: "/technology.png",
    date: "October 20, 2026",
    readTime: "7 min read",
    author: "Robotics & Avionics Group",
    authorRole: "Autonomous Flight Systems",
    content: [
      {
        type: "lead",
        text: "While early commercial drone deployments were strictly confined within the visual line of sight of human pilots, the real economic potential of aerial robotics unlocks when drones can travel tens or hundreds of kilometers autonomously.",
      },
      {
        type: "heading",
        text: "Redundant Avionics & Resilient Satellite Telemetry",
      },
      {
        type: "paragraph",
        text: "BVLOS operations demand industrial-grade fail-safes: triple-redundant IMUs, dual GPS/NavIC satellite receivers, and cellular 5G failover links that guarantee continuous control link connectivity even when traversing mountainous terrain or remote national borders.",
      },
      {
        type: "heading",
        text: "Automated Detect-and-Avoid (DAA) Systems",
      },
      {
        type: "paragraph",
        text: "Sooryauday's long-range platforms integrate optical computer vision and micro-radar arrays capable of detecting uncooperative low-altitude air traffic, birds, and powerlines from 800 meters away, automatically calculating evasive trajectories without requiring human intervention.",
      },
      {
        type: "list",
        items: [
          "Continuous pipeline, railway, and highway corridor surveillance spanning 50+ km.",
          "Rapid emergency medical delivery to remote rural clinics during critical golden hours.",
          "Docking station integration for automated recharge and automated data offload.",
        ],
      },
    ],
  },
  {
    slug: "dgca-compliance-enterprise-guidelines",
    category: "Regulations & Safety",
    title: "Navigating DGCA Compliance & Safety Protocols for Enterprise Drone Deployments",
    excerpt:
      "A comprehensive checklist for commercial fleet managers on Digital Sky compliance, pilot certification standards, airspace clearance zones, and proactive risk mitigation.",
    image: "/survey.png",
    date: "October 14, 2026",
    readTime: "4 min read",
    author: "Regulatory Affairs",
    authorRole: "Aviation Compliance & Safety",
    content: [
      {
        type: "lead",
        text: "As India's drone airspace opens under progressive DGCA guidelines, corporate compliance has transitioned from an afterthought into a mission-critical governance imperative for enterprise leaders.",
      },
      {
        type: "heading",
        text: "The Three Pillars of Enterprise Flight Authorization",
      },
      {
        type: "paragraph",
        text: "Every commercial drone mission requires verification across three key pillars: Type Certified aircraft hardware (UIN registered on the Digital Sky portal), DGCA-certified remote pilots holding valid RPC licenses, and green/yellow/red airspace zone authorizations prior to rotor spin-up.",
      },
      {
        type: "heading",
        text: "Standard Operating Procedures & Safety Briefings",
      },
      {
        type: "paragraph",
        text: "Establishing standardized pre-flight checklists, wind-speed threshold abort limits, and automated battery return-to-home (RTH) failsafes protects corporate operators against insurance liabilities and guarantees zero-incident flight logs across enterprise deployments.",
      },
    ],
  },
  {
    slug: "mining-metals-volumetric-lidar",
    category: "Commercial Drones",
    title: "Mining & Metals: Accelerating Volumetric Stockpile Analysis with 3D LiDAR",
    excerpt:
      "High-density LiDAR sensors mounted on rugged enterprise UAVs deliver millimeter-accurate volumetric measurements of mineral stockpiles in minutes rather than days.",
    image: "/emergency.png",
    date: "October 08, 2026",
    readTime: "5 min read",
    author: "Geospatial Solutions Team",
    authorRole: "Geomatics & Mining Solutions",
    content: [
      {
        type: "lead",
        text: "In mining and metallurgy, accurate stockpile volume calculation dictates supply chain valuations, tax reporting, and operational efficiency. Traditional manual prism surveying across rugged quarry slopes was slow, hazardous, and prone to significant estimation errors.",
      },
      {
        type: "heading",
        text: "Millimeter Accuracy with Aerial LiDAR Point Clouds",
      },
      {
        type: "paragraph",
        text: "Equipped with multi-return LiDAR sensors firing over 200,000 laser pulses per second, commercial drones capture dense 3D point clouds that penetrate dust and vegetation, mapping uneven ore piles and deep pit benches with millimeter precision.",
      },
      {
        type: "quote",
        text: "Auditors and quarry managers now receive certified stockpile volume reports within hours of flight completion, virtually eliminating month-end inventory discrepancies.",
        cite: "Head of Geomatics, Central Mining Enterprise",
      },
      {
        type: "heading",
        text: "Enhanced Slope Stability and Haul Road Optimization",
      },
      {
        type: "paragraph",
        text: "Beyond stockpile volumes, regular aerial LiDAR surveys generate gradient slope maps for open-cast pit walls. Mine safety officers can detect subtle rock shifts and bench instabilities early, ensuring maximum safety for heavy haul trucks and ground personnel.",
      },
    ],
  },
];

export function getBlogPost(slug) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getAllBlogSlugs() {
  return BLOG_POSTS.map((p) => p.slug);
}

export function getNextPosts(currentSlug, count = 4) {
  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== currentSlug);
  return otherPosts.slice(0, count);
}

export function getPrevAndNextPosts(currentSlug) {
  const index = BLOG_POSTS.findIndex((p) => p.slug === currentSlug);
  if (index === -1) return { prev: null, next: null };

  const prev = index > 0 ? BLOG_POSTS[index - 1] : BLOG_POSTS[BLOG_POSTS.length - 1];
  const next = index < BLOG_POSTS.length - 1 ? BLOG_POSTS[index + 1] : BLOG_POSTS[0];

  return { prev, next };
}
