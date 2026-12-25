/* ============================================================
   NeuraSec — News, partner institutions and tools
   Newest news first. `members` (optional) lists member ids to
   link from the news item.
   ============================================================ */

/* Site-wide settings.
   defaultPublicationView: 'peer' shows only published and accepted papers on the
   Publications page (manuscripts under review stay one click away under "All");
   use 'all' to list everything by default. */
window.NEURASEC_SETTINGS = {
  defaultPublicationView: 'peer',
  showEmails: true            // false hides every personal email address on the site
};

window.NEURASEC_NEWS = [
  { date: '2026-12', tag: 'Publication',
    text: 'Securing UAV CAN bus: a dual-schema deep learning approach for volumetric and integrity intrusion detection published in ICCK Transactions on Advanced Computing and Systems (Vol. 2, No. 4)',
    publication: 'uav-can-ids-2026' },
  { date: '2026-12', tag: 'Publication',
    text: 'Urdu to Roman Urdu transliteration using bi-directional LSTM and attention mechanisms published in ICCK Transactions on Advanced Computing and Systems',
    publication: 'urdu-transliteration-2026' },
  { date: '2026-12', tag: 'Conference',
    text: 'From Personal Confidence to Public Concern: The Uneven Landscape of Generative AI Trust accepted for presentation at HCI International 2027 (AI-HCI), Berlin, Germany, 25–30 July 2027',
    publication: 'genai-trust-hci-2027' },
  { date: '2026-12', tag: 'Membership',
    text: "Galvin Lee Kuan Sian (Taylor's College and Universiti Malaya, Malaysia) joins NeuraSec as a researcher, with expertise in consumer behaviour, e-commerce, AI in marketing and educational technology",
    members: ['galvin-lee'] },
  { date: '2026-11', tag: 'Publication',
    text: 'Quantum gate optimization in hybrid neural networks for deepfake audio detection published in Scientific Reports',
    publication: 'quantum-deepfake-audio-2026' },
  { date: '2026-11', tag: 'Publication',
    text: 'A compact dual-stream multi-scale separable temporal convolutional network for CAN intrusion detection published in Future Internet (Vol. 18, No. 11)',
    publication: 'dual-stream-tcn-can-ids-2026' },
  { date: '2026-11', tag: 'Membership',
    text: 'Dr. Aftab Ara (Assistant Professor, College of Business, University of Hail, Saudi Arabia) joins as an international advisor, with expertise in AI impact in business, human resource and knowledge management, sustainable development and generative AI',
    members: ['aftab-ara'] },
  { date: '2026-11', tag: 'Conference',
    text: 'Six papers accepted for the 2027 IEEE Symposium Series on Computational Intelligence (SSCI 2027), Gold Coast, Queensland, Australia',
    publications: ['dyslexia-handwriting-2026', 'iot-malware-leakage-2026', 'milk10k-skin-lesion-2026', 'chatbot-oos-2026', 'wildfire-monitoring-2026', 'prescriber-fragmentation-2026'] },
  { date: '2026-10', tag: 'Publication', text: 'Latent-space feature squeezing for adversarially robust intrusion detection on IoT edge devices (CoLD-IDS) published in the International Journal of Intelligent Computing and Cybernetics', publication: 'latent-feature-squeezing-2026' },
  { date: '2026-10', tag: 'Publication',
    text: 'Crisis-induced hybrid learning, cognitive offloading and generative AI reliance among Pakistani CS undergraduates published in Education Innovations: Systems and Future Learning (Vol. 1, No. 1)',
    publication: 'crisis-hybrid-learning-2026' },
  { date: '2026-10', tag: 'Membership',
    text: "Five researchers join NeuraSec: Furqan Ahmad (PhD Scholar, Northwestern Polytechnical University, China), Hina Mehboob (NUST, Pakistan), Faria Hossain and Abir Hasan Talha (Northern University Bangladesh), and Dr. Manar Makki Shaalan (University of Babylon, Iraq)",
    members: ['furqan-ahmad', 'hina-mehboob', 'faria-hossain', 'abir-hasan-talha', 'manar-makki-shaalan'] },
  { date: '2026-10', tag: 'Conference',
    text: 'Two papers to be presented at MCETS 2026 in Larnaca, Cyprus (29–30 October): an IoMT intrusion-detection benchmark and the ARTP autonomous red-team planner',
    publications: ['iomt-ids-benchmark-2026', 'artp-2026'] },
  { date: '2026-08', tag: 'Membership',
    text: "Khadija Arain (Graduate Student, NUST SEECS, Pakistan) joins NeuraSec as a researcher",
    members: ['khadija-arain'] },
  { date: '2026-07', tag: 'Membership',
    text: 'Amira Mahcene (University of Constantine 2, Algeria) joins as a researcher, with interests in AI in healthcare and distributed applications',
    members: ['amira-mahcene'] },
  { date: '2026-06', tag: 'Membership',
    text: "Two researchers join NeuraSec: Nida Ali (Lecturer, The University of Lahore, Pakistan) and Javeria Iqbal (FAST National University of Computer and Emerging Sciences, Pakistan)",
    members: ['nida-ali', 'javeria-iqbal'] },
  { date: '2026-05', tag: 'Membership',
    text: 'Dr. Tanja Pavleska (Jozef Stefan Institute, Slovenia) joins as International Advisor',
    members: ['tanja-pavleska'] },
  { date: '2026-03', tag: 'Membership',
    text: "Two international advisors join NeuraSec: Ngô Nguyễn Quỳnh Như (Professor in Finance, Ton Duc Thang University, Vietnam) and Ike Devi Sulistyaningtyas (Lecturer and Head of Public Relations, Universitas Atma Jaya Yogyakarta, Indonesia)",
    members: ['ngo-nguyen-quynh-nhu', 'ike-devi-sulistyaningtyas'] },
  { date: '2026-01', tag: 'Publication',
    text: 'Bot detection paper published in ICCK Transactions on Emerging Topics in AI (Vol. 3, No. 1)',
    publication: 'bot-detection-2026' },
  { date: '2026-01', tag: 'Membership',
    text: "Shahzad Tanveer (Graduate Student, FAST-NUCES Chiniot-Faisalabad Campus, Pakistan) joins NeuraSec as a researcher",
    members: ['shahzad-tanveer'] },
  { date: '2025-10', tag: 'Membership',
    text: 'Dr. Shahrzad Saremi and Dr. Rania Shibl join as International Advisors',
    members: ['shahrzad-saremi', 'rania-shibl'] },
  { date: '2025-09', tag: 'Membership',
    text: "Two researchers join NeuraSec: Ghalib Nadeem (PhD Scholar, Huazhong University of Science and Technology, China) and Muhammad Yousaf (PhD Scholar, Simula Research Laboratory, Norway)",
    members: ['ghalib-nadeem', 'muhammad-yousaf'] },
  { date: '2025-08', tag: 'Membership',
    text: "Four members join NeuraSec: Dr. Imane Guellil (University of Birmingham) as International Advisor, and Abdul Mateen, Samia Mujahid and Raja Muhammad Bilal Arshad (FAST-NUCES Chiniot-Faisalabad Campus, Pakistan) as researchers",
    members: ['imane-guellil', 'abdul-mateen', 'samia-mujahid', 'raja-muhammad-bilal-arshad'] },
  { date: '2025-07', tag: 'Membership',
    text: "Zeshaan Ali (COMSATS University Islamabad, Wah Campus, Pakistan) joins NeuraSec as a researcher",
    members: ['zeshaan-ali'] },
  { date: '2024-09', tag: 'Membership',
    text: "Ten researchers join NeuraSec: Arooj Fatima and Ridda Jameel (University of Wah, Pakistan), Bisma Ali (NUST, Pakistan), Sohaib Ahmed (COMSATS University Islamabad, Wah Campus), Saood Ahmed (University of Management and Technology, Pakistan), Ali Raza Kashif (Huazhong University of Science and Technology, China), Farasat Haider (Chulalongkorn University, Thailand), Nimra Farooq (Khwaja Fareed University, Pakistan), Qasim Ali (National Textile University, Pakistan) and Hassan Khan (Tsinghua University, China)",
    members: ['arooj-fatima', 'ridda-jameel', 'bisma-ali', 'sohaib-ahmed', 'saood-ahmed', 'ali-raza-kashif', 'farasat-haider', 'nimra-farooq', 'qasim-ali', 'hassan-khan'] },
  { date: '2024-08', tag: 'Announcement',
    text: 'NeuraSec Research Group founded by Hassan Ahmed and Abdullah Khan',
    members: ['hassan-ahmed', 'abdullah-khan'] }
];

