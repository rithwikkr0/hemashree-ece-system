import { EducationRecord, SystemProfile } from '../types';

export const SYSTEM_PROFILE: SystemProfile = {
  name: 'HEMASHREE B M',
  title: 'ELECTRONICS & COMMUNICATION ENGINEER',
  designation: 'B.Tech ECE Undergraduate Researcher',
  institution: 'Alliance College of Engineering and Design, Alliance University',
  department: 'Department of Electronics & Communication Engineering',
  yearSpan: '2024 — 2028',
  currentStatus: 'ECE CORE // ONLINE',
  currentCGPA: '',
  dob: '',
  location: 'Bengaluru, Karnataka, India',
  email: 'prashanthihema.b.m@gmail.com',
  phone: '',
  linkedin: 'https://www.linkedin.com/in/hemashree-b-m-03611a333',
  github: 'https://github.com/Hemashreebm',
  lifemateRepo: 'https://github.com/Hemashreebm/Lifemate-app',
  lifemateLive: 'https://lifemate-app.vercel.app/',
  systemSummary: 'ECE undergraduate bridging analog circuits, embedded firmware, real-time signal processing, and applied AI systems. Focused on building hardware-software integrated products with tangible real-world utility.',
};

export const EDUCATION_RECORDS: EducationRecord[] = [
  {
    id: 'btech-ece',
    degree: 'Bachelor of Technology (B.Tech)',
    institution: 'Alliance College of Engineering and Design, Alliance University',
    duration: '2024 — 2028',
    stream: 'Electronics and Communication Engineering (ECE)',
    score: {
      type: 'CGPA',
      value: '',
      scale: '10.0',
    },
    status: 'In Progress',
    registerNumber: '',
    coursework: [
      'Electronic Circuits & Network Analysis',
      'Digital Electronics & Logic Design',
      'Signals and Systems',
      'Digital Signal Processing (DSP)',
      'VHDL & Digital Circuit Design',
      'Computer Networks & Protocols',
      'Principles of Communication & Transmission Lines',
      'Programming Fundamentals & Data Structures',
      'Engineering Mathematics',
    ],
    highlights: [
      'Team Lead on Solar Dewatering Capstone Exhibition',
      'Technical Presenter for BHOOMI MITRA at Alliance 6-Hour Rapid Hackathon',
      'Hands-on laboratory design across op-amp signal conditioning and ATmega328P firmware',
    ],
  },
  {
    id: 'class-xii-puc',
    degree: 'Pre-University Course (Class XII)',
    institution: 'SDC PU College, Mulbagal, Karnataka',
    duration: '2022 — 2024',
    stream: 'Science (PCMB)',
    score: {
      type: 'Percentage',
      value: '85.55%',
    },
    status: 'Completed',
    highlights: [
      'Strong quantitative aptitude in Physics, Mathematics, and Electronics fundamentals',
      'Ranked in top academic percentile of the institution',
    ],
  },
  {
    id: 'class-x-sslc',
    degree: 'Secondary School Leaving Certificate (Class X)',
    institution: "St. Anne's High School, Mulbagal, Karnataka",
    duration: 'Graduated 2022',
    stream: 'General Science & Mathematics',
    score: {
      type: 'Percentage',
      value: '77.76%',
    },
    status: 'Completed',
    highlights: [
      'Active participant in regional science exhibitions and STEM fairs',
    ],
  },
];
