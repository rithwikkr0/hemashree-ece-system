/**
 * Centralized Asset Pipeline Configuration // PHASE 7: VISUAL IDENTITY & CINEMATIC ASSETS
 * Registry for Nano Banana Photographic Portraits, Veo Cinematic Video Transitions, and Document Slots.
 * Built-in procedural SVG and Canvas fallbacks guarantee smooth rendering without broken links.
 */

export interface PortraitConcept {
  id: string;
  name: string;
  slot: string;
  purpose: string;
  visualTreatment: string;
  promptGuidelines: string;
  path: string;
  fallbackPath: string;
}

export interface VideoConcept {
  id: string;
  code: string;
  name: string;
  purpose: string;
  conceptDescription: string;
  cameraMovement: string;
  path: string;
  fallbackPath: string;
  posterPath: string;
}

export interface AssetManifest {
  portraits: {
    hero: string;
    engineeringLab: string;
    lab: string; // backward-compatibility alias
    hologram: string;
    profile: string;
    sideProfile: string;
    aiCircuit: string;
    verifiedOriginal: string;
  };
  videos: {
    boot: string;
    pcbBoot: string; // backward-compatibility alias
    pcbFlight: string;
    circuitFlight: string; // backward-compatibility alias
    portraitTransform: string;
    portraitParticles: string; // backward-compatibility alias
    rfWave: string;
    solarEnergy: string;
    aiTransition: string;
    finalSequence: string;
  };
  posters: {
    boot: string;
    pcbFlight: string;
    portraitTransform: string;
    rfWave: string;
    solarEnergy: string;
    aiTransition: string;
    finalSequence: string;
  };
  resume: {
    pdfPath: string;
    masterAtsPath: string;
    masterProfilePath: string;
    flowCvPath: string;
    originalCvPath: string;
    fallbackViewPath: string;
  };
  sounds: {
    bootPulse: string;
    circuitHum: string;
    uiClick: string;
    uiHover: string;
    scanComplete: string;
  };
}

export const ASSET_PATHS: AssetManifest = {
  portraits: {
    hero: '/assets/portraits/hero.webp',
    engineeringLab: '/assets/portraits/engineering_lab.webp',
    lab: '/assets/portraits/engineering_lab.webp',
    hologram: '/assets/portraits/hologram.webp',
    profile: '/assets/portraits/profile.webp',
    sideProfile: '/assets/portraits/side_profile.webp',
    aiCircuit: '/assets/portraits/ai_circuit.webp',
    verifiedOriginal: '/assets/portraits/Ph.jpeg',
  },
  videos: {
    boot: '/assets/video/boot.mp4',
    pcbBoot: '/assets/video/boot.mp4',
    pcbFlight: '/assets/video/pcb_flight.mp4',
    circuitFlight: '/assets/video/pcb_flight.mp4',
    portraitTransform: '/assets/video/portrait_transform.mp4',
    portraitParticles: '/assets/video/portrait_transform.mp4',
    rfWave: '/assets/video/rf_wave.mp4',
    solarEnergy: '/assets/video/solar_energy.mp4',
    aiTransition: '/assets/video/ai_transition.mp4',
    finalSequence: '/assets/video/final_sequence.mp4',
  },
  posters: {
    boot: '/assets/video/posters/boot.webp',
    pcbFlight: '/assets/video/posters/pcb_flight.webp',
    portraitTransform: '/assets/video/posters/portrait_transform.webp',
    rfWave: '/assets/video/posters/rf_wave.webp',
    solarEnergy: '/assets/video/posters/solar_energy.webp',
    aiTransition: '/assets/video/posters/ai_transition.webp',
    finalSequence: '/assets/video/posters/final_sequence.webp',
  },
  resume: {
    pdfPath: '/assets/resume/Hemashree_BM_Master_ATS_Resume.pdf',
    masterAtsPath: '/assets/resume/Hemashree_BM_Master_ATS_Resume.pdf',
    masterProfilePath: '/assets/resume/Hemashree_BM_Master_Profile_Resume.pdf',
    flowCvPath: '/assets/resume/Hemashree_BM_FlowCV_Resume.pdf',
    originalCvPath: '/assets/resume/Hemashree_BM_Resume.pdf',
    fallbackViewPath: '/assets/resume/Hemashree_BM_Resume.pdf',
  },
  sounds: {
    bootPulse: '/assets/audio/boot_pulse.mp3',
    circuitHum: '/assets/audio/circuit_hum.mp3',
    uiClick: '/assets/audio/ui_click.mp3',
    uiHover: '/assets/audio/ui_hover.mp3',
    scanComplete: '/assets/audio/scan_complete.mp3',
  },
};