/* Partner institutions. `logo` is optional (initials are shown if missing);
   put the file in images/partners/. `url` makes the card a link. */
window.NEURASEC_PARTNERS = [
  { name: 'University of the Sunshine Coast', logo: 'images/partners/university-of-the-sunshine-coast.webp', url: 'https://www.usc.edu.au', kind: 'University', country: 'Australia' },
  { name: 'Southern Cross University', logo: 'images/partners/southern-cross-university.webp', url: 'https://www.scu.edu.au', kind: 'University', country: 'Australia' },
  { name: 'Jozef Stefan Institute', logo: 'images/partners/jozef-stefan-institute.webp', url: 'https://www.ijs.si/ijsw/JSI', kind: 'Research Institute', country: 'Slovenia' },
  { name: 'University of Birmingham', logo: 'images/partners/university-of-birmingham.webp', url: 'https://www.birmingham.ac.uk', kind: 'University', country: 'United Kingdom' },
  { name: 'Tsinghua University', logo: 'images/partners/tsinghua-university.webp', url: 'https://www.tsinghua.edu.cn/en/', kind: 'University', country: 'China' },
  { name: 'Huazhong University of Science & Technology', logo: 'images/partners/huazhong-university-of-science-and-technology.webp', url: 'http://english.hust.edu.cn', kind: 'University', country: 'China' },
  { name: 'Simula Research Laboratory', logo: 'images/partners/simula-research-laboratory.webp', url: 'https://www.simula.no', kind: 'Research Lab', country: 'Norway' },
  { name: 'Universitas Atma Jaya Yogyakarta', logo: 'images/partners/universitas-atma-jaya-yogyakarta.webp', url: 'https://www.uajy.ac.id', kind: 'University', country: 'Indonesia' },
  { name: 'Chulalongkorn University', logo: 'images/partners/chulalongkorn-university.webp', url: 'https://www.chula.ac.th/en/', kind: 'University', country: 'Thailand' },
  { name: 'COMSATS University Islamabad, Wah Campus', logo: 'images/partners/comsats-university-islamabad.webp', url: 'https://wah.comsats.edu.pk', kind: 'University', country: 'Pakistan' },
  { name: 'University of Babylon', logo: 'images/partners/university-of-babylon.webp', url: 'https://uobabylon.edu.iq', kind: 'University', country: 'Iraq' },
  { name: 'Northwestern Polytechnical University', logo: 'images/partners/northwestern-polytechnical-university.webp', url: 'https://en.nwpu.edu.cn', kind: 'University', country: 'China' },
  { name: 'Northern University Bangladesh', url: 'https://www.nub.ac.bd', kind: 'University', country: 'Bangladesh' }
];

