/* ============================================================
   NeuraSec — Members
   ------------------------------------------------------------
   HOW TO ADD A MEMBER
   1. Put their photo in  images/members/<id>.jpg  (square-ish,
      at least 300×300 px). No photo? Leave `photo` out and the
      site shows their initials instead.
   2. Copy one block below, give it a unique `id` (lowercase,
      hyphens), and fill in the fields.
   3. `name` must be spelled exactly as it appears in the author
      lists in data/publications.js — that is how papers are
      linked to people. If a paper spells the name differently,
      add that spelling to `aliases`.

   Optional fields: `orcid` (just the 16-digit iD), `joined` ('YYYY-MM'),
   `tags`, `expertise`, `email`, `links.website`, `pinned: true` (listed first in its group), `sections` (CV-style blocks, see Hassan Ahmed's entry), `bio` (a list of
   paragraphs, shown as an "About" section on the profile page).

   group: leadership | advisors | core | interdisciplinary | former
   Groups marked `sortByContribution` are ordered automatically by
   papers (published/accepted count 2, others 1); elsewhere the
   order below is kept.
   ============================================================ */

window.NEURASEC_GROUPS = [
  { id: 'leadership',        title: 'Leadership',                    short: 'Leadership' },
  { id: 'advisors',          title: 'International Advisors',        short: 'Advisors' },
  { id: 'core',              title: 'Core Researchers & Members',    short: 'Core', sortByContribution: true },
  { id: 'interdisciplinary', title: 'Interdisciplinary Researchers', short: 'Interdisciplinary' },
  { id: 'former',            title: 'Former Members',                short: 'Former' }
];