/**
 * Nano Banana Photographic Portrait Specifications (6 Distinct Concepts)
 * Preserves strict facial identity, natural skin texture, professional engineering appearance.
 */
export const NANO_BANANA_PORTRAITS: PortraitConcept[] = [
  {
    id: 'hero',
    name: 'Hero Cinematic Portrait',
    slot: 'public/assets/portraits/hero.webp',
    purpose: 'Opening cinematic boot sequence & hero reveal',
    visualTreatment: 'Hemashree in a sophisticated dark ECE engineering laboratory with subtle circuit-board reflections and oscilloscope signal traces in background. Cinematic lighting, natural facial proportions, professional engineering demeanor.',
    promptGuidelines: 'Indian female engineering student, 19 years old, natural skin texture, intelligent and focused gaze, dark hair tied back, dark graphite engineering jacket, futuristic electronics lab background with soft cyan and amber instrument lights, realistic documentary style.',
    path: ASSET_PATHS.portraits.hero,
    fallbackPath: '/assets/portraits/hero.webp',
  },
  {
    id: 'engineeringLab',
    name: 'Electronics Workbench Lab Portrait',
    slot: 'public/assets/portraits/engineering_lab.webp',
    purpose: 'Profile section & ECE lab workstation identity',
    visualTreatment: 'Hemashree standing beside an active electronics laboratory bench with visible PCB prototypes, ATmega328P/ESP32 microcontrollers, digital oscilloscope, probe wires, and bench power supply. Documentary realism, natural posture.',
    promptGuidelines: 'Documentary photograph, Indian female undergraduate researcher standing at university hardware workbench, holding an oscilloscope probe, test equipment with active waveform displays, natural laboratory lighting, genuine academic environment.',
    path: ASSET_PATHS.portraits.engineeringLab,
    fallbackPath: '/assets/portraits/engineering_lab.webp',
  },
  {
    id: 'hologram',
    name: 'Holographic Translucent Portrait',
    slot: 'public/assets/portraits/hologram.webp',
    purpose: '3D Hero hologram plane & biometric lock scan',
    visualTreatment: 'Restrained translucent cyan technical hologram with subtle scanline texture and engineering telemetry markers. Facial identity preserved without excessive neon glare or gaming aesthetic.',
    promptGuidelines: 'Monochrome electric cyan volumetric holographic projection of Indian female engineer, subtle scanlines, technical wireframe grid overlay, biometric measurement calipers, clean digital transparency, sci-fi spacecraft interface aesthetic.',
    path: ASSET_PATHS.portraits.hologram,
    fallbackPath: '/assets/portraits/hologram.webp',
  },
  {
    id: 'profile',
    name: 'Academic Profile Portrait',
    slot: 'public/assets/portraits/profile.webp',
    purpose: 'Candidate dossier & formal academic credential presentation',
    visualTreatment: 'Clean, professional academic portrait with restrained dark gradient backdrop. Confident, genuine expression reflecting B.Tech ECE undergraduate focus.',
    promptGuidelines: 'Headshot portrait of Indian female engineer, neutral professional attire, warm rim lighting against dark slate studio background, high resolution, authentic student researcher presence.',
    path: ASSET_PATHS.portraits.profile,
    fallbackPath: '/assets/portraits/profile.webp',
  },
  {
    id: 'sideProfile',
    name: 'Side Profile Engineering Transition',
    slot: 'public/assets/portraits/side_profile.webp',
    purpose: 'Interstitial transitions between hardware and signal domains',
    visualTreatment: 'Side profile composition with illuminated circuit traces and analog signal waveforms subtly sweeping past in foreground and background. Cinematic depth of field.',
    promptGuidelines: 'Cinematic profile view, Indian female engineer looking toward edge of frame, soft cyan rim light, shallow depth of field, subtle floating circuit geometry, contemplative technical mood.',
    path: ASSET_PATHS.portraits.sideProfile,
    fallbackPath: '/assets/portraits/profile.webp',
  },
  {
    id: 'aiCircuit',
    name: 'AI & Embedded Circuit Hybrid',
    slot: 'public/assets/portraits/ai_circuit.webp',
    purpose: 'Transition into Lifemate & Bhoomi Mitra applied AI projects',
    visualTreatment: 'Portrait seamlessly integrated with discrete PCB traces and edge data pipeline visualization. ECE hardware remains primary; AI represented as computational signal flow.',
    promptGuidelines: 'Indian female engineer portrait overlaid with subtle copper PCB traces and mathematical signal nodes, hardware-first aesthetic, glowing data pulses, no robotic or humanoid android elements.',
    path: ASSET_PATHS.portraits.aiCircuit,
    fallbackPath: '/assets/portraits/hologram.webp',
  },
];

