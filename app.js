// Cathy Vu portfolio, shared script for every page
(function () {
  'use strict';

  // Icon paths (Lucide style, 24 by 24)
  var ICON = {
    heart: 'M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z',
    doc: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M9 15l2 2 4-4',
    brain: 'M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4 M17.599 6.5a3 3 0 0 0 .399-1.375 M6.003 5.125A3 3 0 0 0 6.401 6.5 M3.477 10.896a4 4 0 0 1 .585-.396 M19.938 10.5a4 4 0 0 1 .585.396 M6 18a4 4 0 0 1-1.967-.516 M19.967 17.484A4 4 0 0 1 18 18',
    pill: 'm10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z m8.5 8.5 7 7',
    chat: 'M7.9 20A9 9 0 1 0 4 16.1L2 22Z M8 12h8',
    pulse: 'M22 12h-4l-3 9L9 3l-3 9H2',
    cap: 'M22 10 12 5 2 10l10 5 10-5Z M6 12v5c3 3 9 3 12 0v-5',
    eye: 'M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
    book: 'M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20',
    warn: 'M12 9v4 M12 17h.01 M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z',
    spark: 'M12 2v4 M12 18v4 M4.9 4.9l2.8 2.8 M16.3 16.3l2.8 2.8 M2 12h4 M18 12h4 M4.9 19.1l2.8-2.8 M16.3 7.7l2.8-2.8',
    user: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2 M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8',
    star: 'm12 2 3 7h7l-5.5 4.5 2 7.5-6.5-4.5-6.5 4.5 2-7.5L2 9h7z'
  };
  function svg(name, cls) {
    return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + ICON[name] + '"/></svg>';
  }
  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  // Projects, in display order
  var PROJECTS = [
    { key: 'qloop', icon: 'heart', page: 'qloop.html', tools: { en: ['Healthcare AI', 'Clinical workflows', 'Quebec privacy law'], fr: ['IA en santé', 'Flux de travail cliniques', 'Loi québécoise sur la vie privée'] },
      en: { name: 'QLoop · ED Vitals Station', short: 'QLoop', badge: 'Award winner', role: 'Clinical Lead', when: 'Nov 2026 – Present', desc: 'Self-service vitals station for ED waiting rooms. $200 Innovation Award, now coding the prototype.', long: 'An AI-powered self-service vitals station placed beside the bench in emergency department waiting rooms, helping nurses spot patients whose condition is worsening while they wait. Built for the Scope-AI-Thon on acute deterioration, QLoop won the $200 Innovation Award and advanced to the next stage, where our team is now coding the prototype.', cta: 'Read the case study' },
      fr: { name: 'QLoop · Poste de signes vitaux aux urgences', short: 'QLoop', badge: 'Projet primé', role: 'Responsable clinique', when: 'nov. 2026 – aujourd’hui', desc: 'Poste libre-service de signes vitaux pour les salles d’attente des urgences. Prix de l’innovation de 200 $, prototype en cours de développement.', long: 'Un poste libre-service de prise de signes vitaux alimenté par l’IA, installé près des bancs des salles d’attente des urgences, qui aide le personnel infirmier à repérer les patients dont l’état se détériore pendant l’attente. Conçu pour le Scope-AI-Thon sur la détérioration aiguë, QLoop a remporté le prix de l’innovation de 200 $ et est passé à l’étape suivante, où notre équipe code maintenant le prototype.', cta: 'Lire l’étude de cas' } },
    { key: 'kyc', icon: 'doc', tools: { en: ['Power BI', 'LLMs', 'OCR', 'Client work'], fr: ['Power BI', 'LLM', 'OCR', 'Travail client'] },
      en: { name: 'Maples KYC Capstone', short: 'Maples KYC Capstone', badge: 'Capstone', role: 'Co-Lead & UI Designer', when: 'Sept 2026 – Present', desc: 'AI pipeline for KYC documents with a Power BI dashboard.', long: 'Capstone with Maples Group building an OCR, LLM and agentic pipeline that extracts KYC documents for compliance teams. I co-lead the team, design the Power BI review dashboard and lead client presentations and usability testing.' },
      fr: { name: 'Projet de synthèse KYC avec Maples', short: 'Projet de synthèse KYC', badge: 'Projet de synthèse', role: 'Co-responsable et designer UI', when: 'sept. 2026 – aujourd’hui', desc: 'Pipeline d’IA pour les documents KYC avec un tableau de bord Power BI.', long: 'Projet de synthèse avec Maples Group, qui consiste à bâtir un pipeline d’OCR, de LLM et d’agents pour extraire les documents KYC destinés aux équipes de conformité. Je codirige l’équipe, je conçois le tableau de bord de révision Power BI et je mène les présentations au client et les tests d’utilisabilité.' } },
    { key: 'spark', icon: 'brain', page: 'sparkcheck.html', link: 'https://github.com/mariabssadh1-droid/student-burnout-analysis', tools: { en: ['Python', 'scikit-learn', 'Data pipelines', 'MLOps'], fr: ['Python', 'scikit-learn', 'Pipelines de données', 'MLOps'] },
      en: { name: 'Spark Check', short: 'Spark Check', badge: 'Mental health', role: 'Data Engineer', when: 'Sept 2026 – Present', desc: 'Week-one surveys that flag students likely to struggle with depression by the end of term. Caught 97% of at-risk students, compared with 67% for today’s screening rule.', long: 'A week-one screener built on the Dartmouth StudentLife surveys that flags students likely to struggle with depressive symptoms by the end of term and ranks who to contact first. It caught 97% of at-risk students, compared with 67% for today’s screening rule. I built the data pipeline, and a seven-person MLOps team is now turning it into an app.', cta: 'Read the case study' },
      fr: { name: 'Spark Check', short: 'Spark Check', badge: 'Santé mentale', role: 'Ingénieure de données', when: 'sept. 2026 – aujourd’hui', desc: 'Des sondages de première semaine qui repèrent les étudiants susceptibles de vivre des symptômes dépressifs en fin de session. 97 % des étudiants à risque repérés, contre 67 % pour la règle de dépistage actuelle.', long: 'Un outil de dépistage de première semaine fondé sur les sondages StudentLife de Dartmouth, qui repère les étudiants susceptibles de vivre des symptômes dépressifs en fin de session et indique qui contacter en premier. Il a repéré 97 % des étudiants à risque, contre 67 % pour la règle de dépistage actuelle. J’ai construit le pipeline de données, et une équipe MLOps de sept personnes le transforme maintenant en application.', cta: 'Lire l’étude de cas' } },
    { key: 'medlens', icon: 'pill', page: 'medlens.html', tools: { en: ['Deep learning', 'Computer vision', 'Patient access'], fr: ['Apprentissage profond', 'Vision par ordinateur', 'Accès des patients'] },
      en: { name: 'MedLens', short: 'MedLens', badge: 'Newest', role: 'Individual Project', when: 'Nov 2026 – Present', cta: 'Read the case study', desc: 'Identifies medications from a phone photo.', long: 'An at-home medication assistant. Patients take a photo of a pill, and an image recognition model identifies it and explains it in clear, accessible language.' },
      fr: { name: 'MedLens', short: 'MedLens', badge: 'Le plus récent', role: 'Projet individuel', when: 'nov. 2026 – aujourd’hui', cta: 'Lire l’étude de cas', desc: 'Identifie les médicaments à partir d’une photo prise avec un téléphone.', long: 'Un assistant de médication à domicile. Le patient photographie un comprimé, puis un modèle de reconnaissance d’images l’identifie et l’explique dans un langage clair et accessible.' } },
    { key: 'nobully', icon: 'chat', page: 'nobully.html', tools: { en: ['NLP', 'Python', 'Random forest', 'DistilBERT'], fr: ['TALN', 'Python', 'Forêt aléatoire', 'DistilBERT'] },
      en: { name: 'NoBully · Cyberbullying Detection', short: 'NoBully', badge: 'NLP', role: 'Data Analyst', when: 'Nov 2026', desc: 'NLP model that flags cyberbullying and ranks it by risk. Caught 94.5% of bullying, compared with 26% for keyword filters.', long: 'A text analytics tool that flags cyberbullying in online messages, gives each one a low, medium or high risk level so moderators see the worst first, and names the group being targeted. It caught 94.5% of bullying compared with 26% for keyword filters. As the data analyst, I built the model that classifies who is targeted, compared text representations and led the error analysis.', cta: 'Read the case study' },
      fr: { name: 'NoBully · Détection de la cyberintimidation', short: 'NoBully', badge: 'TALN', role: 'Analyste de données', when: 'nov. 2026', desc: 'Modèle de TALN qui détecte la cyberintimidation et la classe par niveau de risque. Il repère 94,5 % des cas, contre 26 % pour les filtres de mots-clés.', long: 'Un outil d’analyse de texte qui détecte la cyberintimidation dans les messages en ligne, attribue à chacun un niveau de risque faible, moyen ou élevé pour que les modérateurs voient d’abord les pires cas, et indique le groupe ciblé. Il repère 94,5 % des cas, contre 26 % pour les filtres de mots-clés. En tant qu’analyste de données, j’ai construit le modèle qui identifie le groupe ciblé, comparé différentes représentations du texte et dirigé l’analyse des erreurs.', cta: 'Lire l’étude de cas' } },
    { key: 'stream', icon: 'pulse', tools: { en: ['Kafka', 'Spark', 'Databricks'], fr: ['Kafka', 'Spark', 'Databricks'] },
      en: { name: 'Healthcare Access Streaming', short: 'Access Streaming', badge: 'Data engineering', role: 'Individual Project', when: 'Nov 2026', desc: 'Simulated healthcare-access events streamed from Kafka into Spark on Databricks.', long: 'Simulated walk-in clinic availability events streamed through Kafka on Confluent Cloud with a custom Avro schema, then processed in Spark on Databricks for batch and streaming analysis.' },
      fr: { name: 'Flux de données sur l’accès aux soins', short: 'Flux d’accès aux soins', badge: 'Ingénierie des données', role: 'Projet individuel', when: 'nov. 2026', desc: 'Événements simulés d’accès aux soins transmis de Kafka vers Spark sur Databricks.', long: 'Des événements simulés sur la disponibilité des cliniques sans rendez-vous, transmis en continu par Kafka sur Confluent Cloud avec un schéma Avro personnalisé, puis traités dans Spark sur Databricks pour une analyse par lots et en continu.' } }
  ];
  var FEATURED = ['qloop', 'kyc', 'medlens', 'spark', 'nobully', 'stream'];

  var STEPS = [
    { icon: 'cap', now: true, when: { en: 'Now', fr: 'Aujourd’hui' }, en: ['McGill University · MMA', 'Master of Management in Analytics'], fr: ['Université McGill · MMA', 'Maîtrise en gestion de l’analytique'] },
    { icon: 'heart', when: '2023 – 2026', en: ['CHEO, Gender Diversity Clinic', 'Patient Service Clerk'], fr: ['CHEO, Clinique de diversité de genre', 'Commis aux services aux patients'] },
    { icon: 'pulse', when: '2023 – 2024', en: ['CHEO, Emergency Department', 'Research Assistant'], fr: ['CHEO, Service des urgences', 'Assistante de recherche'] },
    { icon: 'eye', when: '2022 – 2023', en: ['CNIB, Undergraduate Capstone Project', 'Investigating Allied Healthcare Use Among Canadians with Sensory Disabilities'], fr: ['INCA, Projet de fin d’études', 'Utilisation des soins paramédicaux chez les Canadiens ayant une déficience sensorielle'] },
    { icon: 'book', when: '2019 – 2023', en: ['Carleton University · BHSc', 'Bachelor of Health Sciences'], fr: ['Université Carleton · BHSc', 'Baccalauréat en sciences de la santé'] }
  ];
  var TOOLS = ['Python', 'SQL', 'R', 'Power BI', 'Databricks', 'Spark', 'Azure', 'Git'];
  var INTERESTS = {
    en: ['Healthcare accessibility', 'Public health & health equity', 'Wait times & patient flow', 'Gender-affirming care', 'Student mental health', 'AI tools for patients'],
    fr: ['Accessibilité des soins', 'Santé publique et équité en santé', 'Temps d’attente et flux des patients', 'Soins d’affirmation de genre', 'Santé mentale étudiante', 'Outils d’IA pour les patients']
  };

  // Words that appear in the page itself, keyed by data-i18n
  var TXT = {
    en: {
      about: 'About Me', projects: 'Projects', sub: 'Healthcare Analytics · McGill MMA · Montreal', open: 'Open to Summer 2027 internships',
      hi: 'Hi, I’m Cathy.', bio: 'I’m completing my Master of Management in Analytics at McGill, building the skills to make healthcare more accessible through data. My path started in Health Sciences at Carleton University with my undergrad capstone project with CNIB on healthcare accessibility, then led to CHEO’s Emergency Department and Gender Diversity Clinic, where I saw how data reveals barriers in care.',
      follow: 'Follow along my journey through analytics, AI, and health!', toolkit: 'Toolkit', interests: 'Research & project interests',
      exp: 'Experience and Education', hl: 'Highlighted projects', seeAll: 'See all', openTile: 'Open →', connect: 'Let’s connect',
      connectSub: 'Open to coffee chats, collaborations, and Summer 2027 internships.', email: 'Email', a11y: 'Accessibility', reset: 'Reset',
      dark: 'Dark mode', bw: 'Black and white', size: 'Text size', smaller: 'Smaller text', bigger: 'Bigger text', font: 'Font', lang: 'Language', easy: 'Easy read', easyOff: 'Turn off easy read', onPage: 'On this page', aboutMe: 'About me', skillsH: 'Skills and interests', contactH: 'Contact', toolsL: 'Tools', interestsL: 'Interests', openLine: 'I am open to Summer 2027 internships.', otherLang: 'Français', newTab: 'opens in a new tab', skip: 'Skip to main content', placeL: 'Where', viewLink: 'Read the case study', repoLink: 'View the code repository',
      themeBtn: 'Switch light or dark mode', prev: 'Previous projects', next: 'Next projects', close: 'Close', enlarge: 'Enlarge the demo', slide: 'Go to slide',
      back: '← Back to projects', allProjects: '← All projects', readMore: 'Read more', flipHint: 'Tap to flip', shuffle: 'Shuffle', deckHint: 'Click a card to pull it up, then click it again to flip it over.', more: 'More projects', skills: 'Skills used', role: 'Role', event: 'Event', timeline: 'Timeline', statusK: 'Status',
      s_tag: 'Using data to spot depressive symptoms before the spark fades.', s_b1: '97% of at-risk students caught', s_b2: 'INSY 674 · Group 1', s_event: 'INSY 674, McGill', s_repo: 'View repository',
      s_s1: 'The problem', s_t1: '37% of US college students report moderate or severe depression, but support usually starts only once a student asks for help.',
      s_s2: 'Our solution', s_t2: 'A week-one screener built from five standard surveys. One model flags who is likely to be at risk by the end of term, and a second predicts how severe it will be.',
      s_s3: 'My role', s_t3: 'As data engineer, I built the pipeline that joined the five surveys into one row per student and kept the test set free of leaks.',
      s_s4: 'Results', s_t4: 'Caught 97% of at-risk students compared with 67% for today’s screening rule. With 38 students it is a pilot, not yet a validated tool.',
      s_skills: 'Python|scikit-learn|Data pipelines|Cross-validation|Logistic regression|Ridge regression|EDA', s_caption: 'Week-one depression scores strongly predict end-of-term scores, but two at-risk students were missed by today’s rule', s_alt: 'Scatter plot of week-one against end-of-term depression scores for 38 students, with at-risk students highlighted in yellow',
      m_b1: '83.6% right when sure', m_b2: 'MGSC 673 · Individual', m_event: 'MGSC 673 Deep Learning, McGill',
      m_s1: 'The problem', m_t1: 'At home it is easy to mix up pills that look alike, and a wrong pill can be dangerous. Not everyone can read a small label or ask someone nearby.',
      m_s2: 'My solution', m_t2: 'Snap a photo and a ResNet-18 model names the closest matches, shows how sure it is and reads the answer aloud. Below 80% sure, it says to check with a pharmacist instead of guessing.',
      m_s3: 'My role', m_t3: 'I built it end to end, fine-tuning ResNet-18 on the ePillID benchmark and training on blurry, dark and low-quality photos so it works on real phone pictures.',
      m_s4: 'Results', m_t4: 'On 425 photos it never saw, it was right 49.4% of the time on the first guess and 70.8% in its top three. When at least 80% sure, it was right 83.6% of the time.',
      m_skills: 'Deep learning|Computer vision|ResNet-18|Data augmentation', m_alt: 'MedLens demo walkthrough showing a pill photo, its closest matches and how sure the model is',
      n_tag: 'Flags hurtful messages before they spread, so moderators can act first.', n_b1: '94.5% of bullying caught', n_b2: 'INSY 669 · Group 18', n_event: 'INSY 669 Text Analytics, McGill',
      n_s1: 'The problem', n_t1: 'About 1 in 4 Canadian youth were cyberbullied in the past year, and platforms still rely on people to report and read messages by hand.',
      n_s2: 'Our solution', n_t2: 'Two models trained on 44,378 tweets. One flags bullying and ranks it by risk so moderators see the worst first. The other names who is targeted.',
      n_s3: 'My role', n_t3: 'I built the model that names who is targeted and led the error analysis. Adding DistilBERT fixed 55% of the earlier model’s mistakes.',
      n_s4: 'Results', n_t4: 'Caught 94.5% of bullying compared with 26% for keyword filters, and cut moderator review by about a third on a new platform.',
      n_skills: 'Python|NLP|TF-IDF|Random forest|DistilBERT|LDA topic modelling|Error analysis', n_caption: 'NoBully demo, a simulated game chat with NoBully moderating live', n_alt: 'Screenshot of the NoBully demo with a player chat on the left and a moderator review queue on the right',
      q_tag: 'Keeping every patient in the loop in the Emergency Department.', q_caption: 'The QLoop station, vitals in about a minute plus a check-in on how the patient feels', q_alt: 'Illustration of a patient on the waiting-room bench using the QLoop station, with heart rate, oxygen and blood pressure sent to the nurse', q_award: '$200 Innovation Award', q_adv: 'Advanced to next stage', q_event: 'Scope-AI-Thon, acute deterioration',
      q_status: 'Coding the prototype', q_cta: 'See all projects',
      q_s1: 'The problem', q_t1: 'In crowded Quebec ERs, patients wait over 5 hours and 1 in 3 get worse. The quiet ones get missed.',
      q_s2: 'Our solution', q_t2: 'A station by the waiting-room bench takes vitals in about a minute and asks how the patient feels. AI flags anyone getting worse to the nurse.',
      q_s3: 'My role', q_t3: 'I used my CHEO Emergency Department experience to shape the workflow, target patients and privacy plan.',
      q_s4: 'Outcome', q_t4: 'Won the $200 Innovation Award and advanced to the next stage. Now coding the prototype.',
      q_skills: 'Healthcare AI|Clinical workflows|Triage (CTAS)|NEWS2|Quebec privacy law|Cost analysis'
    },
    fr: {
      about: 'À propos', projects: 'Projets', sub: 'Analytique de la santé · MMA McGill · Montréal', open: 'Disponible pour un stage à l’été 2027',
      hi: 'Bonjour, je suis Cathy.', bio: 'Je termine ma maîtrise en gestion de l’analytique à McGill, où je développe les compétences pour rendre les soins de santé plus accessibles grâce aux données. Mon parcours a commencé en sciences de la santé à l’Université Carleton, avec mon projet de fin d’études avec INCA sur l’accessibilité des soins, puis m’a menée au service des urgences et à la clinique de diversité de genre du CHEO, où j’ai vu comment les données révèlent les obstacles aux soins.',
      follow: 'Suivez mon parcours entre analytique, IA et santé !', toolkit: 'Boîte à outils', interests: 'Intérêts de recherche et de projets',
      exp: 'Expérience et formation', hl: 'Projets en vedette', seeAll: 'Tout voir', openTile: 'Ouvrir →', connect: 'Restons en contact',
      connectSub: 'Ouverte aux cafés-rencontres, aux collaborations et aux stages de l’été 2027.', email: 'Courriel', a11y: 'Accessibilité', reset: 'Réinitialiser',
      dark: 'Mode sombre', bw: 'Noir et blanc', size: 'Taille du texte', smaller: 'Texte plus petit', bigger: 'Texte plus grand', font: 'Police', lang: 'Langue', easy: 'Lecture facile', easyOff: 'Désactiver la lecture facile', onPage: 'Sur cette page', aboutMe: 'À propos de moi', skillsH: 'Compétences et intérêts', contactH: 'Contact', toolsL: 'Outils', interestsL: 'Intérêts', openLine: 'Je suis disponible pour un stage à l’été 2027.', otherLang: 'English', newTab: 's’ouvre dans un nouvel onglet', skip: 'Passer au contenu principal', placeL: 'Où', viewLink: 'Lire l’étude de cas', repoLink: 'Voir le dépôt',
      themeBtn: 'Passer au mode clair ou sombre', prev: 'Projets précédents', next: 'Projets suivants', close: 'Fermer', enlarge: 'Agrandir la démo', slide: 'Aller à la diapositive',
      back: '← Retour aux projets', allProjects: '← Tous les projets', readMore: 'En savoir plus', flipHint: 'Touchez pour retourner', shuffle: 'Mélanger', deckHint: 'Cliquez sur une carte pour la sortir, puis cliquez de nouveau pour la retourner.', more: 'Autres projets', skills: 'Compétences utilisées', role: 'Rôle', event: 'Événement', timeline: 'Période', statusK: 'Statut',
      s_tag: 'Utiliser les données pour repérer les symptômes dépressifs avant que l’étincelle ne s’éteigne.', s_b1: '97 % des étudiants à risque repérés', s_b2: 'INSY 674 · Groupe 1', s_event: 'INSY 674, McGill', s_repo: 'Voir le dépôt',
      s_s1: 'Le problème', s_t1: '37 % des étudiants universitaires américains déclarent une dépression modérée ou grave, mais le soutien ne commence souvent qu’une fois que l’étudiant demande de l’aide.',
      s_s2: 'Notre solution', s_t2: 'Un outil de dépistage de première semaine fondé sur cinq sondages standardisés. Un modèle repère qui risque d’être en difficulté en fin de session, et un second prédit la gravité.',
      s_s3: 'Mon rôle', s_t3: 'En tant qu’ingénieure de données, j’ai construit le pipeline qui regroupe les cinq sondages en une ligne par étudiant, sans fuite vers le jeu de test.',
      s_s4: 'Résultats', s_t4: 'Le modèle a repéré 97 % des étudiants à risque, contre 67 % pour la règle actuelle. Avec 38 étudiants, il s’agit d’une étude pilote, pas encore d’un outil validé.',
      s_skills: 'Python|scikit-learn|Pipelines de données|Validation croisée|Régression logistique|Régression ridge|Analyse exploratoire', s_caption: 'Le score de dépression de la première semaine prédit fortement celui de fin de session, mais la règle actuelle a manqué deux étudiants à risque', s_alt: 'Nuage de points des scores de dépression de la première semaine et de fin de session pour 38 étudiants, les étudiants à risque en jaune',
      m_b1: '83,6 % de bonnes réponses quand il est sûr', m_b2: 'MGSC 673 · Individuel', m_event: 'MGSC 673 Apprentissage profond, McGill',
      m_s1: 'Le problème', m_t1: 'À la maison, il est facile de confondre des comprimés qui se ressemblent, et une erreur peut être dangereuse. Tout le monde ne peut pas lire une petite étiquette ni demander de l’aide.',
      m_s2: 'Ma solution', m_t2: 'On prend une photo et un modèle ResNet-18 nomme les comprimés les plus proches, indique son degré de certitude et lit la réponse à voix haute. Sous 80 % de certitude, il conseille de vérifier auprès d’un pharmacien au lieu de deviner.',
      m_s3: 'Mon rôle', m_t3: 'Je l’ai construit de bout en bout, en ajustant ResNet-18 sur le jeu de référence ePillID et en l’entraînant sur des photos floues, sombres et de faible qualité pour qu’il fonctionne avec de vraies photos de téléphone.',
      m_s4: 'Résultats', m_t4: 'Sur 425 photos jamais vues, il avait raison 49,4 % du temps au premier essai et 70,8 % dans ses trois premiers choix. Quand il était sûr à au moins 80 %, il avait raison 83,6 % du temps.',
      m_skills: 'Apprentissage profond|Vision par ordinateur|ResNet-18|Augmentation des données', m_alt: 'Démo de MedLens montrant la photo d’un comprimé, les comprimés les plus proches et le degré de certitude du modèle',
      n_tag: 'Repère les messages blessants avant qu’ils ne se propagent, pour que les modérateurs agissent en premier.', n_b1: '94,5 % des cas repérés', n_b2: 'INSY 669 · Groupe 18', n_event: 'INSY 669 Analyse de texte, McGill',
      n_s1: 'Le problème', n_t1: 'Environ 1 jeune Canadien sur 4 a été victime de cyberintimidation au cours de la dernière année, et les plateformes comptent encore sur des signalements et des lectures à la main.',
      n_s2: 'Notre solution', n_t2: 'Deux modèles entraînés sur 44 378 tweets. Le premier repère l’intimidation et la classe par niveau de risque pour que les modérateurs voient d’abord les pires cas. Le second indique qui est ciblé.',
      n_s3: 'Mon rôle', n_t3: 'J’ai construit le modèle qui identifie le groupe ciblé et dirigé l’analyse des erreurs. DistilBERT a corrigé 55 % des erreurs du modèle précédent.',
      n_s4: 'Résultats', n_t4: 'Le modèle repère 94,5 % des cas, contre 26 % pour les filtres de mots-clés, et réduit d’environ un tiers le travail de révision sur une nouvelle plateforme.',
      n_skills: 'Python|TALN|TF-IDF|Forêt aléatoire|DistilBERT|Modélisation de sujets LDA|Analyse des erreurs', n_caption: 'Démo de NoBully, une discussion de jeu simulée modérée en direct par NoBully', n_alt: 'Capture d’écran de la démo NoBully avec la discussion des joueurs à gauche et la file de révision des modérateurs à droite',
      q_tag: 'Pour que chaque patient des urgences reste suivi.', q_caption: 'Le poste QLoop, les signes vitaux en environ une minute et une question sur comment le patient se sent', q_alt: 'Illustration d’une patiente sur le banc de la salle d’attente qui utilise le poste QLoop, avec la fréquence cardiaque, l’oxygène et la pression envoyés à l’infirmière', q_award: 'Prix de l’innovation de 200 $', q_adv: 'Passé à l’étape suivante', q_event: 'Scope-AI-Thon, détérioration aiguë',
      q_status: 'Prototype en développement', q_cta: 'Voir tous les projets',
      q_s1: 'Le problème', q_t1: 'Aux urgences bondées du Québec, les patients attendent plus de 5 heures et 1 sur 3 voit son état se dégrader. Les plus discrets passent inaperçus.',
      q_s2: 'Notre solution', q_t2: 'Un poste près du banc de la salle d’attente prend les signes vitaux en environ une minute et demande au patient comment il se sent. L’IA signale à l’infirmière ceux qui se détériorent.',
      q_s3: 'Mon rôle', q_t3: 'Je me suis appuyée sur mon expérience aux urgences du CHEO pour définir le flux clinique, les patients ciblés et la protection de la vie privée.',
      q_s4: 'Résultat', q_t4: 'Prix de l’innovation de 200 $ et passage à l’étape suivante. Nous codons maintenant le prototype.',
      q_skills: 'IA en santé|Flux de travail cliniques|Triage (ÉTG)|NEWS2|Loi québécoise sur la vie privée|Analyse des coûts'
    }
  };

  // Saved settings (kept in this browser only)
  var DEF = { theme: null, bw: false, zoom: 100, font: 'inter', lang: 'en', easy: false };
  var S = Object.assign({}, DEF);
  try { Object.assign(S, JSON.parse(localStorage.getItem('cv-settings') || '{}')); } catch (e) { /* Storage blocked, keep defaults */ }
  if (S.font === 'lexend') S.font = 'inter';
  if (!S.theme) S.theme = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  function save() { try { localStorage.setItem('cv-settings', JSON.stringify(S)); } catch (e) { /* Ignore */ } }
  var ZOOMS = [90, 100, 110, 125, 140];

  var root = document.documentElement;
  function L() { return TXT[S.lang]; }
  function T(p) { return p[S.lang]; }

  function applySettings() {
    root.setAttribute('data-theme', S.theme);
    root.setAttribute('data-font', S.font);
    root.classList.toggle('bw', S.bw);
    root.classList.toggle('easy', S.easy);
    root.style.fontSize = S.zoom + '%';
    root.lang = S.lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = L()[el.dataset.i18n]; });
    document.querySelectorAll('[data-i18n-label]').forEach(function (el) {
      var t = L()[el.dataset.i18nLabel]; el.setAttribute('aria-label', t); el.title = t;
    });
    var m = document.getElementById('menu');
    if (m) {
      m.querySelector('[data-set="dark"]').setAttribute('aria-checked', String(S.theme === 'dark'));
      m.querySelector('[data-set="bw"]').setAttribute('aria-checked', String(S.bw));
      m.querySelectorAll('[data-font-opt]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.fontOpt === S.font)); });
      m.querySelectorAll('[data-lang-opt]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.langOpt === S.lang)); });
      m.querySelector('output').textContent = S.zoom + '%';
      m.querySelector('[data-zoom="-1"]').disabled = S.zoom === ZOOMS[0];
      m.querySelector('[data-zoom="1"]').disabled = S.zoom === ZOOMS[ZOOMS.length - 1];
      m.querySelector('[data-set="easy"]').setAttribute('aria-checked', String(S.easy));
    }
    renderAll();
  }

  // Header controls
  function setupHeader() {
    var themeBtn = document.getElementById('themeBtn');
    if (themeBtn) themeBtn.addEventListener('click', function () { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); applySettings(); });
    var a11y = document.getElementById('a11yBtn'), menu = document.getElementById('menu');
    if (!a11y || !menu) return;
    function setOpen(o) { menu.hidden = !o; a11y.setAttribute('aria-expanded', String(o)); }
    a11y.addEventListener('click', function (e) { e.stopPropagation(); setOpen(menu.hidden); });
    document.addEventListener('click', function (e) { if (!menu.hidden && !menu.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setOpen(false); a11y.focus(); } });
    menu.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.set === 'dark') S.theme = S.theme === 'dark' ? 'light' : 'dark';
      if (b.dataset.set === 'bw') S.bw = !S.bw;
      if (b.dataset.set === 'easy') { S.easy = !S.easy; menu.hidden = true; a11y.setAttribute('aria-expanded', 'false'); window.scrollTo(0, 0); }
      if (b.dataset.zoom) { var i = ZOOMS.indexOf(S.zoom); if (i < 0) i = 1; S.zoom = ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, i + Number(b.dataset.zoom)))]; }
      if (b.dataset.fontOpt) S.font = b.dataset.fontOpt;
      if (b.dataset.langOpt) S.lang = b.dataset.langOpt;
      if (b.dataset.reset !== undefined) { S = Object.assign({}, DEF, { theme: 'light' }); }
      save(); applySettings();
    });
  }

  // Navy highlight that slides between the About Me and Projects tabs
  function glideTabs() {
    document.querySelectorAll('.tabs').forEach(function (t) {
      var g = t.querySelector('.tab-glide'); if (!g) { g = document.createElement('span'); g.className = 'tab-glide'; g.setAttribute('aria-hidden', 'true'); t.insertBefore(g, t.firstChild); }
      var on = t.querySelector('.tab[aria-selected="true"]'); if (!on || !on.offsetWidth) return;
      g.style.left = on.offsetLeft + 'px'; g.style.width = on.offsetWidth + 'px';
    });
  }
  document.addEventListener('click', function (e) {
    // On case study pages the tabs are links: slide first, then go
    var a = e.target.closest('a.tab'); if (!a || a.getAttribute('aria-selected') === 'true' || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    a.parentNode.querySelectorAll('.tab').forEach(function (x) { x.setAttribute('aria-selected', String(x === a)); });
    glideTabs(); setTimeout(function () { location.href = a.href; }, 280);
  });
  window.addEventListener('resize', glideTabs);
  window.addEventListener('load', glideTabs);

  // Tabs on the home page
  function showTab(name, push) {
    var about = document.getElementById('view-about'), proj = document.getElementById('view-projects');
    if (!about) return;
    about.hidden = name !== 'about'; proj.hidden = name !== 'projects';
    document.querySelectorAll('[data-tab]').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === name)); });
    var foot = document.getElementById('foot'); if (foot) foot.hidden = name !== 'about';
    if (push) history.replaceState(null, '', name === 'projects' ? '#projects' : '#about');
    if (typeof fitScreen === 'function') fitScreen();
    glideTabs();
    // The carousel measures its width, so lay it out again once the tab is visible
    if (name === 'projects' && typeof layoutDeck === 'function') layoutDeck();
  }

  // Carousel that steps one tile at a time
  function carousel(box, keys, opts) {
    var strip = box.querySelector('.strip'), dots = box.querySelector('.dots'), i = 0, hold = false;
    function per() { return window.matchMedia('(max-width: 760px)').matches ? 2 : opts.per; }
    function stops() { return Math.max(1, keys.length - per() + 1); }
    function draw() {
      if (i >= stops()) i = 0;
      strip.style.transform = 'translateX(calc(-' + i + ' * (100% + 12px) / ' + per() + '))';
      dots.innerHTML = '';
      for (var n = 0; n < stops(); n++) {
        var d = document.createElement('button');
        d.setAttribute('aria-label', L().slide + ' ' + (n + 1));
        if (n === i) d.setAttribute('aria-current', 'true');
        d.addEventListener('click', (function (k) { return function () { i = k; draw(); }; })(n));
        dots.appendChild(d);
      }
    }
    box.querySelector('[data-prev]').onclick = function () { i = (i - 1 + stops()) % stops(); draw(); };
    box.querySelector('[data-next]').onclick = function () { i = (i + 1) % stops(); draw(); };
    box.onmouseenter = function () { hold = true; }; box.onmouseleave = function () { hold = false; };
    box.addEventListener('focusin', function () { hold = true; }); box.addEventListener('focusout', function () { hold = false; });
    clearInterval(box._t);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) box._t = setInterval(function () { if (!hold && !document.hidden) { i = (i + 1) % stops(); draw(); } }, 3500);
    if (box._r) window.removeEventListener('resize', box._r);
    box._r = draw; window.addEventListener('resize', draw);
    draw();
  }

  function featTile(p, tag) {
    var t = T(p);
    // Badge sits beside the icon so the short More projects cards never overlap
    var inner = '<span class="feat-top"><span class="ibox">' + svg(p.icon) + '</span><span class="badge">' + esc(t.badge) + '</span><span class="arr" aria-hidden="true">→</span></span>' +
      '<span class="feat-bottom"><strong>' + esc(t.short) + '</strong>' + (tag === 'a' ? '<small>' + esc(t.desc) + '</small>' : '') + '</span>';
    if (tag === 'a') return '<a class="feat p-' + p.key + '" href="index.html?p=' + p.key + '#projects">' + inner + '</a>';
    // Highlighted projects use small portrait cards like the project deck
    inner = '<span class="mini-band"><span class="ibox">' + svg(p.icon) + '</span></span>' +
      '<span class="mini-body"><span class="badge">' + esc(t.badge) + '</span><span class="role">' + esc(t.role) + '</span><strong>' + esc(t.short) + '</strong><span class="mini-more">' + esc(L().readMore) + ' →</span></span>';
    return '<button class="feat mini p-' + p.key + '" data-open="' + p.key + '" aria-label="' + esc(t.name) + '">' + inner + '</button>';
  }

  // Home page content
    function renderHome() {
    var tl = document.getElementById('timeline'); if (!tl) return;
    tl.innerHTML = STEPS.map(function (s, n) {
      var w = typeof s.when === 'string' ? s.when : s.when[S.lang];
      return '<li class="step' + (s.now ? ' now' : '') + '" style="animation-delay:' + (.35 + n * .1).toFixed(2) + 's"><span class="node">' + svg(s.icon) + '</span><div class="scard">' +
        '<div class="scard-top"><strong>' + esc(s[S.lang][0]) + '</strong><span class="when">' + esc(w) + '</span></div><p>' + esc(s[S.lang][1]) +
        ' <span class="when-inline"><b>· ' + esc(w) + '</b></span></p></div></li>';
    }).join('');
    document.getElementById('tools').innerHTML = TOOLS.map(function (t) { return '<li class="chip">' + esc(t) + '</li>'; }).join('');
    document.getElementById('interests').innerHTML = INTERESTS[S.lang].map(function (t) { return '<li class="chip soft">' + esc(t) + '</li>'; }).join('');
    var hl = document.getElementById('hl');
    hl.querySelector('.strip').innerHTML = FEATURED.map(function (k) { return featTile(byKey(k), 'button'); }).join('');
    carousel(hl, FEATURED, { per: 4 });
    renderDeck();
    document.getElementById('grid').innerHTML = PROJECTS.map(function (p, n) {
      var t = T(p);
      return '<button class="card p-' + p.key + '" data-open="' + p.key + '" style="animation-delay:' + (.05 + n * .07).toFixed(2) + 's">' +
        '<span class="band"><span class="ibox">' + svg(p.icon) + '</span></span><span class="card-body"><span class="role">' + esc(t.role) + '</span>' +
        '<h3>' + esc(t.name) + '</h3><span class="desc">' + esc(t.desc) + '</span><span class="card-foot"><span class="tags">' +
        p.tools[S.lang].map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</span><span class="open">' + esc(L().openTile) + '</span></span></span>' +
        '<svg class="chev" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button>';
    }).join('');
    if (openKey) fillSheet(openKey);
    if (typeof zoomKey !== 'undefined' && zoomKey) fillZoom(zoomKey);
  }
  function isPhone() { return window.matchMedia('(max-width: 760px)').matches; }
  function byKey(k) { return PROJECTS.filter(function (p) { return p.key === k; })[0]; }

  var openKey = null, lastFocus = null;
  function fillSheet(k) {
    var p = byKey(k), t = T(p), sh = document.getElementById('sheet');
    sh.className = 'sheet p-' + k;
    var link = p.page ? '<a class="cta" href="' + p.page + '">' + esc(t.cta || (S.lang === 'fr' ? 'Lire l’étude de cas' : 'Read the case study')) + ' →</a>' : (p.link ? '<a class="cta" href="' + p.link + '" target="_blank" rel="noopener">' + esc(t.cta || (S.lang === 'fr' ? 'Lire l’étude de cas' : 'Read the case study')) + ' →</a>' : '');
    sh.innerHTML = '<div class="sheet-top"><span class="ibox">' + svg(p.icon) + '</span><button class="close" data-close aria-label="' + esc(L().close) + '"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>' +
      '<p class="meta">' + esc(t.role) + ' · ' + esc(t.when) + '</p><h2 id="sheetTitle">' + esc(t.name) + '</h2><p class="long">' + esc(t.long) + '</p>' +
      '<div class="tools">' + p.tools[S.lang].map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' + link;
  }
  function openSheet(k) {
    openKey = k; lastFocus = document.activeElement; fillSheet(k);
    var dim = document.getElementById('dim'); dim.hidden = false; document.body.style.overflow = 'hidden';
    dim.querySelector('[data-close]').focus();
  }
  function closeSheet() {
    openKey = null; document.getElementById('dim').hidden = true; document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  // Fanned deck of project cards on the Projects tab (wider screens)
  var D = { order: PROJECTS.map(function (p) { return p.key; }), sel: 'qloop', open: false };
  function renderDeck() {
    var hand = document.getElementById('hand'); if (!hand) return;
    hand.innerHTML = D.order.map(function (k) {
      var p = byKey(k), t = T(p);
      var link = p.page ? '<a class="cta" href="' + p.page + '">' + esc(t.cta || (S.lang === 'fr' ? 'Lire l’étude de cas' : 'Read the case study')) + ' →</a>' : (p.link ? '<a class="cta" href="' + p.link + '" target="_blank" rel="noopener">' + esc(t.cta || (S.lang === 'fr' ? 'Lire l’étude de cas' : 'Read the case study')) + ' →</a>' : '');
      return '<div class="pcard p-' + k + '" data-card="' + k + '" role="button" tabindex="0" aria-label="' + esc(t.name) + '"><div class="pinner">' +
        '<div class="face front"><div class="fband"><span class="badge">' + esc(t.badge) + '</span><span class="ibox">' + svg(p.icon) + '</span></div>' +
        '<div class="fbody"><span class="role">' + esc(t.role) + '</span><h3>' + esc(t.name) + '</h3><p class="desc">' + esc(t.desc) + '</p><span class="flip-hint">' + esc(L().readMore) + ' →</span></div></div>' +
        '<div class="face face-back"><div class="back-top"><span class="meta">' + esc(t.role) + ' · ' + esc(t.when) + '</span><span class="turn" aria-hidden="true">↺</span></div>' +
        '<h3>' + esc(t.name) + '</h3><p class="long">' + esc(t.long) + '</p><div class="tools">' + p.tools[S.lang].map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' + link + '</div>' +
        '</div></div>';
    }).join('');
    layoutDeck();
  }
  function layoutDeck() {
    var hand = document.getElementById('hand'); if (!hand) return;
    var n = D.order.length, si = D.order.indexOf(D.sel), box = hand.parentNode.clientWidth; if (!box) return;
    var wide = Math.min(330, box / 3.4);
    D.order.forEach(function (k, i) {
      var el = hand.querySelector('[data-card="' + k + '"]'), on = k === D.sel, m = i - si;
      // Cards may not be drawn yet when the page opens straight on Projects
      if (!el) return;
      if (m > n / 2) m -= n; if (m < -n / 2) m += n;
      var a = Math.abs(m);
      el.style.transform = 'translateX(' + (m * wide) + 'px) scale(' + (a === 0 ? 1 : a === 1 ? .84 : .7) + ')';
      // Fade the faces, not the card, so the 3D flip is not flattened
      el.style.setProperty('--fade', a === 0 ? 1 : a === 1 ? .55 : a === 2 ? .25 : 0);
      el.style.zIndex = 20 - a;
      el.style.pointerEvents = a > 2 ? 'none' : '';
      el.tabIndex = a === 0 ? 0 : -1;
      el.classList.toggle('on', on);
      el.classList.toggle('flipped', on && D.open);
      el.setAttribute('aria-pressed', String(on && D.open));
    });
    var dots = document.getElementById('deckDots');
    dots.innerHTML = PROJECTS.map(function (p) { return '<button data-pick="' + p.key + '" aria-label="' + esc(T(p).name) + '"' + (p.key === D.sel ? ' aria-current="true"' : '') + '></button>'; }).join('');
  }
  // Turn to the next project every few seconds unless the visitor is hovering or reading
  var deckHold = false;
  setInterval(function () {
    var v = document.getElementById('view-projects');
    if (!v || v.hidden || deckHold || D.open || zoomKey || document.hidden || isPhone() || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    step(1);
  }, 3500);
  function pick(k, open) { D.sel = k; D.open = !!open; layoutDeck(); }
  function step(d) { var i = D.order.indexOf(D.sel), n = D.order.length; pick(D.order[(i + d + n) % n], false); }

  // On wider screens a clicked card zooms up into one big card
  var zoomKey = null, zoomFrom = null;
  function cardRect(k) {
    var el = document.querySelector('#hand [data-card="' + k + '"]') || document.querySelector('#grid [data-open="' + k + '"]');
    return el && el.offsetParent ? el.getBoundingClientRect() : null;
  }
  function placeZoom(z, r) {
    z.style.left = r.left + 'px'; z.style.top = r.top + 'px'; z.style.width = r.width + 'px'; z.style.height = r.height + 'px';
  }
  function fillZoom(k) {
    var p = byKey(k), t = T(p), z = document.getElementById('zoom'), n = PROJECTS.indexOf(p) + 1;
    var link = p.page ? '<a class="cta" href="' + p.page + '">' + esc(t.cta || (S.lang === 'fr' ? 'Lire l’étude de cas' : 'Read the case study')) + ' →</a>' : (p.link ? '<a class="cta" href="' + p.link + '" target="_blank" rel="noopener">' + esc(t.cta || (S.lang === 'fr' ? 'Lire l’étude de cas' : 'Read the case study')) + ' →</a>' : '');
    // Swap only the colour class so an open card stays open
    Array.prototype.slice.call(z.classList).forEach(function (c) { if (c.indexOf('p-') === 0) z.classList.remove(c); });
    z.classList.add('zbox', 'p-' + k);
    z.innerHTML = '<div class="z-band"><div class="z-top"><button class="z-back" data-zclose>' + esc(L().allProjects) + '</button><span class="z-nav"><span>' + n + ' / ' + PROJECTS.length + '</span>' +
      '<button class="nav" data-zprev aria-label="' + esc(L().prev) + '">←</button><button class="nav" data-znext aria-label="' + esc(L().next) + '">→</button></span></div>' +
      '<div class="z-title"><span class="ibox">' + svg(p.icon) + '</span><h2 id="zoomTitle">' + esc(t.name) + '</h2></div></div>' +
      '<div class="z-body"><div><p class="meta">' + esc(t.role) + ' · ' + esc(t.when) + '</p><p class="long">' + esc(t.long) + '</p></div>' +
      '<div class="z-side"><span class="badge">' + esc(t.badge) + '</span><div class="tools">' + p.tools[S.lang].map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' + link + '</div></div>';
  }
  // The open card fills the Projects box, just inside its edges
  function zoomTarget() {
    var d = document.querySelector('.deck'), r = d && d.offsetParent ? d.getBoundingClientRect() : null, m = 14;
    if (!r) return { left: 26, top: 26, width: innerWidth - 52, height: innerHeight - 52 };
    return { left: r.left + m, top: Math.max(m, r.top + m), width: r.width - 2 * m, height: Math.min(r.height, innerHeight - r.top) - 2 * m };
  }
  window.addEventListener('resize', function () { if (zoomKey) placeZoom(document.getElementById('zoom'), zoomTarget()); });
  function openZoom(k) {
    var z = document.getElementById('zoom'), bg = document.getElementById('zoomBg');
    var deck = document.querySelector('.deck'); if (deck && deck.getBoundingClientRect().bottom > innerHeight) deck.scrollIntoView({ block: 'nearest' });
    zoomKey = k; lastFocus = document.activeElement; fillZoom(k);
    var r = cardRect(k) || { left: innerWidth / 2 - 150, top: innerHeight / 2 - 200, width: 300, height: 400 };
    z.classList.remove('full'); placeZoom(z, r); z.hidden = false; bg.hidden = false; document.body.style.overflow = 'hidden';
    void z.offsetWidth;
    requestAnimationFrame(function () { z.classList.add('full'); placeZoom(z, zoomTarget()); bg.classList.add('on'); });
    setTimeout(function () { var b = z.querySelector('[data-zclose]'); if (b) b.focus(); }, 60);
  }
  function closeZoom() {
    if (!zoomKey) return;
    var z = document.getElementById('zoom'), bg = document.getElementById('zoomBg'), r = cardRect(zoomKey);
    var full = z.getBoundingClientRect(); placeZoom(z, full); z.classList.remove('full'); void z.offsetWidth;
    if (r) placeZoom(z, r); else z.style.opacity = 0;
    z.classList.add('closing'); bg.classList.remove('on');
    var k = zoomKey; zoomKey = null;
    setTimeout(function () { z.hidden = true; bg.hidden = true; z.classList.remove('closing'); z.removeAttribute('style'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }, 480);
  }
  function stepZoom(d) { var i = PROJECTS.indexOf(byKey(zoomKey)), n = PROJECTS.length; zoomKey = PROJECTS[(i + d + n) % n].key; var z = document.getElementById('zoom'); fillZoom(zoomKey); z.classList.remove('swap'); void z.offsetWidth; z.classList.add('swap'); pick(zoomKey, false); var b = document.querySelector('#zoom [data-zclose]'); if (b) b.focus(); }
  function setupHome() {
    if (!document.getElementById('view-about')) return;
    document.querySelectorAll('[data-tab]').forEach(function (b) { b.addEventListener('click', function () { showTab(b.dataset.tab, true); }); });
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-zclose]') || e.target.id === 'zoomBg') { closeZoom(); return; }
      if (e.target.closest('[data-zprev]')) { stepZoom(-1); return; }
      if (e.target.closest('[data-znext]')) { stepZoom(1); return; }
      var o = e.target.closest('[data-open]');
      if (o) {
        if (isPhone()) { if (o.classList.contains('feat')) showTab('projects', true); openSheet(o.dataset.open); }
        else { showTab('projects', true); pick(o.dataset.open, false); window.scrollTo(0, 0); setTimeout(function () { openZoom(o.dataset.open); }, 60); }
        return;
      }
      if (e.target.closest('[data-close]') || e.target.id === 'dim') { closeSheet(); return; }
      if (e.target.closest('[data-see-all]')) { showTab('projects', true); window.scrollTo(0, 0); return; }
      var c = e.target.closest('[data-card]');
      if (c && !e.target.closest('a')) { var k = c.dataset.card; if (k === D.sel) openZoom(k); else pick(k, false); return; }
      var dp = e.target.closest('[data-pick]'); if (dp) { pick(dp.dataset.pick, false); return; }
      if (e.target.closest('[data-deck-prev]')) step(-1);
      if (e.target.closest('[data-deck-next]')) step(1);
    });
    document.addEventListener('keydown', function (e) {
      if (zoomKey) { if (e.key === 'Escape') closeZoom(); if (e.key === 'ArrowRight') stepZoom(1); if (e.key === 'ArrowLeft') stepZoom(-1); return; }
      var c = e.target.closest && e.target.closest('[data-card]');
      if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); c.click(); }
      if (document.getElementById('view-projects').hidden || isPhone() || openKey) { if (e.key === 'Escape' && openKey) closeSheet(); return; }
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'Escape' && openKey) closeSheet();
      else if (e.key === 'Escape' && D.open) { D.open = false; layoutDeck(); }
    });
    window.addEventListener('resize', layoutDeck);
    var stage = document.querySelector('.deck');
    if (stage) { stage.addEventListener('mouseenter', function () { deckHold = true; }); stage.addEventListener('mouseleave', function () { deckHold = false; }); stage.addEventListener('focusin', function () { deckHold = true; }); stage.addEventListener('focusout', function () { deckHold = false; }); }
    var q = new URLSearchParams(location.search).get('p');
    showTab(location.hash === '#projects' || q ? 'projects' : 'about', false);
    if (q && byKey(q)) { if (isPhone()) setTimeout(function () { openSheet(q); }, 50); else { pick(q, false); setTimeout(function () { openZoom(q); }, 120); } }
  }

  // Case study pages (QLoop, NoBully)
  function renderCase() {
    var more = document.getElementById('more'); if (!more) return;
    var key = document.body.dataset.case || 'qloop', pre = { qloop: 'q_', nobully: 'n_', spark: 's_', medlens: 'm_' }[key];
    var keys = FEATURED.filter(function (k) { return k !== key; });
    more.querySelector('.strip').innerHTML = keys.map(function (k) { return featTile(byKey(k), 'a'); }).join('');
    carousel(more, keys, { per: 3 });
    document.getElementById('skills').innerHTML = L()[pre + 'skills'].split('|').slice(0, 4).map(function (x) { return '<span class="s">' + esc(x) + '</span>'; }).join('');
    var q = T(byKey(key));
    ['qRole', 'qRole2'].forEach(function (id) { var el = document.getElementById(id); if (el) el.textContent = q.role; });
    ['qWhen', 'qWhen2'].forEach(function (id) { var el = document.getElementById(id); if (el) el.textContent = q.when; });
    var t = document.getElementById('caseTitle'); if (t) t.textContent = q.name;
    var img = document.getElementById('demoImg'); if (img) { if (img.tagName === 'VIDEO') img.setAttribute('aria-label', L()[pre + 'alt']); else img.alt = L()[pre + 'alt']; }
    // Keep the demo still for people who turn off motion
    if (img && img.tagName === 'VIDEO' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { img.removeAttribute('autoplay'); img.pause(); }
  }

  // Easy read: one plain page with everything on it, built so screen readers can move by heading, list and landmark
  var easyWas = false;
  function renderEasy() {
    var bar = document.getElementById('easyBar');
    if (!document.getElementById('view-about')) {
      if (S.easy && !bar) { bar = document.createElement('div'); bar.id = 'easyBar'; bar.className = 'easy-bar'; document.body.insertBefore(bar, document.body.firstChild); }
      if (bar) { bar.hidden = !S.easy; bar.innerHTML = S.easy ? '<a href="index.html">' + esc(L().back.replace('← ', '')) + '</a><button class="easy-link" data-easy-off>' + esc(L().easyOff) + '</button>' : ''; }
      return;
    }
    var box = document.getElementById('easy'), wrap = document.querySelector('.wrap'); if (!box) return;
    box.hidden = !S.easy; if (wrap) wrap.hidden = S.easy;
    if (!S.easy) { box.innerHTML = ''; easyWas = false; return; }
    var l = L(), sec = function (id, t) { return '<h2 id="' + id + '" tabindex="-1">' + esc(t) + '</h2>'; };
    var dl = function (rows) { return '<dl class="easy-dl">' + rows.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>'; };
    var exp = STEPS.map(function (st) { var w = typeof st.when === 'string' ? st.when : st.when[S.lang];
      return '<tr><td>' + esc(w) + '</td><th scope="row">' + esc(st[S.lang][1]) + '</th><td>' + esc(st[S.lang][0]) + '</td></tr>'; }).join('');
    var proj = PROJECTS.map(function (p) { var t = T(p), short = t.short || t.name;
      var link = p.page ? '<p><a href="' + p.page + '">' + esc(l.viewLink) + ', ' + esc(short) + '</a></p>' : (p.link ? '<p><a href="' + p.link + '" target="_blank" rel="noopener">' + esc(l.repoLink) + ', ' + esc(short) + ' (' + esc(l.newTab) + ')</a></p>' : '');
      return '<li><h3>' + esc(t.name) + '</h3>' + dl([[l.role, esc(t.role)], [l.timeline, esc(t.when)], [l.toolsL, esc(p.tools[S.lang].join(', '))]]) + '<p>' + esc(t.long) + '</p>' + link + '</li>'; }).join('');
    var nt = ' (' + esc(l.newTab) + ')';
    box.innerHTML = '<a class="skip" href="#e-about">' + esc(l.skip) + '</a>' +
      '<nav class="easy-nav" aria-label="' + esc(l.onPage) + '"><p class="en-name">Cathy Vu</p><p>' + esc(l.sub) + '</p><p class="en-h">' + esc(l.onPage) + '</p><ul>' +
      '<li><a href="#e-about">' + esc(l.aboutMe) + '</a></li><li><a href="#e-exp">' + esc(l.exp) + '</a></li><li><a href="#e-proj">' + esc(l.projects) + '</a></li><li><a href="#e-skills">' + esc(l.skillsH) + '</a></li><li><a href="#e-contact">' + esc(l.contactH) + '</a></li></ul>' +
      '<p><button class="easy-link" data-easy-off>' + esc(l.easyOff) + '</button></p><p><button class="easy-link" data-easy-lang lang="' + (S.lang === 'en' ? 'fr' : 'en') + '">' + esc(l.otherLang) + '</button></p></nav>' +
      '<main class="easy-main"><h1 id="e-about" tabindex="-1">' + esc(l.aboutMe) + '</h1><p>' + esc(l.bio) + '</p><p><strong>' + esc(l.openLine) + '</strong></p>' +
      sec('e-exp', l.exp) + '<table class="easy-exp"><caption class="sr-only">' + esc(l.exp) + '</caption><thead><tr><th scope="col">' + esc(l.timeline) + '</th><th scope="col">' + esc(l.role) + '</th><th scope="col">' + esc(l.placeL) + '</th></tr></thead><tbody>' + exp + '</tbody></table>' +
      sec('e-proj', l.projects) + '<ul class="easy-proj">' + proj + '</ul>' +
      sec('e-skills', l.skillsH) + dl([[l.toolsL, esc(TOOLS.join(', '))], [l.interestsL, esc(INTERESTS[S.lang].join(', '))]]) +
      sec('e-contact', l.contactH) + dl([[l.email, '<a href="mailto:cathy.vu2@mail.mcgill.ca">cathy.vu2@mail.mcgill.ca</a>'], ['LinkedIn', '<a href="https://www.linkedin.com/in/cathyvvu/" target="_blank" rel="noopener">linkedin.com/in/cathyvvu' + nt + '</a>'], ['GitHub', '<a href="https://github.com/cathyvvu" target="_blank" rel="noopener">github.com/cathyvvu' + nt + '</a>']]) + '</main>';
    if (!easyWas) { easyWas = true; var h = document.getElementById('e-about'); if (h) h.focus(); }
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-easy-off]')) { S.easy = false; save(); applySettings(); window.scrollTo(0, 0); }
    if (e.target.closest('[data-easy-lang]')) { S.lang = S.lang === 'en' ? 'fr' : 'en'; save(); applySettings(); }
  });
  // Keep every page on one screen on computers: shrink the layout to fit the window if needed.
  // Easy read, phones and enlarged text are left to scroll normally.
  function fitScreen() {
    var w = document.querySelector('.wrap'); if (!w) return;
    w.style.zoom = '';
    if (S.easy || S.zoom > 100 || window.matchMedia('(max-width: 760px)').matches) return;
    var h = w.getBoundingClientRect().height + (parseFloat(getComputedStyle(document.body).marginTop) || 0);
    var room = innerHeight - 4;
    if (h > room) w.style.zoom = Math.max(.6, Math.floor(room / h * 1000) / 1000);
  }
  window.addEventListener('resize', fitScreen);
  window.addEventListener('load', fitScreen);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitScreen);

  // Click a case page demo to see it large, close with the button, the backdrop or Escape
  function setupLightbox() {
    var fig = document.querySelector('.demo'); if (!fig) return;
    var media = fig.querySelector('img, video'); if (!media) return;
    var btn = document.createElement('button'); btn.className = 'enlarge'; btn.type = 'button';
    btn.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
    fig.appendChild(btn);
    var box = document.createElement('div'); box.className = 'lightbox'; box.hidden = true;
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<button class="lb-close" type="button">×</button><div class="lb-body"></div>';
    document.body.appendChild(box);
    var body = box.querySelector('.lb-body'), closeBtn = box.querySelector('.lb-close'), big = null;
    function label() { btn.setAttribute('aria-label', L().enlarge); closeBtn.setAttribute('aria-label', L().close); box.setAttribute('aria-label', L().enlarge); }
    function open() {
      label(); big = media.cloneNode(true); big.removeAttribute('id'); big.removeAttribute('width'); big.removeAttribute('height');
      if (media.tagName === 'VIDEO') { media.pause(); big.currentTime = media.currentTime; big.muted = true; big.controls = true; if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) big.play().catch(function () {}); }
      body.innerHTML = ''; body.appendChild(big); box.hidden = false; document.documentElement.classList.add('lb-open'); closeBtn.focus();
    }
    function close() {
      if (box.hidden) return;
      if (big && big.tagName === 'VIDEO') { media.currentTime = big.currentTime; if (media.hasAttribute('autoplay')) media.play().catch(function () {}); }
      box.hidden = true; body.innerHTML = ''; big = null; document.documentElement.classList.remove('lb-open'); btn.focus();
    }
    btn.addEventListener('click', open);
    // A picture opens on click too, a video keeps its own play controls
    if (media.tagName === 'IMG') { media.style.cursor = 'zoom-in'; media.addEventListener('click', open); }
    box.addEventListener('click', function (e) { if (e.target === box || e.target === body) close(); });
    closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    label();
  }
  function renderAll() { var eb = document.querySelector('.enlarge'); if (eb) eb.setAttribute('aria-label', L().enlarge); sortSwitches(); renderHome(); renderCase(); renderEasy(); fitScreen(); glideTabs(); }
  // Keep the menu switches in alphabetical order in either language
  function sortSwitches() {
    var rows = [].slice.call(document.querySelectorAll('#menu .switch-row')); if (rows.length < 2) return;
    var after = rows[0].previousElementSibling, parent = rows[0].parentNode;
    var name = function (r) { var l = r.querySelector('[data-i18n]'); return (l ? l.textContent : r.textContent).trim(); };
    rows.sort(function (a, b) { return name(a).localeCompare(name(b), S.lang); });
    rows.forEach(function (r) { parent.insertBefore(r, after ? after.nextSibling : parent.firstChild); after = r; });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-icon]').forEach(function (el) { el.innerHTML = svg(el.dataset.icon); });
    setupHeader(); setupHome(); setupLightbox(); applySettings();
  });
  // Apply colours before first paint to avoid a flash
  root.setAttribute('data-theme', S.theme); root.setAttribute('data-font', S.font); root.style.fontSize = S.zoom + '%'; root.classList.toggle('bw', S.bw); root.classList.toggle('easy', S.easy);
})();
