// Content for Option 3 (MERITVERSE). Everything here comes from the client brief.
// Specializations are target recruitment categories, not confirmed vacancies.

export const COLORS = {
  tech: '#315CFF', pro: '#FF8752', agri: '#19A878', bio: '#31C8C4', violet: '#7955F5',
};

export const WORLDS = [
  {
    key: 'tech', slug: 'information-technology', path: 'industries/information-technology/',
    name: 'Information Technology', short: 'Technology', num: '01',
    theme: 'The Digital Frontier', color: '#315CFF', ink: '#1A3FD6',
    head: 'Building what comes next.',
    desc: 'As technology transforms the world, organizations need professionals who can innovate, adapt and deliver meaningful results.',
    cta: 'Explore technology talent',
    seoTitle: 'IT Staffing and Technology Recruitment | Merit Group Inc.',
    seoDesc: 'Merit Group Inc. recruits software developers, AI and ML engineers, data professionals, cloud, cybersecurity, DevOps, QA and enterprise application specialists.',
    groups: [
      ['Software Development', ['Java Developer', 'Python Developer', '.NET Developer', 'Full Stack Developer']],
      ['AI & Machine Learning', ['AI Engineer', 'ML Engineer', 'NLP Engineer']],
      ['Data & Analytics', ['Data Analyst', 'Data Scientist', 'Data Engineer']],
      ['Cloud', ['AWS Engineer', 'Azure Engineer', 'GCP Engineer']],
      ['Cybersecurity', ['SOC Analyst', 'Security Engineer']],
      ['DevOps', ['DevOps Engineer', 'Site Reliability Engineer']],
      ['Quality Assurance', ['QA Analyst', 'Automation Tester', 'SDET']],
      ['Enterprise Applications', ['SAP', 'Salesforce', 'ServiceNow']],
    ],
    extra: ['Web & Mobile', 'Infrastructure', 'Business Technology', 'Project Management'],
    photo: 'f102345379', photoAlt: 'A laptop screen showing lines of source code',
  },
  {
    key: 'pro', slug: 'non-it-professional-services', path: 'industries/non-it-professional-services/',
    name: 'Non-IT & Professional Services', short: 'Professional', num: '02',
    theme: 'The Business Ecosystem', color: '#FF8752', ink: '#C4501A',
    head: 'Powering the people behind business.',
    desc: 'Every successful organization depends on skilled professionals across operational, financial, administrative and strategic functions.',
    cta: 'Explore professional talent',
    seoTitle: 'Non-IT and Professional Services Staffing | Merit Group Inc.',
    seoDesc: 'Merit Group Inc. recruits finance, supply chain, logistics, engineering, manufacturing, HR, sales and marketing professionals.',
    groups: [
      ['Finance & Accounting', ['Financial Analyst', 'Accountant', 'Auditor']],
      ['Supply Chain', ['Supply Chain Analyst', 'Procurement Specialist']],
      ['Logistics', ['Logistics Coordinator', 'Inventory Analyst']],
      ['Engineering', ['Mechanical Engineer', 'Civil Engineer', 'Structural Engineer']],
      ['Manufacturing', ['Production Engineer', 'Operations Manager']],
      ['Human Resources', ['HR Generalist', 'Talent Acquisition Specialist']],
      ['Sales & Marketing', ['Business Development Executive', 'Marketing Analyst']],
    ],
    extra: ['Administration', 'Business Operations', 'Quality & Compliance', 'Banking & Insurance'],
    photo: 'f189854780', photoAlt: 'Two engineers in safety vests walking through a large steel-framed building',
  },
  {
    key: 'agri', slug: 'agriculture-agritech', path: 'industries/agriculture-agritech/',
    name: 'Agriculture & Agritech', short: 'Agriculture', num: '03',
    theme: 'The Living Future', color: '#19A878', ink: '#0F7A57',
    head: 'Growing ideas. Cultivating the future.',
    desc: 'Agriculture is evolving through scientific advancements, sustainable practices and innovative technologies. We focus on connecting agricultural organizations with specialized professionals.',
    cta: 'Explore agricultural talent',
    seoTitle: 'Agriculture and Agritech Recruitment | Merit Group Inc.',
    seoDesc: 'Merit Group Inc. recruits agricultural scientists, agronomists, agricultural engineers, food scientists, agribusiness and precision agriculture specialists.',
    list: ['Agricultural Science', 'Agronomy', 'Agricultural Engineering', 'Food Science', 'Agribusiness', 'Soil Science', 'Plant Science', 'Research', 'Precision Agriculture', 'Sustainability', 'Food Safety', 'Operations', 'Horticulture', 'Agricultural Supply Chain'],
    roles: ['Agricultural Scientist', 'Agronomist', 'Agricultural Engineer', 'Food Scientist', 'Soil Scientist', 'Plant Breeder', 'Research Associate', 'Agritech Specialist', 'Sustainability Analyst', 'Food Safety Specialist'],
    photo: 'f197661', photoAlt: 'A crop scientist in a green field writing notes on a clipboard',
  },
  {
    key: 'bio', slug: 'biomedical-life-sciences', path: 'industries/biomedical-life-sciences/',
    name: 'Biomedical & Life Sciences', short: 'Biomedical', num: '04',
    theme: 'The Science of Tomorrow', color: '#31C8C4', ink: '#118683',
    head: 'Connecting talent. Advancing science.',
    desc: 'Biomedical and life sciences professionals contribute to research, healthcare innovation and the development of advanced scientific solutions.',
    cta: 'Explore life sciences talent',
    seoTitle: 'Biomedical and Life Sciences Recruitment | Merit Group Inc.',
    seoDesc: 'Merit Group Inc. recruits biomedical engineers, biotechnologists, clinical research, pharmaceutical, regulatory affairs and laboratory professionals.',
    list: ['Biomedical Engineering', 'Biotechnology', 'Clinical Research', 'Pharmaceutical Sciences', 'Medical Devices', 'Bioinformatics', 'Laboratory Sciences', 'Regulatory Affairs', 'Quality Assurance', 'Microbiology', 'Biochemistry', 'Clinical Data', 'Healthcare Technology', 'Validation', 'Molecular Biology'],
    roles: ['Biomedical Engineer', 'Biotechnologist', 'Clinical Research Associate', 'Pharmaceutical Scientist', 'Medical Device Engineer', 'Bioinformatics Analyst', 'Laboratory Technician', 'Regulatory Affairs Specialist', 'Microbiologist', 'Biochemist'],
    photo: 'f147925165', photoAlt: 'A bright laboratory where technicians work at analyser instruments',
  },
];