/**
 * Veo Cinematic Video Transition Specifications (7 Short Interstitials)
 * Designed for background layers, masked planes, and interstitials without replacing 3D canvases.
 */
export const VEO_CINEMATIC_VIDEOS: VideoConcept[] = [
  {
    id: 'boot',
    code: 'VEO_01_BOOT',
    name: 'PCB Boot & Power Initialization',
    purpose: 'Phase 2 opening boot sequence (0 - 3.2s) [SIMULATION]',
    conceptDescription: '[SIMULATION] Black screen activates with an illustrative micro-pulse of electrical energy. Copper PCB traces illuminate sequentially with cyan and amber conduction currents. Camera begins forward motion across ground planes.',
    cameraMovement: 'Slow forward dolly over high-density circuit traces.',
    path: ASSET_PATHS.videos.boot,
    fallbackPath: ASSET_PATHS.videos.pcbBoot,
    posterPath: ASSET_PATHS.posters.boot,
  },
  {
    id: 'pcbFlight',
    code: 'VEO_02_FLIGHT',
    name: 'Circuit Flight & Lab Entrance',
    purpose: 'Hero canvas transition into 3D ECE laboratory arena [SIMULATION]',
    conceptDescription: '[ILLUSTRATIVE VISUALIZATION] Conceptual camera flight gliding low over surface-mount capacitors, microcontrollers, and crystal oscillators. Conceptual high-frequency signals pulse through vias toward the laboratory workspace.',
    cameraMovement: 'Macro low-angle tracking shot gliding over IC packages.',
    path: ASSET_PATHS.videos.pcbFlight,
    fallbackPath: ASSET_PATHS.videos.circuitFlight,
    posterPath: ASSET_PATHS.posters.pcbFlight,
  },
  {
    id: 'portraitTransform',
    code: 'VEO_03_TRANSFORM',
    name: 'Portrait Particle Transformation',
    purpose: 'Hero identity dissolution into ECE Core activation [SIMULATION]',
    conceptDescription: '[SIMULATION] Engineering portrait is scanned by fine cyan telemetry line, dissolving into discrete particle packets that reassemble into interconnected PCB traces.',
    cameraMovement: 'Locked frontal view with volumetric depth dissolution.',
    path: ASSET_PATHS.videos.portraitTransform,
    fallbackPath: ASSET_PATHS.videos.portraitParticles,
    posterPath: ASSET_PATHS.posters.portraitTransform,
  },
  {
    id: 'rfWave',
    code: 'VEO_04_RF_WAVE',
    name: 'Electromagnetic Wave Propagation',
    purpose: 'RF Activity Detection project visual interstitial [SIMULATION]',
    conceptDescription: '[ILLUSTRATIVE VISUALIZATION] Illustrative 3D conceptual visualization of high-frequency 2.4 GHz RF bursts propagating through free space and inducing micro-currents in a resonant LC tank antenna. Educational model, not measured field data.',
    cameraMovement: 'Orbital pan following the spherical electromagnetic wavefront.',
    path: ASSET_PATHS.videos.rfWave,
    fallbackPath: ASSET_PATHS.videos.rfWave,
    posterPath: ASSET_PATHS.posters.rfWave,
  },
  {
    id: 'solarEnergy',
    code: 'VEO_05_SOLAR',
    name: 'Photovoltaic Energy Flow & Water Movement',
    purpose: 'Solar Dewatering Capstone project visual interstitial [SIMULATION]',
    conceptDescription: '[ILLUSTRATIVE VISUALIZATION] Conceptual diagram of sunlight striking polycrystalline PV panel. DC electrical current flows through PWM charge controller and relay protection circuitry, culminating in submersible pump water flow. Illustrative model.',
    cameraMovement: 'Tilt down from solar cells to mechanical fluid discharge.',
    path: ASSET_PATHS.videos.solarEnergy,
    fallbackPath: ASSET_PATHS.videos.solarEnergy,
    posterPath: ASSET_PATHS.posters.solarEnergy,
  },
  {
    id: 'aiTransition',
    code: 'VEO_06_AI_FLOW',
    name: 'Edge Signal to Applied AI Transition',
    purpose: 'Lifemate AI & Bhoomi Mitra mobile project interstitial [SIMULATION]',
    conceptDescription: '[ILLUSTRATIVE VISUALIZATION] Conceptual visualization of acoustic voice waveform converting to digital packets, traversing SQLite offline storage and edge cloud proxy toward local on-device inference.',
    cameraMovement: 'Dynamic lateral tracking shot following data packet stream.',
    path: ASSET_PATHS.videos.aiTransition,
    fallbackPath: ASSET_PATHS.videos.aiTransition,
    posterPath: ASSET_PATHS.posters.aiTransition,
  },
  {
    id: 'finalSequence',
    code: 'VEO_07_MONTAGE',
    name: 'Full ECE Operating System Montage',
    purpose: 'Transmission console finale & system overview [SIMULATION]',
    conceptDescription: '[SIMULATION] Cinematic illustrative montage representing the complete engineering vector: Signal → Circuit → Hardware → Embedded → Software → AI → Real World.',
    cameraMovement: 'Rhythmic cinematic cuts showcasing hardware to software synergy.',
    path: ASSET_PATHS.videos.finalSequence,
    fallbackPath: ASSET_PATHS.videos.finalSequence,
    posterPath: ASSET_PATHS.posters.finalSequence,
  },
];

