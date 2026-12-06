export interface CaseStudy {
  name: string;
  domain: string;
  status: string;
  course: string;
  stack: string[];
  summary: string;
  result: string;
  repo: string;
  evidence: string;
  image?: string;
  alt?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    "name": "SolarSafe",
    "domain": "Embedded systems and power",
    "status": "Host checks · ESP32 cross-build",
    "course": "Embedded Systems Design",
    "stack": [
      "ESP32",
      "C++",
      "PlatformIO"
    ],
    "summary": "A local ESP32 bench variant models relay and alert transitions and checks water-level hysteresis, battery voltage, sample age and a communication heartbeat.",
    "result": "17 host checks cover timeouts, stale inputs and manual lockout. The bench target uses simulated relay and alert output.",
    "repo": "https://github.com/Hemashreebm/Solar-Powered-Dewatering-System/tree/portfolio/failsafe",
    "evidence": "https://github.com/Hemashreebm/Solar-Powered-Dewatering-System/blob/portfolio/failsafe/docs/TEST_EVIDENCE.md"
  },
  {
    "name": "ArmSafe-3DOF",
    "domain": "Embedded robotics",
    "status": "Host checks · Uno cross-build",
    "course": "Embedded Systems Design and Design Projects",
    "stack": [
      "C++",
      "Arduino Uno",
      "FK/IK"
    ],
    "summary": "A C++ desktop prototype checked 765 safe poses by forward and inverse kinematics. Maximum Cartesian round-trip error was 5.03 × 10⁻¹⁵ cm on the host.",
    "result": "765 safe FK/IK round trips on the host. The Arduino Uno adapter uses RAM waypoints. Individual team contributions are unconfirmed.",
    "repo": "https://github.com/Hemashreebm/armsafe-3dof",
    "evidence": "https://github.com/Hemashreebm/armsafe-3dof/blob/main/docs/TEST_EVIDENCE.md"
  },
  {
    "name": "PulseGuard",
    "domain": "Embedded firmware",
    "status": "Host checks · Uno cross-build",
    "course": "Embedded Systems Design",
    "stack": [
      "Arduino Uno",
      "C++",
      "GPIO interrupts"
    ],
    "summary": "An Arduino Uno diagnostic console schedules ADC reads every 50 ms and records the eight most recent state transitions.",
    "result": "12 host checks cover ADC rail faults, debounce, missed samples and ring-buffer eviction. Physical thresholds require calibration.",
    "repo": "https://github.com/Hemashreebm/pulseguard-embedded",
    "evidence": "https://github.com/Hemashreebm/pulseguard-embedded/blob/main/docs/TEST_EVIDENCE.md"
  },
  {
    "name": "RailGuard-HDL",
    "domain": "Digital design",
    "status": "GHDL simulation",
    "course": "Logic Design with VHDL",
    "stack": [
      "VHDL-2008",
      "GHDL"
    ],
    "summary": "A VHDL crossing model held its barrier indication closed between the approach and departure events and latched a fault when the departure event was missing.",
    "result": "13 directed scenarios verify barrier and fault indications in a classroom model.",
    "repo": "https://github.com/Hemashreebm/railguard-hdl",
    "evidence": "https://github.com/Hemashreebm/railguard-hdl/blob/main/docs/TEST_EVIDENCE.md",
    "image": "/assets/ece/railguard-hdl.webp",
    "alt": "Barrier, sensor and fault timing waveforms"
  },
  {
    "name": "CleanWave",
    "domain": "Digital signal processing",
    "status": "Octave simulation",
    "course": "Digital Signal Processing",
    "stack": [
      "GNU Octave",
      "FIR/IIR",
      "FFT"
    ],
    "summary": "At 2 kHz sampling, a synthetic test measured delay-aligned output SNR of 44.34 dB for the FIR and 23.07 dB for the IIR, from a 3.00 dB input.",
    "result": "Synthetic 420 Hz interference. Delay-aligned SNR rose from 3.00 dB to 44.34 dB with the FIR and 23.07 dB with the IIR.",
    "repo": "https://github.com/Hemashreebm/cleanwave-dsp",
    "evidence": "https://github.com/Hemashreebm/cleanwave-dsp/blob/main/docs/TEST_EVIDENCE.md",
    "image": "/assets/ece/cleanwave-dsp.webp",
    "alt": "FIR and IIR filter and spectrum plots"
  },
  {
    "name": "CMOSBench",
    "domain": "CMOS VLSI",
    "status": "ngspice simulation",
    "course": "CMOS VLSI Design",
    "stack": [
      "ngspice",
      "MOS models",
      "Python"
    ],
    "summary": "An ngspice sweep exercised 16 inverter and NAND2 configurations across two supplies, transistor widths and capacitive loads.",
    "result": "16 inverter and NAND2 transients using educational Level 1 transistor models.",
    "repo": "https://github.com/Hemashreebm/cmosbench",
    "evidence": "https://github.com/Hemashreebm/cmosbench/blob/main/docs/TEST_EVIDENCE.md",
    "image": "/assets/ece/cmosbench.webp",
    "alt": "Simulated rise delay and energy versus load"
  },
  {
    "name": "CommWave",
    "domain": "Communications",
    "status": "Octave channel simulation",
    "course": "Principles of Communication",
    "stack": [
      "GNU Octave",
      "AM / ASK / BPSK"
    ],
    "summary": "A seeded GNU Octave channel experiment compared coherent ASK and BPSK over 32,768 symbols per SNR point.",
    "result": "32,768 symbols per SNR point. Both digital receivers recovered every bit in the noiseless run.",
    "repo": "https://github.com/Hemashreebm/commwave-modulation",
    "evidence": "https://github.com/Hemashreebm/commwave-modulation/blob/main/docs/TEST_EVIDENCE.md",
    "image": "/assets/ece/commwave-modulation.webp",
    "alt": "Simulated bit-error fractions and signal spectra"
  },
  {
    "name": "LineMatch",
    "domain": "Transmission lines and RF",
    "status": "Python analytical model",
    "course": "Network Theory and Transmission Lines",
    "stack": [
      "Python",
      "Complex impedance"
    ],
    "summary": "A lossless-line calculator uses complex reflection coefficients to derive VSWR, return loss, mismatch loss, input impedance and power transfer with a mismatched source.",
    "result": "Ten tests cover matched, open, short and quarter-wave cases. The sweep evaluates 1,500 modeled points.",
    "repo": "https://github.com/Hemashreebm/linematch-rf",
    "evidence": "https://github.com/Hemashreebm/linematch-rf/blob/main/docs/TEST_EVIDENCE.md",
    "image": "/assets/ece/linematch-rf.webp",
    "alt": "Modeled reflection and source power transfer versus frequency"
  }
];