export const SERVICES = [
  ['Permanent Staffing / Direct Hire', 'Long-term hires for roles that become part of your team.', 'Best when the role is core to how your business runs. We source, screen and shortlist; you decide.'],
  ['Contract Staffing', 'Flexible, project-based professionals for a defined period.', 'Useful for project peaks, specialist skills and covering planned absences.'],
  ['Contract-to-Hire', 'Evaluate fit on contract before a permanent offer.', 'A professional starts on contract. If it works for both sides, the role can convert.'],
  ['Executive Search', 'Targeted search for leadership and senior roles.', 'A focused, confidential approach for positions where the shortlist is small.'],
  ['Talent Acquisition / RPO', 'Structured sourcing and recruitment support for your hiring programmes.', 'We work as an extension of your hiring team across repeated or high-volume needs.'],
  ['Career Consulting', 'Guidance for professionals on direction and next steps.', 'Any fee for career consulting is stated separately from recruitment, and nothing here promises employment.'],
  ['Resume Optimization', 'Resumes shaped to the role and the industry.', 'We help present real experience clearly and accurately.'],
  ['Interview Preparation', 'Practice and readiness for professional interviews.', 'Expectations, questions and how to present your experience with confidence.'],
  ['Workforce Consulting', 'Support with workforce planning and team structure.', 'A conversation about the roles and skills your goals require.'],
  ['Recruitment Partnerships', 'Collaboration with employers and vendors.', 'We welcome partnerships that bring the right talent and the right opportunities together.'],
];

export const STEPS = [
  ['Requirement Analysis', 'We listen first: the role, the team and what success looks like.'],
  ['Strategic Talent Sourcing', 'Industry-focused searching across our networks and channels.'],
  ['Candidate Screening', 'Skills, experience and fit are checked against your brief.'],
  ['Candidate Presentation', 'A shortlist with the context you need to decide.'],
  ['Interview Coordination', 'We arrange and coordinate the interview stages.'],
  ['Selection & Onboarding', 'Support from offer through to the first day.'],
  ['Relationship Management', 'We stay in touch so the connection keeps working.'],
];

export const VALUES = ['Integrity', 'Excellence', 'Innovation', 'Transparency', 'Collaboration', 'Accountability', 'Diversity', 'People First', 'Growth'];

export const TOPICS = [
  ['Technology careers', 'Technology Careers', 'tech'],
  ['AI and machine learning', 'AI & Machine Learning', 'tech'],
  ['Professional development', 'Professional Development', 'pro'],
  ['Finance and accounting careers', 'Finance & Accounting', 'pro'],
  ['Agricultural innovation', 'Agriculture', 'agri'],
  ['Biomedical research careers', 'Life Sciences', 'bio'],
  ['Recruitment trends', 'Recruitment', 'violet'],
  ['Interview preparation', 'Candidates', 'violet'],
  ['Resume guidance', 'Candidates', 'violet'],
  ['Workforce insights', 'Employers', 'violet'],
];