window.NEURASEC_TOOLS = [
  {
    name: 'AuthentiCite — Verify, Authenticate, Convert',
    tagline: 'Reference resolver · References → BibTeX',
    description: 'Paste citations in any style, or upload a PDF or Word paper. Each one is matched against Crossref, OpenAlex and Semantic Scholar, then shown side by side with its BibTeX so you can confirm it got the right paper.',
    url: 'https://hassanahmed1166.github.io/ref-to-bibtex/',
    authors: ['hassan-ahmed']
  }
];

/* Advice page: curated reading. `cat` groups the cards; order here is the display order. */
window.NEURASEC_ADVICE = [
  { title: 'You and Your Research', author: 'Richard Hamming', cat: 'Research',
    desc: 'A classic talk on why some scientists do important work and how to become one of them.',
    url: 'https://www.cs.virginia.edu/~robins/YouAndYourResearch' },
  { title: 'How to Read a Technical Paper', author: 'Jason Eisner', cat: 'Research',
    desc: 'Practical advice on reading papers efficiently and critically.',
    url: 'https://www.cs.jhu.edu/~jason/advice/how-to-read-a-paper.html' },
  { title: 'How to Write a Great Research Paper', author: 'Simon Peyton Jones', cat: 'Writing & talks',
    desc: 'Seven simple suggestions for writing papers that people want to read.',
    url: 'https://simon.peytonjones.org/great-research-paper/' },
  { title: 'How to Give a Great Research Talk', author: 'Simon Peyton Jones', cat: 'Writing & talks',
    desc: 'How to plan, structure and deliver a research talk that the audience remembers.',
    url: 'https://simon.peytonjones.org/great-research-talk/' },
  { title: 'The Ph.D. Grind', author: 'Philip Guo', cat: 'The Ph.D. journey',
    desc: 'A candid account of the main and side grinds of doctoral study.',
    url: 'https://cacm.acm.org/blogcacm/the-ph-d-grind-main-grinds-and-side-grinds/' },
  { title: 'The Illustrated Guide to a Ph.D.', author: 'Matt Might', cat: 'The Ph.D. journey',
    desc: 'A short illustrated explanation of what a doctorate is and what it adds to human knowledge.',
    url: 'https://matt.might.net/articles/phd-school-in-pictures/' }
];
