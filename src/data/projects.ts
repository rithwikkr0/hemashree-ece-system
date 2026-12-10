import { Project } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'lifemate-ai',
    slug: 'lifemate',
    title: 'LIFEMATE',
    subtitle: 'AI Voice-First Everyday Life Companion (v2.0.1)',
    domain: 'AI',
    category: 'Mobile & Applied AI',
    status: 'Deployed',
    featured: true,
    order: 1,
    problem: 'Overcomes fragmentation in mobile productivity and citizen services by offering an offline-first, voice-guided assistant that manages daily tasks, personal memories, offline expense tracking, and government benefits.',
    solution: 'Engineered an offline-first Flutter application featuring Edge-proxied Gemini AI, local on-device SMS transaction parsing, regional citizen welfare matching, and voice coaching.',
    technicalHighlights: [
      'Edge Function AI Proxy: Supabase Edge proxy routing to Gemini AI API with strict rate limiting (10 req/min/UID) and token prompt safety caps.',
      'Citizen Scheme Matching: Profile-based rule engine cross-referencing user age, state, occupation, landholding, and income against 12+ verified Indian government schemes across 28 States and 8 UTs.',
      'Offline SMS Financial Intelligence: Regex-driven local SMS parsing engine extracting transaction amounts and vendor tags on-device without cloud leakage.',
      'Hybrid Data Layer: Complete offline functionality via SQLite paired with encrypted PKCE SSL synchronization to Supabase PostgreSQL with Row Level Security (RLS).',
    ],
    pipeline: [
      { stepNumber: 1, label: 'VOICE CAPTURE', sublabel: 'Speech Input', type: 'sensor', description: 'Real-time acoustic voice waveform sampled via microphone' },
      { stepNumber: 2, label: 'ANDROID STT', sublabel: 'Speech-to-Text', type: 'processing', description: 'Low-latency speech transcription into structured textual intent' },
      { stepNumber: 3, label: 'GEMINI AI', sublabel: 'LLM Reasoning', type: 'cloud', description: 'Edge-proxied LLM query synthesis & context comprehension' },
      { stepNumber: 4, label: 'SUPABASE & RLS', sublabel: 'Cloud Sync', type: 'cloud', description: 'Encrypted PKCE SSL session with Row Level Security' },
      { stepNumber: 5, label: 'POSTGRESQL', sublabel: 'Relational DB', type: 'logic', description: 'Persistent structured schema for user state and transactions' },
      { stepNumber: 6, label: 'OFFLINE SQLITE', sublabel: 'Local Storage', type: 'ui', description: 'Instant offline responsiveness with bidirectional queue sync' },
    ],
    techStack: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'Gemini AI API', 'Google ML Kit', 'Android STT/TTS', 'SQLite'],
    links: {
      github: 'https://github.com/Hemashreebm/Lifemate-app',
      live: 'https://lifemate-app.vercel.app/',
    },
    metrics: [
      { label: 'Version', value: 'v2.0.1 (Build #14)' },
      { label: 'Target OS', value: 'Android 14/15 (API 36)' },
      { label: 'Min OS', value: 'Android 7.0+' },
      { label: 'Schemes', value: '12+ State/UTs' },
    ],
    modelType: 'phone',
  },
  {
    id: 'cubesat-eps',
    slug: 'cubesat-eps',
    title: 'CUBESAT / SMALL SATELLITE DESIGN',
    subtitle: 'Electrical Power System (EPS) & Subsystem Integration',
    domain: 'HARDWARE',
    category: 'Space Systems & Electrical Power',
    status: 'Academic Engineering Prototype',
    featured: true,
    order: 2,
    problem: 'Small satellites operate under stringent volumetric, thermal, and orbital constraints where solar harvesting is periodic and unmitigated power faults jeopardize the entire mission.',
    solution: 'Architecting an autonomous Electrical Power System (EPS) integrating a 70x70 mm solar panel, TP4056 charging/protection stage, 3.7V 2500 mAh Li-Po battery, and regulated power distribution bus supplying OBC, radio, GPS, ADCS, and ESP32-CAM payload.',
    technicalHighlights: [
      'EPS Architecture: Integrated 70x70 mm solar PV array, TP4056 charge/protection IC, and 3.7V 2500 mAh Li-Po battery into a centralized power bus.',
      'Power Budgeting & Energy Balance: Formulated worst-case orbital eclipse energy-balance models and duty-cycle power allocation across camera payload and sleep cycles.',
      'Regulated Subsystem Distribution: Engineered multi-rail power distribution with load switching and fault protection for OBC, communication radio, GPS, MPU6050 ADCS, and ESP32-CAM.',
      'Autonomous Telemetry & Load Shedding: Developed OBC-to-EPS telemetry monitoring protocols and prioritized load-shedding states to preserve flight-critical systems.',
    ],
    pipeline: [
      { stepNumber: 1, label: 'SOLAR PANEL', sublabel: '70x70mm PV Array', type: 'sensor', description: 'Photovoltaic energy harvesting converting ambient sunlight to DC current' },
      { stepNumber: 2, label: 'BATTERY STORAGE', sublabel: '3.7V 2500mAh Li-Po', type: 'actuator', description: 'Chemical energy reserve buffering orbital eclipse phases with TP4056 protection' },
      { stepNumber: 3, label: 'EPS CORE', sublabel: 'Power Conditioning', type: 'processing', description: 'Charge regulation, overcurrent/undervoltage protection, and energy monitoring' },
      { stepNumber: 4, label: 'POWER BUS', sublabel: 'Regulated Rails', type: 'signal', description: 'Centralized voltage distribution bus with controlled load switching' },
      { stepNumber: 5, label: 'OBC & SENSORS', sublabel: 'Flight Systems', type: 'logic', description: 'Continuous power feed to On-Board Computer, LoRa radio, GPS, and MPU6050 ADCS' },
      { stepNumber: 6, label: 'CAMERA PAYLOAD', sublabel: 'ESP32-CAM & TFT', type: 'ui', description: 'Mission payload capturing imaging targets during high-power orbital passes' },
    ],
    techStack: ['Solar Photovoltaics', 'Li-Po 3.7V 2500mAh', 'TP4056 Protection', 'Power Distribution Bus', 'Voltage Regulation', 'Embedded C', 'ESP32-CAM', 'MPU6050 ADCS'],
    hardwareComponents: [
      { name: '70x70 mm Solar Panel', role: 'Energy harvesting', specs: 'Monocrystalline photovoltaic cell' },
      { name: '3.7V 2500 mAh Li-Po', role: 'Energy storage', specs: 'Rechargeable single-cell lithium polymer' },
      { name: 'TP4056 Module', role: 'Charge & protection stage', specs: 'CC/CV charging with overcharge/discharge protection' },
      { name: 'EPS Distribution Bus', role: 'Power routing', specs: 'Multi-rail regulated switching for avionics & payload' },
      { name: 'ESP32-CAM Payload', role: 'Mission imager', specs: 'OV2640 camera sensor with local frame capture' },
    ],
    links: {
      github: 'https://github.com/Hemashreebm',
    },
    metrics: [
      { label: 'Role', value: 'EPS / Power Engineer' },
      { label: 'Status', value: 'Academic Engineering Project' },
      { label: 'Battery Capacity', value: '3.7V 2500 mAh' },
      { label: 'Payload', value: 'ESP32-CAM' },
    ],
    modelType: 'satellite',
  },
  {
    id: 'bhoomi-mitra',
    slug: 'bhoomi-mitra',
    title: 'BHOOMI MITRA',
    subtitle: 'AI Agricultural Intelligence & Farm Network (ಬೆಳಕಿನ ಮನೆ)',
    domain: 'AI',
    category: 'Agritech & Edge Intelligence',
    status: 'Completed',
    featured: true,
    order: 3,
    problem: 'Resolves agricultural knowledge barriers, erratic connectivity, and local market fragmentation for smallholder farming communities in Karnataka and rural India.',
    solution: 'Designed an edge-deployed farm advisory platform leveraging Gemini AI with vernacular NLP (Kannada/English) capable of operating resiliently over low-bandwidth rural cellular channels.',
    technicalHighlights: [
      'Vernacular NLP Pipeline: Conversational advisory handling crop pathology and weather advisory queries in regional dialects (Kannada & English).',
      'Edge Resilience: Low-latency edge caching on Cloudflare infrastructure tailored to withstand intermittent rural cellular network drops.',
      'Rapid Hackathon Origin: Engineered and delivered as a 12-slide comprehensive architecture and product pitch at the Alliance University 6-Hour Rapid Hackathon.',
    ],
    pipeline: [
      { stepNumber: 1, label: 'FARM SENSORS', sublabel: 'Input Data', type: 'sensor', description: 'Soil condition, crop photos, and local micro-weather telemetry' },
      { stepNumber: 2, label: 'VERNACULAR NLP', sublabel: 'Kannada/English', type: 'processing', description: 'Natural language processing for regional dialect comprehension' },
      { stepNumber: 3, label: 'GEMINI AI CORE', sublabel: 'Pathology Engine', type: 'cloud', description: 'AI diagnostic engine identifying crop diseases and remedies' },
      { stepNumber: 4, label: 'CLOUDFLARE EDGE', sublabel: 'Low-Latency Cache', type: 'cloud', description: 'Edge nodes delivering cached advisories during rural connectivity dips' },
      { stepNumber: 5, label: 'FARM ADVISORY', sublabel: 'Actionable Insights', type: 'ui', description: 'Real-world actionable farming guidance delivered directly to farmers' },
    ],
    techStack: ['Gemini AI', 'Cloudflare Edge', 'Python', 'REST API', 'Vernacular NLP', 'FastAPI'],
    links: {
      github: 'https://github.com/Hemashreebm',
    },
    metrics: [
      { label: 'Event', value: 'Alliance 6-Hour Rapid Hackathon' },
      { label: 'Languages', value: 'Kannada & English' },
      { label: 'Edge Latency', value: '< 150 ms' },
    ],
    modelType: 'satellite',
  },
  {
    id: 'solar-dewatering',
    slug: 'solar-dewatering',
    title: 'SOLAR-POWERED DEWATERING',
    subtitle: 'Autonomous Excavation Pit Evacuation System',
    domain: 'HARDWARE',
    category: 'Renewable Power Electronics',
    status: 'Completed',
    featured: true,
    order: 4,
    problem: 'Replaces costly, carbon-heavy, and failure-prone diesel water pumps in open-cast mining excavation pits with a reliable zero-emission automated pumping setup.',
    solution: 'Led a 3-member engineering team to design and dimension a standalone solar photovoltaic pumping system equipped with dynamic inductive motor startup protection and dry-run safety sensors.',
    technicalHighlights: [
      'PV Array Dimensioning: Calculated solar array sizing, peak wattage, and charge controller staging to withstand initial inductive surge currents of DC submersible pumps.',
      'Autonomous Level Control: Designed sensing and switching circuitry to safeguard pump impellers from dry-run cavitation when sump levels fall.',
      'Comprehensive Engineering Documentation: Authored electrical schematics, duty cycle calculations, and failure mode assessments.',
    ],
    pipeline: [
      { stepNumber: 1, label: 'SOLAR PV ARRAY', sublabel: 'Energy Harvest', type: 'sensor', description: 'Photovoltaic panels converting ambient solar radiation to DC power' },
      { stepNumber: 2, label: 'CHARGE CONTROLLER', sublabel: 'Power Conditioning', type: 'processing', description: 'MPPT voltage regulation and battery storage management' },
      { stepNumber: 3, label: 'LEVEL SENSORS', sublabel: 'Sump Monitoring', type: 'logic', description: 'Dual-threshold liquid sensors preventing dry-run damage' },
      { stepNumber: 4, label: 'DC SUBMERSIBLE PUMP', sublabel: 'Hydraulic Lift', type: 'actuator', description: 'High-torque brushless DC pump for continuous mine pit dewatering' },
      { stepNumber: 5, label: 'DRAINAGE OUTFLOW', sublabel: 'Mining Pit Cleared', type: 'ui', description: 'Autonomous continuous evacuation to safe discharge reservoirs' },
    ],
    techStack: ['Solar PV Array', 'DC Submersible Pump', 'Charge Controller', 'Power Electronics', 'Switching Logic', 'Sensors'],
    hardwareComponents: [
      { name: 'PV Module Array', role: 'Solar DC generation', specs: 'High-efficiency monocrystalline' },
      { name: 'DC Submersible Pump', role: 'Fluid evacuation', specs: '12V/24V high-head impeller' },
      { name: 'Charge Controller', role: 'Current regulation', specs: 'PWM/MPPT staging' },
      { name: 'Conductive Level Sensor', role: 'Dry-run prevention', specs: 'Dual electrode threshold' },
    ],
    links: {
      github: 'https://github.com/Hemashreebm/Solar-Powered-Dewatering-System',
    },
    evidence: {"url": "https://github.com/Hemashreebm/Solar-Powered-Dewatering-System/blob/portfolio/failsafe/docs/TEST_EVIDENCE.md", "result": "The portfolio bench ran 17 host checks and cross-built for ESP32. It uses mock relay and GSM output."},
    metrics: [
      { label: 'Role', value: 'Team Lead (3-Engineer Cohort)' },
      { label: 'Emissions', value: 'Zero Carbon / 100% Solar' },
      { label: 'Protection', value: 'Anti-Cavitation Sensing' },
    ],
    modelType: 'solar',
  },
  {
    id: 'smart-blind-stick',
    slug: 'smart-blind-stick',
    title: 'SMART BLIND STICK',
    subtitle: 'Assistive Ultrasonic Mobility Device with Multi-Zone Haptics',
    domain: 'EMBEDDED',
    category: 'Assistive Embedded Systems',
    status: 'Hardware Prototype',
    featured: true,
    order: 5,
    problem: 'Traditional white canes provide late mechanical warning only upon direct contact, leaving visually impaired users vulnerable to elevated, hanging, or oncoming obstacles.',
    solution: 'Engineered an assistive mobility stick integrating ultrasonic time-of-flight ranging with progressive dual-feedback (frequency-modulated audio and pulsed haptic vibration) in Embedded C.',
    technicalHighlights: [
      'Sub-Centimeter Ultrasonic Ranging: HC-SR04 pulse-timing algorithm executing sub-millisecond echo measurement with speed-of-sound calibration.',
      'Progressive Alert Matrix: Frequency-scaled buzzer chirps and proportional PWM vibration motor pulses as proximity falls under 50 cm and 20 cm.',
      'Low-Power Microcontroller Loop: Embedded C execution optimized for long battery endurance on portable 9V power cells.',
    ],
    pipeline: [
      { stepNumber: 1, label: 'HC-SR04 SENSOR', sublabel: '40 kHz Ultrasound', type: 'sensor', description: 'Transmits 40 kHz ultrasonic burst and measures echo return delay' },
      { stepNumber: 2, label: 'ECHO TIMING LOOP', sublabel: 'Time-of-Flight', type: 'signal', description: 'Microsecond pulse-in measurement converted to centimeters' },
      { stepNumber: 3, label: 'EMBEDDED C CORE', sublabel: 'Arduino Uno', type: 'processing', description: 'Proximity threshold classification and state machine' },
      { stepNumber: 4, label: 'HAPTIC MOTOR', sublabel: 'Tactile Feedback', type: 'actuator', description: 'Vibrating grip actuator pulsing with obstacle proximity' },
      { stepNumber: 5, label: 'PIEZO BUZZER', sublabel: 'Acoustic Alert', type: 'actuator', description: 'Frequency-escalated tone signaling urgent obstacle collision' },
    ],
    techStack: ['Arduino Uno', 'HC-SR04 Ultrasonic', 'Embedded C', 'Piezoelectric Buzzer', 'Haptic Vibration Motor'],
    hardwareComponents: [
      { name: 'HC-SR04 Sensor', role: 'Ultrasonic ranging', specs: '2 cm – 400 cm range, 15° cone' },
      { name: 'Arduino Uno / ATMega328P', role: 'Core processor', specs: '16 MHz Clock, 5V Logic' },
      { name: 'ERM Vibration Motor', role: 'Haptic alert', specs: 'Coin motor with transistor buffer' },
      { name: 'Piezoelectric Buzzer', role: 'Audio warning', specs: 'Tone modulation via timer PWM' },
    ],
    links: {
      github: 'https://github.com/Hemashreebm',
    },
    metrics: [
      { label: 'Range', value: '2 cm to 400 cm' },
      { label: 'Critical Zone', value: '< 50 cm Threshold' },
      { label: 'Latency', value: '< 25 ms Response' },
    ],
    modelType: 'blindstick',
  },
  {
    id: 'bluetooth-home-automation',
    slug: 'bluetooth-home-automation',
    title: 'BLUETOOTH HOME AUTOMATION',
    subtitle: 'Optoisolated High-Voltage Appliance Controller',
    domain: 'EMBEDDED',
    category: 'IoT & Relay Control',
    status: 'Hardware Prototype',
    featured: false,
    order: 6,
    problem: 'Manual physical switching of high-voltage domestic appliances poses electrical hazards and lacks assistive access for elderly or mobility-restricted occupants.',
    solution: 'Built a wireless short-range automation board utilizing an HC-05 Bluetooth module, UART serial command interpreter in Embedded C, and optoisolated relay banks.',
    technicalHighlights: [
      'UART Serial Command Protocol: Interrupt-driven packet parser on ATmega328P verifying byte parity and opcode mapping.',
      'Galvanic Optoisolation: 4-Channel 5V optocouplers safeguarding sensitive microcontroller logic against high-voltage inductive back-EMF.',
      'Persistent State Latching: Retains relay state across transient communication drops without resetting appliances.',
    ],
    pipeline: [
      { stepNumber: 1, label: 'ANDROID TERMINAL', sublabel: 'App Interface', type: 'ui', description: 'Custom Bluetooth serial app transmitting ASCII appliance commands' },
      { stepNumber: 2, label: 'HC-05 MODULE', sublabel: '2.4 GHz RF Link', type: 'sensor', description: 'Receives Bluetooth RF signal and converts to TTL UART bytes' },
      { stepNumber: 3, label: 'UART INTERPRETER', sublabel: 'Embedded C', type: 'processing', description: 'Arduino parses opcode (e.g. L1_ON, FAN_OFF) with state validation' },
      { stepNumber: 4, label: 'OPTOCOUPLER DRIVER', sublabel: 'Galvanic Isolation', type: 'logic', description: 'Phototransistor isolation isolating 5V logic from 230V AC' },
      { stepNumber: 5, label: 'RELAY COIL', sublabel: 'Mechanical Switch', type: 'actuator', description: 'SPDT contact closure powering lights and AC loads' },
    ],
    techStack: ['Arduino Uno', 'HC-05 Bluetooth', '4-Channel Relay Board', 'Embedded C', 'UART Serial', 'Optocouplers'],
    hardwareComponents: [
      { name: 'HC-05 Module', role: 'Bluetooth SPP', specs: 'UART 9600 baud, 2.4 GHz ISM' },
      { name: '4-Ch Relay Board', role: 'AC Mains Switching', specs: '10A 250VAC rating, 5V coil' },
      { name: 'PC817 Optocouplers', role: 'Galvanic isolation', specs: '5 kV RMS isolation voltage' },
    ],
    links: {
      github: 'https://github.com/Hemashreebm',
    },
    metrics: [
      { label: 'Interface', value: 'Bluetooth SPP 2.4 GHz' },
      { label: 'Relay Channels', value: '4 Optoisolated Mains' },
      { label: 'Baud Rate', value: '9600 bps UART' },
    ],
    modelType: 'relay',
  },
  {
    id: 'rf-activity-detection',
    slug: 'rf-activity-detection',
    title: 'MOBILE PHONE RF DETECTION',
    subtitle: 'Electromagnetic Sniffer & Signal Conditioning Circuit',
    domain: 'CIRCUIT',
    category: 'Analog Electronics & RF',
    status: 'Hardware Prototype',
    featured: false,
    order: 7,
    problem: 'Unauthorized mobile device transmission in secure test facilities and examination centers goes undetected without expensive commercial spectrum analyzers.',
    solution: 'Designed an analog RF sniffer circuit utilizing an antenna LC absorption loop, multi-stage LM358 operational amplifier conditioning, and Arduino threshold detection.',
    technicalHighlights: [
      'Wideband RF Absorption Loop: Passive antenna pickup designed to intercept 900 MHz to 2.4 GHz GSM/LTE/WiFi transmission bursts.',
      'Multi-Stage LM358 Conditioning: Dual op-amp configuration delivering ultra-low-level signal rectification and gain amplification.',
      'Adaptive Noise Filtering: Firmware threshold comparator rejecting continuous ambient electromagnetic interference.',
    ],
    pipeline: [
      { stepNumber: 1, label: 'RF SNIFFER ANTENNA', sublabel: '900 MHz - 2.4 GHz', type: 'sensor', description: 'Captures electromagnetic transmission bursts from nearby phones' },
      { stepNumber: 2, label: 'LC TANK CIRCUIT', sublabel: 'RF Tuning', type: 'signal', description: 'Passive resonant stage coupling tiny microvolt induced voltages' },
      { stepNumber: 3, label: 'LM358 OP-AMP', sublabel: 'Signal Conditioning', type: 'processing', description: 'High-gain amplification and envelope detection of RF bursts' },
      { stepNumber: 4, label: 'ARDUINO ADC', sublabel: 'Threshold Logic', type: 'logic', description: 'Samples amplified envelope against calibrated ambient baseline' },
      { stepNumber: 5, label: 'LED & BUZZER HUD', sublabel: 'Alert Trigger', type: 'actuator', description: 'Immediate audiovisual indicator alerting proctors of active transmission' },
    ],
    techStack: ['Arduino Uno', 'LM358 Dual Op-Amp', 'RF Antenna', 'LC Resonator', 'Embedded C', 'Piezo Buzzer'],
    hardwareComponents: [
      { name: 'LM358N Op-Amp', role: 'Signal amplification', specs: 'Dual low-power operational amplifier' },
      { name: 'Sniffer Antenna & Diode', role: 'Envelope detector', specs: '1N4148 / Germanium detector diode' },
      { name: 'Filtering RC Network', role: 'DC bias stabilization', specs: 'Low-pass filter cutoff' },
    ],
    links: {
      github: 'https://github.com/Hemashreebm',
    },
    metrics: [
      { label: 'Bandwidth', value: '900 MHz – 2.4 GHz' },
      { label: 'Amplifier', value: 'LM358 Op-Amp Cascade' },
      { label: 'Detection Speed', value: '< 10 ms burst' },
    ],
    modelType: 'rf',
  },
  {
    id: 'ambient-light-automation',
    slug: 'ambient-light-automation',
    title: 'SMART AMBIENT LIGHT AUTOMATION',
    subtitle: 'Analog Sensor Voltage Divider with Hysteresis Regulation',
    domain: 'CIRCUIT',
    category: 'Analog Circuit Design',
    status: 'Hardware Prototype',
    featured: false,
    order: 8,
    problem: 'Rapid ambient light fluctuations at dawn, dusk, or passing shadows cause rapid relay chatter, wearing out mechanical switch contacts and creating electrical flicker.',
    solution: 'Constructed an LDR photocell voltage divider paired with software hysteresis threshold bands in Embedded C to achieve chatter-free automated illumination control.',
    technicalHighlights: [
      'Calibrated LDR Voltage Divider: Optimized resistor sizing to maximize ADC voltage swing across 10 to 1000 Lux illumination ranges.',
      'Software Hysteresis Bands: Dual upper/lower threshold logic eliminating relay oscillation during boundary lighting conditions.',
      'Energy Efficiency: Fully automated shutdown during daylight hours, reducing building power consumption.',
    ],
    pipeline: [
      { stepNumber: 1, label: 'LDR PHOTOCELL', sublabel: 'Light Sensor', type: 'sensor', description: 'Variable resistance responding inversely to ambient lux levels' },
      { stepNumber: 2, label: 'VOLTAGE DIVIDER', sublabel: 'Analog Input', type: 'signal', description: 'Converts photoresistance into 0-5V analog voltage proportional to light' },
      { stepNumber: 3, label: 'ADC SAMPLING', sublabel: 'Arduino Uno', type: 'processing', description: '10-bit analog-to-digital conversion yielding 0-1023 integer readings' },
      { stepNumber: 4, label: 'HYSTERESIS LOGIC', sublabel: 'Anti-Chatter Filter', type: 'logic', description: 'Implements dual trip-points (e.g. ON < 300, OFF > 450) to prevent bounce' },
      { stepNumber: 5, label: 'RELAY LAMP DRIVER', sublabel: 'Mains Lighting', type: 'actuator', description: 'Switches industrial or home luminaires reliably without flicker' },
    ],
    techStack: ['Arduino Uno', 'LDR Photocell', 'Voltage Divider', 'Hysteresis Logic', 'Relay Module', 'Embedded C'],
    hardwareComponents: [
      { name: 'LDR 5mm Photocell', role: 'Light sensor', specs: '10 kΩ light, 1 MΩ dark resistance' },
      { name: 'Precision Divider Resistor', role: 'Voltage scaling', specs: '10 kΩ metal film 1%' },
      { name: '1-Channel Relay', role: 'Load switching', specs: '5V control, 250VAC 10A' },
    ],
    links: {
      github: 'https://github.com/Hemashreebm',
    },
    metrics: [
      { label: 'Sensor Type', value: 'Cadmium Sulfide LDR' },
      { label: 'Algorithm', value: 'Dual-Band Hysteresis' },
      { label: 'Relay Protection', value: 'Anti-Chatter Dwell Time' },
    ],
    modelType: 'ldr',
  },
  {
    id: 'digital-audio-filter-dsp',
    slug: 'digital-audio-filter',
    title: 'DIGITAL AUDIO FILTER DESIGN',
    subtitle: 'Butterworth FIR/IIR Synthesis & Noise Attenuation',
    domain: 'SIGNAL',
    category: 'Digital Signal Processing (DSP)',
    status: 'Academic Simulation',
    featured: true,
    order: 9,
    problem: 'Digitized voice transmissions and sensor telemetry in industrial environments suffer from high-frequency electromagnetic noise, hum, and harmonic distortion.',
    solution: 'Designed and simulated Butterworth low-pass and high-pass digital filters in MATLAB Signal Processing Toolbox, analyzing stability, frequency attenuation, and group delay.',
    technicalHighlights: [
      'Filter Synthesis: Implemented Butterworth FIR and IIR digital filter coefficients targeting 50 Hz power hum and high-frequency acoustic hiss.',
      'Frequency Response Validation: Visualized Bode magnitude/phase plots and pole-zero stability constellations.',
      'Interactive DSP Demonstrator: Visualized real-time waveform transformation showing raw input, filter frequency response, and synthesized output.',
    ],
    pipeline: [
      { stepNumber: 1, label: 'RAW AUDIO / SIGNAL', sublabel: 'Digitized Input', type: 'signal', description: 'Signal waveform contaminated with additive white Gaussian noise' },
      { stepNumber: 2, label: 'FFT SPECTRAL ANALYSIS', sublabel: 'Frequency Domain', type: 'processing', description: 'Fast Fourier Transform mapping harmonic frequency components' },
      { stepNumber: 3, label: 'BUTTERWORTH SYNTHESIS', sublabel: 'FIR / IIR Filter', type: 'logic', description: 'Order calculation, cut-off frequency sizing, and transfer function' },
      { stepNumber: 4, label: 'FILTER CONVOLUTION', sublabel: 'Time-Domain Transform', type: 'processing', description: 'Applies difference equations to eliminate targeted spectral noise' },
      { stepNumber: 5, label: 'PURIFIED OUTPUT', sublabel: 'Clean Signal', type: 'ui', description: 'High signal-to-noise ratio output waveform ready for downstream processing' },
    ],
    techStack: ['MATLAB', 'Signal Processing Toolbox', 'FIR/IIR Synthesis', 'Butterworth Filter', 'Spectral Analysis'],
    links: {
      github: 'https://github.com/Hemashreebm',
    },
    metrics: [
      { label: 'Toolbox', value: 'MATLAB DSP Toolbox' },
      { label: 'Filter Topology', value: 'Butterworth Low/High Pass' },
      { label: 'Noise Reduction', value: '> 30 dB Attenuation' },
    ],
    modelType: 'dsp',
  },
  {
    "id": "armsafe-3dof",
    "slug": "armsafe-3dof",
    "title": "ArmSafe-3DOF",
    "subtitle": "A C++ desktop prototype checked 765 safe poses by forward and inverse kinematics. Maximum Cartesian round-trip error was 5.03 × 10⁻¹⁵ cm on the host. The separate Uno build is a telemetry adapter. Waypoints use RAM.",
    "domain": "EMBEDDED",
    "category": "Robotics · Embedded Systems Design",
    "status": "Software-verified",
    "featured": false,
    "order": 10,
    "problem": "Three-Axis Arm Kinematics and Motion Interlocks",
    "solution": "A C++ desktop prototype checked 765 safe poses by forward and inverse kinematics. Maximum Cartesian round-trip error was 5.03 × 10⁻¹⁵ cm on the host. The separate Uno build is a telemetry adapter. Waypoints use RAM.",
    "technicalHighlights": [],
    "pipeline": [],
    "techStack": [
      "C++",
      "Arduino Uno",
      "PlatformIO"
    ],
    "links": {
      "github": "https://github.com/Hemashreebm/armsafe-3dof"
    },
    "evidence": {
      "url": "https://github.com/Hemashreebm/armsafe-3dof/blob/1736e2197471aa10f9c6780e20689a9632b1d9be/docs/TEST_EVIDENCE.md",
      "result": "Thirteen host checks covered reachability, floor clearance, bounded waypoint storage, stale input and emergency hold."
    }
  },
  {
    "id": "pulseguard-embedded",
    "slug": "pulseguard-embedded",
    "title": "PulseGuard",
    "subtitle": "An Arduino Uno diagnostic console schedules ADC reads every 50 ms and records the eight most recent state transitions. Physical threshold calibration is pending.",
    "domain": "EMBEDDED",
    "category": "Diagnostics · Embedded Systems Design",
    "status": "Software-verified",
    "featured": false,
    "order": 11,
    "problem": "Interrupt-Aware Sensor Fault Console",
    "solution": "An Arduino Uno diagnostic console schedules ADC reads every 50 ms and records the eight most recent state transitions. Physical threshold calibration is pending.",
    "technicalHighlights": [],
    "pipeline": [],
    "techStack": [
      "Arduino Uno",
      "C++",
      "GPIO interrupts"
    ],
    "links": {
      "github": "https://github.com/Hemashreebm/pulseguard-embedded"
    },
    "evidence": {
      "url": "https://github.com/Hemashreebm/pulseguard-embedded/blob/ac8c830e0db8109a817e8fdd708b20fe505d5b90/docs/TEST_EVIDENCE.md",
      "result": "Twelve host checks covered rail faults, debounced recovery, sample starvation, timer rollover and ring-buffer eviction."
    }
  },
  {
    "id": "railguard-hdl",
    "slug": "railguard-hdl",
    "title": "RailGuard-HDL",
    "subtitle": "A VHDL crossing model held its barrier indication closed between the approach and departure events and latched a fault when the departure event was missing.",
    "domain": "CIRCUIT",
    "category": "Digital logic · Logic Design with VHDL",
    "status": "Academic Simulation",
    "featured": false,
    "order": 12,
    "problem": "Railway Crossing Interlocking State Machine",
    "solution": "A VHDL crossing model held its barrier indication closed between the approach and departure events and latched a fault when the departure event was missing.",
    "technicalHighlights": [],
    "pipeline": [],
    "techStack": [
      "VHDL-2008",
      "GHDL",
      "Finite-state machines"
    ],
    "links": {
      "github": "https://github.com/Hemashreebm/railguard-hdl"
    },
    "evidence": {
      "url": "https://github.com/Hemashreebm/railguard-hdl/blob/6084a804efabc91e1339a919d812c16f80ad4b7c/docs/TEST_EVIDENCE.md",
      "result": "GHDL passed 13 directed scenarios with a clock-by-clock interlock check and generated the digital waveform.",
      "image": "/assets/ece/railguard-hdl.png",
      "alt": "Simulated approach, departure, barrier and fault timing waveforms"
    }
  },
  {
    "id": "cleanwave-dsp",
    "slug": "cleanwave-dsp",
    "title": "CleanWave DSP",
    "subtitle": "At 2 kHz sampling, a synthetic test measured delay-aligned output SNR of 44.34 dB for the FIR and 23.07 dB for the IIR, from a 3.00 dB input.",
    "domain": "SIGNAL",
    "category": "Digital Signal Processing",
    "status": "Academic Simulation",
    "featured": false,
    "order": 13,
    "problem": "Digital Filter and Spectral Verification Bench",
    "solution": "At 2 kHz sampling, a synthetic test measured delay-aligned output SNR of 44.34 dB for the FIR and 23.07 dB for the IIR, from a 3.00 dB input.",
    "technicalHighlights": [],
    "pipeline": [],
    "techStack": [
      "GNU Octave",
      "FIR/IIR",
      "FFT"
    ],
    "links": {
      "github": "https://github.com/Hemashreebm/cleanwave-dsp"
    },
    "evidence": {
      "url": "https://github.com/Hemashreebm/cleanwave-dsp/blob/4f12540dbf35f5f3777bff0e558dc024cb5f7f7b/docs/TEST_EVIDENCE.md",
      "result": "Nine GNU Octave checks covered convolution, FFT agreement, stability, attenuation and sample-rate conversion.",
      "image": "/assets/ece/cleanwave-dsp.png",
      "alt": "Octave analysis of filter responses and synthetic signal spectra"
    }
  },
  {
    "id": "cmosbench",
    "slug": "cmosbench",
    "title": "CMOSBench",
    "subtitle": "An ngspice sweep exercised 16 inverter and NAND2 configurations across two supplies, transistor widths and capacitive loads.",
    "domain": "CIRCUIT",
    "category": "Transistor-level characterization · CMOS VLSI Design",
    "status": "Academic Simulation",
    "featured": false,
    "order": 14,
    "problem": "CMOS Power and Propagation Delay Characterization",
    "solution": "An ngspice sweep exercised 16 inverter and NAND2 configurations across two supplies, transistor widths and capacitive loads.",
    "technicalHighlights": [],
    "pipeline": [],
    "techStack": [
      "ngspice",
      "CMOS",
      "Python"
    ],
    "links": {
      "github": "https://github.com/Hemashreebm/cmosbench"
    },
    "evidence": {
      "url": "https://github.com/Hemashreebm/cmosbench/blob/cf25cffac81c8ada9ed22bda6cbcc5462dbc2d2f/docs/TEST_EVIDENCE.md",
      "result": "All eight paired load comparisons showed increased rise delay, fall delay and energy for the higher capacitance in the educational model.",
      "image": "/assets/ece/cmosbench.png",
      "alt": "ngspice plots of switching delay and energy versus load capacitance"
    }
  },
  {
    "id": "commwave-modulation",
    "slug": "commwave-modulation",
    "title": "CommWave",
    "subtitle": "A seeded GNU Octave channel experiment compared coherent ASK and BPSK over 32,768 symbols per SNR point.",
    "domain": "SIGNAL",
    "category": "Modulation · Principles of Communication",
    "status": "Academic Simulation",
    "featured": false,
    "order": 15,
    "problem": "Modulation, Noise and Channel Capacity Lab",
    "solution": "A seeded GNU Octave channel experiment compared coherent ASK and BPSK over 32,768 symbols per SNR point.",
    "technicalHighlights": [],
    "pipeline": [],
    "techStack": [
      "GNU Octave",
      "AM/ASK/BPSK",
      "FFT"
    ],
    "links": {
      "github": "https://github.com/Hemashreebm/commwave-modulation"
    },
    "evidence": {
      "url": "https://github.com/Hemashreebm/commwave-modulation/blob/0d56683b9771bc5a1f3831a7d776fd75b5899a9f/docs/TEST_EVIDENCE.md",
      "result": "At −14 dB sample SNR, the receivers recorded 9,312 ASK errors and 6,875 BPSK errors. Both noiseless receivers recovered every bit.",
      "image": "/assets/ece/commwave-modulation.png",
      "alt": "Simulated bit-error rates and modulation spectra"
    }
  },
  {
    "id": "linematch-rf",
    "slug": "linematch-rf",
    "title": "LineMatch RF",
    "subtitle": "A lossless-line calculator uses complex reflection coefficients to derive VSWR, return loss, mismatch loss, input impedance and power transfer with a mismatched source.",
    "domain": "SIGNAL",
    "category": "RF · Network Theory and Transmission Lines",
    "status": "Software-verified",
    "featured": false,
    "order": 16,
    "problem": "Transmission-Line and RF Matching Analyzer",
    "solution": "A lossless-line calculator uses complex reflection coefficients to derive VSWR, return loss, mismatch loss, input impedance and power transfer with a mismatched source.",
    "technicalHighlights": [],
    "pipeline": [],
    "techStack": [
      "Python",
      "Complex impedance",
      "Matplotlib"
    ],
    "links": {
      "github": "https://github.com/Hemashreebm/linematch-rf"
    },
    "evidence": {
      "url": "https://github.com/Hemashreebm/linematch-rf/blob/5b2cd0b1c6e986d99178c842f599fa8d106e2e8f/docs/TEST_EVIDENCE.md",
      "result": "Ten Python tests passed for matched, open and short terminations, quarter-wave transforms, passive power bounds and invalid inputs. The report sweeps 1–300 MHz over five loads.",
      "image": "/assets/ece/linematch-rf.png",
      "alt": "Analytical reflection and power-transfer sweep"
    }
  },
  {
    "id": "academic-3dof-manipulator",
    "slug": "academic-3dof-manipulator",
    "title": "3-DOF Robotic Manipulator",
    "subtitle": "The team project review documents inverse kinematics, servo actuation and telemetry. Individual responsibilities and independent hardware verification are pending.",
    "domain": "EMBEDDED",
    "category": "Robotics · Documented academic team project",
    "status": "Academic team project",
    "featured": false,
    "order": 17,
    "problem": "Robotics · Documented academic team project",
    "solution": "The team project review documents inverse kinematics, servo actuation and telemetry. Individual responsibilities and independent hardware verification are pending.",
    "technicalHighlights": [],
    "pipeline": [],
    "techStack": [
      "Arduino Uno",
      "Embedded C++",
      "Servos"
    ],
    "links": {}
  },
  {
    "id": "youcan",
    "slug": "youcan",
    "title": "YouCan",
    "subtitle": "Engineering learning and career-discovery prototype. The project summary describes ECE and AI/ML experiences. Individual contributions and a production deployment are unconfirmed.",
    "domain": "SOFTWARE",
    "category": "Engineering education",
    "status": "Development prototype",
    "featured": false,
    "order": 18,
    "problem": "Engineering education",
    "solution": "Engineering learning and career-discovery prototype. The project summary describes ECE and AI/ML experiences. Individual contributions and a production deployment are unconfirmed.",
    "technicalHighlights": [],
    "pipeline": [],
    "techStack": [
      "Next.js",
      "React",
      "TypeScript"
    ],
    "links": {}
  },
];

export const INTERACTIVE_PROJECTS = PROJECTS_DATA.filter(project => project.modelType);
