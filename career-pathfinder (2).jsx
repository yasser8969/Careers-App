import React, { useState, useMemo } from 'react';
import { Search, GraduationCap, BookOpen, TrendingUp, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

// ==================== DATA STRUCTURES ====================

const SUBJECTS = [
  'English Home Language',
  'English First Additional Language',
  'Afrikaans Home Language',
  'Afrikaans First Additional Language',
  'Mathematics',
  'Mathematical Literacy',
  'Physical Sciences',
  'Life Sciences',
  'Accounting',
  'Business Studies',
  'Economics',
  'Geography',
  'History',
  'Life Orientation',
  'Information Technology',
  'Computer Applications Technology',
  'Visual Arts',
  'Dramatic Arts',
  'Music',
  'Consumer Studies',
  'Tourism',
  'Hospitality Studies',
  'Civil Technology',
  'Electrical Technology',
  'Mechanical Technology',
  'Engineering Graphics and Design'
];

// Grading system for APS calculation
const GRADE_TO_APS = {
  '80-100': 7,
  '70-79': 6,
  '60-69': 5,
  '50-59': 4,
  '40-49': 3,
  '30-39': 2,
  '0-29': 1
};

const getAPSFromPercentage = (percentage) => {
  const num = parseInt(percentage);
  if (num >= 80) return 7;
  if (num >= 70) return 6;
  if (num >= 60) return 5;
  if (num >= 50) return 4;
  if (num >= 40) return 3;
  if (num >= 30) return 2;
  return 1;
};

// Career database with requirements
const CAREERS_DATABASE = [
  {
    id: 1,
    name: 'Mechanical Engineer',
    category: 'Engineering',
    description: 'Design and develop mechanical systems and machinery',
    required: [
      { subject: 'Mathematics', minPercent: 60 },
      { subject: 'Physical Sciences', minPercent: 60 }
    ],
    recommended: ['English Home Language', 'Engineering Graphics and Design'],
    minAPS: 30,
    institutions: [
      { 
        name: 'UCT', 
        program: 'Bachelor of Science in Mechanical Engineering', 
        type: 'Degree', 
        minAPS: 38,
        duration: '4 years',
        estimatedCost: 'R70,000 - R85,000 per year',
        residenceAvailable: true,
        url: 'https://www.eng.uct.ac.za/departments/mech-mechatronics'
      },
      { 
        name: 'Stellenbosch', 
        program: 'BEng Mechanical Engineering', 
        type: 'Degree', 
        minAPS: 36,
        duration: '4 years',
        estimatedCost: 'R55,000 - R70,000 per year',
        residenceAvailable: true,
        url: 'https://www.sun.ac.za/english/faculty/eng/mechanical-mechatronic'
      },
      { 
        name: 'CPUT', 
        program: 'National Diploma: Mechanical Engineering', 
        type: 'Diploma', 
        minAPS: 28,
        duration: '3 years',
        estimatedCost: 'R30,000 - R40,000 per year',
        residenceAvailable: true,
        url: 'https://www.cput.ac.za/academic/faculties/engineering/prospectus/mechanical_engineering'
      }
    ]
  },
  {
    id: 2,
    name: 'Medical Doctor',
    category: 'Health Sciences',
    description: 'Diagnose and treat illnesses and injuries',
    required: [
      { subject: 'Mathematics', minPercent: 70 },
      { subject: 'Physical Sciences', minPercent: 70 },
      { subject: 'Life Sciences', minPercent: 70 }
    ],
    recommended: ['English Home Language'],
    minAPS: 38,
    institutions: [
      { 
        name: 'UCT', 
        program: 'MBChB (Bachelor of Medicine and Bachelor of Surgery)', 
        type: 'Degree', 
        minAPS: 44,
        duration: '6 years',
        estimatedCost: 'R90,000 - R120,000 per year',
        residenceAvailable: true,
        url: 'https://www.health.uct.ac.za/medicine'
      },
      { 
        name: 'Stellenbosch', 
        program: 'BSc Medicine', 
        type: 'Degree', 
        minAPS: 38,
        duration: '6 years',
        estimatedCost: 'R75,000 - R95,000 per year',
        residenceAvailable: true,
        url: 'https://www.sun.ac.za/english/faculty/healthsciences/medicine'
      }
    ]
  },
  {
    id: 3,
    name: 'Chartered Accountant',
    category: 'Commerce',
    description: 'Manage financial records and provide accounting services',
    required: [
      { subject: 'Mathematics', minPercent: 60 },
      { subject: 'English Home Language', minPercent: 50 }
    ],
    recommended: ['Accounting', 'Economics'],
    minAPS: 34,
    institutions: [
      { 
        name: 'UCT', 
        program: 'BCom Accounting', 
        type: 'Degree', 
        minAPS: 34,
        duration: '3 years (+ Honours required for CA)',
        estimatedCost: 'R65,000 - R75,000 per year',
        residenceAvailable: true,
        url: 'https://www.commerce.uct.ac.za/accounting'
      },
      { 
        name: 'Stellenbosch', 
        program: 'BCom Accounting', 
        type: 'Degree', 
        minAPS: 36,
        duration: '3 years (+ Honours required for CA)',
        estimatedCost: 'R50,000 - R65,000 per year',
        residenceAvailable: true,
        url: 'https://www.sun.ac.za/english/faculty/economy/accounting'
      },
      { 
        name: 'UWC', 
        program: 'BCom Accounting', 
        type: 'Degree', 
        minAPS: 32,
        duration: '3 years (+ Honours required for CA)',
        estimatedCost: 'R35,000 - R45,000 per year',
        residenceAvailable: true,
        url: 'https://www.uwc.ac.za/study/faculties/ems/accounting'
      }
    ]
  },
  {
    id: 4,
    name: 'Software Developer',
    category: 'Information Technology',
    description: 'Design, develop and maintain software applications',
    required: [
      { subject: 'Mathematics', minPercent: 50, alternative: { subject: 'Mathematical Literacy', minPercent: 70 } }
    ],
    recommended: ['Information Technology', 'Physical Sciences'],
    minAPS: 26,
    institutions: [
      { 
        name: 'UCT', 
        program: 'BSc Computer Science', 
        type: 'Degree', 
        minAPS: 35,
        duration: '3 years',
        estimatedCost: 'R70,000 - R80,000 per year',
        residenceAvailable: true,
        url: 'https://www.cs.uct.ac.za/undergraduate-degrees'
      },
      { 
        name: 'Stellenbosch', 
        program: 'BSc Computer Science', 
        type: 'Degree', 
        minAPS: 34,
        duration: '3 years',
        estimatedCost: 'R55,000 - R68,000 per year',
        residenceAvailable: true,
        url: 'https://www.sun.ac.za/english/faculty/science/computer-science'
      },
      { 
        name: 'UWC', 
        program: 'BSc Computer Science', 
        type: 'Degree', 
        minAPS: 30,
        duration: '3 years',
        estimatedCost: 'R35,000 - R48,000 per year',
        residenceAvailable: true,
        url: 'https://www.uwc.ac.za/study/faculties/ns/computer-science'
      },
      { 
        name: 'CPUT', 
        program: 'Diploma in ICT (Information and Communication Technology)', 
        type: 'Diploma', 
        minAPS: 26,
        duration: '3 years',
        estimatedCost: 'R28,000 - R38,000 per year',
        residenceAvailable: true,
        url: 'https://www.cput.ac.za/academic/faculties/informatics/prospectus'
      }
    ]
  },
  {
    id: 5,
    name: 'Civil Engineer',
    category: 'Engineering',
    description: 'Design and oversee construction of infrastructure projects',
    required: [
      { subject: 'Mathematics', minPercent: 60 },
      { subject: 'Physical Sciences', minPercent: 60 }
    ],
    recommended: ['Engineering Graphics and Design'],
    minAPS: 30,
    institutions: [
      { 
        name: 'UCT', 
        program: 'BSc Civil Engineering', 
        type: 'Degree', 
        minAPS: 38,
        duration: '4 years',
        estimatedCost: 'R70,000 - R85,000 per year',
        residenceAvailable: true,
        url: 'https://www.cebe.uct.ac.za/civil-engineering'
      },
      { 
        name: 'Stellenbosch', 
        program: 'BEng Civil Engineering', 
        type: 'Degree', 
        minAPS: 36,
        duration: '4 years',
        estimatedCost: 'R55,000 - R70,000 per year',
        residenceAvailable: true,
        url: 'https://www.sun.ac.za/english/faculty/eng/civil'
      },
      { 
        name: 'CPUT', 
        program: 'National Diploma: Civil Engineering', 
        type: 'Diploma', 
        minAPS: 28,
        duration: '3 years',
        estimatedCost: 'R30,000 - R40,000 per year',
        residenceAvailable: true,
        url: 'https://www.cput.ac.za/academic/faculties/engineering/prospectus/civil_engineering'
      }
    ]
  },
  {
    id: 6,
    name: 'Pharmacist',
    category: 'Health Sciences',
    description: 'Dispense medications and provide pharmaceutical care',
    required: [
      { subject: 'Mathematics', minPercent: 60 },
      { subject: 'Physical Sciences', minPercent: 60 },
      { subject: 'Life Sciences', minPercent: 60 }
    ],
    recommended: ['English Home Language'],
    minAPS: 35,
    institutions: [
      { 
        name: 'UWC', 
        program: 'BPharm Pharmacy', 
        type: 'Degree', 
        minAPS: 35,
        duration: '4 years',
        estimatedCost: 'R40,000 - R55,000 per year',
        residenceAvailable: true,
        url: 'https://www.uwc.ac.za/study/faculties/chs/pharmacy'
      }
    ]
  },
  {
    id: 7,
    name: 'Teacher (Secondary)',
    category: 'Education',
    description: 'Educate and inspire high school students',
    required: [
      { subject: 'English Home Language', minPercent: 50 }
    ],
    recommended: ['Subject specialization (e.g., Maths, Sciences, Languages)'],
    minAPS: 26,
    institutions: [
      { 
        name: 'UCT', 
        program: 'Bachelor of Education', 
        type: 'Degree', 
        minAPS: 30,
        duration: '4 years',
        estimatedCost: 'R50,000 - R65,000 per year',
        residenceAvailable: true,
        url: 'https://www.humanities.uct.ac.za/education'
      },
      { 
        name: 'Stellenbosch', 
        program: 'BEd', 
        type: 'Degree', 
        minAPS: 28,
        duration: '4 years',
        estimatedCost: 'R45,000 - R58,000 per year',
        residenceAvailable: true,
        url: 'https://www.sun.ac.za/english/faculty/education'
      },
      { 
        name: 'UWC', 
        program: 'Bachelor of Education', 
        type: 'Degree', 
        minAPS: 26,
        duration: '4 years',
        estimatedCost: 'R30,000 - R42,000 per year',
        residenceAvailable: true,
        url: 'https://www.uwc.ac.za/study/faculties/education'
      },
      { 
        name: 'CPUT', 
        program: 'Diploma in Education', 
        type: 'Diploma', 
        minAPS: 24,
        duration: '3 years',
        estimatedCost: 'R25,000 - R35,000 per year',
        residenceAvailable: true,
        url: 'https://www.cput.ac.za/academic/faculties/education'
      }
    ]
  },
  {
    id: 8,
    name: 'Lawyer',
    category: 'Law',
    description: 'Provide legal advice and representation',
    required: [
      { subject: 'English Home Language', minPercent: 60 }
    ],
    recommended: ['History', 'Mathematics'],
    minAPS: 34,
    institutions: [
      { 
        name: 'UCT', 
        program: 'LLB (Bachelor of Laws)', 
        type: 'Degree', 
        minAPS: 38,
        duration: '4 years',
        estimatedCost: 'R60,000 - R75,000 per year',
        residenceAvailable: true,
        url: 'https://www.law.uct.ac.za/law/undergraduate'
      },
      { 
        name: 'Stellenbosch', 
        program: 'LLB', 
        type: 'Degree', 
        minAPS: 36,
        duration: '4 years',
        estimatedCost: 'R48,000 - R62,000 per year',
        residenceAvailable: true,
        url: 'https://www.sun.ac.za/english/faculty/law'
      },
      { 
        name: 'UWC', 
        program: 'LLB', 
        type: 'Degree', 
        minAPS: 34,
        duration: '4 years',
        estimatedCost: 'R32,000 - R45,000 per year',
        residenceAvailable: true,
        url: 'https://www.uwc.ac.za/study/faculties/law'
      }
    ]
  },
  {
    id: 9,
    name: 'Architect',
    category: 'Design & Built Environment',
    description: 'Design buildings and oversee construction',
    required: [
      { subject: 'Mathematics', minPercent: 60 }
    ],
    recommended: ['Visual Arts', 'Engineering Graphics and Design', 'Physical Sciences'],
    minAPS: 32,
    institutions: [
      { 
        name: 'UCT', 
        program: 'Bachelor of Architectural Studies', 
        type: 'Degree', 
        minAPS: 35,
        duration: '3 years (+ 2 years Masters required)',
        estimatedCost: 'R65,000 - R78,000 per year',
        residenceAvailable: true,
        url: 'https://www.ebe.uct.ac.za/architecture'
      },
      { 
        name: 'CPUT', 
        program: 'National Diploma: Architectural Technology', 
        type: 'Diploma', 
        minAPS: 28,
        duration: '3 years',
        estimatedCost: 'R30,000 - R42,000 per year',
        residenceAvailable: true,
        url: 'https://www.cput.ac.za/academic/faculties/engineering/prospectus/architectural'
      }
    ]
  },
  {
    id: 10,
    name: 'Nurse',
    category: 'Health Sciences',
    description: 'Provide healthcare and patient care',
    required: [
      { subject: 'Life Sciences', minPercent: 50 },
      { subject: 'English Home Language', minPercent: 50 }
    ],
    recommended: ['Physical Sciences', 'Mathematical Literacy'],
    minAPS: 26,
    institutions: [
      { 
        name: 'UCT', 
        program: 'Bachelor of Nursing', 
        type: 'Degree', 
        minAPS: 30,
        duration: '4 years',
        estimatedCost: 'R55,000 - R68,000 per year',
        residenceAvailable: true,
        url: 'https://www.health.uct.ac.za/nursing'
      },
      { 
        name: 'Stellenbosch', 
        program: 'BNurs', 
        type: 'Degree', 
        minAPS: 28,
        duration: '4 years',
        estimatedCost: 'R45,000 - R58,000 per year',
        residenceAvailable: true,
        url: 'https://www.sun.ac.za/english/faculty/healthsciences/nursing'
      },
      { 
        name: 'UWC', 
        program: 'Bachelor of Nursing', 
        type: 'Degree', 
        minAPS: 26,
        duration: '4 years',
        estimatedCost: 'R32,000 - R45,000 per year',
        residenceAvailable: true,
        url: 'https://www.uwc.ac.za/study/faculties/chs/nursing'
      },
      { 
        name: 'CPUT', 
        program: 'Diploma in Nursing', 
        type: 'Diploma', 
        minAPS: 24,
        duration: '4 years',
        estimatedCost: 'R28,000 - R38,000 per year',
        residenceAvailable: true,
        url: 'https://www.cput.ac.za/academic/faculties/health/prospectus/nursing'
      }
    ]
  },
  {
    id: 11,
    name: 'Marketing Manager',
    category: 'Commerce',
    description: 'Develop and implement marketing strategies',
    required: [
      { subject: 'English Home Language', minPercent: 50 }
    ],
    recommended: ['Business Studies', 'Economics', 'Mathematics'],
    minAPS: 28,
    institutions: [
      { 
        name: 'UCT', 
        program: 'BCom Marketing', 
        type: 'Degree', 
        minAPS: 32,
        duration: '3 years',
        estimatedCost: 'R65,000 - R75,000 per year',
        residenceAvailable: true,
        url: 'https://www.commerce.uct.ac.za/marketing'
      },
      { 
        name: 'Stellenbosch', 
        program: 'BCom Marketing Management', 
        type: 'Degree', 
        minAPS: 30,
        duration: '3 years',
        estimatedCost: 'R50,000 - R65,000 per year',
        residenceAvailable: true,
        url: 'https://www.sun.ac.za/english/faculty/economy/business-management'
      },
      { 
        name: 'CPUT', 
        program: 'Diploma in Marketing', 
        type: 'Diploma', 
        minAPS: 26,
        duration: '3 years',
        estimatedCost: 'R28,000 - R38,000 per year',
        residenceAvailable: true,
        url: 'https://www.cput.ac.za/academic/faculties/business/prospectus/marketing'
      }
    ]
  },
  {
    id: 12,
    name: 'Electrical Engineer',
    category: 'Engineering',
    description: 'Design and develop electrical systems',
    required: [
      { subject: 'Mathematics', minPercent: 60 },
      { subject: 'Physical Sciences', minPercent: 60 }
    ],
    recommended: ['Information Technology', 'Electrical Technology'],
    minAPS: 30,
    institutions: [
      { 
        name: 'UCT', 
        program: 'BSc Electrical Engineering', 
        type: 'Degree', 
        minAPS: 38,
        duration: '4 years',
        estimatedCost: 'R70,000 - R85,000 per year',
        residenceAvailable: true,
        url: 'https://www.ebe.uct.ac.za/electrical-engineering'
      },
      { 
        name: 'Stellenbosch', 
        program: 'BEng Electrical & Electronic Engineering', 
        type: 'Degree', 
        minAPS: 36,
        duration: '4 years',
        estimatedCost: 'R55,000 - R70,000 per year',
        residenceAvailable: true,
        url: 'https://www.sun.ac.za/english/faculty/eng/eee'
      },
      { 
        name: 'CPUT', 
        program: 'National Diploma: Electrical Engineering', 
        type: 'Diploma', 
        minAPS: 28,
        duration: '3 years',
        estimatedCost: 'R30,000 - R40,000 per year',
        residenceAvailable: true,
        url: 'https://www.cput.ac.za/academic/faculties/engineering/prospectus/electrical_engineering'
      }
    ]
  },
  {
    id: 13,
    name: 'Psychologist',
    category: 'Social Sciences',
    description: 'Study human behavior and provide mental health support',
    required: [
      { subject: 'English Home Language', minPercent: 60 },
      { subject: 'Mathematics', minPercent: 50 }
    ],
    recommended: ['Life Sciences'],
    minAPS: 32,
    institutions: [
      { 
        name: 'UCT', 
        program: 'BA Psychology', 
        type: 'Degree', 
        minAPS: 34,
        duration: '3 years (+ Honours & Masters required to practice)',
        estimatedCost: 'R55,000 - R68,000 per year',
        residenceAvailable: true,
        url: 'https://www.psychology.uct.ac.za/undergraduate'
      },
      { 
        name: 'Stellenbosch', 
        program: 'BA Psychology', 
        type: 'Degree', 
        minAPS: 32,
        duration: '3 years (+ Honours & Masters required to practice)',
        estimatedCost: 'R45,000 - R58,000 per year',
        residenceAvailable: true,
        url: 'https://www.sun.ac.za/english/faculty/arts/psychology'
      },
      { 
        name: 'UWC', 
        program: 'BA Psychology', 
        type: 'Degree', 
        minAPS: 30,
        duration: '3 years (+ Honours & Masters required to practice)',
        estimatedCost: 'R30,000 - R42,000 per year',
        residenceAvailable: true,
        url: 'https://www.uwc.ac.za/study/faculties/chs/psychology'
      }
    ]
  },
  {
    id: 14,
    name: 'Graphic Designer',
    category: 'Design & Built Environment',
    description: 'Create visual content for digital and print media',
    required: [
      { subject: 'Visual Arts', minPercent: 50 }
    ],
    recommended: ['English Home Language', 'Computer Applications Technology'],
    minAPS: 24,
    institutions: [
      { 
        name: 'CPUT', 
        program: 'National Diploma: Graphic Design', 
        type: 'Diploma', 
        minAPS: 24,
        duration: '3 years',
        estimatedCost: 'R30,000 - R42,000 per year',
        residenceAvailable: true,
        url: 'https://www.cput.ac.za/academic/faculties/informatics/prospectus/graphic_design'
      },
      { 
        name: 'UCT', 
        program: 'BA Fine Arts (with Design focus)', 
        type: 'Degree', 
        minAPS: 28,
        duration: '3 years',
        estimatedCost: 'R55,000 - R68,000 per year',
        residenceAvailable: true,
        url: 'https://www.michaelis.uct.ac.za/undergraduate'
      }
    ]
  },
  {
    id: 15,
    name: 'Chef / Culinary Professional',
    category: 'Hospitality',
    description: 'Prepare and create culinary dishes',
    required: [
      { subject: 'English Home Language', minPercent: 40 }
    ],
    recommended: ['Hospitality Studies', 'Consumer Studies', 'Mathematical Literacy'],
    minAPS: 22,
    institutions: [
      { 
        name: 'CPUT', 
        program: 'National Diploma: Food Technology', 
        type: 'Diploma', 
        minAPS: 22,
        duration: '3 years',
        estimatedCost: 'R30,000 - R40,000 per year',
        residenceAvailable: true,
        url: 'https://www.cput.ac.za/academic/faculties/applied-sciences/prospectus/food_technology'
      },
      { 
        name: 'CPUT', 
        program: 'Diploma in Hospitality Management', 
        type: 'Diploma', 
        minAPS: 24,
        duration: '3 years',
        estimatedCost: 'R30,000 - R40,000 per year',
        residenceAvailable: true,
        url: 'https://www.cput.ac.za/academic/faculties/business/prospectus/hospitality'
      },
      { 
        name: 'Northlink TVET College', 
        program: 'NC(V) Hospitality', 
        type: 'TVET Certificate', 
        minAPS: 18,
        duration: '3 years',
        estimatedCost: 'R5,000 - R10,000 per year',
        residenceAvailable: false,
        url: 'https://www.northlink.co.za/programmes/hospitality'
      }
    ]
  },
  {
    id: 16,
    name: 'Electrician',
    category: 'Trade Skills',
    description: 'Install and maintain electrical systems',
    required: [
      { subject: 'Mathematics', minPercent: 40, alternative: { subject: 'Mathematical Literacy', minPercent: 50 } }
    ],
    recommended: ['Physical Sciences', 'Electrical Technology'],
    minAPS: 18,
    institutions: [
      { 
        name: 'Northlink TVET College', 
        program: 'NC(V) Electrical Infrastructure Construction', 
        type: 'TVET Certificate', 
        minAPS: 18,
        duration: '3 years',
        estimatedCost: 'R5,000 - R10,000 per year',
        residenceAvailable: false,
        url: 'https://www.northlink.co.za/programmes/engineering'
      },
      { 
        name: 'False Bay TVET College', 
        program: 'NC(V) Electrical Infrastructure', 
        type: 'TVET Certificate', 
        minAPS: 18,
        duration: '3 years',
        estimatedCost: 'R5,000 - R10,000 per year',
        residenceAvailable: false,
        url: 'https://www.falsebaycollege.co.za/programmes'
      },
      { 
        name: 'West Coast TVET College', 
        program: 'NC(V) Engineering & Related Design', 
        type: 'TVET Certificate', 
        minAPS: 18,
        duration: '3 years',
        estimatedCost: 'R5,000 - R10,000 per year',
        residenceAvailable: false,
        url: 'https://www.westcoastcollege.co.za/programmes'
      }
    ]
  },
  {
    id: 17,
    name: 'Plumber',
    category: 'Trade Skills',
    description: 'Install and repair plumbing systems',
    required: [
      { subject: 'Mathematics', minPercent: 40, alternative: { subject: 'Mathematical Literacy', minPercent: 50 } }
    ],
    recommended: ['Mechanical Technology'],
    minAPS: 18,
    institutions: [
      { 
        name: 'Northlink TVET College', 
        program: 'NC(V) Plumbing', 
        type: 'TVET Certificate', 
        minAPS: 18,
        duration: '3 years',
        estimatedCost: 'R5,000 - R10,000 per year',
        residenceAvailable: false,
        url: 'https://www.northlink.co.za/programmes/plumbing'
      },
      { 
        name: 'False Bay TVET College', 
        program: 'NC(V) Plumbing', 
        type: 'TVET Certificate', 
        minAPS: 18,
        duration: '3 years',
        estimatedCost: 'R5,000 - R10,000 per year',
        residenceAvailable: false,
        url: 'https://www.falsebaycollege.co.za/programmes'
      }
    ]
  },
  {
    id: 18,
    name: 'Automotive Mechanic',
    category: 'Trade Skills',
    description: 'Repair and maintain vehicles',
    required: [
      { subject: 'Mathematical Literacy', minPercent: 50 }
    ],
    recommended: ['Mechanical Technology', 'Physical Sciences'],
    minAPS: 18,
    institutions: [
      { 
        name: 'Northlink TVET College', 
        program: 'NC(V) Automotive Repair & Maintenance', 
        type: 'TVET Certificate', 
        minAPS: 18,
        duration: '3 years',
        estimatedCost: 'R5,000 - R10,000 per year',
        residenceAvailable: false,
        url: 'https://www.northlink.co.za/programmes/automotive'
      },
      { 
        name: 'West Coast TVET College', 
        program: 'NC(V) Motor Mechanic', 
        type: 'TVET Certificate', 
        minAPS: 18,
        duration: '3 years',
        estimatedCost: 'R5,000 - R10,000 per year',
        residenceAvailable: false,
        url: 'https://www.westcoastcollege.co.za/programmes'
      }
    ]
  },
  {
    id: 19,
    name: 'Welder',
    category: 'Trade Skills',
    description: 'Join metal parts using welding equipment',
    required: [
      { subject: 'Mathematical Literacy', minPercent: 40 }
    ],
    recommended: ['Mechanical Technology', 'Engineering Graphics and Design'],
    minAPS: 16,
    institutions: [
      { 
        name: 'Northlink TVET College', 
        program: 'NC(V) Welding & Metal Work', 
        type: 'TVET Certificate', 
        minAPS: 16,
        duration: '3 years',
        estimatedCost: 'R5,000 - R10,000 per year',
        residenceAvailable: false,
        url: 'https://www.northlink.co.za/programmes/welding'
      },
      { 
        name: 'False Bay TVET College', 
        program: 'NC(V) Welding', 
        type: 'TVET Certificate', 
        minAPS: 16,
        duration: '3 years',
        estimatedCost: 'R5,000 - R10,000 per year',
        residenceAvailable: false,
        url: 'https://www.falsebaycollege.co.za/programmes'
      }
    ]
  },
  {
    id: 20,
    name: 'Carpenter / Joiner',
    category: 'Trade Skills',
    description: 'Construct and repair wooden structures and furniture',
    required: [
      { subject: 'Mathematical Literacy', minPercent: 40 }
    ],
    recommended: ['Civil Technology'],
    minAPS: 16,
    institutions: [
      { 
        name: 'Northlink TVET College', 
        program: 'NC(V) Carpentry', 
        type: 'TVET Certificate', 
        minAPS: 16,
        duration: '3 years',
        estimatedCost: 'R5,000 - R10,000 per year',
        residenceAvailable: false,
        url: 'https://www.northlink.co.za/programmes/carpentry'
      },
      { 
        name: 'West Coast TVET College', 
        program: 'NC(V) Carpentry', 
        type: 'TVET Certificate', 
        minAPS: 16,
        duration: '3 years',
        estimatedCost: 'R5,000 - R10,000 per year',
        residenceAvailable: false,
        url: 'https://www.westcoastcollege.co.za/programmes'
      }
    ]
  }
];

// ==================== COMPONENTS ====================

// Language translations
const TRANSLATIONS = {
  en: {
    appTitle: 'Career Pathfinder',
    appSubtitle: 'Your Guide to Study Paths in the Western Cape',
    dreamerTitle: 'The Dreamer',
    dreamerDesc: 'Know your dream career? Find out what subjects and grades you need to get there.',
    dreamerSubtext: 'Career → Subjects Required',
    realityTitle: 'The Reality Check',
    realityDesc: 'Enter your subjects and marks. See what careers and courses you qualify for right now.',
    realitySubtext: 'Your Marks → Available Careers',
    institutions: 'Covering Western Cape Institutions:',
    backHome: 'Back to Home',
    dreamerEngine: 'The Dreamer Engine',
    searchCareers: 'Search careers (e.g., \'engineer\', \'doctor\', \'teacher\')...',
    backToCareers: 'Back to careers',
    requiredSubjects: 'Required Subjects & Grades',
    minimum: 'Minimum',
    or: 'OR',
    recommended: 'Recommended Subjects',
    minAPS: 'Minimum APS Required',
    apsExplain: '(Admission Point Score - calculated from your Grade 12 results)',
    whereToStudy: 'Where to Study in the Western Cape',
    realityEngine: 'The Reality Check Engine',
    realityIntro: 'Enter your subjects and marks to see what you qualify for',
    step1: 'Step 1',
    step2: 'Step 2',
    step3: 'Step 3',
    selectSubjects: 'Select Subjects',
    enterMarks: 'Enter Marks',
    viewResults: 'View Results',
    select7Subjects: 'Select Your 7 Subjects',
    subject: 'Subject',
    selectSubject: '-- Select Subject --',
    nextMarks: 'Next: Enter Your Marks',
    selectMin6: 'Please select at least 6 subjects',
    enterMarksPerc: 'Enter Your Marks (Percentages)',
    totalAPS: 'Your Total APS:',
    back: 'Back',
    seeCareerOptions: 'See My Career Options',
    yourResults: 'Your Results',
    qualifyFor: 'You Qualify For These Careers',
    almostThere: 'Almost There - Improve These Areas',
    whereStudy: 'Where You Can Study:',
    minAPSLabel: 'Min APS',
    whatYouNeed: 'What You Need:',
    keepWorking: 'Keep Working Hard!',
    keepWorkingMsg: 'Your current marks don\'t match the careers in our database yet, but don\'t give up! Consider improving your grades or exploring other career paths.',
    startOver: 'Start Over',
    bursaries: 'Bursaries & Financial Aid',
    nsfas: 'NSFAS (National Student Financial Aid Scheme)',
    nsfasDesc: 'Government funding for eligible students',
    masakhisizwe: 'Masakh\'iSizwe Bursary (Western Cape Government)',
    masakhisizweDesc: 'Provincial bursary for Western Cape learners',
    applyNSFAS: 'Apply for NSFAS',
    learnMore: 'Learn More',
    costNote: 'Note: Costs are estimates and may vary. Contact the institution for exact fees.',
    financialTip: '💡 Financial Planning Tip',
    financialTipText: 'Most students qualify for NSFAS funding which covers tuition, accommodation, and living expenses. Apply early!'
  },
  af: {
    appTitle: 'Loopbaanpadsoeker',
    appSubtitle: 'Jou Gids tot Studiepaaie in die Wes-Kaap',
    dreamerTitle: 'Die Dromer',
    dreamerDesc: 'Ken jy jou droomloopbaan? Vind uit watter vakke en punte jy nodig het om daar te kom.',
    dreamerSubtext: 'Loopbaan → Vereiste Vakke',
    realityTitle: 'Die Werklikheidstoets',
    realityDesc: 'Voer jou vakke en punte in. Sien watter loopbane en kursusse jy nou kwalifiseer.',
    realitySubtext: 'Jou Punte → Beskikbare Loopbane',
    institutions: 'Dek Wes-Kaapse Instellings:',
    backHome: 'Terug na Tuis',
    dreamerEngine: 'Die Dromer Enjin',
    searchCareers: 'Soek loopbane (bv. \'ingenieur\', \'dokter\', \'onderwyser\')...',
    backToCareers: 'Terug na loopbane',
    requiredSubjects: 'Vereiste Vakke & Punte',
    minimum: 'Minimum',
    or: 'OF',
    recommended: 'Aanbevole Vakke',
    minAPS: 'Minimum APS Vereis',
    apsExplain: '(Toelatingspuntetelling - bereken uit jou Graad 12 resultate)',
    whereToStudy: 'Waar om te Studeer in die Wes-Kaap',
    realityEngine: 'Die Werklikheidstoets Enjin',
    realityIntro: 'Voer jou vakke en punte in om te sien waarvoor jy kwalifiseer',
    step1: 'Stap 1',
    step2: 'Stap 2',
    step3: 'Stap 3',
    selectSubjects: 'Kies Vakke',
    enterMarks: 'Voer Punte In',
    viewResults: 'Bekyk Resultate',
    select7Subjects: 'Kies Jou 7 Vakke',
    subject: 'Vak',
    selectSubject: '-- Kies Vak --',
    nextMarks: 'Volgende: Voer Jou Punte In',
    selectMin6: 'Kies asseblief ten minste 6 vakke',
    enterMarksPerc: 'Voer Jou Punte In (Persentasies)',
    totalAPS: 'Jou Totale APS:',
    back: 'Terug',
    seeCareerOptions: 'Sien My Loopbaanopsies',
    yourResults: 'Jou Resultate',
    qualifyFor: 'Jy Kwalifiseer vir Hierdie Loopbane',
    almostThere: 'Amper Daar - Verbeter Hierdie Areas',
    whereStudy: 'Waar Jy Kan Studeer:',
    minAPSLabel: 'Min APS',
    whatYouNeed: 'Wat Jy Nodig Het:',
    keepWorking: 'Hou Aan Hard Werk!',
    keepWorkingMsg: 'Jou huidige punte stem nie ooreen met die loopbane in ons databasis nie, maar moenie moed opgee nie! Oorweeg dit om jou punte te verbeter of ander loopbaanpaaie te verken.',
    startOver: 'Begin Oor',
    bursaries: 'Beurse & Finansiële Hulp',
    nsfas: 'NSFAS (Nasionale Studentefinansiële Hulpskema)',
    nsfasDesc: 'Regeringsbefondsing vir kwalifiserende studente',
    masakhisizwe: 'Masakh\'iSizwe Beurs (Wes-Kaap Regering)',
    masakhisizweDesc: 'Provinsiale beurs vir Wes-Kaapse leerders',
    applyNSFAS: 'Doen Aansoek vir NSFAS',
    learnMore: 'Leer Meer',
    costNote: 'Nota: Koste is skattings en kan wissel. Kontak die instelling vir presiese fooie.',
    financialTip: '💡 Finansiële Beplanningswenk',
    financialTipText: 'Die meeste studente kwalifiseer vir NSFAS-befondsing wat onderrig, akkommodasie en lewenskoste dek. Doen vroeg aansoek!'
  },
  xh: {
    appTitle: 'Umkhombandlela Wemisebenzi',
    appSubtitle: 'Isikhokelo Sakho Kwiindlela Zokufunda eNtshona Koloni',
    dreamerTitle: 'Umphuphuthi',
    dreamerDesc: 'Uyayazi impilo yakho yokuphupha? Fumana ukuba ziziphi izifundo namanqaku odinga ukuze ufike apho.',
    dreamerSubtext: 'Umsebenzi → Izifundo Ezifunekayo',
    realityTitle: 'Uvavanyo Lwenyaniso',
    realityDesc: 'Faka izifundo zakho namanqaku. Bona yeyiphi imisebenzi neekosi ozifaneleyo ngoku.',
    realitySubtext: 'Amanqaku Akho → Imisebenzi Efumanekayo',
    institutions: 'Igubungela Amaziko eNtshona Koloni:',
    backHome: 'Buyela Ekhaya',
    dreamerEngine: 'I-Injini Yokuphupha',
    searchCareers: 'Khangela imisebenzi (umz. \'injineli\', \'ugqirha\', \'utitshala\')...',
    backToCareers: 'Buyela kwimisebenzi',
    requiredSubjects: 'Izifundo Ezifunekayo & Amanqaku',
    minimum: 'Ubuncinane',
    or: 'OKANYE',
    recommended: 'Izifundo Ezikhuthazwayo',
    minAPS: 'I-APS Ebuncinane Efunekayo',
    apsExplain: '(Amanqaku Okwamkelwa - abalwa kwiziphumo zakho zebanga le-12)',
    whereToStudy: 'Apho Ungafunda Khona eNtshona Koloni',
    realityEngine: 'I-Injini Yokuhlola Inyani',
    realityIntro: 'Faka izifundo namanqaku akho ukuze ubone ukuba uzifanelela ntoni',
    step1: 'Inyathelo 1',
    step2: 'Inyathelo 2',
    step3: 'Inyathelo 3',
    selectSubjects: 'Khetha Izifundo',
    enterMarks: 'Faka Amanqaku',
    viewResults: 'Jonga Iziphumo',
    select7Subjects: 'Khetha Izifundo Zakho Ezi-7',
    subject: 'Isifundo',
    selectSubject: '-- Khetha Isifundo --',
    nextMarks: 'Okulandelayo: Faka Amanqaku Akho',
    selectMin6: 'Nceda ukhethe ubuncinane izifundo ezi-6',
    enterMarksPerc: 'Faka Amanqaku Akho (Iipesenti)',
    totalAPS: 'I-APS Yakho Iyonke:',
    back: 'Buyela Umva',
    seeCareerOptions: 'Bona Ukhetho Lwam Lomsebenzi',
    yourResults: 'Iziphumo Zakho',
    qualifyFor: 'Uzifanelela Le Misebenzi',
    almostThere: 'Uphantse Ufikele - Phucula Le Mimandla',
    whereStudy: 'Apho Ungafunda Khona:',
    minAPSLabel: 'I-APS Encinci',
    whatYouNeed: 'Into Oyifunayo:',
    keepWorking: 'Qhubeka Usebenza Nzima!',
    keepWorkingMsg: 'Amanqaku akho angoku awakafani nemisebenzi kwi-database yethu, kodwa musa ukuphela lithemba! Cinga ngokuphucula amanqaku akho okanye uphonononge ezinye iindlela zemisebenzi.',
    startOver: 'Qala Kwakhona',
    bursaries: 'Iibhasi & Uncedo Lwezemali',
    nsfas: 'I-NSFAS (National Student Financial Aid Scheme)',
    nsfasDesc: 'Inkxaso-mali karhulumente kubafundi abafanelekileyo',
    masakhisizwe: 'Ibhasi Masakh\'iSizwe (Urhulumente weNtshona Koloni)',
    masakhisizweDesc: 'Ibhasi yephondo kubafundi baseNtshona Koloni',
    applyNSFAS: 'Faka Isicelo se-NSFAS',
    learnMore: 'Funda Ngakumbi',
    costNote: 'Qaphela: Iindleko ziqikelelwa kwaye zinokwahluka. Qhagamshelana neziko ukuze ufumane iindleko ezichanekileyo.',
    financialTip: '💡 Icebiso Lokucwangcisa Ngemali',
    financialTipText: 'Uninzi lwabafundi lufanelekela inkxaso-mali ye-NSFAS ebandakanya imfundo, indawo yokuhlala neendleko zokuphila. Faka isicelo kwangethuba!'
  }
};

const CareerPathfinder = () => {
  const [mode, setMode] = useState('home'); // 'home', 'dreamer', 'reality'
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [language, setLanguage] = useState('en'); // 'en', 'af', 'xh'
  
  // Reality Engine states
  const [currentStep, setCurrentStep] = useState(1); // 1: subjects, 2: marks, 3: results
  const [selectedSubjects, setSelectedSubjects] = useState(Array(7).fill(''));
  const [marks, setMarks] = useState(Array(7).fill(''));

  const t = TRANSLATIONS[language];

  const filteredCareers = useMemo(() => {
    if (!searchTerm) return CAREERS_DATABASE;
    return CAREERS_DATABASE.filter(career =>
      career.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      career.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const calculateAPS = () => {
    let total = 0;
    marks.forEach((mark, idx) => {
      if (mark && selectedSubjects[idx]) {
        total += getAPSFromPercentage(mark);
      }
    });
    return total;
  };

  const checkQualification = (career) => {
    const userAPS = calculateAPS();
    
    // Build subject-mark map
    const subjectMarks = {};
    selectedSubjects.forEach((subject, idx) => {
      if (subject && marks[idx]) {
        subjectMarks[subject] = parseInt(marks[idx]);
      }
    });

    // Check required subjects
    const missingRequirements = [];
    career.required.forEach(req => {
      const userMark = subjectMarks[req.subject];
      
      // Check if there's an alternative requirement (e.g., Maths OR Maths Lit)
      if (req.alternative) {
        const altMark = subjectMarks[req.alternative.subject];
        
        // Pass if EITHER requirement is met
        const mainPass = userMark && userMark >= req.minPercent;
        const altPass = altMark && altMark >= req.alternative.minPercent;
        
        if (!mainPass && !altPass) {
          missingRequirements.push(
            `${req.subject} (${req.minPercent}%) ${t.or} ${req.alternative.subject} (${req.alternative.minPercent}%)`
          );
        }
      } else {
        // Standard requirement without alternative
        if (!userMark) {
          missingRequirements.push(`Missing ${req.subject}`);
        } else if (userMark < req.minPercent) {
          missingRequirements.push(`${req.subject}: Need ${req.minPercent}%, you have ${userMark}%`);
        }
      }
    });

    // Check APS
    if (userAPS < career.minAPS) {
      missingRequirements.push(`APS: Need ${career.minAPS}, you have ${userAPS}`);
    }

    return {
      qualifies: missingRequirements.length === 0,
      missingRequirements,
      userAPS,
      institutions: career.institutions.filter(inst => userAPS >= inst.minAPS)
    };
  };

  const qualifiedCareers = useMemo(() => {
    if (currentStep !== 3) return [];
    
    return CAREERS_DATABASE.map(career => ({
      ...career,
      qualification: checkQualification(career)
    })).filter(career => career.qualification.qualifies);
  }, [currentStep, selectedSubjects, marks]);

  const partiallyQualifiedCareers = useMemo(() => {
    if (currentStep !== 3) return [];
    
    return CAREERS_DATABASE.map(career => ({
      ...career,
      qualification: checkQualification(career)
    })).filter(career => !career.qualification.qualifies && career.qualification.missingRequirements.length <= 2);
  }, [currentStep, selectedSubjects, marks]);

  // ==================== RENDER FUNCTIONS ====================

  const renderHome = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Language Selector */}
        <div className="flex justify-end mb-4">
          <div className="bg-white rounded-lg shadow-md p-2 flex gap-2">
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 rounded ${language === 'en' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700'}`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage('af')}
              className={`px-3 py-1 rounded ${language === 'af' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700'}`}
            >
              Afrikaans
            </button>
            <button
              onClick={() => setLanguage('xh')}
              className={`px-3 py-1 rounded ${language === 'xh' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700'}`}
            >
              isiXhosa
            </button>
          </div>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-indigo-900 mb-4">{t.appTitle}</h1>
          <p className="text-xl text-gray-700">{t.appSubtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <button
            onClick={() => setMode('dreamer')}
            className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:scale-105"
          >
            <div className="text-indigo-600 mb-4 flex justify-center">
              <GraduationCap size={64} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{t.dreamerTitle}</h2>
            <p className="text-gray-600 mb-4">{t.dreamerDesc}</p>
            <div className="text-sm text-gray-500 italic">{t.dreamerSubtext}</div>
          </button>

          <button
            onClick={() => setMode('reality')}
            className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:scale-105"
          >
            <div className="text-green-600 mb-4 flex justify-center">
              <BookOpen size={64} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{t.realityTitle}</h2>
            <p className="text-gray-600 mb-4">{t.realityDesc}</p>
            <div className="text-sm text-gray-500 italic">{t.realitySubtext}</div>
          </button>
        </div>

        <div className="mt-12 bg-white rounded-xl shadow-lg p-6">
          <h3 className="font-bold text-lg text-gray-800 mb-2">📚 {t.institutions}</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
            <div>✓ UCT</div>
            <div>✓ Stellenbosch University</div>
            <div>✓ UWC</div>
            <div>✓ CPUT</div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-600 border-t pt-4">
            <div>✓ Northlink TVET College</div>
            <div>✓ False Bay TVET College</div>
            <div>✓ West Coast TVET College</div>
          </div>
        </div>

        {/* Bursary Information */}
        <div className="mt-8 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl shadow-lg p-6 border-2 border-green-200">
          <h3 className="font-bold text-xl text-green-900 mb-4">💰 {t.bursaries}</h3>
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-bold text-gray-800 mb-1">{t.nsfas}</h4>
              <p className="text-sm text-gray-600 mb-2">{t.nsfasDesc}</p>
              <a
                href="https://www.nsfas.org.za"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700"
              >
                {t.applyNSFAS} →
              </a>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-bold text-gray-800 mb-1">{t.masakhisizwe}</h4>
              <p className="text-sm text-gray-600 mb-2">{t.masakhisizweDesc}</p>
              <a
                href="https://www.westerncape.gov.za/dept/education"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
              >
                {t.learnMore} →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDreamer = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-8">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => { setMode('home'); setSelectedCareer(null); setSearchTerm(''); }}
          className="mb-6 px-4 py-2 bg-white rounded-lg shadow hover:shadow-md transition-all"
        >
          ← {t.backHome}
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-purple-900 mb-6">🌟 {t.dreamerEngine}</h1>
          
          {!selectedCareer ? (
            <>
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder={t.searchCareers}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCareers.map(career => (
                  <button
                    key={career.id}
                    onClick={() => setSelectedCareer(career)}
                    className="text-left p-4 border-2 border-gray-200 rounded-xl hover:border-purple-500 hover:shadow-lg transition-all"
                  >
                    <h3 className="font-bold text-lg text-gray-800 mb-1">{career.name}</h3>
                    <p className="text-sm text-purple-600 mb-2">{career.category}</p>
                    <p className="text-xs text-gray-600">{career.description}</p>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div>
              <button
                onClick={() => setSelectedCareer(null)}
                className="mb-4 text-purple-600 hover:text-purple-800"
              >
                ← {t.backToCareers}
              </button>

              <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedCareer.name}</h2>
              <p className="text-purple-600 mb-4">{selectedCareer.category}</p>
              <p className="text-gray-700 mb-6">{selectedCareer.description}</p>

              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-red-800 mb-4">📋 {t.requiredSubjects}</h3>
                <div className="space-y-3">
                  {selectedCareer.required.map((req, idx) => (
                    <div key={idx} className="bg-white p-3 rounded-lg">
                      <div className="font-bold text-gray-800">{req.subject}</div>
                      <div className="text-red-600 font-semibold">{t.minimum}: {req.minPercent}%</div>
                      {req.alternative && (
                        <div className="text-orange-600 font-semibold mt-1">
                          {t.or} {req.alternative.subject} ({t.minimum}: {req.alternative.minPercent}%)
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-blue-800 mb-4">💡 {t.recommended}</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedCareer.recommended.map((sub, idx) => (
                    <span key={idx} className="px-3 py-1 bg-blue-200 text-blue-800 rounded-full text-sm">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-green-800 mb-2">🎯 {t.minAPS}</h3>
                <div className="text-3xl font-bold text-green-700">{selectedCareer.minAPS}</div>
                <div className="text-sm text-gray-600 mt-2">{t.apsExplain}</div>
              </div>

              <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6">
                <h3 className="text-xl font-bold text-purple-800 mb-4">🏛️ {t.whereToStudy}</h3>
                <div className="space-y-4">
                  {selectedCareer.institutions.map((inst, idx) => (
                    <a
                      key={idx}
                      href={inst.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-white p-4 rounded-lg border-l-4 border-purple-500 hover:shadow-lg transition-all cursor-pointer hover:border-purple-700"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <div className="font-bold text-lg text-gray-800 flex items-center gap-2">
                            {inst.name}
                            <span className="text-purple-600 text-sm">↗</span>
                          </div>
                          <div className="text-gray-700 mt-1">{inst.program}</div>
                        </div>
                        <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold">
                          {inst.type}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <div className="text-gray-600">⏱️ Duration:</div>
                          <div className="font-semibold text-gray-800">{inst.duration}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">{t.minAPS}:</div>
                          <div className="font-semibold text-purple-700">{inst.minAPS}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">💰 Est. Cost/Year:</div>
                          <div className="font-semibold text-gray-800">{inst.estimatedCost}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">🏠 Residence:</div>
                          <div className="font-semibold text-gray-800">
                            {inst.residenceAvailable ? 'Available' : 'Not Available'}
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-3 text-xs text-purple-600 font-semibold">
                        Click to view course details on {inst.name} website →
                      </div>
                    </a>
                  ))}
                </div>
                
                <div className="mt-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4">
                  <div className="font-bold text-yellow-900 mb-1">{t.financialTip}</div>
                  <p className="text-sm text-yellow-800">{t.financialTipText}</p>
                  <p className="text-xs text-gray-600 mt-2 italic">{t.costNote}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderReality = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-100 p-8">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => { 
            setMode('home'); 
            setCurrentStep(1); 
            setSelectedSubjects(Array(7).fill(''));
            setMarks(Array(7).fill(''));
          }}
          className="mb-6 px-4 py-2 bg-white rounded-lg shadow hover:shadow-md transition-all"
        >
          ← {t.backHome}
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-green-900 mb-2">✅ {t.realityEngine}</h1>
          <p className="text-gray-600 mb-6">{t.realityIntro}</p>

          {/* Progress indicator */}
          <div className="flex justify-between mb-8">
            <div className={`flex-1 text-center pb-2 border-b-4 ${currentStep >= 1 ? 'border-green-500' : 'border-gray-300'}`}>
              <div className="font-bold">{t.step1}</div>
              <div className="text-sm">{t.selectSubjects}</div>
            </div>
            <div className={`flex-1 text-center pb-2 border-b-4 ${currentStep >= 2 ? 'border-green-500' : 'border-gray-300'}`}>
              <div className="font-bold">{t.step2}</div>
              <div className="text-sm">{t.enterMarks}</div>
            </div>
            <div className={`flex-1 text-center pb-2 border-b-4 ${currentStep >= 3 ? 'border-green-500' : 'border-gray-300'}`}>
              <div className="font-bold">{t.step3}</div>
              <div className="text-sm">{t.viewResults}</div>
            </div>
          </div>

          {currentStep === 1 && (
            <div>
              <h2 className="text-xl font-bold mb-4">{t.select7Subjects}</h2>
              <div className="space-y-4 mb-6">
                {[0, 1, 2, 3, 4, 5, 6].map(idx => (
                  <div key={idx}>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      {t.subject} {idx + 1}:
                    </label>
                    <select
                      value={selectedSubjects[idx]}
                      onChange={(e) => {
                        const newSubjects = [...selectedSubjects];
                        newSubjects[idx] = e.target.value;
                        setSelectedSubjects(newSubjects);
                      }}
                      className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none"
                    >
                      <option value="">{t.selectSubject}</option>
                      {SUBJECTS.map(subject => (
                        <option key={subject} value={subject}>{subject}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setCurrentStep(2)}
                disabled={selectedSubjects.filter(s => s).length < 6}
                className="w-full py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {t.nextMarks} →
              </button>
              {selectedSubjects.filter(s => s).length < 6 && (
                <p className="text-sm text-red-600 mt-2 text-center">{t.selectMin6}</p>
              )}
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <h2 className="text-xl font-bold mb-4">{t.enterMarksPerc}</h2>
              <div className="space-y-4 mb-6">
                {selectedSubjects.map((subject, idx) => (
                  subject && (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="flex-1 font-semibold text-gray-800">{subject}</div>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={marks[idx]}
                        onChange={(e) => {
                          const newMarks = [...marks];
                          newMarks[idx] = e.target.value;
                          setMarks(newMarks);
                        }}
                        placeholder="0-100"
                        className="w-24 p-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none text-center font-bold"
                      />
                      <div className="w-16 text-sm text-gray-600">
                        {marks[idx] ? `(${getAPSFromPercentage(marks[idx])} APS)` : ''}
                      </div>
                    </div>
                  )
                ))}
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <div className="text-sm text-gray-700 mb-1">{t.totalAPS}</div>
                <div className="text-3xl font-bold text-blue-700">{calculateAPS()}</div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="flex-1 py-3 bg-gray-300 text-gray-800 font-bold rounded-lg hover:bg-gray-400"
                >
                  ← {t.back}
                </button>
                <button
                  onClick={() => setCurrentStep(3)}
                  disabled={marks.filter((m, idx) => selectedSubjects[idx] && m).length < 6}
                  className="flex-1 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  {t.seeCareerOptions} →
                </button>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div>
              <div className="bg-gradient-to-r from-green-500 to-teal-500 text-white p-6 rounded-xl mb-6">
                <h2 className="text-2xl font-bold mb-2">{t.yourResults}</h2>
                <div className="text-lg">Total APS: <span className="font-bold text-3xl">{calculateAPS()}</span></div>
              </div>

              {qualifiedCareers.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-green-800 mb-4 flex items-center gap-2">
                    <CheckCircle className="text-green-600" />
                    {t.qualifyFor} ({qualifiedCareers.length})
                  </h3>
                  <div className="space-y-4">
                    {qualifiedCareers.map(career => (
                      <div key={career.id} className="bg-green-50 border-2 border-green-300 rounded-xl p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h4 className="text-xl font-bold text-gray-800">{career.name}</h4>
                            <p className="text-green-700 font-semibold">{career.category}</p>
                          </div>
                          <CheckCircle className="text-green-600" size={32} />
                        </div>
                        
                        <div className="mb-4">
                          <h5 className="font-bold text-gray-800 mb-2">{t.whereStudy}</h5>
                          <div className="space-y-3">
                            {career.qualification.institutions.map((inst, idx) => (
                              <a
                                key={idx}
                                href={inst.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block bg-white p-4 rounded-lg border-l-4 border-green-500 hover:shadow-lg transition-all cursor-pointer hover:border-green-700"
                              >
                                <div className="flex justify-between items-start mb-3">
                                  <div className="flex-1">
                                    <div className="font-bold text-gray-800 flex items-center gap-2">
                                      {inst.name}
                                      <span className="text-green-600 text-sm">↗</span>
                                    </div>
                                    <div className="text-sm text-gray-700 mt-1">{inst.program}</div>
                                  </div>
                                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-semibold">
                                    {inst.type}
                                  </span>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                  <div>
                                    <span className="text-gray-600">⏱️ </span>
                                    <span className="font-semibold text-gray-800">{inst.duration}</span>
                                  </div>
                                  <div>
                                    <span className="text-gray-600">{t.minAPSLabel}: </span>
                                    <span className="font-semibold text-green-700">{inst.minAPS}</span>
                                  </div>
                                  <div className="col-span-2">
                                    <span className="text-gray-600">💰 </span>
                                    <span className="font-semibold text-gray-800">{inst.estimatedCost}</span>
                                  </div>
                                  <div>
                                    <span className="text-gray-600">🏠 </span>
                                    <span className="font-semibold text-gray-800">
                                      {inst.residenceAvailable ? 'Residence Available' : 'No Residence'}
                                    </span>
                                  </div>
                                </div>
                                
                                <div className="mt-2 text-xs text-green-600 font-semibold">
                                  Click for course details →
                                </div>
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {partiallyQualifiedCareers.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-orange-800 mb-4 flex items-center gap-2">
                    <AlertCircle className="text-orange-600" />
                    {t.almostThere} ({partiallyQualifiedCareers.length})
                  </h3>
                  <div className="space-y-4">
                    {partiallyQualifiedCareers.map(career => (
                      <div key={career.id} className="bg-orange-50 border-2 border-orange-300 rounded-xl p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h4 className="text-xl font-bold text-gray-800">{career.name}</h4>
                            <p className="text-orange-700 font-semibold">{career.category}</p>
                          </div>
                          <XCircle className="text-orange-600" size={32} />
                        </div>
                        
                        <div className="bg-white p-4 rounded-lg">
                          <h5 className="font-bold text-red-700 mb-2">{t.whatYouNeed}</h5>
                          <ul className="space-y-1">
                            {career.qualification.missingRequirements.map((req, idx) => (
                              <li key={idx} className="text-sm text-red-600">• {req}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {qualifiedCareers.length === 0 && partiallyQualifiedCareers.length === 0 && (
                <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-8 text-center">
                  <AlertCircle className="text-blue-600 mx-auto mb-4" size={48} />
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{t.keepWorking}</h3>
                  <p className="text-gray-700">
                    {t.keepWorkingMsg}
                  </p>
                </div>
              )}

              <button
                onClick={() => { 
                  setCurrentStep(1); 
                  setSelectedSubjects(Array(7).fill(''));
                  setMarks(Array(7).fill(''));
                }}
                className="w-full mt-6 py-3 bg-gray-300 text-gray-800 font-bold rounded-lg hover:bg-gray-400"
              >
                {t.startOver}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Main render
  return (
    <div className="font-sans">
      {mode === 'home' && renderHome()}
      {mode === 'dreamer' && renderDreamer()}
      {mode === 'reality' && renderReality()}
    </div>
  );
};

export default CareerPathfinder;