export const contact = {
  "email": "prashanthihema.b.m@gmail.com",
  "linkedin": "https://www.linkedin.com/in/hemashree-b-m-03611a333",
  "github": "https://github.com/Hemashreebm"
};

export const credentials = [
  {
    "title": "Embedded System Design using C Programming",
    "issuer": "Maven Silicon"
  },
  {
    "title": "Introduction to Electronics",
    "issuer": "Georgia Institute of Technology (Coursera)"
  },
  {
    "title": "Digital Signal Processing Series",
    "issuer": "EPFL / Coursera"
  },
  {
    "title": "Crash Course on Python",
    "issuer": "Google"
  }
];

export const additional = [
  {
    "name": "CubeSat EPS",
    "summary": "Academic electrical-power subsystem design. The source portfolio records design work. Flight and hardware validation are pending.",
    "links": []
  },
  {
    "name": "LifeMate",
    "summary": "Documented mobile software project with a repository and live demo.",
    "links": [
      {
        "label": "Repository",
        "href": "https://github.com/Hemashreebm/Lifemate-app"
      },
      {
        "label": "Live demo",
        "href": "https://lifemate-app.vercel.app/"
      }
    ]
  },
  {
    "name": "YouCan",
    "summary": "Documented local prototype for discovering engineering disciplines and career paths. Hemashree’s individual contribution is unconfirmed.",
    "links": []
  },
  {
    "name": "ESP32-S3 Dino Game",
    "summary": "Additional embedded game project with a public repository.",
    "links": [
      {
        "label": "Repository",
        "href": "https://github.com/Hemashreebm/dinogame"
      }
    ]
  },
  {
    "name": "Other academic electronics projects",
    "summary": "Documented coursework and prototypes include ultrasonic assistive sensing, Bluetooth control, LDR automation and RF activity detection.",
    "links": []
  }
];