window.NEURASEC_MEMBERS = [

  /* ── Leadership ── */
  {
    id: 'hassan-ahmed',
    orcid: '0009-0008-4348-3360',
    name: 'Hassan Ahmed',
    group: 'leadership',
    joined: '2024-08',
    role: 'Founder · Lead Researcher',
    institution: 'Department of Computer Science, National University of Computer and Emerging Sciences (FAST-NUCES), Chiniot-Faisalabad Campus',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Chiniot', lat: 31.72, lng: 72.98 },
    expertise: ['Cybersecurity', 'Deep Learning', 'NLP', 'XAI', 'LLMs', 'Computer Vision'],
    tags: ['MS Computer Science', 'Instructor · FAST-NUCES', 'Team Lead · SYNTERA'],
    email: 'hassan.ahmed@nu.edu.pk',
    links: {
      linkedin: 'https://www.linkedin.com/in/hassanahmed1166/',
      scholar: 'https://scholar.google.com/citations?user=a7hJLzwAAAAJ'
    },
    bio: [
      "Hassan Ahmed is the founder and lead researcher of NeuraSec Research Group, an international research community working on applied AI and cybersecurity, and a Team Lead and Researcher at SYNTERA Research Group (from October 2026), an applied AI and connected-systems group spanning AI for Health, Smart Health Home, AI for Agriculture, AI for Education, the Internet of Things and the Internet of Vehicles. He is an Instructor in the Department of Computer Science at FAST-NUCES (CFD Campus), Pakistan.",
      "He holds an MS in Computer Science from the University of Wah (2024) and a BS in Computer Science (Software Engineering) from COMSATS University Islamabad, Wah Campus (2022).",
      "His research covers AI and cybersecurity (intrusion detection, adversarially robust learning, CAN bus, UAV and IoT/IoMT security, phishing, malware and LLM jailbreak detection), NLP for low-resource languages, AI for healthcare, trustworthy and explainable AI, and computational intelligence for society, from disaster monitoring to generative AI in education. He reviews for journals including Expert Systems with Applications and Neural Networks and serves on programme committees such as IEEE SSCI 2027."
    ],
    sections: [
      { title: 'Research Interests', tab: 'research', items: [
        { t: 'AI & Cybersecurity', s: 'Intrusion detection, adversarial machine learning and robust learning, CAN bus security, autonomous vehicle and UAV security, IoT/IoMT security, phishing, malware and LLM jailbreak detection, AI-driven penetration testing' },
        { t: 'Natural Language Processing', s: 'Low-resource languages (Urdu and Roman Urdu), transliteration, toxicity and fake-review detection, sentiment analysis, large language models, retrieval-augmented generation, multi-agent LLM systems' },
        { t: 'AI for Healthcare', s: 'Medical image analysis, multimodal learning, skin lesion and lung disease classification, Alzheimer\'s disease detection, wearable sensing and sleep staging' },
        { t: 'Trustworthy & Explainable AI', s: 'Explainable AI, model robustness, uncertainty and out-of-scope detection, leakage-aware evaluation, responsible AI' },
        { t: 'Computational Intelligence for Society', s: 'Disaster monitoring (floods, wildfires), infoveillance, ageing-in-place technologies, generative AI in education, sports analytics' }
      ] },
      { title: 'Education', tab: 'career', items: [
        { t: 'Master of Science in Computer Science', s: 'University of Wah, Wah Cantt, Pakistan', d: '2022 – 2024' },
        { t: 'Bachelor of Computer Science (Specialization in Software Engineering)', s: 'COMSATS University Islamabad, Wah Campus, Pakistan', d: '2018 – 2022' }
      ] },
      { title: 'Experience', tab: 'career', items: [
        { t: 'Team Lead & Researcher', s: 'SYNTERA Research Group', u: 'https://syntera.au/', d: 'Oct 2026 – present' },
        { t: 'Instructor', s: 'Department of Computer Science, FAST-NUCES, CFD Campus, Pakistan', u: 'https://cfd.nu.edu.pk/faculty/hassan-ahmed/', d: 'Aug 2024 – present', b: [
          'Teaches and mentors undergraduate students',
          'Courses: Professional Practices in IT, Programming Fundamentals, Operating Systems, Computer Networks, IT in Business'] },
        { t: 'Founder & Lead Researcher', s: 'NeuraSec Research Group', u: 'https://neurasec.github.io/NeuraSec/', d: 'Aug 2024 – present' },
        { t: 'Graduate Assistant', s: 'Department of Computer Science, University of Wah, Pakistan', d: 'Nov 2022 – Jun 2024', b: [
          'Conducted labs for undergraduate students (Programming Fundamentals, Applications of ICT)'] },
        { t: 'Intern', s: 'IT Department, Pakistan Ordnance Factories, Wah Cantt, Pakistan', d: 'Jul 2022 – Oct 2022', b: [
          'Database management, analysis of network topologies and support for implementing network protocols',
          'Presented ongoing projects to technical and non-technical audiences'] }
      ] },
      { title: 'Committees & Memberships', tab: 'career', items: [
        { t: 'National Computing Education Accreditation Council (NCEAC) Committee', s: 'FAST-NUCES, CFD Campus', d: 'Member' },
        { t: 'Course Folder Review Committee', s: 'FAST-NUCES, CFD Campus', d: 'Member' },
        { t: 'Organizing Committee and Technical Program Committee, ICIT 2024 and 2026', s: 'International Conference on IT and Industrial Technologies', d: 'Member' },
        { t: 'Microsoft Learn Student Ambassadors, FAST CFD Chapter', s: 'Faculty mentor', d: 'Mentor' },
        { t: 'SYNTERA Research Group', s: 'Team Lead & Researcher', u: 'https://syntera.au/' },
        { t: 'NeuraSec Research Group', s: 'Founder & Lead Researcher', u: 'https://neurasec.github.io/NeuraSec/' }
      ] },
      { title: 'Academic Service', tab: 'service', items: [
        { label: 'Journal reviewer' },
        { t: 'Expert Systems with Applications', s: 'Elsevier', u: 'https://www.sciencedirect.com/journal/expert-systems-with-applications', d: 'Dec 2026 – present' },
        { t: 'Biomedical Signal Processing and Control', s: 'Elsevier', u: 'https://www.sciencedirect.com/journal/biomedical-signal-processing-and-control', d: 'Nov 2026 – present' },
        { t: 'International Journal of Intelligent Computing and Cybernetics', s: 'Emerald', u: 'https://www.emeraldgrouppublishing.com/journal/ijicc', d: 'Aug 2026 – present' },
        { t: 'Journal of Applied Research in Higher Education', s: 'Emerald', u: 'https://www.emerald.com/jarhe', d: 'Aug 2026 – present' },
        { t: 'Education Innovations: Systems and Future Learning', s: 'Emerald', u: 'https://www.emeraldgrouppublishing.com/journal/eisfl', d: 'Jul 2026 – present' },
        { t: 'Neural Networks', s: 'Elsevier', u: 'https://www.sciencedirect.com/journal/neural-networks', d: 'Jan 2026 – present' },
        { label: 'Conference technical program committee member' },
        { t: 'IEEE Symposium Series on Computational Intelligence (SSCI 2027)', s: 'Gold Coast, Queensland, Australia', d: '14 – 17 Feb 2027' },
        { t: 'IEEE Annual Congress on Artificial Intelligence of Things (IEEE AIoT 2026)', s: 'Kobe, Japan', u: 'https://www.ieee-aiot.org/2026/index.php', d: '14 – 16 Dec 2026' },
        { t: 'The 6th International Multi-Conference on Artificial Intelligence Technology (MCAIT 2026)', s: 'Taibah University, Madinah, Saudi Arabia', u: 'https://mcait2026.org/', d: '3 – 5 Nov 2026' },
        { t: 'The 13th IEEE International Symposium on Image, Video and Communications (ISIVC 2026)', s: 'Beni Mellal, Morocco', u: 'https://www.isivc.org/pages/callforpapers.php', d: '20 May 2026' },
        { t: 'International Conference on Science, Methodologies and Technologies for Sustainable Development (SciMeTech-SD-26)', s: 'École Supérieure des Technologies, Essaouira, Morocco', u: 'https://www.scimetech.com/sd26/', d: '17 – 19 May 2026' },
        { t: 'International Conference on IT and Industrial Technologies (ICIT 2026)', s: 'FAST-NUCES, CFD Campus, Pakistan', u: 'https://www.icit.nu.edu.pk/', d: '30 Mar – 1 Apr 2026' },
        { t: 'International Conference on AI and Green Computing', s: 'Campus Mghilla, Beni Mellal, Morocco', u: 'https://icaigc.com/', d: '14 – 16 May 2025' },
        { t: 'International Conference on IT and Industrial Technologies (ICIT 2024)', s: 'FAST-NUCES, CFD Campus, Pakistan', u: 'https://www.icit.nu.edu.pk/', d: '10 – 12 Dec 2024' },
        { label: 'Conference reviewer' },
        { t: '19th Asian Conference on Intelligent Information and Database Systems (ACIIDS 2027)', s: 'Bali, Indonesia', u: 'https://aciids.pwr.edu.pl/2027/', d: '5 – 7 Apr 2027' },
        { t: 'Futures 26: 2nd International Conference on AI in Education, Business & Society', s: 'Luxembourg School of Business, Luxembourg', u: 'https://futures.researchchair.org/', d: '13 – 14 Jul 2026' }
      ] },
      { title: 'Conference Participation', tab: 'service', items: [
        { label: 'Presenter' },
        { t: 'Mediterranean Conference on Emerging Technologies and Systems (MCETS 2026)', s: 'Larnaca, Cyprus', u: 'https://mcets.org/', d: '29 – 30 Oct 2026' },
        { t: '2nd International Conference on Emerging Technologies in Electronics, Computing and Communication (ICETECC 2025)', s: 'Mehran University of Engineering & Technology, Jamshoro, Pakistan', u: 'https://icetecc.muet.edu.pk/index.php', d: '23 – 25 Apr 2025' },
        { t: '4th International Conference on Smart Plant Protection', s: 'MNS-University of Agriculture, Multan, Pakistan', u: 'https://mnsuam.edu.pk/index.php/4th-international-conference-on-smart-plant-protection', d: '30 – 31 Oct 2024' },
        { label: 'Attendee' },
        { t: "Leaders' Conference on AI in Education and Institutional Leadership", s: 'FAST-NUCES, CFD Campus, Pakistan', u: 'https://cfd.nu.edu.pk/highlights/', d: '25 – 26 Jun 2025' },
        { t: '8th Multi-Disciplinary Student Research International Conference', s: 'University of Wah, Wah Cantt, Pakistan', u: 'https://www.uow.edu.pk/oric/', d: '6 – 7 Dec 2023' }
      ] },
      { title: 'Awards & Honours', tab: 'awards', items: [
        { t: 'Outstanding Contribution Award (Prime Minister of Pakistan)', s: 'All Pakistan Minorities Heritage Photography Contest', d: '18 Apr 2023' },
        { t: 'Naat competitions (winner, multiple times)', s: 'Inter-university and national competitions, including Pakistan National Arts Council (second position, 2023), YPDC UCP (winner, 2023), University of Wah and COMSATS Wah (2018 – 2024), FGEI (2013)' },
        { t: 'Kalam-e-Iqbal and Milli Naghma competitions (winner)', s: 'COMSATS University Islamabad, Wah Campus (2018 – 2019) and FGEI national competition (2013)' }
      ] },
      { title: 'Courses & Training', tab: 'more', items: [
        { t: 'Industrial Automation and Programmable Logic Controllers (PLCs)', s: 'FAST-NUCES, CFD Campus', d: '2025' },
        { t: 'Problem-Based Learning in Outcome-Based Education (OBE)', s: 'FAST-NUCES, CFD Campus', d: '2024' },
        { t: 'Two-Day Teacher Training Workshop', s: 'FAST-NUCES, CFD Campus', d: '2024' },
        { t: 'Machine Learning, AI & Data Science', s: 'Government of Punjab, Pakistan', d: '2024' },
        { t: 'Introduction to Generative AI', s: 'Google Cloud', d: '2024' },
        { t: 'Introduction to Cybersecurity', s: 'Cisco Networking Academy', d: '2022' },
        { t: 'Virtual Assistant, Search Engine Optimization, Data Analytics and Business Intelligence, E-Commerce Management', s: 'DigiSkills.pk', d: '2022' }
      ] },
      { title: 'Language Proficiency', tab: 'more', items: [
        { t: 'PTE Academic (Pearson Test of English)', s: 'Overall 71 · Listening 73, Reading 74, Speaking 71, Writing 71' }
      ] },
      { title: 'Volunteering & Activities', tab: 'more', items: [
        { t: 'Blood Donation Volunteer', s: 'COMSATS University Islamabad, Wah Campus', d: 'Sep 2019 – Jun 2022', b: ['Organised blood donation camps with the Pakistan Red Crescent Society, drawing over 100 donors per camp'] },
        { t: 'Media Head, Computing Society', s: 'University of Wah', d: 'Oct 2023 – May 2024', b: ['Led event documentation and coverage and managed a team of photographers'] },
        { t: 'Photographer, Media & Mass Society', s: 'University of Wah', d: 'Oct 2022 – May 2024' },
        { t: 'Interests', s: 'Reading, mentoring junior students in STEM, photography, travel, cricket, badminton, cycling and jogging' }
      ] }
    ],
    photo: 'hassan-ahmed.jpg'
  },
  {
    id: 'abdullah-khan',
    orcid: '0009-0002-9684-1113',
    name: 'Abdullah Khan',
    group: 'leadership',
    joined: '2024-08',
    role: 'Co-Founder · Research Lead',
    institution: 'Department of Computer Science, University of Wah, Wah Cantt',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Wah Cantt', lat: 33.78, lng: 72.73 },
    expertise: ['Cybersecurity', 'Deep Learning', 'NLP', 'Applications of AI'],
    tags: ['MS Computer Science', 'Researcher · University of Wah'],
    email: 'abdullahkhanswati@outlook.com',
    links: {
      linkedin: 'https://www.linkedin.com/in/abdullah-khan-dev/',
      scholar: 'https://scholar.google.com/citations?user=NR8nCCkAAAAJ'
    },
    photo: 'abdullah-khan.jpg'
  },

  /* ── International Advisors ── */
  {
    id: 'shahrzad-saremi',
    orcid: '0009-0005-9012-3999',
    prefix: 'Dr.',
    name: 'Shahrzad Saremi',
    group: 'advisors',
    joined: '2025-10',
    role: 'Lecturer · FHEA',
    institution: 'School of Science, Technology and Engineering, University of the Sunshine Coast',
    country: 'Australia', flag: '🇦🇺',
    location: { city: 'Sunshine Coast', lat: -26.65, lng: 153.07 },
    expertise: ['Augmented Reality', 'Gesture Recognition', 'Human-Computer Interaction', 'Optimization', 'Information Systems'],
    email: 'ssaremi@usc.edu.au',
    links: {
      linkedin: 'https://www.linkedin.com/in/shahrzad-saremi-b8329b189/',
      scholar: 'https://scholar.google.com/citations?user=oDhSiscAAAAJ'
    },
    photo: 'shahrzad-saremi.jpg'
  },
  {
    id: 'rania-shibl',
    orcid: '0000-0001-9355-1300',
    prefix: 'Dr.',
    name: 'Rania Shibl',
    group: 'advisors',
    joined: '2025-10',
    role: 'Professor & Associate Dean Education',
    institution: 'Faculty of Science and Engineering, Southern Cross University',
    country: 'Australia', flag: '🇦🇺',
    location: { city: 'Lismore', lat: -28.82, lng: 153.36 },
    expertise: ['Information Systems', 'Health IT', 'Social Media', 'Cybercrime', 'Fraud Detection'],
    email: 'rania.shibl@scu.edu.au',
    links: {
      linkedin: 'https://www.linkedin.com/in/rania-shibl-62014077/',
      scholar: 'https://scholar.google.com/citations?user=e32UXEIAAAAJ'
    },
    photo: 'rania-shibl.jpg'
  },
  {
    id: 'tanja-pavleska',
    orcid: '0009-0007-3967-2911',
    prefix: 'Dr.',
    name: 'Tanja Pavleska',
    group: 'advisors',
    joined: '2026-05',
    role: 'Researcher',
    institution: 'Laboratory for Open Systems and Networks, Jozef Stefan Institute',
    country: 'Slovenia', flag: '🇸🇮',
    location: { city: 'Ljubljana', lat: 46.05, lng: 14.51 },
    expertise: ['Cybersecurity', 'Artificial Intelligence', 'System Design', 'e-Governance', 'Digital Transformation'],
    email: 'atanja@e5.ijs.si',
    links: {
      linkedin: 'https://www.linkedin.com/in/tanjaazderska/',
      scholar: 'https://scholar.google.com/citations?user=jHnvTCcAAAAJ'
    },
    photo: 'tanja-pavleska.jpg'
  },
  {
    id: 'imane-guellil',
    orcid: '0000-0002-3858-3999',
    prefix: 'Dr.',
    name: 'Imane Guellil',
    group: 'advisors',
    joined: '2025-08',
    role: 'Research Fellow (Data Science / AI / Engineering)',
    institution: 'Cancer and Genomic Sciences, University of Birmingham',
    country: 'United Kingdom', flag: '🇬🇧',
    location: { city: 'Birmingham', lat: 52.48, lng: -1.89 },
    expertise: ['Sentiment Analysis', 'Hate Speech Detection', 'Named Entity Recognition', 'Machine Learning', 'Medical NLP'],
    email: 'i.guellil@bham.ac.uk',
    links: {
      linkedin: 'https://www.linkedin.com/in/imane-guellil-10699253/',
      scholar: 'https://scholar.google.com/citations?user=EQk5dlkAAAAJ'
    },
    photo: 'imane-guellil.jpg'
  },
  {
    id: 'ike-devi-sulistyaningtyas',
    name: 'Ike Devi Sulistyaningtyas',
    group: 'advisors',
    joined: '2026-03',
    role: 'Lecturer & Head of Public Relations Department',
    institution: 'Faculty of Social and Political Sciences, Universitas Atma Jaya Yogyakarta',
    country: 'Indonesia', flag: '🇮🇩',
    location: { city: 'Yogyakarta', lat: -7.77, lng: 110.37 },
    expertise: ['Communication Strategy', 'Public Relations', 'Digital Communication'],
    email: 'ike.devi@uajy.ac.id',
    links: {
      linkedin: 'https://www.linkedin.com/in/ike-devi-sulistyaningtyas-0239137a/',
      scholar: 'https://scholar.google.com/citations?user=rqVaH0oAAAAJ'
    },
    photo: 'ike-devi-sulistyaningtyas.jpg'
  },
  {
    id: 'ngo-nguyen-quynh-nhu',
    name: 'Ngô Nguyễn Quỳnh Như',
    aliases: ['Nguyen Quynh Nhu Ngo', 'Ngo Nguyen Quynh Nhu'],
    group: 'advisors',
    joined: '2026-03',
    role: 'Professor in Finance',
    institution: 'Faculty of Finance and Banking, Ton Duc Thang University',
    country: 'Vietnam', flag: '🇻🇳',
    location: { city: 'Ho Chi Minh City', lat: 10.73, lng: 106.70 },
    expertise: ['Green Finance', 'Sustainable Finance', 'ESG', 'Money Laundering', 'Monetary Policy'],
    email: 'ngonguyenquynhnhu@tdtu.edu.vn',
    links: {
      linkedin: 'https://www.linkedin.com/in/nguyen-quynh-nhu-ngo-49997474/',
      scholar: 'https://scholar.google.com/citations?user=HWDToQgAAAAJ'
    },
    photo: 'ngo-nguyen-quynh-nhu.jpg'
  },
  {
    id: 'aftab-ara',
    orcid: '0000-0002-2239-5897',
    prefix: 'Dr.',
    name: 'Aftab Ara',
    group: 'advisors',
    role: 'Assistant Professor',
    institution: 'Department of Management and MIS, College of Business, University of Hail',
    country: 'Saudi Arabia', flag: '🇸🇦',
    location: { city: 'Hail', lat: 27.52, lng: 41.69 },
    joined: '2026-11',
    expertise: ['AI Impact in Business', 'Human Resource Management', 'Knowledge Management', 'Sustainable Development', 'Generative AI'],
    links: {
      linkedin: 'https://www.linkedin.com/in/dr-aftab-ara/',
      scholar: 'https://scholar.google.com/citations?user=KcPOZmEAAAAJ'
    }
  },

  /* ── Core Researchers & Members ── */
  {
    id: 'abdul-mateen',
    orcid: '0000-0002-8607-7783',
    name: 'Abdul Mateen',
    group: 'core',
    joined: '2025-08',
    role: 'Lecturer',
    institution: 'Department of Computer Science, FAST-NUCES, Chiniot-Faisalabad Campus',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Chiniot', lat: 31.72, lng: 72.98 },
    links: {
      linkedin: 'https://www.linkedin.com/in/ammateen49/',
      scholar: 'https://scholar.google.com/citations?user=CrlrCQkAAAAJ'
    },
    photo: 'abdul-mateen.jpg'
  },
  {
    id: 'furqan-ahmad',
    name: 'Furqan Ahmad',
    group: 'core',
    joined: '2026-10',
    role: 'PhD Scholar',
    institution: "Northwestern Polytechnical University, Xi'an",
    country: 'China', flag: '🇨🇳',
    location: { city: "Xi'an", lat: 34.24, lng: 108.91 },
    expertise: ['AIoT', 'Edge Computing', 'TinyML', 'SDN & Network Automation', 'Smart Healthcare'],
    email: 'furqanahmad272@gmail.com',
    links: { linkedin: 'https://www.linkedin.com/in/furqanahmad272/' },
    photo: 'furqan-ahmad.jpg'
  },
  {
    id: 'samia-mujahid',
    orcid: '0009-0007-8137-431X',
    name: 'Samia Mujahid',
    group: 'core',
    joined: '2025-08',
    role: 'Lecturer',
    institution: 'Department of Computer Science, FAST-NUCES, Chiniot-Faisalabad Campus',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Chiniot', lat: 31.72, lng: 72.98 },
    expertise: ['NLP', 'Healthcare AI', 'Large Language Models', 'Ethics & Privacy'],
    email: 'samia.mujahid@nu.edu.pk',
    links: { linkedin: 'https://www.linkedin.com/in/samia-mujahid-6459a9294/' },
    photo: 'samia-mujahid.jpg'
  },
  {
    id: 'meerab-fatima',
    orcid: '0009-0000-5527-4920',
    name: 'Meerab Fatima',
    group: 'core',
    role: 'Researcher',
    institution: 'Department of Computer Science, FAST National University of Computer and Emerging Sciences (FAST-NUCES), Peshawar Campus',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Peshawar', lat: 34.01, lng: 71.58 },
    joined: '2026-11',
    expertise: ['Recommender Systems', 'NLP', 'Information Retrieval', 'Large Language Models', 'Career & Skill-Gap Analysis'],
    links: { linkedin: 'https://www.linkedin.com/in/meerabfatima' },
    photo: 'meerab-fatima.jpg'
  },
  {
    id: 'khadija-arain',
    name: 'Khadija Arain',
    group: 'core',
    joined: '2026-08',
    role: 'Graduate Student',
    institution: 'School of Electrical Engineering and Computer Science (SEECS), NUST Islamabad',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Islamabad', lat: 33.64, lng: 72.99 },
    links: {
      linkedin: 'https://www.linkedin.com/in/khadija-arain-ba90b71b2/',
      academia: 'https://nust.academia.edu/KhadijaArain'
    },
    photo: 'khadija-arain.jpg'
  },
  {
    id: 'bisma-ali',
    orcid: '0009-0003-2732-3619',
    name: 'Bisma Ali',
    group: 'core',
    joined: '2025-09',
    role: 'Researcher · Member',
    institution: 'School of Electrical Engineering and Computer Science (SEECS), NUST Islamabad',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Islamabad', lat: 33.64, lng: 72.99 },
    links: {
      linkedin: 'https://www.linkedin.com/in/bisma-ali-855a20177/',
      scholar: 'https://scholar.google.com/citations?user=SDwE_QYAAAAJ'
    },
    photo: 'bisma-ali.jpg'
  },
  {
    id: 'hina-mehboob',
    name: 'Hina Mehboob',
    group: 'core',
    joined: '2026-10',
    role: 'Researcher · Member',
    institution: 'National University of Sciences and Technology (NUST)',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Islamabad', lat: 33.64, lng: 72.99 },
    tags: ['BE Computer Software Engineering'],
    links: { linkedin: 'https://www.linkedin.com/in/hina-mehboob-nust/' },
    photo: 'hina-mehboob.jpg'
  },
  {
    id: 'ghalib-nadeem',
    name: 'Ghalib Nadeem',
    group: 'core',
    joined: '2025-09',
    role: 'Researcher · PhD Scholar',
    institution: 'Department of Computer Science, Huazhong University of Science and Technology, Wuhan',
    country: 'China', flag: '🇨🇳',
    location: { city: 'Wuhan', lat: 30.51, lng: 114.41 },
    links: {
      linkedin: 'https://www.linkedin.com/in/ghalib-nadeem-023678189/',
      scholar: 'https://scholar.google.com/citations?user=9-Y_EvAAAAAJ'
    },
    photo: 'ghalib-nadeem.jpg'
  },
  {
    id: 'arooj-fatima',
    orcid: '0009-0009-8061-9738',
    name: 'Arooj Fatima',
    group: 'core',
    joined: '2025-09',
    role: 'Lecturer',
    institution: 'Department of Computer Science, University of Wah, Wah Cantt',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Wah Cantt', lat: 33.78, lng: 72.73 },
    links: { linkedin: 'https://www.linkedin.com/in/arooj-fatima-17979223b/' },
    photo: 'arooj-fatima.jpg'
  },
  {
    id: 'ridda-jameel',
    name: 'Ridda Jameel',
    aliases: ['Ridda Jamil'],
    group: 'core',
    joined: '2025-09',
    role: 'Lecturer',
    institution: 'Department of Computer Science, University of Wah, Wah Cantt',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Wah Cantt', lat: 33.78, lng: 72.73 },
    links: { linkedin: 'https://www.linkedin.com/in/ridda-jamil-6142522bb/' }
  },
  {
    id: 'javeria-iqbal',
    orcid: '0009-0000-5685-5452',
    name: 'Javeria Iqbal',
    group: 'core',
    joined: '2026-06',
    role: 'Researcher · Member',
    institution: 'Department of Computer Science, National University of Computer and Emerging Sciences',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Islamabad', lat: 33.64, lng: 72.99 },
    links: { linkedin: 'https://www.linkedin.com/in/jave530' },
    photo: 'javeria-iqbal.jpg'
  },
  {
    id: 'nafiseh-faghani',
    name: 'Nafiseh Faghani',
    group: 'core',
    role: 'Researcher · Member',
    institution: 'Department of Computer Science, Technical University of Darmstadt',
    country: 'Germany', flag: '🇩🇪',
    location: { city: 'Darmstadt', lat: 49.87, lng: 8.65 },
    links: { linkedin: 'https://www.linkedin.com/in/nafise-faghani/' },
    photo: 'nafiseh-faghani.jpg'
  },
  {
    id: 'zeshaan-ali',
    name: 'Zeshaan Ali',
    aliases: ['Zeeshan Ali'],
    group: 'core',
    joined: '2025-07',
    role: 'Researcher · Member',
    institution: 'COMSATS University Islamabad, Wah Campus',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Wah Cantt', lat: 33.78, lng: 72.73 }
  },
  {
    id: 'shahzad-tanveer',
    name: 'Shahzad Tanveer',
    group: 'core',
    joined: '2026-01',
    role: 'Graduate Student',
    institution: 'Department of Computer Science, FAST-NUCES, Chiniot-Faisalabad Campus',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Chiniot', lat: 31.72, lng: 72.98 }
  },
  {
    id: 'sohaib-ahmed',
    name: 'Sohaib Ahmed',
    group: 'core',
    joined: '2025-09',
    role: 'Researcher · Member',
    institution: 'COMSATS University Islamabad, Wah Campus',
    country: 'Qatar', flag: '🇶🇦',
    location: { city: 'Doha', lat: 25.29, lng: 51.53 },
    links: { linkedin: 'https://www.linkedin.com/in/sohaibahmed341/' },
    photo: 'sohaib-ahmed.jpg'
  },
  {
    id: 'saood-ahmed',
    name: 'Saood Ahmed',
    group: 'core',
    joined: '2025-09',
    role: 'Graduate Student',
    institution: 'Department of Electrical Engineering, University of Management and Technology, Lahore',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Lahore', lat: 31.45, lng: 74.29 },
    links: { linkedin: 'https://www.linkedin.com/in/saood-ahmed/' },
    photo: 'saood-ahmed.jpg'
  },
  {
    id: 'raja-muhammad-bilal-arshad',
    name: 'Raja Muhammad Bilal Arshad',
    group: 'core',
    joined: '2025-08',
    role: 'Undergraduate Student',
    institution: 'Department of Computer Science, FAST-NUCES, Chiniot-Faisalabad Campus',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Chiniot', lat: 31.72, lng: 72.98 },
    links: { linkedin: 'https://www.linkedin.com/in/raja-muhammad-bilal-arshad/' },
    photo: 'raja-muhammad-bilal-arshad.jpg'
  },
  {
    id: 'manar-makki-shaalan',
    prefix: 'Dr.',
    name: 'Manar Makki Shaalan',
    group: 'core',
    joined: '2026-10',
    pinned: true,
    role: 'Assistant Lecturer in Mathematics',
    institution: 'University of Babylon, Babylon',
    country: 'Iraq', flag: '🇮🇶',
    location: { city: 'Babylon', lat: 32.48, lng: 44.43 },
    expertise: ['Graph Theory', 'Domination Theory', 'Network Reliability'],
    links: {
      linkedin: 'https://www.linkedin.com/in/manar-makki-shaalan-937371439/',
      scholar: 'https://scholar.google.com/citations?user=T4QkHMsAAAAJ'
    },
    photo: 'manar-makki.jpg'
  },
  {
    id: 'amira-mahcene',
    name: 'Amira Mahcene',
    group: 'core',
    role: 'Independent Researcher',
    institution: 'Faculty of New Technologies of Information and Communication (NTIC), University of Constantine 2 – Abdelhamid Mehri',
    country: 'Algeria', flag: '🇩🇿',
    location: { city: 'Constantine', lat: 36.37, lng: 6.61 },
    joined: '2026-07',
    expertise: ['AI in Healthcare', 'Distributed Applications', 'Software Engineering', 'Web Development'],
    tags: ['BSc Computer Software Engineering', 'Deputy Director · AJYAD Center'],
    links: { linkedin: 'https://www.linkedin.com/in/amira-mahcene-a89a82207' },
    photo: 'amira-mahcene.jpg'
  },

  /* ── Interdisciplinary Researchers ── */
  {
    id: 'nida-ali',
    name: 'Nida Ali',
    group: 'interdisciplinary',
    joined: '2026-06',
    role: 'Lecturer',
    institution: 'The University of Lahore',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Lahore', lat: 31.39, lng: 74.24 },
    expertise: ['Skill Development', 'Leadership'],
    links: { linkedin: 'https://www.linkedin.com/in/nida-muhammad-ali-/' },
    photo: 'nida-ali.jpg'
  },
  {
    id: 'muhammad-yousaf',
    name: 'Muhammad Yousaf',
    group: 'interdisciplinary',
    joined: '2025-09',
    role: 'PhD Scholar',
    institution: 'Engineering Complex Software Systems, Simula Research Laboratory',
    country: 'Norway', flag: '🇳🇴',
    location: { city: 'Oslo', lat: 59.93, lng: 10.72 },
    links: { linkedin: 'https://www.linkedin.com/in/myousafastian/' },
    photo: 'muhammad-yousaf.jpg'
  },
  {
    id: 'ali-raza-kashif',
    name: 'Ali Raza Kashif',
    group: 'interdisciplinary',
    joined: '2025-09',
    role: 'PhD Scholar',
    institution: 'School of Materials Science and Engineering, Huazhong University of Science & Technology',
    country: 'China', flag: '🇨🇳',
    location: { city: 'Wuhan', lat: 30.51, lng: 114.41 },
    links: {
      linkedin: 'https://www.linkedin.com/in/alirazakashif/',
      scholar: 'https://scholar.google.com/citations?user=tD9XOdwAAAAJ'
    },
    photo: 'ali-raza-kashif.jpg'
  },
  {
    id: 'farasat-haider',
    name: 'Farasat Haider',
    group: 'interdisciplinary',
    joined: '2025-09',
    role: 'Masters Student',
    institution: 'School of Nanoscience and Technology, Chulalongkorn University, Bangkok',
    country: 'Thailand', flag: '🇹🇭',
    location: { city: 'Bangkok', lat: 13.74, lng: 100.53 },
    links: {
      linkedin: 'https://www.linkedin.com/in/farasat-haider-390a82298/',
      scholar: 'https://scholar.google.com/citations?user=FVzxhLgAAAAJ'
    },
    photo: 'farasat-haider.jpg'
  },
  {
    id: 'nimra-farooq',
    name: 'Nimra Farooq',
    group: 'interdisciplinary',
    joined: '2025-09',
    role: 'Member',
    institution: 'Institute of Health Sciences, Khwaja Fareed University',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Rahim Yar Khan', lat: 28.42, lng: 70.30 },
    links: { linkedin: 'https://www.linkedin.com/in/nimra-farooq-aesthetician/' },
    photo: 'nimra-farooq.jpg'
  },
  {
    id: 'qasim-ali',
    name: 'Qasim Ali',
    group: 'interdisciplinary',
    joined: '2025-09',
    role: 'Member',
    institution: 'Department of Textile Technology, National Textile University',
    country: 'Pakistan', flag: '🇵🇰',
    location: { city: 'Faisalabad', lat: 31.46, lng: 73.13 },
    links: { linkedin: 'https://www.linkedin.com/in/qasim63/' },
    photo: 'qasim-ali.jpg'
  },
  {
    id: 'hassan-khan',
    name: 'Hassan Khan',
    group: 'interdisciplinary',
    joined: '2025-09',
    role: 'Member',
    institution: 'Department of Industrial Engineering, Tsinghua University',
    country: 'China', flag: '🇨🇳',
    location: { city: 'Beijing', lat: 40.00, lng: 116.33 }
  },
  {
    id: 'faria-hossain',
    name: 'Faria Hossain',
    group: 'interdisciplinary',
    joined: '2026-10',
    role: 'Researcher',
    institution: 'Northern University Bangladesh',
    country: 'Bangladesh', flag: '🇧🇩',
    location: { city: 'Dhaka', lat: 23.87, lng: 90.40 },
    links: { linkedin: 'https://www.linkedin.com/in/faria-hossain-b094a32b1' },
    photo: 'faria-hossain.jpg'
  },
  {
    id: 'abir-hasan-talha',
    name: 'Abir Hasan Talha',
    group: 'interdisciplinary',
    joined: '2026-10',
    role: 'Researcher',
    institution: 'Northern University Bangladesh',
    country: 'Bangladesh', flag: '🇧🇩',
    location: { city: 'Dhaka', lat: 23.87, lng: 90.40 },
    links: { linkedin: 'https://www.linkedin.com/in/abir-hasan-talha' },
    photo: 'abir-hasan-talha.jpg'
  },
  {
    id: 'galvin-lee',
    orcid: '0009-0005-3216-7774',
    name: 'Galvin Lee Kuan Sian',
    aliases: ['Galvin Lee', 'Galvin Kuan Sian Lee'],
    group: 'interdisciplinary',
    role: 'Lecturer & Programme Coordinator',
    institution: "School of Diploma and Professional Studies, Taylor's College",
    country: 'Malaysia', flag: '🇲🇾',
    location: { city: 'Subang Jaya', lat: 3.07, lng: 101.59 },
    joined: '2026-12',
    expertise: ['Consumer Behaviour', 'E-commerce', 'AI in Marketing', 'Business Education', 'Educational Technology', 'ESD'],
    tags: ['PhD Candidate · Asia-Europe Institute, Universiti Malaya', 'FRSA'],
    links: {
      linkedin: 'https://linkedin.com/in/galvlee',
      scholar: 'https://scholar.google.com/citations?user=s0UAEnEAAAAJ',
      website: 'https://galvinlee.com'
    },
    photo: 'galvin-lee.jpg',
    bio: [
      "Galvin Lee Kuan Sian is a Lecturer of Marketing and Economics and Programme Coordinator of the Diploma in Business at Taylor's College, and a PhD candidate at the Asia-Europe Institute, Universiti Malaya, where his research examines consumer behaviour in Malaysia and the wider ASEAN region. He holds an MBA in Marketing from the University of Bedfordshire and a first-class honours degree in Finance and Economics from UWE Bristol and Taylor's University.",
      "His teaching focuses on AI-powered, experiential and gamified learning, and he has won awards at national and international EdTech and innovation competitions for tools developed in his Innovation Lab. He is a registered Inventor (Inv.) of the International Federation of Inventors' Associations, a finalist of the QS Reimagine Education Awards 2026 and the Global Educator Award 2026 (MOHE), a Fellow of the Royal Society of Arts, a Member of the Chartered Institute of Marketing and a Ten Outstanding Young Malaysians honouree.",
      "His research interests are consumer behaviour, e-commerce, AI in marketing, business education, educational technology and education for sustainable development. He publishes in WoS- and Scopus-indexed journals and serves on the editorial boards and reviewer panels of several SSCI, Scopus and ABDC journals. He is also Founder and Managing Director of Sri Sarjana Online Tuition and founder of the Galvin Lee Group of education brands."
    ]
  },

  /* ── Former Members ── */
  {
    id: 'kanwal-naz',
    name: 'Kanwal Naz',
    group: 'former',
    role: 'Former Member',
    institution: 'Department of Software Engineering, FAST-NUCES, Chiniot-Faisalabad Campus',
    country: 'Pakistan', flag: '🇵🇰',
    links: { linkedin: 'https://www.linkedin.com/in/kanwal-naz-a2257115a/' },
    photo: 'kanwal-naz.jpg'
  },
  {
    id: 'yahya-younas',
    name: 'Yahya Younas',
    group: 'former',
    role: 'Former Member',
    institution: 'COMSATS University, Wah Campus',
    country: 'Pakistan', flag: '🇵🇰',
    links: { linkedin: 'https://www.linkedin.com/in/yahyayounas/' },
    photo: 'yahya-younas.jpg'
  },
  {
    id: 'rabia-maqbool',
    name: 'Rabia Maqbool',
    group: 'former',
    role: 'Former Member',
    institution: 'NUML, Pakistan',
    country: 'Pakistan', flag: '🇵🇰',
    links: { linkedin: 'https://www.linkedin.com/in/rabia-paracha-158081151/' }
  },
  {
    id: 'aini-saba',
    name: 'Aini Saba',
    group: 'former',
    role: 'Former Member',
    institution: 'Department of Computer Science, University of Wah, Wah Cantt',
    country: 'Pakistan', flag: '🇵🇰'
  }
];