/**
 * Procedural fallback portrait generator (SVG Data URI)
 * Renders an authentic futuristic ECE holographic silhouette when external WebP assets are pending.
 */
export const FALLBACK_HOLOGRAM_PORTRAIT = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="100%" height="100%"><defs><linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%2305080c"/><stop offset="50%" stop-color="%230e1622"/><stop offset="100%" stop-color="%2305080c"/></linearGradient><linearGradient id="cyanLine" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="%2300f0ff" stop-opacity="0.8"/><stop offset="100%" stop-color="%2300f0ff" stop-opacity="0.1"/></linearGradient></defs><rect width="400" height="500" fill="url(%23grad)"/><circle cx="200" cy="180" r="70" fill="none" stroke="%2300f0ff" stroke-width="2" stroke-dasharray="4,4"/><path d="M 120 400 C 120 300, 280 300, 280 400 Z" fill="none" stroke="%2300f0ff" stroke-width="2"/><circle cx="200" cy="180" r="6" fill="%2300f0ff"/><line x1="80" y1="180" x2="320" y2="180" stroke="%2300f0ff" stroke-width="0.75" stroke-opacity="0.4"/><text x="200" y="440" fill="%2300f0ff" font-family="monospace" font-size="12" text-anchor="middle" letter-spacing="3">HEMASHREE // BIOMETRIC LOCK</text></svg>`;

/**
 * Procedural Video Poster Generator (SVG Data URI)
 * Generates technical poster frames for video placeholders.
 */
export const generateProceduralVideoPoster = (code: string, title: string): string => {
  const encodedTitle = encodeURIComponent(title);
  const encodedCode = encodeURIComponent(code);
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%"><defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%2305080c"/><stop offset="50%" stop-color="%230a0f16"/><stop offset="100%" stop-color="%2305080c"/></linearGradient><pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M 30 0 L 0 0 0 30" fill="none" stroke="%2300f0ff" stroke-width="0.5" stroke-opacity="0.15"/></pattern></defs><rect width="800" height="450" fill="url(%23bg)"/><rect width="800" height="450" fill="url(%23grid)"/><circle cx="400" cy="225" r="90" fill="none" stroke="%2300f0ff" stroke-width="1.5" stroke-dasharray="6,4" stroke-opacity="0.4"/><polygon points="385,200 425,225 385,250" fill="%2300f0ff" fill-opacity="0.7"/><rect x="250" y="320" width="300" height="2" fill="%2300f0ff" fill-opacity="0.3"/><text x="400" y="360" fill="%2300f0ff" font-family="monospace" font-size="13" text-anchor="middle" letter-spacing="2">[${encodedCode}] // CINEMATIC INTERSTITIAL</text><text x="400" y="385" fill="%23ffffff" font-family="sans-serif" font-weight="bold" font-size="16" text-anchor="middle" letter-spacing="1">${encodedTitle}</text><text x="400" y="415" fill="%2364748b" font-family="monospace" font-size="10" text-anchor="middle">VEO VIDEO ASSET SLOT • MUTE / AUTOPLAY SAFEGUARD</text></svg>`;
};
