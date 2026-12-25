/* ============================================================
   NeuraSec — Publications
   ------------------------------------------------------------
   HOW TO ADD A PAPER
   Copy one block and fill it in. Write the authors exactly as
   printed on the paper — any author whose name matches a member
   in data/members.js is linked to that member's profile
   automatically, and the paper appears on their page.

   Keep each status group NEWEST FIRST (like a CV).

   type:   journal | conference | chapter
   status: published | accepted | review | submitted | progress
           (review = under peer review,
            submitted = submitted, awaiting peer review)
   Journal and conference papers that are published or accepted
   are numbered automatically (J1, J2 … / C1, C2 …), oldest first.
   ============================================================ */

const SSCI_2027 = {
  venue: '2027 IEEE Symposium Series on Computational Intelligence (SSCI 2027)',
  details: 'Gold Coast, Queensland, Australia, 14–17 February 2027'
};
const EDUCON_2027 = {
  venue: '2027 IEEE Global Engineering Education Conference (EDUCON 2027)',
  details: 'IEEE'
};
const MCETS_2026 = {
  venue: 'Mediterranean Conference on Emerging Technologies and Systems (MCETS 2026)',
  details: 'Larnaca, Cyprus, 29–30 October 2026'
};

window.NEURASEC_PUBLICATIONS = [

  /* ───────────── Published ───────────── */
  {
    id: 'artp-2026',
    title: 'ARTP: A Safety-Conscious Autonomous Red-Team Planner for Penetration Testing',
    authors: ['Raja Muhammad Bilal Arshad', 'Zain Ali', 'Ali Raza', 'Hassan Ahmed', 'Amir Moeed', 'Abdul Mateen'],
    year: 2026, type: 'conference', status: 'published',
    venue: MCETS_2026.venue, details: 'Presented · ' + MCETS_2026.details,
    keywords: ['Red Teaming', 'Autonomous Agents', 'Penetration Testing', 'AI Safety']
  },
  {
    id: 'iomt-ids-benchmark-2026',
    title: 'Intrusion Detection for the Internet of Medical Things: A Cost-Aware Comparative Benchmark of Machine Learning Approaches',
    authors: ['Hassan Ahmed', 'Gordana Dermody', 'Abdul Mateen', 'Shahrzad Saremi', 'Rania Shibl'],
    year: 2026, type: 'conference', status: 'published',
    venue: MCETS_2026.venue, details: 'Presented · ' + MCETS_2026.details,
    pdf: 'https://www.researchgate.net/publication/414497681_Intrusion_Detection_for_the_Internet_of_Medical_Things_A_Cost-Aware_Comparative_Benchmark_of_Machine_Learning_Approaches',
    keywords: ['IoMT', 'Intrusion Detection', 'Benchmark', 'Machine Learning']
  },
  {
    id: 'bparc-2026',
    title: 'BPARC: Bilaterally Player-Aware Resource Compensation for Rain-Interrupted Limited-Overs Cricket Matches',
    authors: ['Abdul Mateen', 'Hassan Ahmed', 'Shahrzad Saremi', 'Rania Shibl', 'Mansooreh Mirzaei', 'Anthony Bedford', 'Erica Mealy', 'Mingzhong Wang'],
    year: 2026, type: 'conference', status: 'published',
    venue: 'The 18th Australasian Conference on Mathematics and Computers in Sport',
    details: 'Presented 2026',
    url: 'https://research.usc.edu.au/esploro/outputs/conferencePaper/BPARC-Bilaterally-Player-Aware-Resource-Compensation-for/991278232702621',
    pdf: 'https://www.researchgate.net/publication/414949661_BPARC_BILATERALLY_PLAYER-AWARE_RESOURCE_COMPENSATION_FOR_RAIN-INTERRUPTED_LIMITED-OVERS_CRICKET_MATCHES',
    keywords: ['Sports Analytics', 'Cricket', 'DLS Method', 'Fairness']
  },
  {
    id: 'quantum-deepfake-audio-2026',
    title: 'Quantum Gate Optimization in Hybrid Neural Networks for Deepfake Audio Detection',
    authors: ['Abdullah Khan', 'Wazir Zada Khan', 'Ayesha Siddiqa', 'Qazi Emad Ul Haq'],
    year: 2026, type: 'journal', status: 'published',
    venue: 'Scientific Reports', details: 'Nature Portfolio',
    doi: '10.1038/s41598-026-79425-x',
    keywords: ['Quantum Machine Learning', 'Deepfake Audio', 'Hybrid Neural Networks']
  },
  {
    id: 'dual-stream-tcn-can-ids-2026',
    title: 'A Compact Dual-Stream Multi-Scale Separable Temporal Convolutional Network for Controller Area Network Intrusion Detection',
    authors: ['Abdullah Khan', 'Ayesha Siddiqa', 'Wazir Zada Khan', 'Qazi Emad Ul Haq'],
    year: 2026, type: 'journal', status: 'published',
    venue: 'Future Internet', details: 'Vol. 18, No. 11, Art. 625 · MDPI',
    doi: '10.3390/fi18110625',
    keywords: ['CAN Bus', 'Intrusion Detection', 'Temporal Convolutional Network', 'Automotive Security']
  },
  {
    id: 'latent-feature-squeezing-2026',
    title: 'Latent-Space Feature Squeezing for Adversarially Robust Intrusion Detection on IoT Edge Devices',
    authors: ['Mansooreh Mirzaei', 'Shahrzad Saremi', 'Abdullah Khan', 'Hassan Ahmed', 'Parvin Rastegari', 'Maryam Nooraei Abadeh', 'Rania Shibl', 'Marzieh Varposhti', 'Thanh Thi Nguyen'],
    year: 2026, type: 'journal', status: 'published',
    venue: 'International Journal of Intelligent Computing and Cybernetics',
    details: 'Ahead of print · pp. 1–37 · Emerald Publishing',
    doi: '10.1108/IJICC-06-2026-0590',
    pdf: 'https://www.emerald.com/ijicc/article-pdf/doi/10.1108/IJICC-06-2026-0590/11896647/ijicc-06-2026-0590en.pdf',
    abstract: 'Machine learning-based intrusion detection systems (IDS) for Internet of Things (IoT) environments are vulnerable to adversarial perturbations that can cause malicious traffic to be misclassified as benign. Existing defences, such as adversarial training and feature squeezing, are typically applied independently and are not specifically designed for the heterogeneous combination of continuous and discrete features in IoT network traffic. This study proposes a robust and efficient defence framework for securing IoT IDSs against adversarial attacks. This study proposes CoLD-IDS (Coordinated Latent Defence for Intrusion Detection Systems), a two-phase defence framework that is evaluated on the Edge-IIoTset dataset, which contains more than 2.2 million samples spanning 14 attack categories from a physical IoT testbed. Phase 1 combines an IoT-adapted feature squeezing mechanism that quantizes only continuous features with multi-attack adversarial training using clean, Fast Gradient Sign Method (FGSM) and Projected Gradient Descent (PGD) samples. Phase 2 introduces a latent-space defence pipeline in which a denoising autoencoder compresses the original 52-dimensional feature space into a 32-dimensional representation, where feature squeezing and adversarial training are jointly applied. Robustness is further validated through ablation studies and Backward Pass Differentiable Approximation (BPDA) attacks. The adversarially trained multi-layer perceptron in Phase 1 achieved an accuracy of 99.58% on clean data and 99.49% under a PGD attack. The latent-space framework in Phase 2 achieved 98.90% accuracy on clean data and 98.88% under a PGD attack, corresponding to a degradation of only 0.02 percentage points. Ablation studies revealed that applying feature squeezing without training-time adaptation significantly degrades robustness, reducing PGD accuracy to 78.23% for the undefended baseline and 31.47% for latent squeezing without adversarial adaptation. BPDA evaluation confirmed that the observed robustness is not a consequence of gradient masking. Both proposed systems satisfy the latency and storage constraints of edge-based IoT deployments, achieving inference times below 4 µs per sample on CPU. This study presents CoLD-IDS, a novel two-phase adversarial defence framework that integrates IoT-specific feature squeezing with multi-attack adversarial training and extends this concept to a latent representation learned through a denoising autoencoder. Unlike existing approaches that employ these defences independently, the proposed framework jointly optimises feature transformation and adversarial adaptation, resulting in highly robust and computationally efficient intrusion detection suitable for resource-constrained IoT edge devices.',
    keywords: ['Adversarial Robustness', 'Intrusion Detection', 'IoT', 'Edge AI']
  },
  {
    id: 'crisis-hybrid-learning-2026',
    title: 'Crisis-Induced Hybrid Learning, Cognitive Offloading, and Generative AI Reliance Among Pakistani CS Undergraduates',
    authors: ['Hassan Ahmed', 'Abdullah Khan', 'Arooj Fatima', 'Abdul Mateen', 'Shahrzad Saremi', 'Rania Shibl', 'Sadegh Rajaei', 'Mansooreh Mirzaei'],
    year: 2026, type: 'journal', status: 'published',
    venue: 'Education Innovations: Systems and Future Learning',
    details: 'Vol. 1, No. 1, pp. 568–589 · Emerald Publishing',
    doi: '10.1108/EISFL-06-2026-0098',
    pdf: 'https://www.emerald.com/eisfl/article-pdf/1/1/568/11890957/eisfl-06-2026-0098en.pdf',
    abstract: 'In spring 2026, geopolitical tensions prompted the Pakistani government to mandate full online instruction (10 March–3 April 2026), followed by a hybrid schedule for the rest of the semester. This shift is treated here as an externally imposed crisis context for AI adoption, not as a natural experiment. No pre-crisis baseline or control group was available. The study characterises generative AI (GenAI) adoption patterns and the psychological antecedents of AI dependency among undergraduate computer-science (CS) students during this window. Three hypotheses, grounded in the reviewed literature, structured the analysis. A cross-sectional survey was administered across Pakistani higher education institutions (HEIs) in April–May 2026. Of 360 responses collected, two incomplete records were removed, and a thirteen-criterion data-quality screen was applied, yielding N = 299. Fourteen constructs were operationalised from UTAUT, Cognitive Load Theory (CLT), Self-Determination Theory (SDT), and the AI Anxiety Scale (AIAS). Block-entry OLS regression and bootstrapped mediation (5,000 resamples) tested the hypotheses; ANOVA and Spearman correlations supported descriptive analysis of adoption patterns. Adoption was near-universal (>99%), with 45.2% of respondents reporting ≥ 31% of submitted work directly AI-generated. A three-block OLS regression explained 54.6% of variance in AI dependency. Cognitive offloading was the strongest predictor (β = 0.41, p < 0.001), followed by procrastination (β = 0.23, p < 0.001), extrinsic motivation (β = 0.17, p = 0.002), and intrinsic motivation as a protective factor (β = −0.13, p = 0.013). Bootstrapped mediation confirmed procrastination partially mediates the extrinsic motivation–dependency path (ab = 0.201, 95% BC-CI [0.122, 0.289]). To our knowledge, this is among the first studies to survey GenAI dependency during an active government-mandated crisis disruption in South Asian higher education. Contributions include a multi-theory construct battery adapted for a crisis context, a thirteen-criterion response-quality protocol, and evidence that habituated cognitive offloading and extrinsic motivation are the primary drivers of AI dependency in this context.',
    keywords: ['Hybrid Learning', 'Cognitive Offloading', 'Generative AI', 'CS Education']
  },
  {
    id: 'uav-can-ids-2026',
    title: 'Securing UAV CAN Bus: A Dual-Schema Deep Learning Approach for Volumetric and Integrity Intrusion Detection',
    authors: ['Abdullah Khan', 'Hassan Ahmed', 'Maryam Javaid', 'Hassan Khan'],
    year: 2026, type: 'journal', status: 'published',
    venue: 'ICCK Transactions on Advanced Computing and Systems',
    details: 'Vol. 2, No. 4, pp. 339–357 · Institute of Central Computation and Knowledge',
    doi: '10.62762/TACS.2026.747077',
    url: 'https://www.icck.org/article/abs/tacs.2026.747077',
    pdf: 'https://www.researchgate.net/publication/414490581_Securing_UAV_CAN_Bus_A_Dual-Schema_Deep_Learning_Approach_for_Volumetric_and_Integrity_Intrusion_Detection',
    abstract: 'Unmanned Aerial Vehicles (UAVs) are widely adopted in many fields and rely on the controller area network (CAN) for their internal communication. CAN inherently lacks encryption and authentication and is therefore vulnerable to many intrusion attacks. Rule-based and signature-based Intrusion Detection Systems (IDSs) struggle to capture novel attacks, while machine learning (ML)-based IDSs depend on hand-crafted features. Deep learning (DL)-based IDSs can learn temporal inter-dependencies in CAN traffic, but existing approaches struggle with multi-class classification in high-volume traffic. To address these limitations, this study proposes a schema-specific IDS, which partitions the detection problem into operational subspaces that share an attack mechanism, so that a dedicated model can be optimized for the statistical characteristics of each subspace. Two schemas are defined: one for volumetric intrusions (DoS, Replay) and one for integrity violations (FDI, Evil Twin). Both schemas include a Benign class so that legitimate frames reaching either model are correctly identified. The core of the approach is a Bidirectional Gated Recurrent Unit (Bi-GRU) architecture, complemented by a stochastic feature augmentation strategy that mitigates overfitting and improves robustness. The proposed model achieved weighted accuracies of 97.45% for volumetric attacks and 99.97% for integrity attacks, outperforming a monolithic Bi-GRU baseline (94.20%). These results underscore the potential of schema-specific DL models for safeguarding next-generation UAVs.',
    keywords: ['UAV Security', 'CAN Bus', 'Bi-GRU', 'Intrusion Detection', 'Deep Learning', 'Network Security']
  },
  {
    id: 'selm-ctr-2026',
    title: 'SELM-CTR: A Stacking Ensemble Deep Learning Model with SHAP-Based Analysis for Large-Scale Click-Through Rate Prediction',
    authors: ['Zeeshan Ali', 'Hassan Ahmed', 'Abdullah Khan', 'Shahrzad Saremi', 'Rania Shibl', 'Mansooreh Mirzaei', 'Parvin Rastegari', 'Mingzhong Wang'],
    year: 2026, type: 'journal', status: 'published',
    venue: 'International Journal of Intelligent Computing and Cybernetics',
    details: 'Emerald Publishing',
    metrics: 'JCR Q2 · IF 3.1',
    doi: '10.1108/IJICC-04-2026-0403',
    keywords: ['CTR Prediction', 'Stacking Ensemble', 'SHAP', 'XAI', 'Deep Learning']
  },
  {
    id: 'coi-peer-learning-2026',
    title: 'An Extended Community of Inquiry Framework for Monitoring and Predicting Online Peer Learning Participation',
    authors: ['Mohsen Dokhanchi', 'Shahrzad Saremi', 'Rania Shibl', 'Maryam Heidari', 'Hassan Ahmed', 'Dahlia Mansoor', 'Yassine Himeur', 'Mohammad Al-Zaffin', 'Shadi Atalla', 'Wathiq Mansoor'],
    year: 2026, type: 'journal', status: 'published',
    venue: 'Journal of Applied Research in Higher Education',
    details: 'Vol. 18, No. 8, pp. 113–141',
    metrics: 'JCR Q2 · IF 1.8',
    doi: '10.1108/JARHE-04-2026-0666',
    keywords: ['Community of Inquiry', 'Online Learning', 'Peer Learning', 'Higher Education']
  },
  {
    id: 'bot-detection-2026',
    title: 'Enhancing Social Media Bot Detection with Cross-Feature Gating and Residual Learning',
    authors: ['Abdullah Khan', 'Arooj Fatima', 'Ridda Jamil', 'Hassan Ahmed', 'Aini Saba'],
    year: 2026, type: 'journal', status: 'published',
    venue: 'ICCK Transactions on Emerging Topics in Artificial Intelligence',
    details: 'Vol. 3, No. 1, pp. 20–32 · Institute of Central Computation and Knowledge',
    doi: '10.62762/TETAI.2025.791029',
    url: 'https://www.icck.org/article/abs/TETAI.2025.791029',
    keywords: ['Bot Detection', 'Social Media', 'Deep Learning', 'Feature Gating']
  },
  {
    id: 'av-attack-ensemble-2025',
    title: 'An Ensemble Deep Learning Framework for Autonomous Vehicle Attack Detection',
    authors: ['Hassan Jari', 'Hassan Ahmed', 'Hareem Kibriya', 'Wazir Zada Khan', 'Ali Tahir'],
    year: 2025, type: 'conference', status: 'published',
    venue: 'Proceedings of ICETECC 2025',
    details: 'Jamshoro, Pakistan, 23–25 April 2025 · IEEE',
    doi: '10.1109/ICETECC65365.2025.11070228',
    url: 'https://ieeexplore.ieee.org/document/11070228',
    pdf: 'https://www.researchgate.net/publication/393688332_An_Ensemble_Deep_Learning_Framework_for_Autonomous_Vehicle_Attack_Detection',
    keywords: ['Autonomous Vehicles', 'Attack Detection', 'Ensemble Learning', 'CAN Bus']
  },

  /* ───────────── Accepted / In Press ───────────── */
  {
    id: 'genai-trust-hci-2027',
    title: 'From Personal Confidence to Public Concern: The Uneven Landscape of Generative AI Trust',
    authors: ['Tanja Pavleska', 'Shahrzad Saremi', 'Rania Shibl', 'Hassan Ahmed', 'Martin Mihajlov'],
    year: 2026, type: 'conference', status: 'accepted',
    venue: 'AI-HCI: 8th International Conference on Artificial Intelligence in HCI (HCI International 2027, HCII 2027)', details: 'Estrel Hotel and Congress Center, Berlin, Germany, 25–30 July 2027 · To be published in the conference proceedings by Springer Nature',
    keywords: ['Generative AI', 'Trust', 'Human-Computer Interaction']
  },
  {
    id: 'urdu-transliteration-2026',
    title: 'Urdu to Roman Urdu Transliteration Using Bi-Directional LSTM and Attention Mechanisms',
    authors: ['Hassan Ahmed', 'Abdullah Khan', 'Hassan Khan'],
    year: 2026, type: 'journal', status: 'published',
    venue: 'ICCK Transactions on Advanced Computing and Systems',
    details: 'Vol. 2, No. 4, pp. 300–312 · Institute of Central Computation and Knowledge',
    doi: '10.62762/TACS.2026.258241',
    url: 'https://www.icck.org/article/abs/tacs.2026.258241',
    abstract: 'Roman Urdu is the most common way to write Urdu on the internet today. However, it has no fixed spelling rules, which makes it very difficult for transliteration. This study focuses on the problem of automatically converting standard Urdu script into Roman Urdu. We specifically look at Urdu poetry, which uses complex and artistic language. We used a deep learning method called the "Sequence-to-Sequence" (Seq2Seq) model and employed an attention mechanism, which helps the model to focus on specific letters while transliterating. We evaluated three configurations of our model. The best version achieved a BLEU score of 0.6943 and a character error rate (CER) of 0.0997, corresponding to approximately 10% character-level error. The results show that our model works very well for this task. It successfully learned how to map Urdu sounds to Latin letters without needing complex manual rules.',
    keywords: ['Natural Language Processing', 'Machine Transliteration', 'Urdu to Roman Urdu', 'Sequence-to-Sequence Models', 'Attention Mechanism', 'Bidirectional LSTM', 'Deep Learning']
  },
  {
    id: 'dyslexia-handwriting-2026',
    title: 'Benchmark Saturation in Synthetic Dyslexia Handwriting Detection: A Seven-Detector Dual-Domain Evaluation With Intrinsic and EigenCAM Explainability',
    authors: ['Javeria Iqbal', 'Hassan Ahmed', 'Hanzla Iqbal', 'Shahrzad Saremi', 'Rania Shibl', 'Alan Wee-Chung Liew', 'Akhlaqur Rahman', 'Mostafa Kamalpour'],
    year: 2026, type: 'conference', status: 'accepted', ...SSCI_2027,
    keywords: ['Dyslexia', 'Handwriting Analysis', 'Object Detection', 'Explainability', 'EigenCAM']
  },
  {
    id: 'iot-malware-leakage-2026',
    title: 'Leakage-Controlled Dynamic Analysis for Cross-Architecture IoT Malware Detection',
    authors: ['Arooj Fatima', 'Hassan Ahmed', 'Shahrzad Saremi', 'Rania Shibl', 'Alan Wee-Chung Liew', 'Akhlaqur Rahman'],
    year: 2026, type: 'conference', status: 'accepted', ...SSCI_2027,
    keywords: ['IoT Malware', 'Dynamic Analysis', 'Data Leakage', 'Cybersecurity']
  },
  {
    id: 'milk10k-skin-lesion-2026',
    title: 'Multimodal Fusion of Paired Clinical and Dermoscopic Images for Long-Tailed Skin Lesion Classification on MILK10k',
    authors: ['Bisma Ali', 'Hassan Ahmed', 'Shahrzad Saremi', 'Rania Shibl', 'Alan Wee-Chung Liew', 'Thanh Thi Nguyen'],
    year: 2026, type: 'conference', status: 'accepted', ...SSCI_2027,
    keywords: ['Skin Lesions', 'Multimodal Fusion', 'Dermoscopy', 'Long-Tailed Learning']
  },
  {
    id: 'chatbot-oos-2026',
    title: 'How Confident Should a Chatbot Be? Computational Intelligence for Honest Out-of-Scope Detection in Intent Recognition',
    authors: ['Muhammad Irfan Aslam', 'Hassan Ahmed', 'Shahrzad Saremi', 'Rania Shibl', 'Akhlaqur Rahman'],
    year: 2026, type: 'conference', status: 'accepted', ...SSCI_2027,
    keywords: ['Chatbots', 'Intent Recognition', 'Out-of-Scope Detection', 'Calibration']
  },
  {
    id: 'wildfire-monitoring-2026',
    title: 'Stress-Testing Computational Intelligence for Australian Wildfire Monitoring: Continental-Scale Clustering, Forecasting, and Sensor Placement',
    authors: ['Bisma Ali', 'Hassan Ahmed', 'Shahrzad Saremi', 'Rania Shibl', 'Amin Beheshti', 'Akhlaqur Rahman'],
    year: 2026, type: 'conference', status: 'accepted', ...SSCI_2027,
    keywords: ['Wildfire', 'Forecasting', 'Clustering', 'Sensor Placement']
  },
  {
    id: 'prescriber-fragmentation-2026',
    title: 'Detecting Prescriber Fragmentation with AI-Informed Trajectory Analysis',
    authors: ['Svetlana Kolos', 'Hassan Ahmed', 'Shahrzad Saremi', 'Rania Shibl', 'Mostafa Kamalpour', 'Amin Beheshti'],
    year: 2026, type: 'conference', status: 'accepted', ...SSCI_2027,
    keywords: ['Healthcare Analytics', 'Trajectory Analysis', 'Prescribing']
  },

  /* ───────────── Under Review ───────────── */
  {
    id: 'edu-ai-agents-governance-2027',
    title: 'Governing Delegation to AI Agents: A Program-Level Framework for Curriculum and Assessment Alignment',
    authors: ['Rania Shibl', 'Shahrzad Saremi', 'Hassan Ahmed', 'Amin Beheshti'],
    year: 2026, type: 'conference', status: 'review', ...EDUCON_2027,
    keywords: ['AI Agents', 'Curriculum Design', 'Assessment', 'Engineering Education']
  },
  {
    id: 'edu-ai-competence-accreditation-2027',
    title: 'Accrediting AI Competence: A Comparative Analysis of Ten Engineering and Computing Accreditation Frameworks',
    authors: ['Rania Shibl', 'Shahrzad Saremi', 'Hassan Ahmed', 'Alan Wee-Chung Liew'],
    year: 2026, type: 'conference', status: 'review', ...EDUCON_2027,
    keywords: ['AI Competence', 'Accreditation', 'Engineering Education']
  },
  {
    id: 'classroom-handwriting-screening-2027',
    title: 'Beyond Benchmarks: Stress-Testing Lightweight Detectors for Classroom Handwriting Screening',
    authors: ['Javeria Iqbal', 'Hassan Ahmed', 'Hanzla Iqbal'],
    year: 2026, type: 'conference', status: 'review', ...EDUCON_2027,
    keywords: ['Handwriting Screening', 'Lightweight Detectors', 'Education']
  },
  {
    id: 'gazesimedu-2027',
    title: 'GazeSimEdu: Personalized Generative Student Agents for Visual Attention Simulation and Instructional Review',
    authors: ['Furqan Ahmad', 'Kehkashan Kiran', 'Hassan Ahmed', 'Shahrzad Saremi', 'Rania Shibl', 'Akhlaqur Rahman'],
    year: 2026, type: 'conference', status: 'review', ...EDUCON_2027,
    keywords: ['Gaze Simulation', 'Generative Agents', 'Instructional Review']
  },
  {
    id: 'genai-outsourcing-learning-2026',
    title: 'Outsourcing or Learning? Behavioral Pathways of Generative AI Use and Their Associations with Self-Efficacy, Critical Evaluation, and Motivation Among Computer Science Undergraduates',
    authors: ['Hassan Ahmed', 'Sadegh Rajaei', 'Shahrzad Saremi', 'Rania Shibl', 'Mingzhong Wang', 'Thanh Thi Nguyen'],
    year: 2026, type: 'journal', status: 'review',
    venue: 'ACM Transactions on Computing Education', details: 'ACM',
    keywords: ['Generative AI', 'Self-Efficacy', 'Critical Thinking', 'CS Education']
  },
  {
    id: 'iot-lightweight-anomaly-2026',
    title: 'Lightweight Deep Anomaly Detectors for Heterogeneous, Resource-Constrained IoT Devices',
    authors: ['Hassan Ahmed', 'Furqan Ahmad', 'Kehkashan Kiran', 'Shahrzad Saremi', 'Mingzhong Wang', 'Rania Shibl'],
    year: 2026, type: 'journal', status: 'review',
    venue: 'ACM Transactions on Embedded Computing Systems', details: 'ACM',
    keywords: ['Anomaly Detection', 'IoT', 'Edge AI', 'Lightweight Models']
  },
  {
    id: 'stress-state-multimodal-2026',
    title: 'Subject-Independent Stress-State Classification from EEG, fNIRS, and Wrist-Worn Signals: Masked Attention Fusion Tested Against a Protocol-Time Control',
    authors: ['Abdul Mateen', 'Muhammad Fayyaz', 'Hassan Ahmed', 'Ali Haider', 'Shahrzad Saremi'],
    year: 2026, type: 'journal', status: 'review',
    venue: 'Biomedical Signal Processing and Control', details: 'Elsevier',
    keywords: ['Stress Detection', 'EEG', 'fNIRS', 'Multimodal Fusion']
  },
  {
    id: 'pqc-governance-2026',
    title: 'Mandatory Migration as Governance Opportunity: Leveraging the Post-Quantum Cryptography Transition to Embed Research Data Management Controls',
    authors: ['Peter Embleton', 'Rania Shibl', 'Shahrzad Saremi', 'Hassan Ahmed'],
    year: 2026, type: 'journal', status: 'review',
    venue: 'Data & Policy', details: 'Cambridge University Press',
    keywords: ['Post-Quantum Cryptography', 'Data Governance', 'Research Data Management']
  },
  {
    id: 'hydration-agent-2026',
    title: 'A Context-Aware Multimodal Intelligent Agent for Personalized Hydration Monitoring and Adaptive Alert Management',
    authors: ['Ikenna Ukabuiro', 'Sunil Raj', 'Khandaker Sohada', 'Akhlaqur Rahman', 'Hassan Ahmed', 'Shahrzad Saremi', 'Rania Shibl'],
    year: 2026, type: 'journal', status: 'review',
    venue: 'Data Technologies and Applications', details: 'Emerald Publishing',
    keywords: ['Hydration Monitoring', 'Intelligent Agents', 'Multimodal AI']
  },
  {
    id: 'smart-home-ageing-2026',
    title: 'Development and Single-Home Field Evaluation of a Local-First Smart Home Monitoring Architecture for Ageing in Place: Proof-of-Concept Study',
    authors: ['Mingzhong Wang', 'Rania Shibl', 'Shahrzad Saremi', 'Hassan Ahmed', 'Maryam Ghahramani', 'Raul Fernandez Rojas', 'Calvin Joseph', 'Kerry North', 'Judy Watson', 'Erica Mealy', 'Gordana Dermody'],
    year: 2026, type: 'journal', status: 'review',
    venue: 'JMIR Formative Research', details: 'JMIR Publications',
    keywords: ['Smart Home', 'Ageing in Place', 'Health Monitoring']
  },
  {
    id: 'quantum-unet-glioma-2026',
    title: 'Stem-Level Quantum Context Injection in a Full-Width U-Net for Lower-Grade Glioma Segmentation',
    authors: ['Abdullah Khan', 'Hassan Ahmed', 'Bisma Ali', 'Shahrzad Saremi', 'Gordana Dermody', 'Thanh Thi Nguyen'],
    year: 2026, type: 'journal', status: 'review',
    venue: 'ACM Transactions on Quantum Computing', details: 'ACM',
    keywords: ['Quantum Machine Learning', 'U-Net', 'Glioma Segmentation']
  },
  {
    id: 'quantum-glioma-dice-2026',
    title: 'Same Weights, Different Dice: Post-Processing and Evaluation Effects in a Hybrid Quantum Glioma Segmenter',
    authors: ['Abdullah Khan', 'Hassan Ahmed', 'Bisma Ali', 'Shahrzad Saremi', 'Mingzhong Wang', 'Thanh Thi Nguyen'],
    year: 2026, type: 'journal', status: 'review',
    venue: 'ACM Transactions on Computing for Healthcare', details: 'ACM',
    keywords: ['Quantum Machine Learning', 'Glioma Segmentation', 'Medical Imaging']
  },
  {
    id: 'sports-injury-bibliometric-2026',
    title: 'Mapping Artificial Intelligence and Machine Learning Research in Sports Injury Prediction: A Bibliometric Analysis with Growth Modelling, Thematic Evolution and a Research Agenda',
    authors: ['Sepehr Amooeinejad', 'Mohamadali Rezaeimanesh', 'Hassan Ahmed', 'Mostafa Kamalpour', 'Shahrzad Saremi', 'Rania Shibl'],
    year: 2026, type: 'journal', status: 'review',
    venue: 'European Journal of Education', details: 'Wiley',
    keywords: ['Sports Injury', 'Bibliometrics', 'Machine Learning']
  },
  {
    id: 'genai-is-users-2026',
    title: 'Evaluating the Impact of Generative AI on Users in Information Systems',
    authors: ['Jie Zhu', 'Shahrzad Saremi', 'Rania Shibl', 'Hassan Ahmed', 'Abdul Mateen', 'Mansooreh Mirzaei'],
    year: 2026, type: 'journal', status: 'review',
    venue: 'Transactions on Intelligent Systems and Technology', details: 'ACM',
    keywords: ['Generative AI', 'Information Systems', 'User Impact']
  },
  {
    id: 'phishattn-2026',
    title: 'Evaluating Cross-Dataset Generalization in Phishing URL Detection with a Character-Level and Lexical Deep Learning Model',
    authors: ['Hassan Ahmed', 'Arooj Fatima', 'Abdullah Khan', 'Shahrzad Saremi', 'Rania Shibl', 'Mansooreh Mirzaei'],
    year: 2026, type: 'journal', status: 'review',
    venue: 'International Journal of Machine Learning and Cybernetics', details: 'Springer Nature',
    keywords: ['Phishing Detection', 'CNN', 'BiLSTM', 'Attention', 'Cybersecurity']
  },
  {
    id: 'jbdm-2026',
    title: 'From Analysis to Defense: Benchmarking LLM Jailbreak Vulnerability and Introducing the JBDM Ensemble Detector',
    authors: ['Abdullah Khan', 'Hassan Ahmed', 'Hassan Khan', 'Jawaid Iqbal', 'Mujeeb Ur Rehman'],
    year: 2026, type: 'journal', status: 'review',
    venue: 'IET Information Security', details: 'Wiley',
    abstract: 'We benchmark five LLMs against jailbreak prompts and propose JBDM — a three-stage ensemble detector combining a fine-tuned DeBERTa-v3 Transformer with lexical features, XGBoost, and an MLP over hybrid embeddings. JBDM achieves an out-of-fold AUC-ROC of 99.99% and overall accuracy of 99.85%. Deployed as a guard layer, it achieves 100% jailbreak detection on Gemini and ≥90% on Claude and ChatGPT.',
    keywords: ['LLM Safety', 'Jailbreak Detection', 'DeBERTa', 'Ensemble']
  },
  {
    id: 'wse-resnet59-2026',
    title: 'WSE-ResNet59: Adaptive Channel Recalibration via Nested Squeeze-and-Excitation Blocks for Multiclass Lung Disease Detection in Chest Radiography',
    authors: ['Yasir Saleem', 'Ghalib Nadeem', 'Hassan Ahmed'],
    year: 2026, type: 'journal', status: 'review',
    venue: 'Physical and Engineering Sciences in Medicine', details: 'Springer',
    keywords: ['Medical Imaging', 'Chest X-ray', 'Squeeze-and-Excitation', 'Lung Disease']
  },
  {
    id: 'bidsleep-2026',
    title: 'Beyond Single-Night Wearable Sleep Staging: Modality, Unlabelled Longitudinal History, and Annotation Quality in BIDSleep',
    authors: ['Shiva Jahanaray', 'Hassan Ahmed', 'Shahrzad Saremi', 'Rania Shibl', 'Gordana Dermody'],
    year: 2026, type: 'journal', status: 'review',
    venue: 'Medical & Biological Engineering & Computing', details: 'Springer',
    keywords: ['Sleep Staging', 'Wearables', 'Digital Health']
  },

  /* ───────────── Submitted (awaiting peer review) ───────────── */
  {
    id: 'alzheimers-nlp-llm-review-2026',
    title: 'A Systematic Review of Natural Language Processing and Large Language Models for Detecting Alzheimer\'s Disease',
    authors: ['Hassan Ahmed', 'Ghalib Nadeem', 'Imane Guellil'],
    year: 2026, type: 'journal', status: 'submitted',
    venue: 'npj Digital Public Health', details: 'Nature',
    keywords: ['Alzheimer\'s Disease', 'NLP', 'Large Language Models', 'Systematic Review']
  },
  {
    id: 'llm-unlearning-privacy-2026',
    title: 'When Forgetting Leaks: Revealing Privacy Risks in LLM Unlearning',
    authors: ['Meerab Fatima', 'Shahrzad Saremi', 'Hassan Ahmed', 'Rania Shibl', 'Thanh Thi Nguyen'],
    year: 2026, type: 'journal', status: 'submitted',
    venue: 'Neural Computing and Applications', details: 'Springer',
    keywords: ['LLM Unlearning', 'Privacy', 'Large Language Models']
  },
  {
    id: 'pon-dba-survey-2026',
    title: 'Learning-Based Dynamic Bandwidth Allocation in Passive Optical Networks: A Survey of Evidence and Decision Cost',
    authors: ['Abdul Mateen', 'Hassan Ahmed', 'A. Rafiq', 'Shahrzad Saremi'],
    year: 2026, type: 'journal', status: 'submitted',
    venue: 'Optical Switching and Networking', details: 'Elsevier',
    keywords: ['Passive Optical Networks', 'Bandwidth Allocation', 'Machine Learning', 'Survey']
  },
  {
    id: 'kamalpour-claim-oriented-bibliometrics-2026',
    title: 'Beyond the Map: A Claim-Oriented Framework for Valid, Robust, and Reproducible Bibliometric Research',
    authors: ['Mostafa Kamalpour', 'Hassan Ahmed', 'Shahrzad Saremi', 'Thanh Thi Nguyen', 'Akhlaqur Rahman', 'Rania Shibl'],
    year: 2026, type: 'journal', status: 'submitted',
    venue: 'Computing Surveys', details: 'ACM',
    keywords: ['Bibliometrics', 'Reproducibility', 'Research Methods']
  },
  {
    id: 'knee-mri-reports-2026',
    title: 'How Far Can Radiology Reports Supervise Knee MRI AI? Coverage, Accuracy, and Reference-Standard Effects in a 12-Finding Multi-Plane Model',
    authors: ['Malahat Mardani', 'Mounes Mardani', 'Hassan Ahmed', 'Shahrzad Saremi', 'Gordana Dermody', 'Rania Shibl'],
    year: 2026, type: 'journal', status: 'submitted',
    venue: 'Journal of Imaging Informatics in Medicine', details: 'Springer',
    keywords: ['Knee MRI', 'Radiology Reports', 'Weak Supervision', 'Medical Imaging']
  },
  {
    id: 'agri-price-forecasting-2026',
    title: 'Explainable Ensemble Machine Learning for Agricultural Producer Price Forecasting: A Framework for Transparent Market Intelligence',
    authors: ['Damilare Ogunjobi', 'Hassan Ahmed', 'Shahrzad Saremi', 'Rania Shibl', 'Akhlaqur Rahman'],
    year: 2026, type: 'journal', status: 'submitted',
    venue: 'The Australian Journal of Agricultural and Resource Economics',
    keywords: ['Price Forecasting', 'Ensemble Learning', 'XAI', 'Agriculture']
  },
  {
    id: 'ai-business-analytics-2026',
    title: 'The Evolution of AI-Driven Business Analytics: A Scientometric Review of Global Research Trends, Knowledge Structures, and Future Directions',
    authors: ['Mansooreh Mirzaei', 'Mostafa Kamalpour', 'Maryam Nooraei Abadeh', 'Shahrzad Saremi', 'Rania Shibl', 'Hassan Ahmed', 'Erica Mealy', 'Tianwa Chen'],
    year: 2026, type: 'journal', status: 'submitted',
    venue: 'Journal of Knowledge Management', details: 'Emerald Publishing',
    keywords: ['Business Analytics', 'Scientometrics', 'AI']
  },
  {
    id: 'iot-flood-monitoring-2026',
    title: 'Enhanced Internet-of-Things (IoT) Framework for Real-Time Flood Disaster Monitoring and Predictive Analytics Using Multimodal AI',
    authors: ['Ikenna Ukabuiro', 'Henry Odikwa Ndubuisi', 'Chisom Onwubiko Davidson', 'Akhlaqur Rahman', 'MD Sanjid Islam Khan', 'Hassan Ahmed', 'Shahrzad Saremi', 'Rania Shibl'],
    year: 2026, type: 'journal', status: 'submitted',
    venue: 'Journal of Flood Risk Management', details: 'Wiley',
    keywords: ['IoT', 'Flood Monitoring', 'Predictive Analytics', 'Multimodal AI']
  }
];
