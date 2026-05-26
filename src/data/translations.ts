import { LanguageTranslations } from "../types";

export type LanguageCode = "en" | "fr" | "sw" | "rw";

export const translations: Record<LanguageCode, LanguageTranslations & {
  projects: Record<string, { title: string; desc: string }>;
  blog: Record<string, { title: string; excerpt: string; content: string; readTime: string; category: string }>;
}> = {
  en: {
    navHome: "Home",
    navAbout: "About Me",
    navSkills: "Skills",
    navProjects: "Projects",
    navBlog: "Blog",
    navContact: "Contact",
    heroGreeting: "Hi, I'm Cyifuzo Anabelle",
    heroSubtitle: "Full-Stack Web Developer & UI Designer",
    heroIntro: "I build delightfully aesthetic digital experiences where robust code meets elegant human interfaces. Passionate about blockchain security, cognitive networks, and beautiful frontend architectures.",
    heroBtnWork: "Explore Work",
    heroBtnContact: "Let's Chat",
    aboutTitle: "About Me",
    aboutSubtitle: "Passionate about innovation, crafted with purpose",
    aboutParagraph1: "I am a young, confident, and highly driven developer who lives at the intersection of logical frameworks and visual arts. I believe that software shouldn't just run correctly—it should feel intuitive, look breathtaking, and empower the humans interacting with it. With core experience building full-stack applications, I constantly push myself to master emerging technologies like decentralized ledger systems and machine learning pipelines.",
    aboutParagraph2: "My development philosophy is centered around pristine typographic systems, thoughtful layouts, and light/dark harmony. I approach every project with curiosity and a high standard of visual craft, ensuring that behind every beautiful animation lies scalable, test-driven code designed for optimal performance.",
    aboutPassiveQuote: "“Technology is the canvas, and code is the paintbrush. Every keystroke is an opportunity to design a more beautiful, accessible, and inclusive future.”",
    skillsTitle: "Core Expertise",
    skillsSubtitle: "A curated collection of visual, logical, and decentralized competencies",
    skillsDesc_JS: "Dynamic script scripting, ES6+, modern asynchronous logic flow, and optimized performance.",
    skillsDesc_React: "Component-driven design, complex state orchestration, fast rehydration, and modern React 19 hooks.",
    skillsDesc_UIUX: "Aesthetic pastel grids, high-contrast typographies, user flow wireframes, and intuitive layout systems.",
    skillsDesc_Blockchain: "Decentralized state security, consensus paradigms, smart contract interfaces, and Web3 injection.",
    skillsDesc_ML: "Predictive model application, classification visualization, tensor matrices, and creative prompt pipelines.",
    skillsDesc_Networking: "Data package protocol maps, network latency optimization, RESTful standards, and WebSocket pipelines.",
    skillsDesc_Databases: "Relational constraints, document collection schemas, optimal speed queries, and transaction isolation.",
    skillsDesc_DataStructures: "Advanced trees, algorithms efficiency analysis, linked graphs, and memory-efficient caches.",
    skillsDesc_WebDev: "Fully responsive layouts, modern utility classes, SEO metadata, and cross-browser consistency.",
    projectsTitle: "Featured Creations",
    projectsSubtitle: "A display of beautiful interfaces and sophisticated logic systems",
    projectsLivePreview: "Live Preview",
    projectsViewCode: "View Code",
    blogTitle: "Aesthetic Insights",
    blogSubtitle: "Reflections on design systems, code architecture, and decentralized futures",
    blogReadMore: "Read Article",
    blogClose: "Back to Blog",
    contactTitle: "Get In Touch",
    contactSubtitle: "Have a brilliant idea or a complex challenge? Let's build it together.",
    contactFormName: "Your Full Name",
    contactFormEmail: "Email Address",
    contactFormMessage: "How can I help you?",
    contactFormSubmit: "Send Message",
    contactFormSending: "Sending...",
    contactFormSuccess: "Message sent elegantly! Talk to you soon.",
    contactPhone: "Phone",
    contactEmail: "Email",
    contactLocationText: "Kigali, Rwanda & Remote",
    footerRights: "All rights reserved.",
    footerDesignText: "Designed & developed with soft pastel vibes by Cyifuzo Anabelle",
    projects: {
      gridvault: {
        title: "GridVault Web3 Platform",
        desc: "A stunning, decentralized file storage visualizer implementing smart-contract encryption. Built using React and robust state models, decorated in a soft lavender UI."
      },
      irisml: {
        title: "IrisML Visual Workspace",
        desc: "An intuitive machine learning sandbox that parses user datasets to generate custom flower classification matrices dynamically. Featuring live D3 SVG charts."
      },
      pastelspend: {
        title: "PastelSpend Budget Planner",
        desc: "An ultra-aesthetic, female-focused wallet planner that makes tracking compound interest, relational database structures, and savings goals extremely beautiful."
      },
      syncmesh: {
        title: "SyncMesh Protocol Tracker",
        desc: "A networking network analyzer that maps packet hop routing in real time. Demonstrates optimal data-structure traversal paths and custom WebSockets."
      }
    },
    blog: {
      emotion: {
        title: "Designing with Emotion: Why Aesthetics Matter in Dev",
        excerpt: "Why are developers starting to embrace lavender, pink, and soft pastel typography? Let's explore the human psychology behind soft web UI.",
        content: "For years, professional software design was defined by either sterile white grids or high-contrast matrix green terminal themes. But modern frontends are undergoing a softer revolution. Empathy-focused interfaces utilizing pinks, lavender, and gentle rounded corners reduce cognitive friction and make tools feel welcoming. \n\nIn this article, we cover how to build accessible websites using soft pastel tones, ensuring we maintain a minimum of 4.5:1 contrast ratios. Soft aesthetics don't mean compromises in power—they mean respect for the psychological state of the user sitting in front of our screens.",
        readTime: "4 min read",
        category: "Creative Dev"
      },
      web3: {
        title: "Getting Started with Web3 and React 19",
        excerpt: "An elegant guide to connecting blockchain consensus systems with the latest features of modern component architecture.",
        content: "Integrating decentralized ledgers with React is a major skill for modern web engineers. With React 19's focus on native transitions and async actions, managing wallet connection states is smoother than ever.\n\nHere, we look at the lifecycle of smart-contract events. By maintaining a clean local copy of on-chain state, we prevent unnecessary blockchain polling, saving compute power and producing a lightning-fast experience for client-facing Web3 apps.",
        readTime: "6 min read",
        category: "Blockchain"
      },
      networking: {
        title: "Demystifying Network Latency & Graph Traversals",
        excerpt: "A visual explanation of how advanced data structures like graphs make modern mesh routing work under the hood.",
        content: "Have you ever wondered how real-time chat messages travel across borders with minimal delay? It all boils down to shortest-path tree routing algorithms. In network engineering, packets select optimized hubs based on weighted graphs.\n\nBy representing servers as vertices and data-pipes as edges, we can apply Dijkstra's algorithms directly in our web consoles using TypeScript to analyze, predict, and visually trace route changes. Making these invisible systems visible is the true magic of full-stack design.",
        readTime: "5 min read",
        category: "Computer Science"
      }
    }
  },
  fr: {
    navHome: "Accueil",
    navAbout: "À Propos",
    navSkills: "Compétences",
    navProjects: "Projets",
    navBlog: "Blog",
    navContact: "Contact",
    heroGreeting: "Salut, je suis Cyifuzo Anabelle",
    heroSubtitle: "Développeuse Web Full-Stack & Designer UI",
    heroIntro: "Je crée des expériences numériques délicieusement esthétiques où le code robuste rencontre des interfaces humaines élégantes. Passionnée par la sécurité blockchain, les réseaux cognitifs et les belles architectures frontend.",
    heroBtnWork: "Explorer mes Projets",
    heroBtnContact: "Me Contacter",
    aboutTitle: "À Propos",
    aboutSubtitle: "Passionnée par l'innovation, conçue avec intention",
    aboutParagraph1: "Je suis une jeune développeuse, confiante et motivée, qui vit à l'intersection des structures logiques et des arts visuels. Je pense que les logiciels ne doivent pas seulement fonctionner de manière correcte — ils doivent être intuitifs, magnifiques et donner du pouvoir aux humains qui interagissent avec eux. Forte de mon expérience dans la création d'applications full-stack, je m'efforce constamment de maîtriser les technologies émergentes telles que la blockchain et le machine learning.",
    aboutParagraph2: "Ma philosophie de développement est centrée sur des systèmes typographiques irréprochables, des mises en page réfléchies et une harmonie entre les modes sombre et clair. J'aborde chaque projet avec curiosité et un haut niveau d'exigence visuelle, en veillant à ce que derrière chaque belle animation se cache un code testé et évolutif conçu pour des performances optimales.",
    aboutPassiveQuote: "« La technologie est la toile, et le code est le pinceau. Chaque ligne tapée est une opportunité de concevoir un avenir plus beau, accessible et inclusif. »",
    skillsTitle: "Expertise Principale",
    skillsSubtitle: "Une collection soignée de compétences visuelles, logiques et décentralisées",
    skillsDesc_JS: "Scripting dynamique, ES6+, flux logiques asynchrones modernes et performances de pointe.",
    skillsDesc_React: "Conception basée sur des composants, gestion d'états complexes, réhydratation rapide et hooks React 19.",
    skillsDesc_UIUX: "Grilles pastel esthétiques, typographies contrastées, maquettage d'expérience utilisateur et mise en page intuitive.",
    skillsDesc_Blockchain: "Sécurité des états décentralisés, paradigmes de consensus, contrats intelligents et intégration Web3.",
    skillsDesc_ML: "Application de modèles prédictifs, visualisation de matrices de tenseurs et pipelines d'invite créatifs.",
    skillsDesc_Networking: "Protocoles de paquets de données, optimisation de latence, standards RESTful et WebSockets.",
    skillsDesc_Databases: "Contraintes relationnelles, schémas de collections de documents, requêtes optimisées et isolation de transactions.",
    skillsDesc_DataStructures: "Arbres avancés, analyse de l'efficacité d'algorithmes, graphes connectés et caches mémoires optimisés.",
    skillsDesc_WebDev: "Mises en page réactives, classes utilitaires modernes, métadonnées SEO et cohérence multi-navigateur.",
    projectsTitle: "Créations Vedettes",
    projectsSubtitle: "Une présentation d'interfaces d'exception et de systèmes logiques sophistiqués",
    projectsLivePreview: "Aperçu en Direct",
    projectsViewCode: "Code Source",
    blogTitle: "Réflexions Esthétiques",
    blogSubtitle: "Analyses sur les design systems, l'architecture logicielle et les futurs décentralisés",
    blogReadMore: "Lire l'Article",
    blogClose: "Retour au Blog",
    contactTitle: "Me Contacter",
    contactSubtitle: "Vous avez une idée géniale ou un défi complexe en tête ? Créons-le ensemble.",
    contactFormName: "Votre Nom Complet",
    contactFormEmail: "Adresse E-mail",
    contactFormMessage: "Comment puis-je vous aider ?",
    contactFormSubmit: "Envoyer le Message",
    contactFormSending: "Envoi en cours...",
    contactFormSuccess: "Votre message a été envoyé avec élégance ! À très bientôt.",
    contactPhone: "Téléphone",
    contactEmail: "E-mail",
    contactLocationText: "Kigali, Rwanda & À distance",
    footerRights: "Tous droits réservés.",
    footerDesignText: "Conçu & développé avec de douces touches pastel par Cyifuzo Anabelle",
    projects: {
      gridvault: {
        title: "Plateforme Web3 GridVault",
        desc: "Un visualisateur de stockage de fichiers décentralisé mettant en œuvre le chiffrement par contrat intelligent. Conçu avec React, habillé d'une douce interface lavande."
      },
      irisml: {
        title: "Espace de Travail IrisML",
        desc: "Un bac à sable d'apprentissage automatique intuitif qui analyse les données pour générer des matrices de classification de fleurs dynamiques à l'aide de graphiques D3 SVG."
      },
      pastelspend: {
        title: "PastelSpend Budget",
        desc: "Un planificateur de budget ultra-esthétique qui rend le suivi des intérêts composés, des bases de données relationnelles et des objectifs d'épargne incroyablement beau."
      },
      syncmesh: {
        title: "Suivi de Protocole SyncMesh",
        desc: "Un analyseur de topologie réseau qui cartographie le routage des paquets en temps réel. Illustre les meilleurs chemins algorithmiques et les WebSockets."
      }
    },
    blog: {
      emotion: {
        title: "Concevoir avec Émotion : Pourquoi l'Esthétique Compte",
        excerpt: "Pourquoi les développeurs adoptent-ils des typographies lavande, rose et pastel ? Explorons la psychologie derrière l'interface douce.",
        content: "Pendant des années, la conception de logiciels professionnels était définie par des grilles blanches stériles ou des thèmes de terminaux sombres à contraste vert. Mais les applications modernes connaissent une révolution plus douce. Des interfaces axées sur l'empathie, utilisant des dégradés de roses, de lavandes et des coins arrondis délicats, réduisent la fatigue cognitive et rendent les outils accueillants. \n\nDans cet article, nous verrons comment créer des sites Web accessibles avec des tons pastels, tout en garantissant un rapport de contraste minimal de 4,5:1. L'esthétique douce ne signifie pas un compromis sur la puissance — elle témoigne d'un profond respect pour l'état psychologique de la personne derrière l'écran.",
        readTime: "4 min de lecture",
        category: "Design Créatif"
      },
      web3: {
        title: "Débuter avec Web3 et React 19",
        excerpt: "Un guide élégant pour connecter les systèmes de consensus blockchain avec les dernières fonctionnalités des architectures de composants.",
        content: "L'intégration de registres décentralisés à React est une compétence clé pour les ingénieurs web modernes. Grâce à l'accent mis par React 19 sur les transitions natives et les actions asynchrones, la gestion des états de connexion est plus fluide que jamais.\n\nIci, nous analysons le cycle de vie des contrats intelligents. En conservant une copie locale propre de l'état on-chain, nous évitons les requêtes répétitives inutiles, optimisant le processeur et offrant une vitesse de rendu fulgurante.",
        readTime: "6 min de lecture",
        category: "Blockchain"
      },
      networking: {
        title: "Démystifier la Latence Réseau & les Algorithmes de Graphes",
        excerpt: "Une explication visuelle de la façon dont les structures de données complexes comme les graphes régissent le routage réseau moderne.",
        content: "Vous êtes-vous déjà demandé comment les messages instantanés traversent le globe avec un minimum de délai ? Tout repose sur les algorithmes de recherche du chemin le plus court. En ingénierie réseau, les paquets choisissent des chemins optimisés sur la base de graphes pondérés.\n\nEn représentant les serveurs comme des sommets et les connexions comme des arêtes, nous pouvons utiliser Dijkstra directement dans nos consoles via TypeScript pour analyser et modéliser le routage. Rendre ces structures invisibles visibles est le véritable art du développement full-stack.",
        readTime: "5 min de lecture",
        category: "Informatique"
      }
    }
  },
  sw: {
    navHome: "Mwanzo",
    navAbout: "Kuhusu",
    navSkills: "Ujuzi",
    navProjects: "Miradi",
    navBlog: "Blogu",
    navContact: "Mawasiliano",
    heroGreeting: "Mambo, Mimi ni Cyifuzo Anabelle",
    heroSubtitle: "Msanidi Programu wa Web & Mbunifu wa UI",
    heroIntro: "Mimi hujenga tajriba maridadi za kidijitali ambapo msimbo imara hukutana na miundo maridadi ya kibinadamu. Shauku yangu ipo katika usalama wa blockchain, mifumo ya mitandao, na miondoko mizuri ya frontend.",
    heroBtnWork: "Tazama Kazi",
    heroBtnContact: "Tuzungumze",
    aboutTitle: "Kuhusu Mimi",
    aboutSubtitle: "Mwenye shauku ya uvumbuzi, iliyotengenezwa kwa malengo",
    aboutParagraph1: "Mimi ni msanidi programu mchanga, mwenye kujiamini sana ambaye anaishi kwenye makutano ya mantiki na sanaa ya kuona. Ninaamini kuwa programu haipaswi kufanya kazi kwa usahihi tu—inapaswa kuwa rahisi kutumia, ya kuvutia, na kuwapa uwezo watu wanaotumia programu hiyo. Nikiwa na uzoefu wa kujenga mifumo kamili ya full-stack, mimi hujisukuma kujifunza teknolojia zinazoibuka kama blockchain na mifumo ya machine learning.",
    aboutParagraph2: "Falsafa yangu ya uundaji inazingatia mifumo safi ya maandishi, mpangilio makini wa nafasi, na usawa wa hali ya giza na mwanga. Mimi huanza kila mradi kwa udadisi na kiwango cha juu cha ufundi, nikihakikisha kuwa nyuma ya kila uhuishaji mzuri kuna msimbo unaoweza kukua na uliojaribiwa kwa utendaji wa haraka.",
    aboutPassiveQuote: "“Teknolojia ni turubai, na msimbo ni brashi. Kila herufi unayoandika ni fursa ya kubuni mustakabali mzuri zaidi na unaomshirikisha kila mtu.”",
    skillsTitle: "Ujuzi Muhimu",
    skillsSubtitle: "Mkusanyiko ulioratibiwa wa ujuzi wa kuona, mantiki, na mifumo ya kisasa",
    skillsDesc_JS: "Uandishi thabiti wa msimbo, ES6+, asynchrony ya kisasa, na utendakazi mzuri wa kasi.",
    skillsDesc_React: "Uundaji kulingana na vipengele (components), uratibu wa hali ngumu, na matumizi ya React 19 hooks.",
    skillsDesc_UIUX: "Rangi maridadi za pastel, miundo ya herufi zenye utofautishaji mzuri na upangaji rahisi.",
    skillsDesc_Blockchain: "Usalama wa mifumo iliyogatuliwa, mifumo ya muafaka wa pamoja, na unganisho la Web3.",
    skillsDesc_ML: "Matumizi ya mifumo ya kutabiri, taswira za matrices ya tensor na uchanganuzi wa data.",
    skillsDesc_Networking: "Itifaki za kusafirisha vifurushi vya data, kupunguza ucheleweshaji wa mtandao na utumiaji wa WebSockets.",
    skillsDesc_Databases: "Miundo ya hifadhidata ya uhusiano, upangaji thabiti wa kumbukumbu, na utoaji wa haraka wa maombi.",
    skillsDesc_DataStructures: "Miti ya juu ya data (trees), uchambuzi wa ufanisi wa mifumo ya kihesabu (algorithms) na kumbukumbu thabiti.",
    skillsDesc_WebDev: "Mipangilio inayofaa vifaa vyote (responsive), matumizi mazuri ya Tailwind ya kisasa na uoanifu wa vivinjari vyote.",
    projectsTitle: "Miradi Teule",
    projectsSubtitle: "Onyesho la kazi zenye kupendeza na mifumo ya kisasa ya programu",
    projectsLivePreview: "Onyesho la Moja kwa Moja",
    projectsViewCode: "Msimbo wa Chanzo",
    blogTitle: "Mawazo Maridadi",
    blogSubtitle: "Tathmini kuhusu mifumo ya muundo, usanifu wa msimbo, na mustakabali wa blockchain",
    blogReadMore: "Soma Makala",
    blogClose: "Rudi kwenye Blogu",
    contactTitle: "Wasiliana nami",
    contactSubtitle: "Una wazo zuri au changamoto gumu? Hebu tuijenge pamoja.",
    contactFormName: "Jina Lako Kamili",
    contactFormEmail: "Barua Pepe Yako",
    contactFormMessage: "Je, ninawezaje kukusaidia?",
    contactFormSubmit: "Tuma Ujumbe",
    contactFormSending: "Inatuma...",
    contactFormSuccess: "Ujumbe wako umetumwa kwa maridadi kabisa! Nitawasiliana nawe hivi karibuni.",
    contactPhone: "Simu",
    contactEmail: "Barua Pepe",
    contactLocationText: "Kigali, Rwanda & Kazi ya Mbali",
    footerRights: "Haki zote zimehifadhiwa.",
    footerDesignText: "Imeundwa na kuendelezwa kwa rangi nyororo za pastel na Cyifuzo Anabelle",
    projects: {
      gridvault: {
        title: "Mfumo wa Web3 GridVault",
        desc: "Visualizer nzuri ya hifadhi ya faili iliyogatuliwa inayotumia usimbaji fiche wa kandarasi mahiri. Imejengwa kwa kutumia React na rangi nyororo ya lavender."
      },
      irisml: {
        title: "Mazingira ya IrisML",
        desc: "Jukwaa rahisi la machine learning ambalo huchanganua data ya mtumiaji ili kutoa chati za dynamic za D3 SVG kwa uainishaji wa maua."
      },
      pastelspend: {
        title: "Mpangaji wa Fedha PastelSpend",
        desc: "Kipanga bajeti maridadi sana kilichoundwa kusaidia kufuatilia akiba, riba, na malengo ya kifedha kwa urahisi kwenye hifadhidata thabiti."
      },
      syncmesh: {
        title: "Kifuatilia Itifaki za SyncMesh",
        desc: "Kichanganuzi cha mtandao kinachochora ramani ya njia ya usafirishaji vifurushi vya data. Kinaonyesha algorithms bora zaidi za kupitisha data."
      }
    },
    blog: {
      emotion: {
        title: "Miundo yenye Hisia: Kwa nini Mtindo Unajali",
        excerpt: "Kwa nini wasanidi programu wameanza kupendelea muundo wa lavender, pinki na pastel? Hebu tuchunguze saikolojia ya urembo wa UI.",
        content: "Kwa miaka mingi, uundaji wa programu za kitaalamu ulitawaliwa na chati kavu nyeupe au skrini nyeusi zenye maandishi ya kijani kibichi. Lakini sasa, kuna mabadiliko ya upole zaidi. Miundo inayozingatia hisia za watumiaji inayotumia rangi za pinki, lavenda, na pembe laini zilizozunguka hupunguza uchovu wa akili na kufanya programu kukaribisha watumiaji. \n\nKatika makala haya, tunaangazia jinsi ya kuunda tovuti zinazoweza kufikiwa na kila mtu kwa kutumia sauti za pastel, huku tukihakikisha uwiano wa tofauti (contrast ratio) usiopungua 4.5:1.",
        readTime: "Dakika 4 kusoma",
        category: "Ubunifu"
      },
      web3: {
        title: "Kuanza na Web3 na React 19",
        excerpt: "Mwongozo maridadi wa kuunganisha mifumo ya blockchain pamoja na uwezo mpya wa mifumo ya React ya kisasa.",
        content: "Kuunganisha mifumo iliyogatuliwa ya blockchain na React ni ujuzi muhimu sana kwa wahandisi wa kisasa wa wavuti. Kupitia nguvu mpya ya React 19 kwenye michakato ya asynchrony na dynamic transitions, kusimamia hali ya unganisho la wallet kumerahisishwa sana.\n\nHapa, tunaangalia jinsi mikataba mahiri (smart contracts) inavyofanya kazi. Kwa kuhifadhi nakala safi ya hali hiyo kwenye kifaa cha mtumiaji, tunaepuka maombi ya mara kwa mara yasiyo ya lazima, na kuongeza kasi ya matumizi ya programu.",
        readTime: "Dakika 6 kusoma",
        category: "Blockchain"
      },
      networking: {
        title: "Kuelewa Ucheleweshaji wa Mtandao na Muundo wa Grafu",
        excerpt: "Maelezo rahisi ya jinsi mifumo changamano ya data kama grafu inavyowezesha usafirishaji wa haraka wa data mtandaoni.",
        content: "Je, umewahi kujiuliza ni jinsi gani ujumbe wa ghafla unavyosafiri kuvuka mipaka kwa ucheleweshaji mdogo sana? Jibu lipo katika algorithms za kutafuta njia fupi zaidi. Katika uhandisi wa mitandao ya mtandao, pakiti huchagua mifumo bora zaidi kulingana na grafu zenye vitengo vya uzito. \n\nKwa kuwakilisha seva kama nukta na mabomba ya data kama kingo, tunaweza kuunda taswira nzuri kwa kutumia TypeScript kuchunguza na kutabiri njia za mawasiliano. Hili ndilo lengo letu kuu la kutengeneza mifumo kamili ya full-stack.",
        readTime: "Dakika 5 kusoma",
        category: "Sayansi"
      }
    }
  },
  rw: {
    navHome: "Ukurasa Ubanza",
    navAbout: "Amakuru Yanjye",
    navSkills: "Ubumenyi",
    navProjects: "Imishinga",
    navBlog: "Blogu",
    navContact: "Twandikire",
    heroGreeting: "Muraho, Nitwa Cyifuzo Anabelle",
    heroSubtitle: "Umunyanditsi wa Porogaramu na UI Designer",
    heroIntro: "Ndashushanya mbuga nkoranyambaga n'ibikoresho bikoranabuhanga bifite isura nziza cyane mu cyerekezo mbonera cy'ubwiza, aho msimbo ikomeye ihura n'isura nziza ihuza n'abantu. Nkunda cyane iby'umutekano wa blockchain, imiyoboro y'itumanaho, na porogaramu zishashagirana.",
    heroBtnWork: "Reba Imishinga",
    heroBtnContact: "Twandikire",
    aboutTitle: "Amakuru Yanjye",
    aboutSubtitle: "Nkunzwe n'ibishya, naremewe icyerekezo gifite intego n'ubuhanga",
    aboutParagraph1: "Ndi umunyanditsi wa porogaramu ukiri muto, uzi icyo ashaka kandi ufite icyizere gikomeye cyane cyo kubaho ku isangano ry'amategeko akomeye ya mudasobwa n'ubuhanzi bw'ishusho. Nemera ntashidikanya ko software zitagomba gusa gukora neza—ahubwo zigomba kuba zoroshye gukoreshwa, zifite isura nziza ihebuje, kandi zikarushaho guha ubushobozi abantu bazikoresha. Nkunda gukora imishinga ya full-stack, kandi ihoraho inshingano yo kwiga ikoranabuhanga rishya nka blockchain na machine learning.",
    aboutParagraph2: "Imyandikire yanjye n'ubwubatsi bwa porogaramu bishingiye ku mpushya nziza z'inyandiko, imyanya isobanutse neza, no kuringaniza neza urumuri mu mwijima (light/dark mode). Buri mushinga ncyitaho nkoresheje amatsiko menshi n'ubuhanga buhanitse, nizeza ko inyuma ya buri mudiho mwiza (animation) hihishe msimbo idasubirwaho kandi yageragejwe kugira ngo ikore neza kandi byihuse.",
    aboutPassiveQuote: "“Ikoranabuhanga ni urubuga rwo gushushanyiraho, naho msimbo ni akanyuzi gashushanya. Buri cyapa cyose wanditse ni amahirwe yo kubaka ejo hazaza heza, hubashye, kandi bose bisangamo.”",
    skillsTitle: "Ibyo Nshoboye",
    skillsSubtitle: "Urutonde rw'ubumenyi bwatekerejweho mu mbonera y'ubwiza, isesengura, n'ikoranabuhanga rigezweho",
    skillsDesc_JS: "Kwandika msimbo ikomeye kandi inyeganyega, ES6+, asynchrony igezweho, n'imikoreshereze myiza y'umuvuduko.",
    skillsDesc_React: "Ubwubatsi bwa komponenti zuzuzanya, imicungire y'ihinduka ry'ibihe bikomeye, n'imikoreshereze ya React 19 hooks.",
    skillsDesc_UIUX: "Aesthetic pastel isanzuye, inyandiko zigaragara neza cyane, n'uburyo bworoshye bwo gushushanya ibigezweho.",
    skillsDesc_Blockchain: "Umutekano uhuriweho udaturutse hamwe, amasezerano y'ubwenge (smart contracts), n'isangano rya Web3.",
    skillsDesc_ML: "Gushyira mu bikorwa uburyo bwo kubona amahitamo hakoreshejwe imashini, matrices, n'uburyo bwo kumenya amakuru akomeye.",
    skillsDesc_Networking: "Uburyo amakuru agenda mu miyoboro, kugabanya uduce dutinda mu itumanaho rya interineti, na WebSockets imbona nkubone.",
    skillsDesc_Databases: "Ububiko bw'amakuru bufitanye isano ikomeye, imyubakire y'amavugurura byihuse, no gutanga ibisubizo byoroshye.",
    skillsDesc_DataStructures: "Gucunga no gupanga amakuru muri mudasobwa mu buryo buhanitse (algorithms) hagamijwe gukoresha neza ububiko.",
    skillsDesc_WebDev: "Mbuga nkoranyambaga n'izindi zikora neza kuri buri gikoresho cyose, gukoresha Tailwind isanzuye, no kwizera ko byose bijyanye.",
    projectsTitle: "Imishinga Y'indashyikirwa",
    projectsSubtitle: "Ibyerekanwa by'isura nziza cyane n'uburyo buhanitse bwo gupanga amakuru",
    projectsLivePreview: "Kureba uko ikora",
    projectsViewCode: "Kureba msimbo",
    blogTitle: "Ubwiza mu Bitekerezo",
    blogSubtitle: "Incamake n'isesengura ku buryo bwo kubaka porogaramu, msimbo ihamye, n'ejo hazaza ha blockchain",
    blogReadMore: "Soma Icyegeranyo",
    blogClose: "Subira kuri Blogu",
    contactTitle: "Twandikire",
    contactSubtitle: "Ufite igitekerezo cyiza cyangwa se ikibazo gikomeye dushobora gukoraho? Cyubaka natwe hano.",
    contactFormName: "Amazina Karundura Yanyu",
    contactFormEmail: "Imeri Yanyu",
    contactFormMessage: "Ndagufasha nte se ?",
    contactFormSubmit: "Ohereza Ubutumwa",
    contactFormSending: "Turacyamoherereza...",
    contactFormSuccess: "Ubutumwa bwoherejwe neza cyane! Tuzakwandikira vuba aha.",
    contactPhone: "Telefone",
    contactEmail: "Imeri",
    contactLocationText: "Kigali, Rwanda & Gukorera Kure",
    footerRights: "Uburenganzira bwose burasigasirwa.",
    footerDesignText: "Byashushanyijwe kandi bikorwa neza mu mabara ya pastel na Cyifuzo Anabelle",
    projects: {
      gridvault: {
        title: "Ibikoresho bya Web3 GridVault",
        desc: "Igishushanyo cyiza cyo kubika amakuru hadakoreshejwe ububiko rusange hagakoreshwa cryptology n'amasezerano y'ubwenge. Byakozwe na React muri lavender."
      },
      irisml: {
        title: "Ahantu h'Akazi ha IrisML",
        desc: "Ahantu horoshye ho kwigisha imashini isesengura amakuru y'indabyo ikayazana mu buryo bwa chati nziza za dynamic za D3 SVG."
      },
      pastelspend: {
        title: "Gukoresha Neza Amafaranga PastelSpend",
        desc: "Kuyobora ingengo y'imari mu buryo bwiza cyane bwagufasha gukurikirana inyungu n'ububiko buhamye bw'amafaranga muri database relationnel."
      },
      syncmesh: {
        title: "Protocol Tracker ya SyncMesh",
        desc: "Kureba itumanaho rya interineti rishyira amakuru mu byiciro ryoheza mu buryo bw'ukuri n'imikoreshereze myiza ya algorithms zihuta."
      }
    },
    blog: {
      emotion: {
        title: "Gushushanya n'Umutima: Kuki Ubwiza Bufite Akamaro muri Dev",
        excerpt: "Kuki abahanga mu msimbo batangiye gukoresha amabara ya lavender, umushashara, na pastel? Reka twinjire mu mutima wa soft web UI.",
        content: "Mu myaka ishize, isura ya mbuga zikomeye yarangwaga cyangwa yari igizwe n'imyobo y'umweru gusa cyangwa screen z'umukara zirimo inyandiko z'icyatsi kibisi. Ariko ikoranabuhanga rishya ririmo guhinduka kugaragara neza. Isura nziza igendera ku mabara ya pinki, lavender, n'uduce tfite isura y'uruziga runyuranye, igabanya umunaniro mu mutwe kandi ikorohereza abantu bose gukoresha internet.\n\nMuri iki cyegeranyo, turabera hamwe uko wakuba mbuga nkoranyambaga ukoresheje pastel nziza cyane mu cyerekezo mbonera, tukanashyiraho kureba niba contrast ifite bipimo bifatika by'ubuziranenge 4.5:1.",
        readTime: "Imin 4 yo gusoma",
        category: "Ubwiza muri Dev"
      },
      web3: {
        title: "Gukoresha Web3 hamwe na React 19",
        excerpt: "Icyerekezo cyiza cyo guhuza idasenyuka ya blockchain hamwe n'ububasha bushya bwa komfiyonasi zigezweho.",
        content: "Guhuza database idasenyuka ya decentralized blockchain na React ni bumwe mu bumenyi bwashakwa cyane ku banditsi ba porogaramu muri iki gihe. Kubera ko React 19 ihamya cyane actions za async na transitions runyuranye, gucunga inyandiko za balance muri wallet mu gihe kidatinda byoroheje cyane.\n\nMuri iri sesengura, tureba imikorere y'amasezerano mbonera. Mu kubika amakuru ku ruhande rw'umukoresha hadakoreshejwe gutindana, tugabanya gukoresha processing na polling bigasindagiza umuvuduko mu cyerekezo cy'abakoresha Web3.",
        readTime: "Imin 6 yo gusoma",
        category: "Blockchain"
      },
      networking: {
        title: "Kugabanya Ibitinda mu Miyoboro n'Imikoreshereze ya Grafu",
        excerpt: "Isesengura ry'uko imyubakire y'itumanaho idasanzwe nka grafu yoroshya umuvuduko w'amakuru kuri interineti.",
        content: "Waba warigeze kwibaza uko ubutumwa bwawe bwihuta cyane bugera ku wo ubwoherereje hadashize n'isegonda? Cyose gishingiye kuri algorithms mbonera zishakisha inzira ngufi (Dijkstra's shortest path). Mu buhanzi bw'itumanaho rya interineti, amakuru anyuzwa mu myobora ikoresha grafu zihuta.\n\nIyo dufashe servers nk'utubumbe (vertices) n'imiyoboro y'interineti nk'umurongo (edges), twandika msimbo ya TypeScript ishobora kubisuzuma no kubishushanya. Iri ni ryo banga rya full-stack developer.",
        readTime: "Imin 5 yo gusoma",
        category: "Ubumenyi"
      }
    }
  }
};
