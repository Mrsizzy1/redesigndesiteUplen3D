// Système de traduction complet pour le site UPL (FR, EN, KO)

const translations = {
    fr: {
        // Navigation
        nav: {
            accueil: 'Accueil',
            apropos: 'À propos',
            programmes: 'Programmes',
            admissions: 'Admissions',
            bibliotheque: 'Bibliothèque',
            publications: 'Publications',
            contact: 'Contact',
            recherche: 'Rechercher...',
            portail: 'Portail',
            admissions2026: 'Admissions 2026',
            skipContent: 'Aller au contenu principal',
            frais: 'Frais',
            logoAlt: 'Logo UPL - Université Protestante de Lubumbashi'
        },
        // Page d'accueil
        hero: {
            excellence: 'Excellence académique',
            formons: 'Formons les leaders de demain',
            valeurs: 'valeurs chrétiennes',
            citation: '"Vous connaîtrez la vérité, et la vérité vous affranchira."',
            decouvrir: 'Découvrir nos programmes'
        },
        welcome: {
            eyebrow: 'Accès rapide',
            title: 'Votre prochain pas',
            text: 'Trois portes d\'entrée vers la vie universitaire à l\'UPL.',
            item1Label: 'Candidater',
            item1Desc: 'Inscriptions licence et master — session 2026',
            item2Label: 'Explorer les programmes',
            item2Desc: 'Facultés, filières et plans de cours',
            item3Label: 'Accéder au portail',
            item3Desc: 'Espaces étudiant, enseignant et décanat'
        },
        panels: {
            engagement: 'Engagement communautaire',
            engagementDesc: 'Agir pour et avec les communautés locales.',
            developpement: 'Développement durable',
            developpementDesc: 'Nos actions inspirent un mode de vie responsable.',
            excellence: 'Excellence académique',
            excellenceDesc: 'Formation de qualité pour les leaders de demain.'
        },
        facultéDroit: 'Faculté de droit',
        formations: 'FORMATIONS',
        programmes: {
            titre: 'Nos Programmes d\'études',
            facultéDroit: 'Faculté de Droit',
            heroTitle: 'Nos Programmes d\'études',
            heroSubtitle: '8 facultés d\'excellence pour votre avenir professionnel',
            sectionTitle: 'Nos 8 Facultés',
            voirFiliales: 'Voir filiales et détails',
            voirDetails: 'Voir détails des cours',
            voirPlus: 'Voir plus →',
            pretRejoindre: 'Prêt à rejoindre l\'UPL ?',
            admissionsOuvertes: 'Les admissions pour la session 2026 sont ouvertes.',
            commencerCandidature: 'Commencer ma candidature',
            nousContacter: 'Nous contacter'
        },
        programmeCards: [
            { category: 'Sciences & Technologies', title: 'Sciences informatiques', desc: 'Formation d\'excellence en programmation, développement logiciel et technologies de l\'information.', duration: 'Durées : 4 ans (Génie logiciel, IA, Systèmes) ou 3 ans (Informatique de gestion) · Niveau : Bac' },
            { category: 'Ingénierie', title: 'Polytechnique', desc: 'Formation en ingénierie : électromécanique et sciences et techniques minières.', duration: 'Prépa, puis Bac 1, Bac 2, Bac 3 · 4 ans · Niveau : Ingénieur' },
            { category: 'Architecture', title: 'École d\'architecture', desc: 'Formation en architecture pour concevoir et construire le cadre de vie.', duration: 'Prépa, puis Bac 1, Bac 2, Bac 3 · 4 ans · Niveau : Bac / Grade' },
            { category: 'Sciences de l\'information et communication', title: 'SIC – Sciences de l\'information et communication', desc: 'Maîtrise des technologies de communication et des systèmes d\'information modernes.', duration: 'Durée : 3 ans · Niveau : Bac' },
            { category: 'Lettres', title: 'Langues et Informatiques Appliquées aux affaires et aux Commerces', desc: 'Langues et informatiques appliquées aux affaires et aux commerces.', duration: 'Durée : 3 ans · Niveau : Bac' },
            { category: 'Sciences religieuses', title: 'Théologies', desc: 'Étude approfondie des textes sacrés et formation spirituelle pour le service.', duration: 'Durée : 4 ans · Niveau : Bac' },
            { category: 'Sciences juridiques', title: 'Faculté de droit', desc: 'Licence unique en droit, orientée vers la pratique et l\'éthique chrétienne.', duration: 'Durée : 3 ans · Niveau : Bac' },
            { category: 'Économie & Finance', title: 'Économies', desc: 'Analyse économique et gestion financière pour comprendre les enjeux mondiaux.', duration: 'Durée : 3 ans · Niveau : Bac' }
        ],
        recherche: {
            titre: 'Recherche au service du développement',
            description: 'Nos chercheurs contribuent au développement durable de la RDC et de l\'Afrique centrale à travers des projets innovants et des partenariats stratégiques.',
            voir: 'Voir nos projets'
        },
        evenements: {
            titre: 'Calendrier des événements',
            tous: 'Tous les événements',
            webdiffusions: 'Toutes les webdiffusions'
        },
        newsletter: {
            titre: 'Restez informé',
            description: 'Abonnez-vous à notre newsletter pour recevoir les dernières actualités, événements et informations de l\'UPL.',
            email: 'Votre adresse email',
            abonner: 'S\'abonner',
            succes: 'Merci pour votre abonnement !',
            erreur: 'Une erreur s\'est produite. Veuillez réessayer.'
        },
        // Page Admissions
        admissions: {
            heroTitle: 'Admissions',
            heroSubtitle: 'Rejoignez l\'Université Protestante de Lubumbashi',
            institution: 'Notre institution',
            institutionText1: 'Située au cœur de la ville cuprifère de Lubumbashi, l\'<strong>Université Protestante de Lubumbashi (UPL)</strong> est une institution privée d\'enseignement supérieur agréée depuis 2006 par ordonnance présidentielle. Fondée en 2002, elle s\'est imposée comme l\'une des plus grandes universités privées du Grand Katanga grâce à la qualité de son enseignement, son ouverture sur l\'innovation et ses valeurs chrétiennes solides.',
            institutionText2: 'L\'UPL offre un cadre moderne et attractif : campus sécurisé, infrastructures aux standards internationaux, laboratoires spécialisés, bibliothèque physique et numérique, connexion internet haut débit, outils numériques avancés et bourses d\'excellence pour les étudiants méritants. Elle met l\'étudiant au centre de sa mission de former les cadres et leaders de demain.',
            pourquoi: 'Pourquoi choisir l\'UPL ?',
            formationQualite: 'Formation de qualité',
            formationDesc: 'Formation axée sur la rigueur, la pratique et l\'innovation',
            infrastructures: 'Infrastructures modernes',
            infrastructuresDesc: 'Infrastructures comparables aux standards internationaux',
            bourses: 'Bourses d\'excellence',
            boursesDesc: 'Bourses d\'excellence pour les étudiants méritants',
            assurance: 'Assurance santé & vie',
            assuranceDesc: 'Assurance santé & vie pour tous les étudiants',
            internet: 'Internet haut débit',
            internetDesc: 'Internet haut débit et licence Microsoft 365 offerte (Word, Excel, Teams…)',
            bibliotheque: 'Bibliothèque hybride',
            bibliothequeDesc: 'Bibliothèque hybride (physique et numérique)',
            laboratoires: 'Laboratoires spécialisés',
            laboratoiresDesc: 'Laboratoires spécialisés : IA, IoT, Chimie, Studio multimédia, etc.',
            plateforme: 'Plateforme numérique',
            plateformeDesc: 'Plateforme numérique pour inscriptions, résultats, moyennes et horaires en ligne',
            filieres: 'Nos filières',
            sciencesInfo: 'Sciences Informatiques',
            sciencesInfoList: ['Informatique Appliquée à la gestion des entreprises', 'Génie logiciel', 'Intelligence artificielle', 'Systèmes Informatiques'],
            infoCom: 'Information & Communication',
            infoComList: ['Journalisme & Multimédia', 'Communication des organisations', 'Communication digitale'],
            sciencesEco: 'Sciences Économiques',
            sciencesEcoList: ['Finance et banque', 'Marketing', 'Ressources humaines'],
            lettres: 'Langues et Informatiques Appliquées aux affaires et aux Commerces',
            lettresList: ['Lettres'],
            droit: 'Droit',
            droitList: ['Licence en droit'],
            polytechnique: 'Polytechnique',
            polytechniqueList: ['Électromécanique', 'Génie des matériaux & procédés', 'Géomines'],
            architecture: 'École d\'Architecture',
            architectureDesc: 'Formation complète en architecture.',
            comment: 'Comment s\'inscrire ?',
            commentText: 'L\'UPL propose trois types d\'inscriptions :',
            inscriptionNormale: 'Inscription licence',
            inscriptionNormaleDesc: 'Destinée aux nouveaux étudiants qui débutent en première année de bachelier dans l\'une des filières proposées.',
            inscriptionNormaleLink: '➡ Lien d\'inscription',
            inscriptionSpeciale: 'Inscription spéciale',
            inscriptionSpecialeDesc: 'Réservée aux étudiants transférés d\'une autre université vers l\'UPL, pour intégrer directement la deuxième ou la troisième année de bac.',
            inscriptionSpecialeLink: '➡ Lien d\'inscription',
            master: 'Master',
            masterDesc: 'L\'UPL ouvre également l\'accès au Master 1 en Sciences Économiques & Management, Sciences Informatiques et en Science de l\'Information et de la Communication.',
            masterLink: '➡ Lien d\'inscription',
            frais: 'Frais de scolarité (en USD)',
            autresFrais: 'Autres frais (en USD)',
            faculte: 'FACULTÉ',
            tranche1: 'TRANCHE 1',
            tranche2: 'TRANCHE 2',
            tranche3: 'TRANCHE 3',
            tranche4: 'TRANCHE 4',
            total: 'TOTAL',
            libelle: 'LIBELLÉ',
            montant: 'MONTANT',
            masterNote: '* Le cycle de Master ne concerne que la faculté des Sciences économiques et Management.',
            abreviations: 'Abréviations :',
            sInscrire: 'S\'inscrire →',
            sciencesInfoListHtml: ['Génie logiciel · 4 ans', 'Intelligence artificielle · 4 ans', 'Système informatique · 4 ans', 'Informatique de gestion · 3 ans'],
            infoComListHtml: ['Journalisme & Multimédia', 'Communication des organisations', 'Communication digitale'],
            sciencesEcoListHtml: ['Finance', 'Ressources humaines', 'Marketing'],
            lettresListHtml: ['Lettres'],
            droitListHtml: [
                'Licence en droit (tronc commun, Bac 1 à Bac 3)',
                'Spécialisations au master (ex. droit des affaires, droit public approfondi, droit du numérique, etc.)',
            ],
            polytechniqueListHtml: ['Électromécanique', 'Sciences et techniques minières (Géomines)'],
            architectureListHtml: ['Architecture · 4 ans']
        },
        // Page À propos
        apropos: {
            heroTitle: 'À propos de l\'UPL',
            heroSubtitle: 'Nichée au cœur de la ville cuprifère de Lubumbashi',
            histoire: 'Notre Histoire',
            histoireText1: 'Nichée au cœur de la ville cuprifère de Lubumbashi, l\'Université Protestante de Lubumbashi se classe désormais comme la deuxième plus grande université de la Province du Grand Katanga.',
            histoireText2: 'Chaque jour, cette Université privée s\'agrandit et se transforme pour rivaliser avec les plus prestigieuses institutions universitaires mondiales. Elle figure parmi les joyaux de l\'enseignement supérieur et Universitaire de la République Démocratique du Congo.',
            citation: '"Former aujourd\'hui, bâtir l\'avenir de demain!"',
            comite: 'Comité de gestion',
            comiteText1: 'L\'UPL est dirigée par un comité de gestion dévoué qui veille à l\'excellence académique et au développement institutionnel.',
            comiteText2: 'Notre comité travaille en étroite collaboration avec les facultés, les départements et la communauté étudiante pour assurer une gouvernance transparente et efficace.',
            infrastructures: 'Infrastructures',
            infrastructuresText1: 'L\'UPL dispose d\'infrastructures modernes et bien équipées pour offrir un environnement d\'apprentissage optimal.',
            infrastructuresText2: 'Nos installations comprennent des salles de cours modernes, des laboratoires équipés, une bibliothèque bien fournie, et des espaces communs pour la vie étudiante.',
            excellence: 'Excellence',
            excellenceText1: 'L\'UPL s\'engage à offrir une éducation de qualité supérieure qui forme des leaders compétents et éthiques.',
            excellenceText2: 'Notre approche pédagogique combine excellence académique et valeurs chrétiennes pour un développement intégral de nos étudiants.',
            mission: 'Notre Mission',
            missionText1: 'Engagée dans une dynamique de progrès et résolue à offrir à la jeunesse congolaise un cadre favorable à son épanouissement moral et intellectuel, l\'UPL réaffirme son attachement à la vision nationale de développement par l\'éducation.',
            missionText2: 'Elle compte sur le soutien crucial du Gouvernement Congolais, qui a fait de l\'éducation et de la formation universitaire et professionnelle une priorité stratégique et incontournable pour l\'avenir du pays.',
            recteur: 'Le Recteur de l\'UPL'
        },
        // Page Bibliothèque
        bibliotheque: {
            heroTitle: 'Bibliothèque',
            heroSubtitle: 'Ressources et services documentaires'
        },
        // Page Publications
        publications: {
            heroTitle: 'Publications',
            heroSubtitle: 'Recherche et production scientifique',
            erreurChargement: 'Erreur lors du chargement des articles.',
            aucunArticle: 'Aucun article disponible pour le moment.'
        },
        // Page Contact
        contact: {
            heroTitle: 'Contact',
            heroSubtitle: 'Contactez-nous'
        },
        // Page FAQ
        faq: {
            heroTitle: 'FAQ',
            heroSubtitle: 'Questions fréquemment posées'
        },
        // Page Corps professoral
        corpsProfessoral: {
            heroTitle: 'Corps professoral',
            heroSubtitle: 'Nos enseignants et chercheurs'
        },
        // Pages manquantes
        projets: {
            heroTitle: 'Nos Projets',
            heroSubtitle: 'Innovation, Recherche et Développement au service de la nation',
            rechercheTitle: 'Projets de Recherche',
            chargement: 'Chargement des projets...',
            campusTitle: 'Développement du Campus',
            campusText: 'L\'UPL investit massivement dans ses infrastructures pour offrir aux étudiants et aux chercheurs un cadre de travail moderne et performant.',
            complexeTitle: 'Nouveau Complexe Polytechnique',
            complexeDesc: 'Un bâtiment bioclimatique de 3 étages abritant des laboratoires de pointe et des ateliers de prototypage.',
            biblioTitle: 'Extension de la Bibliothèque Numérique',
            biblioDesc: 'Mise en place d\'un hub technologique avec accès à plus de 50 000 ressources académiques en ligne.',
            auditoriumTitle: 'Auditorium Christian Mwando',
            auditoriumDesc: 'Modernisation de l\'amphithéâtre principal avec systèmes audio-visuels de dernière génération.',
            engagementTitle: 'Engagement Communautaire',
            partenariatsTitle: 'Partenariats Stratégiques',
            partenariatsText: 'Des collaborations avec des institutions internationales et des entreprises locales pour renforcer l\'impact de nos projets.',
            cliniqueJuridiqueTitle: 'Clinique Juridique Gratuite',
            cliniqueJuridiqueText: 'Nos étudiants en droit, encadrés par des professeurs et des avocats, offrent des conseils juridiques gratuits aux populations les plus démunies de Lubumbashi.',
            casTraites: 'Cas traités',
            quartiersCouverts: 'Quartiers couverts',
            contactProjetTitle: 'Vous avez un projet ou un partenariat ?',
            contactProjetDesc: 'Nous sommes toujours ouverts aux nouvelles collaborations et aux idées innovantes.',
            contactProjetBtn: 'Contactez le Bureau des Projets',
            erreurChargement: 'Erreur lors du chargement des projets.',
            aucunProjet: 'Aucun projet à afficher pour le moment.',
            details: 'Détails'
        },
        evenements: {
            titre: 'Calendrier des événements',
            tous: 'Tous les événements',
            webdiffusions: 'Toutes les webdiffusions',
            heroTitle: 'Événements',
            heroSubtitle: 'Découvrez notre calendrier d\'activités académiques et culturelles',
            aVenir: 'Événements à venir',
            passes: 'Événements passés',
            aucunEvenement: 'Aucun événement prévu pour le moment.',
            seminaires: 'Séminaires',
            conferences: 'Conférences',
            workshops: 'Ateliers',
            culturels: 'Événements culturels',
            erreurChargement: 'Erreur lors du chargement des événements.'
        },
        portail: {
            heroTitle: 'Portail Étudiant',
            heroSubtitle: 'Accédez à vos services en ligne',
            connexion: 'Connexion',
            email: 'Adresse email',
            motDePasse: 'Mot de passe',
            seConnecter: 'Se connecter',
            motDePasseOublie: 'Mot de passe oublié ?',
            creerCompte: 'Créer un compte',
            services: 'Services disponibles',
            resultats: 'Résultats académiques',
            emploiTemps: 'Emploi du temps',
            bibliotheque: 'Bibliothèque numérique',
            forums: 'Forums de discussion'
        },
        sitemap: {
            heroTitle: 'Plan du Site',
            heroSubtitle: 'Navigation complète du site UPL',
            pagesPrincipales: 'Pages principales',
            sections: 'Sections du site',
            liensUtiles: 'Liens utiles'
        },
        politiqueConfidentialite: {
            heroTitle: 'Politique de Confidentialité',
            heroSubtitle: 'Comment nous protégeons vos données',
            introduction: 'Cette politique décrit comment nous collectons, utilisons et protégeons vos informations personnelles.',
            donnees: 'Données collectées',
            utilisation: 'Utilisation des données',
            protection: 'Protection des données',
            contact: 'Contact pour la confidentialité'
        },
        mentionsLegales: {
            heroTitle: 'Mentions Légales',
            heroSubtitle: 'Informations légales du site',
            editeur: 'Éditeur du site',
            directeur: 'Directeur de la publication',
            hebergement: 'Hébergement',
            propriete: 'Propriété intellectuelle'
        },
        corpsProfessoral: {
            heroTitle: 'Corps Professoral',
            heroSubtitle: 'Nos enseignants et chercheurs',
            presentation: 'Découvrez notre équipe académique',
            recherche: 'Domaines de recherche',
            publications: 'Publications récentes',
            contact: 'Contacter un professeur'
        },
        faq: {
            heroTitle: 'FAQ',
            heroSubtitle: 'Questions fréquemment posées',
            inscription: 'Inscription et admission',
            programmes: 'Programmes d\'études',
            vieEtudiante: 'Vie étudiante',
            services: 'Services et support',
            inscriptionQ: 'Comment puis-je m\'inscrire à l\'UPL ?',
            inscriptionR: 'Pour vous inscrire à l\'UPL, vous devez d\'abord remplir le formulaire en ligne disponible sur notre site d\'admissions.',
            fraisQ: 'Quels sont les frais de scolarité ?',
            fraisR: 'Les frais de scolarité varient selon les facultés et les programmes. Consultez notre page admissions pour plus de détails.',
            logementQ: 'L\'UPL propose-t-elle des logements ?',
            logementR: 'Oui, l\'UPL dispose d\'un résidentiel pour les étudiants avec des installations modernes.',
            boursesQ: 'Comment obtenir une bourse ?',
            boursesR: 'Les bourses sont attribuées sur la base des résultats académiques et des besoins financiers. Contactez le service des admissions.',
            equivalencesQ: 'Comment faire valider des équivalences ?',
            equivalencesR: 'Les demandes d\'équivalence sont examinées par le conseil académique. Soumettez vos relevés de notes.'
        },
        bibliothèque: {
            heroTitle: 'Bibliothèque',
            heroSubtitle: 'Ressources documentaires et services',
            ressources: 'Ressources disponibles',
            catalogue: 'Catalogue en ligne',
            bases: 'Bases de données',
            horaires: 'Horaires d\'ouverture',
            services: 'Services proposés'
        },
        partenariats: {
            heroTitle: 'Partenariats',
            heroSubtitle: 'Collaborations et alliances stratégiques',
            internationaux: 'Partenariats internationaux',
            locaux: 'Partenaires locaux',
            entreprises: 'Entreprises partenaires',
            opportunes: 'Opportunités de partenariat'
        },
        galerie: {
            heroTitle: 'Galerie',
            heroSubtitle: 'Découvrez la vie à l\'UPL en images',
            campus: 'Vie du campus',
            evenements: 'Événements',
            infrastructures: 'Infrastructures',
            sport: 'Activités sportives'
        },
        carrieres: {
            heroTitle: 'Carrières',
            heroSubtitle: 'Rejoignez notre équipe',
            offres: 'Offres d\'emploi',
            postuler: 'Comment postuler',
            benefices: 'Avantages de travailler à l\'UPL',
            culture: 'Culture d\'entreprise'
        },
        recherche: {
            titre: 'Recherche au service du développement',
            description: 'Nos chercheurs contribuent au développement durable de la RDC et de l\'Afrique centrale à travers des projets innovants et des partenariats stratégiques.',
            voir: 'Voir nos projets',
            heroTitle: 'Recherche',
            heroSubtitle: 'Innovation et découvertes',
            projets: 'Projets de recherche',
            publications: 'Publications scientifiques',
            laboratoires: 'Nos laboratoires',
            collaborations: 'Collaborations'
        },
        vieEtudiante: {
            heroTitle: 'Vie Étudiante',
            heroSubtitle: 'Une expérience universitaire enrichissante',
            associations: 'Associations étudiantes',
            sport: 'Activités sportives',
            culture: 'Activités culturelles',
            services: 'Services étudiants'
        },
        frais: {
            heroTitle: 'Frais de scolarité et autres frais',
            heroSubtitle: 'Tarifs et frais annexes à l\'UPL',
            fraisScolarite: 'Frais de scolarité (BAC 1)',
            autresFrais: 'Autres frais',
            faculte: 'FACULTÉ',
            tranche1: 'TRANCHE 1',
            tranche2: 'TRANCHE 2',
            tranche3: 'TRANCHE 3',
            tranche4: 'TRANCHE 4',
            total: 'TOTAL',
            libelle: 'LIBELLÉ',
            montant: 'MONTANT',
            masterNote: '* Le cycle de Master ne concerne que la faculté des Sciences économiques et Management.',
            abreviations: 'Abréviations :',
            info: 'INFO: Sciences Informatiques',
            sic: 'SIC: Sciences de l\'information et communication',
            sem: 'SEM: Sciences économiques et Management',
            lsh: 'LSH: Langues et Informatiques Appliquées aux affaires et aux Commerces',
            drt: 'DRT: Droit',
            poly: 'POLY: Polytechniques',
            archi: 'ARCHI: Architecture'
        },
        page404: {
            erreur: 'Erreur',
            titre: 'Page non trouvée',
            description: 'Désolé, la page que vous recherchez n\'existe pas ou a été déplacée.',
            accueil: 'Retour à l\'accueil',
            planSite: 'Plan du site'
        },
        // Traductions des facultés
        faculte: {
            presentation: 'Présentation',
            nosFilieres: 'Nos Filières',
            programme: 'Programme',
            structureEtudes: 'Structure des études',
            voirConditions: 'Voir les conditions d\'admission',
            contacterFaculte: 'Contacter la faculté',
            pretRejoindre: 'Prêt à rejoindre la filière ?',
            admissionsOuvertes: 'Les admissions pour la session 2026 sont ouvertes.',
            stats: {
                etudiants: 'Étudiants inscrits',
                enseignants: 'Enseignants chercheurs',
                laboratoires: 'Laboratoires modernes',
                insertion: "Taux d'insertion"
            }
        },
        sciencesInfo: {
            heroTitle: 'Sciences Informatiques',
            heroSubtitle: "Formation d'excellence en programmation, développement logiciel et technologies de l'information.",
            presentationTitle: 'Formez-vous aux métiers du numérique',
            presentationText1: "La faculté des Sciences Informatiques de l'UPL propose une formation complète et moderne qui prépare les étudiants aux défis technologiques actuels et futurs.",
            presentationText2: 'Notre programme combine théorie solide et pratique intensive, avec des laboratoires équipés et des projets réels en partenariat avec des entreprises.',
            specialites: ['Génie Logiciel', 'Intelligence Artificielle', 'Systèmes & Réseaux', 'Informatique de Gestion'],
            specialitesDesc: ['4 ans - Développement d\'applications et software engineering', '4 ans - Machine learning, deep learning et data science', '4 ans - Administration système et cybersécurité', '3 ans - SI et management des entreprises'],
            annee1: 'Bac 1 - Fondamentaux',
            annee2: 'Bac 2 - Approfondissement',
            annee3: 'Bac 3 - Spécialisation',
            annee4: 'Bac 4 - Master 1 (Options 4 ans)'
        },
        polytechnique: {
            heroTitle: 'Polytechnique',
            heroSubtitle: "Formation d'ingénieurs en électromécanique et sciences des matériaux.",
            presentationTitle: 'Devenez ingénieur de référence',
            presentationText1: "La faculté Polytechnique de l'UPL forme des ingénieurs compétents et innovants dans les domaines de l'électromécanique et des sciences des matériaux.",
            presentationText2: "Notre formation allie théorie de pointe et pratique industrielle, avec des laboratoires modernes et des stages en entreprise.",
            specialites: ['Électromécanique', 'Sciences des Matériaux', 'Énergies Renouvelables', 'Mécatronique'],
            specialitesDesc: ['Conception et maintenance des systèmes électromécaniques', 'Étude et transformation des matériaux', 'Solutions énergétiques durables', 'Systèmes automatisés et robotique']
        },
        architecture: {
            heroTitle: 'École d\'Architecture',
            heroSubtitle: "Formation en architecture pour concevoir et construire le cadre de vie de demain.",
            presentationTitle: 'Construisez votre avenir',
            presentationText1: "L'École d'Architecture de l'UPL forme des architectes créatifs et responsables, capables de concevoir des espaces durables et innovants.",
            presentationText2: "Notre programme intègre design, technique et durabilité environnementale, avec des ateliers pratiques et des projets réels.",
            specialites: ['Architecture Intérieure', 'Urbanisme', 'Design d\'Espace', 'Patrimoine et Réhabilitation'],
            specialitesDesc: ['Aménagement intérieur et scénographie', 'Planification urbaine durable', 'Design environnemental', 'Restauration du patrimoine bâti']
        },
        sic: {
            heroTitle: 'SIC - Sciences de l\'Information',
            heroSubtitle: "Maîtrise des technologies de communication et des systèmes d'information modernes.",
            presentationTitle: 'Maîtrisez l\'information et la communication',
            presentationText1: "La faculté SIC forme des professionnels capables de créer, gérer et diffuser l'information dans un monde numérique en constante évolution.",
            presentationText2: "Notre formation couvre le journalisme multimédia, la communication digitale et la gestion des systèmes d'information.",
            specialites: ['Journalisme Multimédia', 'Communication Digitale', 'Relations Publiques', 'Documentation'],
            specialitesDesc: ['Presse écrite, radio, télévision et web', 'Stratégies de communication sur les réseaux sociaux', 'Gestion de l\'image et des médias', 'Gestion de l\'information et archives']
        },
        languesAffaires: {
            heroTitle: 'Langues et Informatiques Appliquées aux affaires et aux Commerces',
            heroSubtitle: 'Une filière unique : Lettres.',
            presentationTitle: 'Faculté de Langues et Informatiques Appliquées aux affaires et aux Commerces',
            presentationText1: "La faculté de Langues et Informatiques Appliquées aux affaires et aux Commerces de l'UPL propose une filière unique, Lettres, orientée vers les langues et les outils numériques appliqués aux affaires et au commerce.",
            presentationText2: "La formation allie expression, culture générale et compétences professionnelles pour évoluer dans un environnement économique et international.",
            specialites: ['Lettres'],
            specialitesDesc: ['3 ans — Langues et informatiques appliquées aux affaires et aux commerces']
        },
        theologie: {
            heroTitle: 'Théologie',
            heroSubtitle: "Étude approfondie des textes sacrés et formation spirituelle pour le service.",
            presentationTitle: "Formez-vous au service de l'Église",
            presentationText1: "La faculté de Théologie de l'UPL forme des théologiens et des pasteurs engagés, ancrés dans la tradition protestante et ouverts aux défis contemporains.",
            presentationText2: "Notre formation intègre exégèse biblique, histoire du christianisme et pratique pastorale.",
            specialites: ['Exégèse Biblique', 'Histoire du Christianisme', 'Pratique Pastorale', 'Missiologie'],
            specialitesDesc: ['Analyse approfondie des textes sacrés', 'Des origines à nos jours', 'Accompagnement spirituel et communautaire', 'Théologie et pratique missionnaire']
        },
        droit: {
            heroTitle: 'Droit',
            heroSubtitle: "Licence unique en droit ; spécialisations au master.",
            presentationTitle: 'Devenez acteur du monde juridique',
            presentationText1: "La faculté de Droit de l'UPL forme des juristes compétents, avec une approche éthique et professionnelle.",
            presentationText2: "Notre programme de licence offre un tronc commun solide ; les mises en situation pratiques complètent la formation.",
            specialites: ['Droit'],
            specialitesDesc: ['Licence en droit (Bac 1 à Bac 3)']
        },
        economie: {
            heroTitle: 'Économie',
            heroSubtitle: "Analyse économique et gestion financière pour comprendre les enjeux mondiaux.",
            presentationTitle: 'Maîtrisez les sciences économiques',
            presentationText1: "La faculté d'Économie de l'UPL forme des économistes et gestionnaires capables d'analyser et d'agir dans un monde complexe en mutation.",
            presentationText2: "Notre formation allie théorie économique solide et compétences managériales, avec une ouverture internationale.",
            specialites: ['Analyse Économique', 'Finance', 'Marketing', 'Gestion des Ressources Humaines'],
            specialitesDesc: ['Macro et microéconomie appliquées', 'Marchés financiers et gestion de portefeuille', 'Stratégies commerciales et études de marché', 'Développement des talents et organisation']
        },
        footer: {
            questions: 'Des questions?',
            copyright: '© 2026 Université Protestante de Lubumbashi. Tous droits réservés.',
            decret: 'DÉCRET N°06/0106 DU 12 JUIN 2006',
            uplName: 'Université Protestante de Lubumbashi',
            address: '2179, Av. 30 Juin Coin Kimbangu',
            city: 'C/Lubumbashi, Haut-Katanga, RDC',
            phone: 'Téléphone:',
            email: 'Email:',
            uplLogin: 'UPL Login',
            espaceEtudiant: 'Espace étudiant',
            enseignant: 'Enseignant',
            administration: 'Administration',
            portailDecanat: 'Portail décanat',
            webmail: 'Webmail',
            orientationInscription: 'Orientation & Inscription',
            fraisScolarite: 'Frais de scolarité',
            documents: 'Documents',
            aPropos: 'À propos',
            notreHistoire: 'Notre Histoire',
            comiteGestion: 'Comité de gestion',
            infrastructures: 'Infrastructures',
            bibliotheque: 'Bibliothèque',
            publications: 'Publications',
            nosProjets: 'Nos Projets',
            evenements: 'Événements',
            mesuresUrgence: 'MESURES D\'URGENCE',
            suivezNous: 'Suivez-nous',
            villeLubumbashi: 'Ville de Lubumbashi',
            admissions: 'Admissions',
            cgu: 'Conditions générales d\'utilisation',
            confidentialite: 'Confidentialité',
            mentionsLegales: 'Mentions légales',
            planDuSite: 'Plan du site',
            tousDroitsReserves: 'Tous droits réservés',
            callPrompt: 'Composer le'
        }
    },
    en: {
        nav: {
            accueil: 'Home',
            apropos: 'About',
            programmes: 'Programs',
            admissions: 'Admissions',
            bibliotheque: 'Library',
            publications: 'Publications',
            contact: 'Contact',
            recherche: 'Search...',
            portail: 'Portal',
            admissions2026: 'Admissions 2026',
            skipContent: 'Skip to main content',
            frais: 'Tuition',
            logoAlt: 'Logo UPL - Protestant University of Lubumbashi'
        },
        hero: {
            excellence: 'Academic excellence',
            formons: 'Forming tomorrow\'s leaders',
            valeurs: 'Christian values',
            citation: '"You will know the truth, and the truth will set you free."',
            decouvrir: 'Discover our programs'
        },
        programmes: {
            titre: 'Our Study Programs',
            facultéDroit: 'Faculty of Law',
            heroTitle: 'Our Study Programs',
            heroSubtitle: '8 faculties of excellence for your professional future',
            sectionTitle: 'Our 8 Faculties',
            voirFiliales: 'View branches and course details',
            voirDetails: 'View course details',
            voirPlus: 'See more →',
            pretRejoindre: 'Ready to join UPL?',
            admissionsOuvertes: 'Admissions for the 2026 session are open.',
            commencerCandidature: 'Start my application',
            nousContacter: 'Contact us'
        },
        programmeCards: [
            { category: 'Sciences & Technology', title: 'Computer Science', desc: 'Excellence in programming, software development and information technology.', duration: '4 years (Software Engineering, AI, Systems) or 3 years (Business IT) · Degree: Bachelor' },
            { category: 'Engineering', title: 'Polytechnic', desc: 'Engineering: electromechanics and mining sciences and technologies.', duration: 'Prep, then Year 1, 2, 3 · 4 years · Degree: Engineer' },
            { category: 'Architecture', title: 'School of Architecture', desc: 'Architecture training to design and build the living environment.', duration: 'Prep, then Year 1, 2, 3 · 4 years · Degree: Bachelor' },
            { category: 'Information and Communication Sciences', title: 'SIC – Information and Communication Sciences', desc: 'Mastering communication technologies and modern information systems.', duration: 'Duration: 3 years · Degree: Bachelor' },
            { category: 'Letters', title: 'Languages and Applied Computing for Business and Commerce', desc: 'Languages and computing applied to business and commerce.', duration: 'Duration: 3 years · Degree: Bachelor' },
            { category: 'Religious Sciences', title: 'Theology', desc: 'In-depth study of sacred texts and spiritual formation for service.', duration: 'Duration: 4 years · Degree: Bachelor' },
            { category: 'Legal Sciences', title: 'Faculty of Law', desc: 'Single bachelor\'s degree in law, oriented towards practice and Christian ethics.', duration: 'Duration: 3 years · Degree: Bachelor' },
            { category: 'Economics & Finance', title: 'Economics', desc: 'Economic analysis and financial management to understand global issues.', duration: 'Duration: 3 years · Degree: Bachelor' }
        ],
        welcome: {
            eyebrow: 'Quick access',
            title: 'Your next step',
            text: 'Three gateways into university life at UPL.',
            item1Label: 'Apply',
            item1Desc: 'Bachelor\'s and master\'s admissions — 2026 session',
            item2Label: 'Explore programmes',
            item2Desc: 'Faculties, tracks and course plans',
            item3Label: 'Open the portal',
            item3Desc: 'Student, faculty and dean\'s office spaces'
        },
        panels: {
            engagement: 'Community engagement',
            engagementDesc: 'Acting for and with local communities.',
            developpement: 'Sustainable development',
            developpementDesc: 'Our actions inspire a responsible way of life.',
            excellence: 'Academic excellence',
            excellenceDesc: 'Quality training for tomorrow\'s leaders.'
        },
        formations: 'FORMATIONS',
        visite3d: {
            badge: 'Nouveau',
            titre: 'Visite virtuelle 3D',
            description: 'Explorez notre campus universitaire en réalité virtuelle. Découvrez nos infrastructures, nos salles de classe et nos laboratoires depuis chez vous.',
            bouton: 'Lancer la visite 3D'
        },
        recherche: {
            titre: 'Research for Development',
            description: 'Our researchers contribute to the sustainable development of the DRC and Central Africa through innovative projects and strategic partnerships.',
            voir: 'View our projects'
        },
        evenements: {
            titre: 'Events Calendar',
            tous: 'All events',
            webdiffusions: 'All webcasts'
        },
        newsletter: {
            titre: 'Stay informed',
            description: 'Subscribe to our newsletter to receive the latest news, events and information from UPL.',
            email: 'Your email address',
            abonner: 'Subscribe',
            succes: 'Thank you for your subscription!',
            erreur: 'An error occurred. Please try again.'
        },
        admissions: {
            heroTitle: 'Admissions',
            heroSubtitle: 'Join the Protestant University of Lubumbashi',
            institution: 'Our Institution',
            institutionText1: 'Located in the heart of the copper city of Lubumbashi, the <strong>Protestant University of Lubumbashi (UPL)</strong> is a private higher education institution accredited since 2006 by presidential decree. Founded in 2002, it has established itself as one of the largest private universities in Greater Katanga thanks to the quality of its teaching, its openness to innovation and its strong Christian values.',
            institutionText2: 'UPL offers a modern and attractive environment: secure campus, infrastructure meeting international standards, specialized laboratories, physical and digital library, high-speed internet connection, advanced digital tools and excellence scholarships for deserving students. It places the student at the center of its mission to train the executives and leaders of tomorrow.',
            pourquoi: 'Why choose UPL?',
            formationQualite: 'Quality Training',
            formationDesc: 'Training focused on rigor, practice and innovation',
            infrastructures: 'Modern Infrastructure',
            infrastructuresDesc: 'Infrastructure comparable to international standards',
            bourses: 'Excellence Scholarships',
            boursesDesc: 'Excellence scholarships for deserving students',
            assurance: 'Health & Life Insurance',
            assuranceDesc: 'Health & life insurance for all students',
            internet: 'High-Speed Internet',
            internetDesc: 'High-speed internet and Microsoft 365 license included (Word, Excel, Teams…)',
            bibliotheque: 'Hybrid Library',
            bibliothequeDesc: 'Hybrid library (physical and digital)',
            laboratoires: 'Specialized Laboratories',
            laboratoiresDesc: 'Specialized laboratories: AI, IoT, Chemistry, Multimedia Studio, etc.',
            plateforme: 'Digital Platform',
            plateformeDesc: 'Digital platform for online registration, results, grades and schedules',
            filieres: 'Our Programs',
            sciencesInfo: 'Computer Science',
            sciencesInfoList: ['IT Applied to Business Management', 'Software Engineering', 'Artificial Intelligence', 'Information Systems'],
            infoCom: 'Information & Communication',
            infoComList: ['Journalism & Multimedia', 'Organizational Communication', 'Digital Communication'],
            sciencesEco: 'Economic Sciences',
            sciencesEcoList: ['Finance and Banking', 'Marketing', 'Human Resources'],
            lettres: 'Languages and Applied Computing for Business and Commerce',
            lettresList: ['Letters'],
            droit: 'Law',
            droitList: ['Bachelor\'s in Law'],
            polytechnique: 'Polytechnic',
            polytechniqueList: ['Electromechanics', 'Materials & Process Engineering', 'Geomining'],
            architecture: 'School of Architecture',
            architectureDesc: 'Complete architecture training.',
            comment: 'How to apply?',
            commentText: 'UPL offers three types of registration:',
            inscriptionNormale: 'Bachelor\'s Registration',
            inscriptionNormaleDesc: 'For new students starting their first year of bachelor\'s degree in one of the offered programs.',
            inscriptionNormaleLink: '➡ Registration link',
            inscriptionSpeciale: 'Special Registration',
            inscriptionSpecialeDesc: 'For students transferred from another university to UPL, to directly enter the second or third year of bachelor\'s degree.',
            inscriptionSpecialeLink: '➡ Registration link',
            master: 'Master',
            masterDesc: 'UPL also offers access to Master 1 in Economic Sciences & Management, Computer Science and Information and Communication Science.',
            masterLink: '➡ Registration link',
            frais: 'Tuition Fees (in USD)',
            autresFrais: 'Other Fees (in USD)',
            faculte: 'FACULTY',
            tranche1: 'INSTALLMENT 1',
            tranche2: 'INSTALLMENT 2',
            tranche3: 'INSTALLMENT 3',
            tranche4: 'INSTALLMENT 4',
            total: 'TOTAL',
            libelle: 'DESCRIPTION',
            montant: 'AMOUNT',
            masterNote: '* The Master cycle only concerns the Faculty of Economic Sciences and Management.',
            abreviations: 'Abbreviations:',
            sInscrire: 'Register →',
            sciencesInfoListHtml: ['Software Engineering · 4 years', 'Artificial Intelligence · 4 years', 'Information Systems · 4 years', 'Business IT · 3 years'],
            infoComListHtml: ['Journalism & Multimedia', 'Organizational Communication', 'Digital Communication'],
            sciencesEcoListHtml: ['Finance', 'Human Resources', 'Marketing'],
            lettresListHtml: ['Letters'],
            droitListHtml: [
                'Bachelor\'s in Law (common curriculum, Years 1–3)',
                'Master-level specializations (e.g. business law, advanced public law, digital law, etc.)',
            ],
            polytechniqueListHtml: ['Electromechanics', 'Mining Sciences and Techniques (Geomines)'],
            architectureListHtml: ['Architecture · 4 years']
        },
        apropos: {
            heroTitle: 'About UPL',
            heroSubtitle: 'Nestled in the heart of the copper city of Lubumbashi',
            histoire: 'Our History',
            histoireText1: 'Nestled in the heart of the copper city of Lubumbashi, the Protestant University of Lubumbashi now ranks as the second largest university in Greater Katanga Province.',
            histoireText2: 'Every day, this private university grows and transforms to compete with the world\'s most prestigious university institutions. It is among the jewels of higher education in the Democratic Republic of Congo.',
            citation: '"Train today, build tomorrow\'s future!"',
            comite: 'Management Committee',
            comiteText1: 'UPL is led by a dedicated management committee that ensures academic excellence and institutional development.',
            comiteText2: 'Our committee works closely with faculties, departments and the student community to ensure transparent and effective governance.',
            infrastructures: 'Infrastructure',
            infrastructuresText1: 'UPL has modern and well-equipped infrastructure to provide an optimal learning environment.',
            infrastructuresText2: 'Our facilities include modern classrooms, equipped laboratories, a well-stocked library, and common spaces for student life.',
            excellence: 'Excellence',
            excellenceText1: 'UPL is committed to providing superior education that trains competent and ethical leaders.',
            excellenceText2: 'Our pedagogical approach combines academic excellence and Christian values for the integral development of our students.',
            mission: 'Our Mission',
            missionText1: 'Committed to progress and determined to offer Congolese youth a framework conducive to their moral and intellectual development, UPL reaffirms its attachment to the national vision of development through education.',
            missionText2: 'It counts on the crucial support of the Congolese Government, which has made education and university and professional training a strategic and essential priority for the country\'s future.',
            recteur: 'UPL Chancellor'
        },
        bibliotheque: {
            heroTitle: 'Library',
            heroSubtitle: 'Documentary resources and services'
        },
        publications: {
            heroTitle: 'Publications',
            heroSubtitle: 'Research and scientific production',
            erreurChargement: 'Error loading articles.',
            aucunArticle: 'No articles available at this time.'
        },
        contact: {
            heroTitle: 'Contact',
            heroSubtitle: 'Contact us'
        },
        faq: {
            heroTitle: 'FAQ',
            heroSubtitle: 'Frequently Asked Questions'
        },
        corpsProfessoral: {
            heroTitle: 'Faculty',
            heroSubtitle: 'Our teachers and researchers'
        },
        // Missing pages translations
        projets: {
            heroTitle: 'Our Projects',
            heroSubtitle: 'Innovation, Research and Development in service of the nation',
            rechercheTitle: 'Research Projects',
            chargement: 'Loading projects...',
            campusTitle: 'Campus Development',
            campusText: 'UPL is investing massively in its infrastructure to offer students and researchers a modern and efficient working environment.',
            complexeTitle: 'New Polytechnic Complex',
            complexeDesc: 'A 3-story bioclimatic building housing state-of-the-art laboratories and prototyping workshops.',
            biblioTitle: 'Digital Library Extension',
            biblioDesc: 'Setting up a technology hub with access to more than 50,000 online academic resources.',
            auditoriumTitle: 'Christian Mwando Auditorium',
            auditoriumDesc: 'Modernization of the main amphitheater with latest generation audio-visual systems.',
            engagementTitle: 'Community Engagement',
            partenariatsTitle: 'Strategic Partnerships',
            partenariatsText: 'Collaborations with international institutions and local companies to strengthen the impact of our projects.',
            cliniqueJuridiqueTitle: 'Free Legal Clinic',
            cliniqueJuridiqueText: 'Our law students, supervised by professors and lawyers, provide free legal advice to the most vulnerable populations in Lubumbashi.',
            casTraites: 'Cases handled',
            quartiersCouverts: 'Neighborhoods covered',
            contactProjetTitle: 'Have a project or partnership?',
            contactProjetDesc: 'We are always open to new collaborations and innovative ideas.',
            contactProjetBtn: 'Contact the Projects Office',
            erreurChargement: 'Error loading projects.',
            aucunProjet: 'No projects to display at this time.',
            details: 'Details'
        },
        evenements: {
            titre: 'Events Calendar',
            tous: 'All events',
            webdiffusions: 'All webcasts',
            heroTitle: 'Events',
            heroSubtitle: 'Discover our calendar of academic and cultural activities',
            aVenir: 'Upcoming Events',
            passes: 'Past Events',
            aucunEvenement: 'No events scheduled at the moment.',
            seminaires: 'Seminars',
            conferences: 'Conferences',
            workshops: 'Workshops',
            culturels: 'Cultural Events',
            erreurChargement: 'Error loading events.'
        },
        portail: {
            heroTitle: 'Student Portal',
            heroSubtitle: 'Access your online services',
            connexion: 'Login',
            email: 'Email address',
            motDePasse: 'Password',
            seConnecter: 'Sign in',
            motDePasseOublie: 'Forgot password?',
            creerCompte: 'Create an account',
            services: 'Available Services',
            resultats: 'Academic Results',
            emploiTemps: 'Schedule',
            bibliotheque: 'Digital Library',
            forums: 'Discussion Forums'
        },
        sitemap: {
            heroTitle: 'Sitemap',
            heroSubtitle: 'Complete navigation of the UPL website',
            pagesPrincipales: 'Main pages',
            sections: 'Site sections',
            liensUtiles: 'Useful links'
        },
        politiqueConfidentialite: {
            heroTitle: 'Privacy Policy',
            heroSubtitle: 'How we protect your data',
            introduction: 'This policy describes how we collect, use and protect your personal information.',
            donnees: 'Collected data',
            utilisation: 'Data usage',
            protection: 'Data protection',
            contact: 'Privacy contact'
        },
        mentionsLegales: {
            heroTitle: 'Legal Notices',
            heroSubtitle: 'Website legal information',
            editeur: 'Site publisher',
            directeur: 'Publication director',
            hebergement: 'Hosting',
            propriete: 'Intellectual property'
        },
        corpsProfessoral: {
            heroTitle: 'Faculty',
            heroSubtitle: 'Our teachers and researchers',
            presentation: 'Discover our academic team',
            recherche: 'Research areas',
            publications: 'Recent publications',
            contact: 'Contact a professor'
        },
        faq: {
            heroTitle: 'FAQ',
            heroSubtitle: 'Frequently Asked Questions',
            inscription: 'Registration and admission',
            programmes: 'Study programs',
            vieEtudiante: 'Student life',
            services: 'Services and support',
            inscriptionQ: 'How can I register at UPL?',
            inscriptionR: 'To register at UPL, you must first fill out the online form available on our admissions website.',
            fraisQ: 'What are the tuition fees?',
            fraisR: 'Tuition fees vary by faculty and program. Check our admissions page for more details.',
            logementQ: 'Does UPL offer housing?',
            logementR: 'Yes, UPL has a student residence with modern facilities.',
            boursesQ: 'How can I get a scholarship?',
            boursesR: 'Scholarships are awarded based on academic performance and financial need. Contact the admissions office.',
            equivalencesQ: 'How to validate equivalences?',
            equivalencesR: 'Equivalence requests are reviewed by the academic council. Submit your transcripts.'
        },
        bibliothèque: {
            heroTitle: 'Library',
            heroSubtitle: 'Documentary resources and services',
            ressources: 'Available resources',
            catalogue: 'Online catalog',
            bases: 'Databases',
            horaires: 'Opening hours',
            services: 'Offered services'
        },
        partenariats: {
            heroTitle: 'Partnerships',
            heroSubtitle: 'Collaborations and strategic alliances',
            internationaux: 'International partnerships',
            locaux: 'Local partners',
            entreprises: 'Partner companies',
            opportunes: 'Partnership opportunities'
        },
        galerie: {
            heroTitle: 'Gallery',
            heroSubtitle: 'Discover life at UPL in pictures',
            campus: 'Campus life',
            evenements: 'Events',
            infrastructures: 'Infrastructure',
            sport: 'Sports activities'
        },
        carrieres: {
            heroTitle: 'Careers',
            heroSubtitle: 'Join our team',
            offres: 'Job offers',
            postuler: 'How to apply',
            benefices: 'Benefits of working at UPL',
            culture: 'Company culture'
        },
        recherche: {
            titre: 'Research for Development',
            description: 'Our researchers contribute to the sustainable development of the DRC and Central Africa through innovative projects and strategic partnerships.',
            voir: 'View our projects',
            heroTitle: 'Research',
            heroSubtitle: 'Innovation and discoveries',
            projets: 'Research projects',
            publications: 'Scientific publications',
            laboratoires: 'Our laboratories',
            collaborations: 'Collaborations'
        },
        vieEtudiante: {
            heroTitle: 'Student Life',
            heroSubtitle: 'An enriching university experience',
            associations: 'Student associations',
            sport: 'Sports activities',
            culture: 'Cultural activities',
            services: 'Student services'
        },
        frais: {
            heroTitle: 'Tuition Fees and Other Fees',
            heroSubtitle: 'Rates and additional fees at UPL',
            fraisScolarite: 'Tuition Fees (Year 1)',
            autresFrais: 'Other Fees',
            faculte: 'FACULTY',
            tranche1: 'INSTALLMENT 1',
            tranche2: 'INSTALLMENT 2',
            tranche3: 'INSTALLMENT 3',
            tranche4: 'INSTALLMENT 4',
            total: 'TOTAL',
            libelle: 'DESCRIPTION',
            montant: 'AMOUNT',
            masterNote: '* The Master cycle only concerns the Faculty of Economic Sciences and Management.',
            abreviations: 'Abbreviations:',
            info: 'INFO: Computer Science',
            sic: 'SIC: Information and Communication Sciences',
            sem: 'SEM: Economic and Management Sciences',
            lsh: 'LSH: Languages and Applied Computing for Business and Commerce',
            drt: 'DRT: Law',
            poly: 'POLY: Polytechnic',
            archi: 'ARCHI: Architecture'
        },
        page404: {
            erreur: 'Error',
            titre: 'Page not found',
            description: 'Sorry, the page you are looking for does not exist or has been moved.',
            accueil: 'Back to home',
            planSite: 'Sitemap'
        },
        // Faculty translations
        faculte: {
            presentation: 'Presentation',
            nosFilieres: 'Our Programs',
            programme: 'Program',
            structureEtudes: 'Study Structure',
            voirConditions: 'View admission requirements',
            contacterFaculte: 'Contact the faculty',
            pretRejoindre: 'Ready to join the program?',
            admissionsOuvertes: 'Admissions for the 2026 session are open.',
            stats: {
                etudiants: 'Enrolled students',
                enseignants: 'Teacher researchers',
                laboratoires: 'Modern laboratories',
                insertion: 'Employment rate'
            }
        },
        sciencesInfo: {
            heroTitle: 'Computer Science',
            heroSubtitle: 'Excellence in programming, software development and information technology.',
            presentationTitle: 'Train for digital careers',
            presentationText1: 'The Faculty of Computer Science at UPL offers a complete and modern training that prepares students for current and future technological challenges.',
            presentationText2: 'Our program combines solid theory and intensive practice, with equipped laboratories and real projects in partnership with companies.',
            specialites: ['Software Engineering', 'Artificial Intelligence', 'Systems & Networks', 'Business IT'],
            specialitesDesc: ['4 years - Application development and software engineering', '4 years - Machine learning, deep learning and data science', '4 years - System administration and cybersecurity', '3 years - IS and business management'],
            annee1: 'Year 1 - Fundamentals',
            annee2: 'Year 2 - Advanced',
            annee3: 'Year 3 - Specialization',
            annee4: 'Year 4 - Master 1 (4-year options)'
        },
        polytechnique: {
            heroTitle: 'Polytechnic',
            heroSubtitle: 'Engineering training in electromechanics and materials science.',
            presentationTitle: 'Become a reference engineer',
            presentationText1: 'The Polytechnic Faculty of UPL trains competent and innovative engineers in the fields of electromechanics and materials science.',
            presentationText2: 'Our training combines cutting-edge theory and industrial practice, with modern laboratories and internships in companies.',
            specialites: ['Electromechanics', 'Materials Science', 'Renewable Energies', 'Mechatronics'],
            specialitesDesc: ['Design and maintenance of electromechanical systems', 'Study and transformation of materials', 'Sustainable energy solutions', 'Automated systems and robotics']
        },
        architecture: {
            heroTitle: 'School of Architecture',
            heroSubtitle: 'Architecture training to design and build the living environment of tomorrow.',
            presentationTitle: 'Build your future',
            presentationText1: 'The School of Architecture at UPL trains creative and responsible architects, capable of designing sustainable and innovative spaces.',
            presentationText2: 'Our program integrates design, technique and environmental sustainability, with practical workshops and real projects.',
            specialites: ['Interior Architecture', 'Urban Planning', 'Space Design', 'Heritage and Rehabilitation'],
            specialitesDesc: ['Interior design and scenography', 'Sustainable urban planning', 'Environmental design', 'Restoration of built heritage']
        },
        sic: {
            heroTitle: 'SIC - Information Sciences',
            heroSubtitle: 'Mastering communication technologies and modern information systems.',
            presentationTitle: 'Master information and communication',
            presentationText1: 'The SIC faculty trains professionals capable of creating, managing and disseminating information in a constantly evolving digital world.',
            presentationText2: 'Our training covers multimedia journalism, digital communication and information systems management.',
            specialites: ['Multimedia Journalism', 'Digital Communication', 'Public Relations', 'Documentation'],
            specialitesDesc: ['Print, radio, television and web press', 'Communication strategies on social networks', 'Image and media management', 'Information management and archives']
        },
        languesAffaires: {
            heroTitle: 'Languages and Applied Computing for Business and Commerce',
            heroSubtitle: 'A single track: Letters.',
            presentationTitle: 'Faculty of Languages and Applied Computing for Business and Commerce',
            presentationText1: 'The Faculty of Languages and Applied Computing for Business and Commerce at UPL offers a single track, Letters, focused on languages and digital tools applied to business and commerce.',
            presentationText2: 'The programme combines expression, general culture and professional skills for an economic and international environment.',
            specialites: ['Letters'],
            specialitesDesc: ['3 years — Languages and computing applied to business and commerce']
        },
        theologie: {
            heroTitle: 'Theology',
            heroSubtitle: 'In-depth study of sacred texts and spiritual formation for service.',
            presentationTitle: 'Train for Church service',
            presentationText1: 'The Faculty of Theology at UPL trains engaged theologians and pastors, anchored in the Protestant tradition and open to contemporary challenges.',
            presentationText2: 'Our training integrates biblical exegesis, history of Christianity and pastoral practice.',
            specialites: ['Biblical Exegesis', 'History of Christianity', 'Pastoral Practice', 'Missiology'],
            specialitesDesc: ['In-depth analysis of sacred texts', 'From origins to the present day', 'Spiritual and community support', 'Theology and missionary practice']
        },
        droit: {
            heroTitle: 'Law',
            heroSubtitle: 'Single bachelor\'s degree in law; specializations at master level.',
            presentationTitle: 'Become a player in the legal world',
            presentationText1: 'The Faculty of Law at UPL trains competent jurists with an ethical and professional approach.',
            presentationText2: 'Our bachelor program offers a solid common core, complemented by practical simulations.',
            specialites: ['Law'],
            specialitesDesc: ['Bachelor\'s in Law (Years 1–3)']
        },
        economie: {
            heroTitle: 'Economics',
            heroSubtitle: 'Economic analysis and financial management to understand global issues.',
            presentationTitle: 'Master economic sciences',
            presentationText1: 'The Faculty of Economics at UPL trains economists and managers capable of analyzing and acting in a complex and changing world.',
            presentationText2: 'Our training combines solid economic theory and managerial skills, with an international outlook.',
            specialites: ['Economic Analysis', 'Finance', 'Marketing', 'Human Resources Management'],
            specialitesDesc: ['Applied macro and microeconomics', 'Financial markets and portfolio management', 'Commercial strategies and market studies', 'Talent development and organization']
        },
        footer: {
            questions: 'Have questions?',
            copyright: '© 2026 Protestant University of Lubumbashi. All rights reserved.',
            decret: 'DECREE N°06/0106 OF JUNE 12, 2006',
            uplName: 'Protestant University of Lubumbashi',
            address: '2179, 30 Juin Ave. corner Kimbangu',
            city: 'Lubumbashi, Haut-Katanga, DRC',
            phone: 'Phone:',
            email: 'Email:',
            uplLogin: 'UPL Login',
            espaceEtudiant: 'Student portal',
            enseignant: 'Faculty',
            administration: 'Administration',
            portailDecanat: 'Dean portal',
            webmail: 'Webmail',
            orientationInscription: 'Orientation & Registration',
            fraisScolarite: 'Tuition fees',
            documents: 'Documents',
            aPropos: 'About',
            notreHistoire: 'Our History',
            comiteGestion: 'Management committee',
            infrastructures: 'Infrastructure',
            bibliotheque: 'Library',
            publications: 'Publications',
            nosProjets: 'Our Projects',
            evenements: 'Events',
            mesuresUrgence: 'EMERGENCY',
            suivezNous: 'Follow us',
            villeLubumbashi: 'City of Lubumbashi',
            admissions: 'Admissions',
            cgu: 'Terms of use',
            confidentialite: 'Privacy',
            mentionsLegales: 'Legal notice',
            planDuSite: 'Sitemap',
            tousDroitsReserves: 'All rights reserved',
            callPrompt: 'Call'
        }
    },
    ko: {
        nav: {
            accueil: '홈',
            apropos: '소개',
            programmes: '프로그램',
            admissions: '입학',
            bibliotheque: '도서관',
            publications: '출판물',
            contact: '연락처',
            recherche: '검색...',
            portail: '포털',
            admissions2026: '2026 입학',
            skipContent: '본문으로 건너뛰기',
            frais: '등록금',
            logoAlt: 'Logo UPL - 루붐바시 개신교 대학교'
        },
        hero: {
            excellence: '학문적 우수성',
            formons: '내일의 리더를 양성합니다',
            valeurs: '기독교 가치',
            citation: '"진리를 알지니 진리가 너희를 자유롭게 하리라."',
            decouvrir: '프로그램 둘러보기'
        },
        programmes: {
            titre: '우리의 학업 프로그램',
            facultéDroit: '법학부',
            heroTitle: '우리의 학업 프로그램',
            heroSubtitle: '당신의 전문적인 미래를 위한 8개의 우수 학부',
            sectionTitle: '우리의 8개 학부',
            voirFiliales: '분과 및 과정 세부사항 보기',
            voirDetails: '과정 세부사항 보기',
            voirPlus: '더 보기 →',
            pretRejoindre: 'UPL에 합류할 준비가 되셨나요?',
            admissionsOuvertes: '2026학년도 입학이 열려 있습니다.',
            commencerCandidature: '내 지원 시작하기',
            nousContacter: '연락하기'
        },
        programmeCards: [
            { category: '과학 및 기술', title: '컴퓨터 과학', desc: '프로그래밍, 소프트웨어 개발 및 정보 기술 분야의 우수 교육.', duration: '4년(소프트웨어 공학, AI, 시스템) 또는 3년(경영 정보) · 학위: 학사' },
            { category: '공학', title: '공과대학', desc: '전기기계 및 광업 과학 및 기술 공학 교육.', duration: '예비 과정 후 1, 2, 3학년 · 4년 · 학위: 공학사' },
            { category: '건축', title: '건축학교', desc: '생활 환경을 설계하고 구축하기 위한 건축 교육.', duration: '예비 과정 후 1, 2, 3학년 · 4년 · 학위: 학사' },
            { category: '정보 및 커뮤니케이션 과학', title: 'SIC – 정보 및 커뮤니케이션 과학', desc: '통신 기술 및 현대 정보 시스템 활용.', duration: '기간: 3년 · 학위: 학사' },
            { category: '문학', title: '비즈니스 및 상업에 적용된 언어 및 정보학', desc: '비즈니스 및 상업에 적용된 언어와 정보학.', duration: '기간: 3년 · 학위: 학사' },
            { category: '종교 과학', title: '신학', desc: '성경 심층 연구 및 봉사를 위한 영적 형성.', duration: '기간: 4년 · 학위: 학사' },
            { category: '법률 과학', title: '법학부', desc: '단일 법학 학사 과정, 실무와 기독교 윤리 중심 교육.', duration: '기간: 3년 · 학위: 학사' },
            { category: '경제 및 금융', title: '경제학', desc: '글로벌 이슈 이해를 위한 경제 분석 및 재무 관리.', duration: '기간: 3년 · 학위: 학사' }
        ],
        welcome: {
            eyebrow: '빠른 접속',
            title: '다음 단계',
            text: 'UPL 대학 생활로 들어가는 세 가지 길.',
            item1Label: '지원하기',
            item1Desc: '학사 및 석사 등록 — 2026 학기',
            item2Label: '프로그램 살펴보기',
            item2Desc: '학부, 전공 및 교과과정',
            item3Label: '포털 접속',
            item3Desc: '학생, 교수 및 학장실 공간'
        },
        panels: {
            engagement: '지역 사회 참여',
            engagementDesc: '지역 사회와 함께 그리고 이를 위해 행동합니다.',
            developpement: '지속 가능한 발전',
            developpementDesc: '우리의 행동은 책임감 있는 삶의 방식을 영감합니다.',
            excellence: '학문적 우수성',
            excellenceDesc: '내일의 리더를 위한 양질의 교육.'
        },
        formations: 'PROGRAMS',
        visite3d: {
            badge: '신규',
            titre: '3D 가상 투어',
            description: '가상 현실로 우리 대학 캠퍼스를 탐험해보세요. 집에서 편안하게 시설, 교실, 실험실을 발견해보세요.',
            bouton: '3D 투어 시작하기'
        },
        recherche: {
            titre: '개발을 위한 연구',
            description: '우리 연구자들은 혁신적인 프로젝트와 전략적 파트너십을 통해 콩고 민주 공화국과 중앙 아프리카의 지속 가능한 발전에 기여합니다.',
            voir: '프로젝트 보기'
        },
        evenements: {
            titre: '이벤트 캘린더',
            tous: '모든 이벤트',
            webdiffusions: '모든 웹캐스트'
        },
        newsletter: {
            titre: '정보 받기',
            description: 'UPL의 최신 뉴스, 이벤트 및 정보를 받으려면 뉴스레터를 구독하세요.',
            email: '이메일 주소',
            abonner: '구독',
            succes: '구독해 주셔서 감사합니다!',
            erreur: '오류가 발생했습니다. 다시 시도해 주세요.'
        },
        admissions: {
            heroTitle: '입학',
            heroSubtitle: '루붐바시 개신교 대학교에 합류하세요',
            institution: '우리 기관',
            institutionText1: '루붐바시 구리 도시의 중심에 위치한 <strong>루붐바시 개신교 대학교(UPL)</strong>는 2006년 대통령령에 의해 인가된 사립 고등 교육 기관입니다. 2002년에 설립된 이 대학은 교육의 질, 혁신에 대한 개방성 및 강한 기독교 가치 덕분에 그레이터 카탕가에서 가장 큰 사립 대학 중 하나로 자리 잡았습니다.',
            institutionText2: 'UPL은 현대적이고 매력적인 환경을 제공합니다: 안전한 캠퍼스, 국제 표준에 맞는 인프라, 전문 실험실, 물리적 및 디지털 도서관, 고속 인터넷 연결, 고급 디지털 도구 및 우수 학생을 위한 우수 장학금. 이 대학은 내일의 임원과 리더를 양성하는 사명의 중심에 학생을 둡니다.',
            pourquoi: '왜 UPL을 선택해야 할까요?',
            formationQualite: '양질의 교육',
            formationDesc: '엄격함, 실습 및 혁신에 중점을 둔 교육',
            infrastructures: '현대적 인프라',
            infrastructuresDesc: '국제 표준에 필적하는 인프라',
            bourses: '우수 장학금',
            boursesDesc: '우수 학생을 위한 우수 장학금',
            assurance: '건강 및 생명 보험',
            assuranceDesc: '모든 학생을 위한 건강 및 생명 보험',
            internet: '고속 인터넷',
            internetDesc: '고속 인터넷 및 Microsoft 365 라이선스 포함 (Word, Excel, Teams…)',
            bibliotheque: '하이브리드 도서관',
            bibliothequeDesc: '하이브리드 도서관 (물리적 및 디지털)',
            laboratoires: '전문 실험실',
            laboratoiresDesc: '전문 실험실: AI, IoT, 화학, 멀티미디어 스튜디오 등',
            plateforme: '디지털 플랫폼',
            plateformeDesc: '온라인 등록, 결과, 성적 및 일정을 위한 디지털 플랫폼',
            filieres: '우리 프로그램',
            sciencesInfo: '컴퓨터 과학',
            sciencesInfoList: ['기업 관리에 적용된 IT', '소프트웨어 공학', '인공 지능', '정보 시스템'],
            infoCom: '정보 및 커뮤니케이션',
            infoComList: ['저널리즘 및 멀티미디어', '조직 커뮤니케이션', '디지털 커뮤니케이션'],
            sciencesEco: '경제 과학',
            sciencesEcoList: ['금융 및 은행', '마케팅', '인적 자원'],
            lettres: '비즈니스 및 상업에 적용된 언어 및 정보학',
            lettresList: ['문학'],
            droit: '법학',
            droitList: ['법학 학사'],
            polytechnique: '공과대학',
            polytechniqueList: ['전기 기계', '재료 및 공정 공학', '지질 광산'],
            architecture: '건축학교',
            architectureDesc: '완전한 건축 교육.',
            comment: '어떻게 지원하나요?',
            commentText: 'UPL은 세 가지 유형의 등록을 제공합니다:',
            inscriptionNormale: '학사 등록',
            inscriptionNormaleDesc: '제공된 프로그램 중 하나에서 학사 학위 1학년을 시작하는 신입생을 위한 것입니다.',
            inscriptionNormaleLink: '➡ 등록 링크',
            inscriptionSpeciale: '특별 등록',
            inscriptionSpecialeDesc: '다른 대학에서 UPL로 전학한 학생을 위한 것으로, 학사 학위 2학년 또는 3학년에 직접 입학할 수 있습니다.',
            inscriptionSpecialeLink: '➡ 등록 링크',
            master: '석사',
            masterDesc: 'UPL은 또한 경제 과학 및 경영, 컴퓨터 과학 및 정보 및 커뮤니케이션 과학 석사 1학년에 대한 접근을 제공합니다.',
            masterLink: '➡ 등록 링크',
            frais: '등록금 (USD)',
            autresFrais: '기타 수수료 (USD)',
            faculte: '학부',
            tranche1: '1차 분할',
            tranche2: '2차 분할',
            tranche3: '3차 분할',
            tranche4: '4차 분할',
            total: '총계',
            libelle: '설명',
            montant: '금액',
            masterNote: '* 석사 과정은 경제 과학 및 경영 학부에만 해당됩니다.',
            abreviations: '약어:',
            sInscrire: '등록하기 →',
            sciencesInfoListHtml: ['소프트웨어 공학 · 4년', '인공 지능 · 4년', '정보 시스템 · 4년', '비즈니스 IT · 3년'],
            infoComListHtml: ['저널리즘 및 멀티미디어', '조직 커뮤니케이션', '디지털 커뮤니케이션'],
            sciencesEcoListHtml: ['금융', '인적 자원', '마케팅'],
            lettresListHtml: ['문학'],
            droitListHtml: [
                '법학 학사 (공통 교과, 1~3학년)',
                '석사 단계 전문 분야 (예: 기업법, 공법 심화, 디지털법 등)',
            ],
            polytechniqueListHtml: ['전기 기계', '광업 과학 및 기술 (지질광산)'],
            architectureListHtml: ['건축 · 4년']
        },
        apropos: {
            heroTitle: 'UPL 소개',
            heroSubtitle: '루붐바시 구리 도시의 중심에 위치',
            histoire: '우리의 역사',
            histoireText1: '루붐바시 구리 도시의 중심에 위치한 루붐바시 개신교 대학교는 이제 그레이터 카탕가 주에서 두 번째로 큰 대학으로 순위가 매겨졌습니다.',
            histoireText2: '매일 이 사립 대학은 세계에서 가장 명망 있는 대학 기관과 경쟁하기 위해 성장하고 변화합니다. 콩고 민주 공화국의 고등 교육의 보석 중 하나입니다.',
            citation: '"오늘을 교육하고, 내일의 미래를 구축하자!"',
            comite: '관리 위원회',
            comiteText1: 'UPL은 학문적 우수성과 기관 발전을 보장하는 헌신적인 관리 위원회가 이끌고 있습니다.',
            comiteText2: '우리 위원회는 투명하고 효과적인 거버넌스를 보장하기 위해 학부, 부서 및 학생 커뮤니티와 긴밀히 협력합니다.',
            infrastructures: '인프라',
            infrastructuresText1: 'UPL은 최적의 학습 환경을 제공하기 위해 현대적이고 잘 갖춰진 인프라를 보유하고 있습니다.',
            infrastructuresText2: '우리 시설에는 현대적인 교실, 장비가 갖춰진 실험실, 잘 갖춰진 도서관 및 학생 생활을 위한 공통 공간이 포함됩니다.',
            excellence: '우수성',
            excellenceText1: 'UPL은 유능하고 윤리적인 리더를 양성하는 우수한 교육을 제공하기 위해 노력합니다.',
            excellenceText2: '우리의 교육 접근 방식은 학생들의 통합 발전을 위해 학문적 우수성과 기독교 가치를 결합합니다.',
            mission: '우리의 사명',
            missionText1: '진보의 역동성에 참여하고 콩고 청년들에게 도덕적, 지적 발전에 유리한 환경을 제공하기로 결심한 UPL은 교육을 통한 발전이라는 국가 비전에 대한 헌신을 재확인합니다.',
            missionText2: '이 대학은 교육과 대학 및 전문 교육을 국가의 미래를 위한 전략적이고 필수적인 우선순위로 만든 콩고 정부의 중요한 지원에 의존합니다.',
            recteur: 'UPL 총장'
        },
        bibliotheque: {
            heroTitle: '도서관',
            heroSubtitle: '문서 자료 및 서비스'
        },
        publications: {
            heroTitle: '출판물',
            heroSubtitle: '연구 및 과학 생산',
            erreurChargement: '기사를 불러오는 중 오류가 발생했습니다.',
            aucunArticle: '현재 이용 가능한 기사가 없습니다.'
        },
        contact: {
            heroTitle: '연락처',
            heroSubtitle: '문의하기'
        },
        faq: {
            heroTitle: 'FAQ',
            heroSubtitle: '자주 묻는 질문'
        },
        corpsProfessoral: {
            heroTitle: '교수진',
            heroSubtitle: '우리의 교사 및 연구원'
        },
        // Missing pages translations
        projets: {
            heroTitle: '우리의 프로젝트',
            heroSubtitle: '국가를 위한 혁신, 연구 및 개발',
            rechercheTitle: '연구 프로젝트',
            chargement: '프로젝트 로딩 중...',
            campusTitle: '캠퍼스 개발',
            campusText: 'UPL은 학생과 연구자들을 위해 현대적이고 효율적인 작업 환경을 제공하기 위해 인프라에 막대하게 투자하고 있습니다.',
            complexeTitle: '새로운 공과대학 복합단지',
            complexeDesc: '최첨단 연구실과 프로토타이핑 워크숍을 갖춘 3층 생후기 건물.',
            biblioTitle: '디지털 도서관 확장',
            biblioDesc: '50,000개 이상의 온라인 학술 자료에 접근할 수 있는 기술 허브 설정.',
            auditoriumTitle: '크리스찬 완도 강당',
            auditoriumDesc: '최신 세대 오디오-비주얼 시스템으로 주요 강당 현대화.',
            engagementTitle: '커뮤니티 참여',
            partenariatsTitle: '전략적 파트너십',
            partenariatsText: '우리 프로젝트의 영향력을 강화하기 위한 국제 기관 및 현지 기업과의 협력.',
            cliniqueJuridiqueTitle: '무료 법률 상담소',
            cliniqueJuridiqueText: '교수와 변호사의 지도를 받는 법학과 학생들이 루붐바시의 가장 취약한 주민들에게 무료 법률 상담을 제공합니다.',
            casTraites: '처리된 사건',
            quartiersCouverts: '커버된 지역',
            contactProjetTitle: '프로젝트나 파트너십이 있으신가요?',
            contactProjetDesc: '새로운 협력과 혁신적인 아이디어에 항상 열려 있습니다.',
            contactProjetBtn: '프로젝트 사무실에 문의하기',
            erreurChargement: '프로젝트를 불러오는 중 오류가 발생했습니다.',
            aucunProjet: '표시할 프로젝트가 없습니다.',
            details: '세부정보'
        },
        evenements: {
            titre: '이벤트 캘린더',
            tous: '모든 이벤트',
            webdiffusions: '모든 웹캐스트',
            heroTitle: '이벤트',
            heroSubtitle: '학술 및 문화 활동 캘린더를 발견하세요',
            aVenir: '다가오는 이벤트',
            passes: '지난 이벤트',
            aucunEvenement: '현재 예정된 이벤트가 없습니다.',
            seminaires: '세미나',
            conferences: '회의',
            workshops: '워크숍',
            culturels: '문화 이벤트',
            erreurChargement: '이벤트를 불러오는 중 오류가 발생했습니다.'
        },
        portail: {
            heroTitle: '학생 포털',
            heroSubtitle: '온라인 서비스에 접근하세요',
            connexion: '로그인',
            email: '이메일 주소',
            motDePasse: '비밀번호',
            seConnecter: '로그인',
            motDePasseOublie: '비밀번호를 잊으셨나요?',
            creerCompte: '계정 생성',
            services: '이용 가능 서비스',
            resultats: '학술 성적',
            emploiTemps: '시간표',
            bibliotheque: '디지털 도서관',
            forums: '토론 포럼'
        },
        sitemap: {
            heroTitle: '사이트맵',
            heroSubtitle: 'UPL 웹사이트의 완전한 탐색',
            pagesPrincipales: '주요 페이지',
            sections: '사이트 섹션',
            liensUtiles: '유용한 링크'
        },
        politiqueConfidentialite: {
            heroTitle: '개인정보 보호 정책',
            heroSubtitle: '데이터를 보호하는 방법',
            introduction: '이 정책은 개인 정보를 수집, 사용 및 보호하는 방법을 설명합니다.',
            donnees: '수집된 데이터',
            utilisation: '데이터 사용',
            protection: '데이터 보호',
            contact: '개인정보 보호 연락처'
        },
        mentionsLegales: {
            heroTitle: '법적 고지',
            heroSubtitle: '웹사이트 법적 정보',
            editeur: '사이트 게시자',
            directeur: '발행 책임자',
            hebergement: '호스팅',
            propriete: '지적 재산권'
        },
        corpsProfessoral: {
            heroTitle: '교수진',
            heroSubtitle: '우리의 교사 및 연구원',
            presentation: '우리의 학술 팀을 만나보세요',
            recherche: '연구 분야',
            publications: '최근 발행물',
            contact: '교수님께 연락하기'
        },
        faq: {
            heroTitle: 'FAQ',
            heroSubtitle: '자주 묻는 질문',
            inscription: '등록 및 입학',
            programmes: '학업 프로그램',
            vieEtudiante: '학생 생활',
            services: '서비스 및 지원',
            inscriptionQ: 'UPL에 어떻게 등록하나요?',
            inscriptionR: 'UPL에 등록하려면 먼저 입학 웹사이트에서 사용 가능한 온라인 양식을 작성해야 합니다.',
            fraisQ: '등록금은 얼마입니까?',
            fraisR: '등록금은 학부와 프로그램에 따라 다릅니다. 자세한 내용은 입학 페이지를 확인하세요.',
            logementQ: 'UPL은 숙소를 제공하나요?',
            logementR: '네, UPL은 현대적인 시설을 갖춘 학생 기숙사를 운영합니다.',
            boursesQ: '장학금을 어떻게 받을 수 있나요?',
            boursesR: '장학금은 학업 성과와 재정적 필요에 따라 수여됩니다. 입학 사무실에 문의하세요.',
            equivalencesQ: '동등성을 어떻게 인정받을 수 있나요?',
            equivalencesR: '동등성 요청은 학술 위원회가 검토합니다. 성적 증명서를 제출하세요.'
        },
        bibliothèque: {
            heroTitle: '도서관',
            heroSubtitle: '문서 자료 및 서비스',
            ressources: '이용 가능 자료',
            catalogue: '온라인 목록',
            bases: '데이터베이스',
            horaires: '운영 시간',
            services: '제공 서비스'
        },
        partenariats: {
            heroTitle: '파트너십',
            heroSubtitle: '협력 및 전략적 동맹',
            internationaux: '국제 파트너십',
            locaux: '현지 파트너',
            entreprises: '파트너 기업',
            opportunes: '파트너십 기회'
        },
        galerie: {
            heroTitle: '갤러리',
            heroSubtitle: '사진으로 UPL 생활을 발견하세요',
            campus: '캠퍼스 생활',
            evenements: '이벤트',
            infrastructures: '인프라',
            sport: '스포츠 활동'
        },
        carrieres: {
            heroTitle: '커리어',
            heroSubtitle: '우리 팀에 합류하세요',
            offres: '채용 공고',
            postuler: '지원 방법',
            benefices: 'UPL에서 근무할 때의 혜택',
            culture: '기업 문화'
        },
        recherche: {
            titre: '개발을 위한 연구',
            description: '우리 연구자들은 혁신적인 프로젝트와 전략적 파트너십을 통해 콩고 민주 공화국과 중앙 아프리카의 지속 가능한 발전에 기여합니다.',
            voir: '프로젝트 보기',
            heroTitle: '연구',
            heroSubtitle: '혁신과 발견',
            projets: '연구 프로젝트',
            publications: '과학 발행물',
            laboratoires: '우리의 연구실',
            collaborations: '협력'
        },
        vieEtudiante: {
            heroTitle: '학생 생활',
            heroSubtitle: '풍부한 대학 경험',
            associations: '학생 단체',
            sport: '스포츠 활동',
            culture: '문화 활동',
            services: '학생 서비스'
        },
        frais: {
            heroTitle: '등록금 및 기타 수수료',
            heroSubtitle: 'UPL의 요금 및 추가 비용',
            fraisScolarite: '등록금 (1학년)',
            autresFrais: '기타 수수료',
            faculte: '학부',
            tranche1: '1차 분할',
            tranche2: '2차 분할',
            tranche3: '3차 분할',
            tranche4: '4차 분할',
            total: '총계',
            libelle: '설명',
            montant: '금액',
            masterNote: '* 석사 과정은 경제 과학 및 경영 학부에만 해당됩니다.',
            abreviations: '약어:',
            info: 'INFO: 컴퓨터 과학',
            sic: 'SIC: 정보 및 커뮤니케이션 과학',
            sem: 'SEM: 경제 및 경영 과학',
            lsh: 'LSH: 비즈니스 및 상업에 적용된 언어 및 정보학',
            drt: 'DRT: 법학',
            poly: 'POLY: 공과대학',
            archi: 'ARCHI: 건축학'
        },
        page404: {
            erreur: '오류',
            titre: '페이지를 찾을 수 없습니다',
            description: '요청하신 페이지가 존재하지 않거나 이동되었습니다.',
            accueil: '홈으로 돌아가기',
            planSite: '사이트맵'
        },
        // Faculty translations
        faculte: {
            presentation: '소개',
            nosFilieres: '학과 프로그램',
            programme: '프로그램',
            structureEtudes: '학업 구조',
            voirConditions: '입학 요건 보기',
            contacterFaculte: '학부에 문의하기',
            pretRejoindre: '학과에 합류할 준비가 되셨나요?',
            admissionsOuvertes: '2026학년도 입학이 열려 있습니다.',
            stats: {
                etudiants: '등록 학생',
                enseignants: '교수 연구원',
                laboratoires: '현대적 실험실',
                insertion: '취업률'
            }
        },
        sciencesInfo: {
            heroTitle: '컴퓨터 과학',
            heroSubtitle: '프로그래밍, 소프트웨어 개발 및 정보 기술 분야의 우수 교육.',
            presentationTitle: '디지털 직업을 위한 교육',
            presentationText1: 'UPL 컴퓨터 과학부는 현재와 미래의 기술적 도전에 대비하는 완전하고 현대적인 교육을 제공합니다.',
            presentationText2: '우리 프로그램은 견고한 이론과 집중적인 실습을 결합하며, 기업과의 파트너십을 통해 실제 프로젝트를 진행합니다.',
            specialites: ['소프트웨어 공학', '인공 지능', '시스템 및 네트워크', '경영 정보학'],
            specialitesDesc: ['4년 - 애플리케이션 개발 및 소프트웨어 공학', '4년 - 머신 러닝, 딥 러닝 및 데이터 과학', '4년 - 시스템 관리 및 사이버 보안', '3년 - 정보 시스템 및 기업 관리'],
            annee1: '학년 1 - 기초',
            annee2: '학년 2 - 심화',
            annee3: '학년 3 - 전문화',
            annee4: '학년 4 - 석사 1 (4년 과정 옵션)'
        },
        polytechnique: {
            heroTitle: '공과대학',
            heroSubtitle: '전기기계 및 재료 과학 분야의 공학 교육.',
            presentationTitle: '표준 엔지니어가 되세요',
            presentationText1: 'UPL 공과대학은 전기기계 및 재료 과학 분야에서 유능하고 혁신적인 엔지니어를 양성합니다.',
            presentationText2: '우리 교육은 최첨단 이론과 산업 실습을 결합하며, 현대적인 실험실과 기업 인턴십을 제공합니다.',
            specialites: ['전기기계', '재료 과학', '신재생 에너지', '메카트로닉스'],
            specialitesDesc: ['전기기계 시스템 설계 및 유지보수', '재료 연구 및 변형', '지속 가능한 에너지 솔루션', '자동화 시스템 및 로봇 공학']
        },
        architecture: {
            heroTitle: '건축학교',
            heroSubtitle: '내일의 생활 환경을 설계하고 구축하기 위한 건축 교육.',
            presentationTitle: '당신의 미래를 구축하세요',
            presentationText1: 'UPL 건축학교는 지속 가능하고 혁신적인 공간을 설계할 수 있는 창의적이고 책임감 있는 건축가를 양성합니다.',
            presentationText2: '우리 프로그램은 디자인, 기술 및 환경 지속 가능성을 통합하며, 실습 워크숍과 실제 프로젝트를 진행합니다.',
            specialites: ['실내 건축', '도시 계획', '공간 디자인', '유산 및 복원'],
            specialitesDesc: ['실내 디자인 및 시나리오', '지속 가능한 도시 계획', '환경 디자인', '건축 유산 복원']
        },
        sic: {
            heroTitle: 'SIC - 정보 과학',
            heroSubtitle: '통신 기술 및 현대 정보 시스템 활용.',
            presentationTitle: '정보와 커뮤니케이션을 마스터하세요',
            presentationText1: 'SIC 학부는 끊임없이 진화하는 디지털 세계에서 정보를 생성, 관리 및 전파할 수 있는 전문가를 양성합니다.',
            presentationText2: '우리 교육은 멀티미디어 저널리즘, 디지털 커뮤니케이션 및 정보 시스템 관리를 다룹니다.',
            specialites: ['멀티미디어 저널리즘', '디지털 커뮤니케이션', '홍보', '문서관리'],
            specialitesDesc: ['신문, 라디오, TV 및 웹', '소셜 네트워크 커뮤니케이션 전략', '이미지 및 미디어 관리', '정보 관리 및 기록 보관']
        },
        languesAffaires: {
            heroTitle: '비즈니스 및 상업에 적용된 언어 및 정보학',
            heroSubtitle: '단일 전공: 문학.',
            presentationTitle: '비즈니스 및 상업에 적용된 언어 및 정보학부',
            presentationText1: 'UPL의 비즈니스 및 상업에 적용된 언어 및 정보학부는 비즈니스와 상업에 적용된 언어 및 디지털 도구에 중점을 둔 단일 전공인 문학을 제공합니다.',
            presentationText2: '교육과정은 표현력, 교양 및 전문 역량을 결합하여 경제·국제 환경에서 활동할 수 있도록 합니다.',
            specialites: ['문학'],
            specialitesDesc: ['3년 — 비즈니스 및 상업에 적용된 언어와 정보학']
        },
        theologie: {
            heroTitle: '신학',
            heroSubtitle: '성경 심층 연구 및 봉사를 위한 영적 형성.',
            presentationTitle: '교회 봉사를 위한 교육',
            presentationText1: 'UPL 신학부는 개신교 전통에 뿌리를 두고 현대적 도전에 개방적인 헌신적인 신학자와 목회자를 양성합니다.',
            presentationText2: '우리 교육은 성경 해석학, 기독교 역사 및 목회 실습을 통합합니다.',
            specialites: ['성경 해석학', '기독교 역사', '목회 실습', '선교학'],
            specialitesDesc: ['성경 텍스트 심층 분석', '기원부터 현재까지', '영적 및 공동체 지원', '신학 및 선교 실습']
        },
        droit: {
            heroTitle: '법학',
            heroSubtitle: '단일 법학 학사 과정; 석사에서 전문 분야 심화.',
            presentationTitle: '법적 세계의 주역이 되세요',
            presentationText1: 'UPL 법학부는 윤리적이고 전문적인 접근 방식으로 유능한 법률가를 양성합니다.',
            presentationText2: '학사 과정은 견고한 공통 기초를 제공하며 실제 시뮬레이션으로 보완됩니다.',
            specialites: ['법학'],
            specialitesDesc: ['법학 학사 (1~3학년)']
        },
        economie: {
            heroTitle: '경제학',
            heroSubtitle: '글로벌 이슈 이해를 위한 경제 분석 및 재무 관리.',
            presentationTitle: '경제 과학을 마스터하세요',
            presentationText1: 'UPL 경제학부는 복잡하고 변화하는 세계에서 분석하고 행동할 수 있는 경제학자와 경영인을 양성합니다.',
            presentationText2: '우리 교육은 견고한 경제 이론과 관리 기술을 결합하며 국제적 안목을 갖춥니다.',
            specialites: ['경제 분석', '금융', '마케팅', '인적 자원 관리'],
            specialitesDesc: ['응용 거시 및 미시경제학', '금융 시장 및 포트폴리오 관리', '상업 전략 및 시장 연구', '인재 개발 및 조직']
        },
        footer: {
            questions: '질문이 있으신가요?',
            copyright: '© 2026 루붐바시 개신교 대학교. 모든 권리 보유.',
            decret: '2006년 6월 12일 법령 N°06/0106',
            uplName: '루붐바시 개신교 대학교',
            address: '2179, 6월 30일 거리 킴방구 모퉁이',
            city: '루붐바시, 오트카탕가, 콩고민주공화국',
            phone: '전화:',
            email: '이메일:',
            uplLogin: 'UPL 로그인',
            espaceEtudiant: '학생 포털',
            enseignant: '교수',
            administration: '행정',
            portailDecanat: '학장 포털',
            webmail: '웹메일',
            orientationInscription: '오리엔테이션 및 등록',
            fraisScolarite: '등록금',
            documents: '서류',
            aPropos: '소개',
            notreHistoire: '우리의 역사',
            comiteGestion: '관리 위원회',
            infrastructures: '인프라',
            bibliotheque: '도서관',
            publications: '출판물',
            nosProjets: '우리의 프로젝트',
            evenements: '이벤트',
            mesuresUrgence: '긴급 연락처',
            suivezNous: '팔로우',
            villeLubumbashi: '루붐바시 시',
            admissions: '입학',
            cgu: '이용 약관',
            confidentialite: '개인정보 보호',
            mentionsLegales: '법적 고지',
            planDuSite: '사이트맵',
            tousDroitsReserves: '모든 권리 보유',
            callPrompt: '전화'
        }
    }
};

// Fonction principale de traduction
function translatePage(lang) {
    const t = translations[lang];
    if (!t) return;

    // Mettre à jour l'attribut lang du document
    document.documentElement.lang = lang;

    // Navigation : matcher par href contenant le nom de page (index, pages/xxx, xxx.html)
    const navMap = [
        { match: 'index.html', text: t.nav.accueil },
        { match: 'a-propos', text: t.nav.apropos },
        { match: 'programmes', text: t.nav.programmes },
        { match: 'admissions', text: t.nav.admissions },
        { match: 'frais', text: t.nav.frais },
        { match: 'bibliotheque', text: t.nav.bibliotheque },
        { match: 'publications', text: t.nav.publications },
        { match: 'contact', text: t.nav.contact }
    ];
    document.querySelectorAll('nav a, #mobile-menu a').forEach(a => {
        if (a.querySelector('img')) return;
        const href = (a.getAttribute('href') || '').toLowerCase();
        if (href.includes('admission.upl-univ') && a.textContent.trim().indexOf('2026') !== -1) {
            a.textContent = t.nav.admissions2026;
            return;
        }
        if (href.includes('portail')) {
            a.textContent = t.nav.portail;
            return;
        }
        for (const { match, text } of navMap) {
            if (href.includes(match)) {
                a.textContent = text;
                break;
            }
        }
    });

    // Recherche
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.placeholder = t.nav.recherche;

    // Skip to content
    const skipLink = document.querySelector('a[href="#main-content"]');
    if (skipLink && t.nav.skipContent) skipLink.textContent = t.nav.skipContent;

    // Logo alt text (nav, mobile menu, footer)
    if (t.nav.logoAlt) {
        document.querySelectorAll('nav img[alt], #mobile-menu img[alt], #footer img[alt]').forEach(img => {
            const alt = (img.getAttribute('alt') || '');
            if (alt.includes('Logo') || alt.includes('Université') || alt.includes('University') || alt.includes('대학교')) img.alt = t.nav.logoAlt;
        });
    }

    // Traduction par attributs data-translate
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        const keys = key.split('.');
        let value = t;
        for (const k of keys) {
            if (value && value[k]) {
                value = value[k];
            } else {
                value = null;
                break;
            }
        }
        if (value !== null) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = value;
            } else if (el.tagName === 'BUTTON' || el.tagName === 'A') {
                el.textContent = value;
            } else {
                el.innerHTML = value;
            }
        }
    });

    // Traduction spécifique pour chaque page
    let page = document.body.getAttribute('data-page');
    // Pour les pages de facultés, utiliser getCurrentPage() pour obtenir la clé spécifique
    if (!page || page === 'faculte') {
        page = getCurrentPage();
    }
    
    if (page === 'index' && t.hero) {
        translateIndexPage(t);
    } else if (page === 'admissions' && t.admissions) {
        translateAdmissionsPage(t.admissions);
    } else if (page === 'apropos' && t.apropos) {
        translateAproposPage(t.apropos);
    } else if (page === 'programmes' && t.programmes) {
        translateProgrammesPage(t);
    } else if (page === 'bibliotheque' && t.bibliotheque) {
        translateBibliothequePage(t.bibliotheque);
    } else if (page === 'publications' && t.publications) {
        translatePublicationsPage(t.publications);
    } else if (page === 'contact' && t.contact) {
        translateContactPage(t.contact);
    } else if (page === 'faq' && t.faq) {
        translateFaqPage(t.faq);
    } else if (page === 'corps-professoral' && t.corpsProfessoral) {
        translateCorpsProfessoralPage(t.corpsProfessoral);
    } else if (page === 'projets' && t.projets) {
        translateProjetsPage(t.projets);
    } else if (page === 'evenements' && t.evenements) {
        translateEvenementsPage(t.evenements);
    } else if (page === 'portail' && t.portail) {
        translatePortailPage(t.portail);
    } else if (page === 'sitemap' && t.sitemap) {
        translateSitemapPage(t.sitemap);
    } else if (page === 'politique-confidentialite' && t.politiqueConfidentialite) {
        translatePolitiqueConfidentialitePage(t.politiqueConfidentialite);
    } else if (page === 'mentions-legales' && t.mentionsLegales) {
        translateMentionsLegalesPage(t.mentionsLegales);
    } else if (page === 'faq' && t.faq) {
        translateFaqPage(t.faq);
    } else if (page === 'bibliotheque' && t.bibliotheque) {
        translateBibliothequePage(t.bibliotheque);
    } else if (page === 'partenariats' && t.partenariats) {
        translatePartenariatsPage(t.partenariats);
    } else if (page === 'galerie' && t.galerie) {
        translateGaleriePage(t.galerie);
    } else if (page === 'carrieres' && t.carrieres) {
        translateCarrieresPage(t.carrieres);
    } else if (page === 'recherche' && t.recherche) {
        translateRecherchePage(t.recherche);
    } else if (page === 'vie-etudiante' && t.vieEtudiante) {
        translateVieEtudiantePage(t.vieEtudiante);
    } else if (page === 'frais' && t.frais) {
        translateFraisPage(t.frais);
    } else if ((page === '404' || page === '404.html') && t.page404) {
        translate404Page(t.page404);
    } else if (['sciencesInfo', 'polytechnique', 'architecture', 'sic', 'languesAffaires', 'theologie', 'droit', 'economie'].includes(page) && t[page]) {
        translateFacultePage(t, page);
    }

    if (t.newsletter) translateNewsletterSection(t.newsletter);

    // Footer (tout le pied de page)
    if (t.footer) {
        const footer = document.getElementById('footer');
        if (footer) {
            const h4 = footer.querySelector('h4');
            if (h4) h4.textContent = t.footer.uplName;
            const ps = footer.querySelectorAll('.lg\\:col-span-4 p, .lg\\:col-span-4 p');
            footer.querySelectorAll('p').forEach((p, i) => {
                const txt = p.textContent.trim();
                if (txt.includes('2179') || txt.includes('Av.')) p.textContent = t.footer.address;
                else if (txt.includes('Lubumbashi') && txt.includes('Haut-Katanga')) p.textContent = t.footer.city;
                else if (txt.startsWith('Téléphone') || txt.startsWith('Phone') || txt.startsWith('전화') || txt.startsWith('Tél.')) p.innerHTML = t.footer.phone + ' <a href="tel:+243999804055" class="hover:underline">+243 99 980 4055</a>';
                else if (txt.startsWith('Composer le') || (txt.includes('+243') && txt.length < 50)) p.innerHTML = (t.footer.callPrompt || 'Call') + ' <a href="tel:+243999804055" class="hover:underline">+243 99 980 4055</a>';
                else if (txt.startsWith('Email') || txt.startsWith('이메일')) p.innerHTML = t.footer.email + ' <a href="mailto:info@upl-univ.ac" class="hover:underline">info@upl-univ.ac</a>';
                else if (txt.includes('Ville de') || txt.includes('City of') || txt.includes('루붐바시 시')) p.textContent = t.footer.villeLubumbashi;
            });
            const h5s = footer.querySelectorAll('h5');
            h5s.forEach(h5 => {
                const txt = h5.textContent.trim();
                if (txt === 'UPL Login') h5.textContent = t.footer.uplLogin;
                else if (txt === 'Admissions' || txt.includes('입학')) h5.textContent = t.footer.admissions || 'Admissions';
                else if (txt === 'À propos' || txt === 'About' || txt === '소개') h5.textContent = t.footer.aPropos;
                else if (txt.includes('URGENCE') || txt.includes('긴급')) h5.textContent = t.footer.mesuresUrgence;
                else if (txt === 'Suivez-nous' || txt === 'Follow us' || txt === '팔로우') h5.textContent = t.footer.suivezNous;
            });
            footer.querySelectorAll('a').forEach(a => {
                const txt = a.textContent.trim();
                if (txt === 'Espace étudiant' || txt.includes('Student portal')) a.textContent = t.footer.espaceEtudiant;
                else if (txt === 'Enseignant' || txt === 'Faculty') a.textContent = t.footer.enseignant;
                else if (txt === 'Administration') a.textContent = t.footer.administration;
                else if (txt === 'Portail décanat' || txt.includes('Dean portal')) a.textContent = t.footer.portailDecanat;
                else if (txt === 'Webmail') a.textContent = t.footer.webmail;
                else if (txt.includes('Orientation') || txt.includes('등록')) a.textContent = t.footer.orientationInscription;
                else if (txt.includes('Frais') || txt.includes('Tuition') || txt.includes('등록금')) a.textContent = t.footer.fraisScolarite;
                else if (txt === 'Documents') a.textContent = t.footer.documents;
                else if (txt === 'Notre Histoire' || txt.includes('Our History') || txt.includes('우리의 역사')) a.textContent = t.footer.notreHistoire;
                else if (txt === 'Comité de gestion' || txt.includes('Management')) a.textContent = t.footer.comiteGestion;
                else if (txt === 'Infrastructures' || txt.includes('Infrastructure')) a.textContent = t.footer.infrastructures;
                else if (txt === 'Bibliothèque' || txt === 'Library' || txt === '도서관') a.textContent = t.footer.bibliotheque;
                else if (txt === 'Publications') a.textContent = t.footer.publications;
                else if (txt === 'Nos Projets' || txt.includes('Our Projects')) a.textContent = t.footer.nosProjets;
                else if (txt === 'Événements' || txt === 'Events' || txt === '이벤트') a.textContent = t.footer.evenements;
                else if (txt === 'Des questions?' || txt.includes('Have questions')) a.textContent = t.footer.questions;
                else if (txt.includes('Conditions') || txt.includes('Terms') || txt.includes('이용 약관')) a.textContent = t.footer.cgu;
                else if (txt === 'Confidentialité' || txt === 'Privacy' || txt.includes('개인정보')) a.textContent = t.footer.confidentialite;
                else if (txt === 'Mentions légales' || txt.includes('Legal notice')) a.textContent = t.footer.mentionsLegales;
                else if (txt === 'Plan du site' || txt === 'Sitemap' || txt === '사이트맵') a.textContent = t.footer.planDuSite;
            });
            const bar = document.querySelector('.footer-bar');
            if (bar) {
                bar.querySelectorAll('span, a').forEach(el => {
                    const txt = el.textContent.trim();
                    if (txt.includes('©') && txt.includes('2026')) el.textContent = t.footer.copyright.split('.')[0] + '.';
                    else if (txt === 'Tous droits réservés' || txt === 'All rights reserved' || txt.includes('모든 권리')) el.textContent = t.footer.tousDroitsReserves;
                    else if (txt.includes('DÉCRET') || txt.includes('DECREE') || txt.includes('법령')) el.textContent = t.footer.decret;
                });
            }
        }
    }

    // Sauvegarder la langue
    localStorage.setItem('preferred-language', lang);
}

// Fonction pour détecter la page actuelle
function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop().replace('.html', '');
    if (page === '' || page === 'index') return 'index';
    if (page === 'a-propos') return 'apropos';
    if (page === 'politique-confidentialite') return 'politiqueConfidentialite';
    if (page === 'mentions-legales') return 'mentionsLegales';
    if (page === 'corps-professoral') return 'corpsProfessoral';
    if (page === 'vie-etudiante') return 'vieEtudiante';
    // Détection des pages de facultés
    if (page === 'sciences-informatiques') return 'sciencesInfo';
    if (page === 'polytechnique') return 'polytechnique';
    if (page === 'architecture') return 'architecture';
    if (page === 'sic') return 'sic';
    if (page === 'langues-affaires') return 'languesAffaires';
    if (page === 'theologie') return 'theologie';
    if (page === 'droit') return 'droit';
    if (page === 'economie') return 'economie';
    return page;
}

// Traduction spécifique pour la page d'accueil
function translateIndexPage(t) {
    // Hero section (ordre: p petit, h1, h2, p citation, lien)
    const heroSection = document.querySelector('#hero');
    if (heroSection && t.hero) {
        const heroContent = heroSection.querySelector('.hero-content');
        if (heroContent) {
            const eyebrow = heroContent.querySelector('.hero-eyebrow') || heroContent.querySelectorAll('p')[0];
            if (eyebrow) eyebrow.textContent = t.hero.excellence;
            const h1 = heroContent.querySelector('.hero-title, h1');
            if (h1) h1.textContent = t.hero.formons;
            const h2 = heroContent.querySelector('.hero-subtitle, h2');
            if (h2) h2.textContent = t.hero.valeurs;
            const quote = heroContent.querySelector('.hero-quote') || heroContent.querySelectorAll('p')[1];
            if (quote) quote.textContent = t.hero.citation;
            const link = heroContent.querySelector('a.btn-primary-hero, a[href*="programmes"]');
            if (link) link.textContent = t.hero.decouvrir;
        }
    }

    // Section Programmes : titre (uniquement le h2 dans .section-title), cartes, sidebar
    const programmesSection = document.getElementById('programmes');
    if (programmesSection) {
        const sectionTitleBlock = programmesSection.querySelector('.section-title');
        const programmesTitleEl = sectionTitleBlock ? sectionTitleBlock.querySelector('h2') : programmesSection.querySelector('h2');
        const programmesTitre = t.programmes && t.programmes.titre;
        if (programmesTitleEl && typeof programmesTitre === 'string' && programmesTitre.length > 0) {
            programmesTitleEl.textContent = programmesTitre;
        }
        if (t.programmeCards) {
            const cards = programmesSection.querySelectorAll('.program-card');
            if (cards.length === t.programmeCards.length) {
                cards.forEach((card, i) => {
                    const data = t.programmeCards[i];
                    const div = card.querySelector('[class*="p-5"], [class*="p-6"]');
                    if (!div || !data) return;
                    const ps = div.querySelectorAll('p');
                    const h3 = div.querySelector('h3');
                    if (data.category && ps[0]) ps[0].textContent = data.category;
                    if (data.title && h3) h3.textContent = data.title;
                    if (data.desc && ps[1]) ps[1].textContent = data.desc;
                    if (data.duration && ps[2]) ps[2].textContent = data.duration;
                });
            }
        }
        const sidebar = document.querySelector('.sidebar-formations-text');
        if (sidebar && t.formations) sidebar.textContent = t.formations;
    }

    // Section Recherche : titre, description, bouton "Voir nos projets"
    const rechercheSection = document.getElementById('recherche');
    if (rechercheSection && t.recherche) {
        const rechercheTitleEl = rechercheSection.querySelector('h2');
        const rechercheTitre = t.recherche.titre;
        if (rechercheTitleEl && typeof rechercheTitre === 'string' && rechercheTitre.length > 0) {
            rechercheTitleEl.textContent = rechercheTitre;
        }
        const desc = rechercheSection.querySelector('p');
        if (desc && t.recherche.description) desc.textContent = t.recherche.description;
        const link = rechercheSection.querySelector('a.btn-upl');
        const voirText = t.recherche.voir;
        if (link && typeof voirText === 'string' && voirText.length > 0) {
            link.textContent = voirText;
        }
    }

    // Section Événements (#nouvelles)
    if (t.evenements) {
        const evenementsSection = document.querySelector('#nouvelles');
        if (evenementsSection) {
            const title = evenementsSection.querySelector('h2');
            if (title) title.textContent = t.evenements.titre;
            const btns = evenementsSection.querySelectorAll('a.btn-outline-upl, button.btn-outline-upl');
            if (btns[0]) btns[0].textContent = t.evenements.tous;
            if (btns[1]) btns[1].textContent = t.evenements.webdiffusions;
        }
    }

    // Section Passerelles (#passerelles)
    if (t.welcome) {
        const passerelles = document.getElementById('passerelles');
        if (passerelles) {
            const eyebrow = passerelles.querySelector('.passerelles-eyebrow');
            if (eyebrow && t.welcome.eyebrow) eyebrow.textContent = t.welcome.eyebrow;
            const title = passerelles.querySelector('.passerelles-title');
            if (title) title.textContent = t.welcome.title;
            const lead = passerelles.querySelector('.passerelles-lead');
            if (lead) lead.textContent = t.welcome.text;
            const labels = passerelles.querySelectorAll('.passerelle-label');
            const descs = passerelles.querySelectorAll('.passerelle-desc');
            if (labels[0] && t.welcome.item1Label) labels[0].textContent = t.welcome.item1Label;
            if (descs[0] && t.welcome.item1Desc) descs[0].textContent = t.welcome.item1Desc;
            if (labels[1] && t.welcome.item2Label) labels[1].textContent = t.welcome.item2Label;
            if (descs[1] && t.welcome.item2Desc) descs[1].textContent = t.welcome.item2Desc;
            if (labels[2] && t.welcome.item3Label) labels[2].textContent = t.welcome.item3Label;
            if (descs[2] && t.welcome.item3Desc) descs[2].textContent = t.welcome.item3Desc;
        }
    }

    // Panneaux (engagement, développement, excellence)
    if (t.panels) {
        document.querySelectorAll('.panel-upl h3').forEach((h3, i) => {
            if (i === 0) { h3.textContent = t.panels.engagement; }
            else if (i === 1) { h3.textContent = t.panels.developpement; }
            else if (i === 2) { h3.textContent = t.panels.excellence; }
        });
        document.querySelectorAll('.panel-upl p').forEach((p, i) => {
            if (i === 0) p.textContent = t.panels.engagementDesc;
            else if (i === 1) p.textContent = t.panels.developpementDesc;
            else if (i === 2) p.textContent = t.panels.excellenceDesc;
        });
    }

    // Section Visite 3D
    if (t.visite3d) {
        const visite3dSection = document.getElementById('visite-3d');
        if (visite3dSection) {
            const badge = visite3dSection.querySelector('span.inline-block');
            if (badge && t.visite3d.badge) badge.textContent = t.visite3d.badge;
            const h2 = visite3dSection.querySelector('h2');
            if (h2 && t.visite3d.titre) h2.textContent = t.visite3d.titre;
            const p = visite3dSection.querySelector('p.text-lg');
            if (p && t.visite3d.description) p.textContent = t.visite3d.description;
            const bouton = visite3dSection.querySelector('a[href*="visite-upl-3d"]');
            if (bouton && t.visite3d.bouton) {
                bouton.innerHTML = `<svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>` + t.visite3d.bouton;
            }
        }
    }

    // Newsletter
    if (t.newsletter) {
        const newsletterSection = document.querySelector('.newsletter-section');
        if (newsletterSection) {
            const title = newsletterSection.querySelector('h2');
            if (title) title.textContent = t.newsletter.titre;
            const desc = newsletterSection.querySelector('p');
            if (desc) desc.textContent = t.newsletter.description;
            const email = document.getElementById('newsletter-email');
            if (email) email.placeholder = t.newsletter.email;
            const button = newsletterSection.querySelector('button[type="submit"]');
            if (button) button.textContent = t.newsletter.abonner;
            const success = document.getElementById('newsletter-success');
            if (success) success.textContent = t.newsletter.succes;
            const error = document.getElementById('newsletter-error');
            if (error) error.textContent = t.newsletter.erreur;
        }
    }
}

// Traduction pour la page Admissions (tout le contenu sans exception)
function translateAdmissionsPage(t) {
    const main = document.querySelector('main');
    if (!main) return;

    // Hero
    const heroSection = main.querySelector('section.page-hero');
    if (heroSection) {
        const heroH1 = heroSection.querySelector('h1');
        if (heroH1) heroH1.textContent = t.heroTitle;
        const heroP = heroSection.querySelector('p.text-gray-100');
        if (heroP) heroP.textContent = t.heroSubtitle;
    }

    const sections = main.querySelectorAll('section');
    // sections[0] = hero, [1] = institution, [2] = pourquoi, [3] = filières, [4] = comment s'inscrire

    // Section Notre institution (titre + 2 paragraphes)
    if (sections[1]) {
        const h2inst = sections[1].querySelector('h2');
        if (h2inst) h2inst.textContent = t.institution;
        const paras = sections[1].querySelectorAll('.max-w-4xl p');
        if (paras[0] && t.institutionText1) paras[0].innerHTML = t.institutionText1;
        if (paras[1] && t.institutionText2) paras[1].textContent = t.institutionText2;
    }

    // Section Pourquoi choisir l'UPL (titre + 8 cartes h3 + p)
    if (sections[2]) {
        const h2pourquoi = sections[2].querySelector('h2');
        if (h2pourquoi) h2pourquoi.textContent = t.pourquoi;
        const cards = sections[2].querySelectorAll('.grid > div');
        const cardData = [
            [t.formationQualite, t.formationDesc],
            [t.infrastructures, t.infrastructuresDesc],
            [t.bourses, t.boursesDesc],
            [t.assurance, t.assuranceDesc],
            [t.internet, t.internetDesc],
            [t.bibliotheque, t.bibliothequeDesc],
            [t.laboratoires, t.laboratoiresDesc],
            [t.plateforme, t.plateformeDesc]
        ];
        cards.forEach((card, i) => {
            if (i < 8 && cardData[i]) {
                const h3 = card.querySelector('h3');
                const p = card.querySelector('p.text-gray-600, p');
                if (h3) h3.textContent = cardData[i][0];
                if (p) p.textContent = cardData[i][1];
            }
        });
    }

    // Section Nos filières (titre + 7 blocs h3 + listes)
    if (sections[3]) {
        const h2fil = sections[3].querySelector('h2');
        if (h2fil) h2fil.textContent = t.filieres;
        const filBlocks = sections[3].querySelectorAll('.bg-gray-50.rounded-lg');
        const blockTitles = [t.sciencesInfo, t.infoCom, t.sciencesEco, t.lettres, t.droit, t.polytechnique, t.architecture];
        const blockLists = [t.sciencesInfoListHtml, t.infoComListHtml, t.sciencesEcoListHtml, t.lettresListHtml, t.droitListHtml, t.polytechniqueListHtml, t.architectureListHtml];
        filBlocks.forEach((blk, i) => {
            if (i >= 7) return;
            const h3 = blk.querySelector('h3');
            const ul = blk.querySelector('ul');
            if (h3 && blockTitles[i]) h3.textContent = blockTitles[i];
            if (ul && blockLists[i] && blockLists[i].length) {
                const items = ul.querySelectorAll('li');
                blockLists[i].forEach((text, j) => {
                    if (items[j]) items[j].textContent = text;
                });
            }
        });
    }

    // Section Comment s'inscrire (titre + 3 cartes h3, p, lien)
    if (sections[4]) {
        const h2comment = sections[4].querySelector('h2');
        if (h2comment) h2comment.textContent = t.comment;
        const stepCards = sections[4].querySelectorAll('.grid > div.bg-white');
        const stepData = [
            [t.inscriptionNormale, t.inscriptionNormaleDesc],
            [t.inscriptionSpeciale, t.inscriptionSpecialeDesc],
            [t.master, t.masterDesc]
        ];
        stepCards.forEach((card, i) => {
            if (i < 3 && stepData[i]) {
                const h3 = card.querySelector('h3');
                const p = card.querySelector('p.text-gray-600, p');
                const a = card.querySelector('a[href*="admission"], a[href*="forms"]');
                if (h3) h3.textContent = stepData[i][0];
                if (p) p.textContent = stepData[i][1];
                if (a && t.sInscrire) a.textContent = t.sInscrire;
            }
        });
    }
}

// Traduction pour la page À propos
function translateAproposPage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;

    translateSection('Notre Histoire', t.histoire);
    translateSection('Notre Mission', t.mission);

    const main = document.querySelector('main');
    if (!main) return;

    const sections = main.querySelectorAll('section');
    sections.forEach(section => {
        const h2 = section.querySelector('h2');
        if (!h2) return;
        const h2Text = h2.textContent.trim();
        if (h2Text.includes('Notre Histoire') || h2Text.includes('Our History') || h2Text.includes('우리의 역사')) {
            const paras = section.querySelectorAll('p.text-base');
            if (paras[0] && t.histoireText1) paras[0].textContent = t.histoireText1;
            if (paras[1] && t.histoireText2) paras[1].textContent = t.histoireText2;
            const citationBlock = section.querySelector('.bg-blue-50 p, .border-l-4 p');
            if (citationBlock && t.citation) citationBlock.textContent = t.citation;
            const recteurImg = section.querySelector('img[alt*="Recteur"], img[alt*="Chancellor"], img[alt*="총장"]');
            if (recteurImg && t.recteur) recteurImg.alt = t.recteur;
        }
    });

    main.querySelectorAll('h3').forEach(h3 => {
        const txt = h3.textContent.trim();
        if (txt === 'Comité de gestion' || txt === 'Management Committee' || txt.includes('관리 위원회')) h3.textContent = t.comite;
        else if (txt === 'Infrastructures' || txt === 'Infrastructure' || txt === '인프라') h3.textContent = t.infrastructures;
        else if (txt === 'Excellence' || txt === '우수성') h3.textContent = t.excellence;
    });

    const allCards = Array.from(main.querySelectorAll('section div.bg-white.border')).filter(div => div.querySelector('h3'));
    if (allCards.length >= 3) {
        const card1Paras = allCards[0].querySelectorAll('p.text-sm');
        if (card1Paras[0] && t.comiteText1) card1Paras[0].textContent = t.comiteText1;
        if (card1Paras[1] && t.comiteText2) card1Paras[1].textContent = t.comiteText2;
        const card2Paras = allCards[1].querySelectorAll('p.text-sm');
        if (card2Paras[0] && t.infrastructuresText1) card2Paras[0].textContent = t.infrastructuresText1;
        if (card2Paras[1] && t.infrastructuresText2) card2Paras[1].textContent = t.infrastructuresText2;
        const card3Paras = allCards[2].querySelectorAll('p.text-sm');
        if (card3Paras[0] && t.excellenceText1) card3Paras[0].textContent = t.excellenceText1;
        if (card3Paras[1] && t.excellenceText2) card3Paras[1].textContent = t.excellenceText2;
    }

    main.querySelectorAll('section').forEach(section => {
        const h2 = section.querySelector('h2');
        if (!h2) return;
        const txt = h2.textContent.trim();
        if (txt.includes('Notre Mission') || txt.includes('Our Mission') || txt.includes('우리의 사명')) {
            const paras = section.querySelectorAll('p.text-base, p.text-gray-100');
            if (paras[0] && t.missionText1) paras[0].textContent = t.missionText1;
            if (paras[1] && t.missionText2) paras[1].textContent = t.missionText2;
        }
    });
}

function translateNewsletterSection(t) {
    const section = document.querySelector('.newsletter-section');
    if (!section) return;
    const title = section.querySelector('h2');
    if (title) title.textContent = t.titre;
    const desc = section.querySelector('p');
    if (desc) desc.textContent = t.description;
    const email = document.getElementById('newsletter-email');
    if (email) email.placeholder = t.email;
    const button = section.querySelector('button[type="submit"]');
    if (button) button.textContent = t.abonner;
    const success = document.getElementById('newsletter-success');
    if (success) success.textContent = t.succes;
    const error = document.getElementById('newsletter-error');
    if (error) error.textContent = t.erreur;
}

// Traduction pour la page Programmes
function translateProgrammesPage(t) {
    const prog = t.programmes || {};
    
    // Hero de la page programmes
    const heroSection = document.querySelector('main .page-hero');
    if (heroSection) {
        const heroH1 = heroSection.querySelector('h1');
        if (heroH1 && prog.heroTitle) heroH1.textContent = prog.heroTitle;
        const heroP = heroSection.querySelector('p.text-gray-100');
        if (heroP && prog.heroSubtitle) heroP.textContent = prog.heroSubtitle;
    }
    
    // Titre de section "Nos 8 Facultés"
    const sectionTitleBlock = document.querySelector('.section-title');
    if (sectionTitleBlock) {
        const sectionH2 = sectionTitleBlock.querySelector('h2');
        if (sectionH2 && prog.sectionTitle) sectionH2.textContent = prog.sectionTitle;
    }
    
    // Cartes des facultés sur la page programmes (structure différente des cartes d'accueil)
    const facultyCards = document.querySelectorAll('#facultes .grid > a');
    if (facultyCards.length > 0 && t.programmeCards) {
        facultyCards.forEach((card, i) => {
            if (i < t.programmeCards.length) {
                const data = t.programmeCards[i];
                const categoryP = card.querySelector('p.text-xs.font-medium.text-upl');
                const titleH3 = card.querySelector('h3');
                const descP = card.querySelector('p.text-sm.text-gray-600');
                const linkSpan = card.querySelector('span.inline-block');
                
                if (categoryP && data.category) categoryP.textContent = data.category;
                if (titleH3 && data.title) titleH3.textContent = data.title;
                if (descP && data.desc) descP.textContent = data.desc;
                if (linkSpan && prog.voirPlus) linkSpan.textContent = prog.voirPlus;
            }
        });
    }
    
    // Section CTA (Prêt à rejoindre l'UPL?)
    const ctaSection = document.querySelector('main section.bg-upl');
    if (ctaSection && prog) {
        const ctaH2 = ctaSection.querySelector('h2');
        if (ctaH2 && prog.pretRejoindre) ctaH2.textContent = prog.pretRejoindre;
        
        const ctaP = ctaSection.querySelector('p.text-gray-100, p.text-lg');
        if (ctaP && prog.admissionsOuvertes) ctaP.textContent = prog.admissionsOuvertes;
        
        const ctaLinks = ctaSection.querySelectorAll('a');
        if (ctaLinks[0] && prog.commencerCandidature) ctaLinks[0].textContent = prog.commencerCandidature;
        if (ctaLinks[1] && prog.nousContacter) ctaLinks[1].textContent = prog.nousContacter;
    }
}

function translateBibliothequePage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;
}

function translatePublicationsPage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;

    const container = document.getElementById('articles-container');
    if (container && t.erreurChargement) {
        const p = container.querySelector('p');
        if (p && (p.textContent.includes('Erreur') || p.textContent.includes('Error') || p.textContent.includes('오류'))) p.textContent = t.erreurChargement;
        else if (p && (p.textContent.includes('Aucun article') || p.textContent.includes('No articles') || p.textContent.includes('이용 가능한'))) p.textContent = t.aucunArticle;
    }
}

function translateContactPage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;
}

function translateFaqPage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;
    
    translateSection('Inscription et admission', t.inscription);
    translateSection('Programmes d\'études', t.programmes);
    translateSection('Vie étudiante', t.vieEtudiante);
    translateSection('Services et support', t.services);
    
    // Traduire les questions/réponses spécifiques
    setTimeout(() => {
        document.querySelectorAll('h3').forEach(h3 => {
            const text = h3.textContent;
            if (text.includes('Comment puis-je m\'inscrire') || text.includes('How can I register') || text.includes('UPL에 어떻게 등록')) {
                h3.textContent = t.inscriptionQ;
            }
            if (text.includes('frais de scolarité') || text.includes('tuition fees') || text.includes('등록금')) {
                h3.textContent = t.fraisQ;
            }
            if (text.includes('logements') || text.includes('housing') || text.includes('숙소')) {
                h3.textContent = t.logementQ;
            }
            if (text.includes('bourse') || text.includes('scholarship') || text.includes('장학금')) {
                h3.textContent = t.boursesQ;
            }
            if (text.includes('équivalences') || text.includes('equivalences') || text.includes('동등성')) {
                h3.textContent = t.equivalencesQ;
            }
        });
        
        document.querySelectorAll('p').forEach(p => {
            const text = p.textContent;
            if (text.includes('remplir le formulaire') || text.includes('fill out online form') || text.includes('온라인 양식을 작성')) {
                p.innerHTML = t.inscriptionR;
            }
        });
    }, 100);
}

function translateCorpsProfessoralPage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;
}

function translateProjetsPage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;

    translateSection('Projets de Recherche', t.rechercheTitle);
    translateSection('Développement du Campus', t.campusTitle);
    translateSection('Engagement Communautaire', t.engagementTitle);
    translateSection('Partenariats Stratégiques', t.partenariatsTitle);

    // Texte de chargement (préserver le spinner)
    const container = document.getElementById('projects-container');
    if (container) {
        const loadingDiv = container.querySelector('.col-span-full');
        if (loadingDiv) {
            const spinner = loadingDiv.querySelector('.animate-spin');
            const txt = loadingDiv.textContent.trim();
            if (spinner && (txt.includes('Chargement') || txt.includes('Loading') || txt.includes('로딩'))) {
                loadingDiv.innerHTML = '';
                loadingDiv.appendChild(spinner);
                loadingDiv.appendChild(document.createTextNode(' ' + t.chargement));
            }
        }
        // Messages d'erreur / vide injectés par le script
        const p = container.querySelector('p');
        if (p) {
            const content = p.textContent;
            if (content.includes('Erreur') || content.includes('Error') || content.includes('오류')) p.textContent = t.erreurChargement || p.textContent;
            else if (content.includes('Aucun projet') || content.includes('No projects') || content.includes('표시할 프로젝트')) p.textContent = t.aucunProjet || p.textContent;
        }
        // Liens "Détails →"
        container.querySelectorAll('a[href="#"]').forEach(a => {
            if (a.textContent.match(/Détails|Details|세부/)) a.textContent = t.details + ' →';
        });
    }

    // Section Campus : paragraphe + 3 blocs (complexe, biblio, auditorium)
    document.querySelectorAll('h2').forEach(h2 => {
        if (h2.textContent.includes('Développement du Campus') || h2.textContent.includes('Campus Development') || h2.textContent.includes('캠퍼스 개발')) {
            const section = h2.closest('section');
            if (section) {
                const p = section.querySelector('p.text-lg');
                if (p && t.campusText) p.textContent = t.campusText;
                const h4s = section.querySelectorAll('h4');
                const ps = section.querySelectorAll('p.text-sm');
                if (h4s[0] && t.complexeTitle) h4s[0].textContent = t.complexeTitle;
                if (ps[0] && t.complexeDesc) ps[0].textContent = t.complexeDesc;
                if (h4s[1] && t.biblioTitle) h4s[1].textContent = t.biblioTitle;
                if (ps[1] && t.biblioDesc) ps[1].textContent = t.biblioDesc;
                if (h4s[2] && t.auditoriumTitle) h4s[2].textContent = t.auditoriumTitle;
                if (ps[2] && t.auditoriumDesc) ps[2].textContent = t.auditoriumDesc;
            }
        }
    });

    // Section Clinique juridique
    document.querySelectorAll('h3').forEach(h3 => {
        if (h3.textContent.includes('Clinique Juridique') || h3.textContent.includes('Legal Clinic') || h3.textContent.includes('법률 상담')) {
            h3.textContent = t.cliniqueJuridiqueTitle || h3.textContent;
            const card = h3.closest('.grid');
            if (card) {
                const desc = card.querySelector('p.text-lg');
                if (desc && t.cliniqueJuridiqueText) desc.textContent = t.cliniqueJuridiqueText;
                card.querySelectorAll('.text-xs.uppercase').forEach((span, i) => {
                    if (i === 0 && t.casTraites) span.textContent = t.casTraites;
                    if (i === 1 && t.quartiersCouverts) span.textContent = t.quartiersCouverts;
                });
            }
        }
    });

    // Section Contact projet
    document.querySelectorAll('section').forEach(section => {
        const h2 = section.querySelector('h2');
        if (h2 && (h2.textContent.includes('projet ou un partenariat') || h2.textContent.includes('project or partnership') || h2.textContent.includes('파트너십'))) {
            h2.textContent = t.contactProjetTitle || h2.textContent;
            const p = section.querySelector('p.text-gray-400');
            if (p && t.contactProjetDesc) p.textContent = t.contactProjetDesc;
            const a = section.querySelector('a[href="contact.html"]');
            if (a && t.contactProjetBtn) a.textContent = t.contactProjetBtn;
        }
    });
}

function translateEvenementsPage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;

    translateSection('Événements à venir', t.aVenir);
    translateSection('Événements passés', t.passes);

    const container = document.getElementById('events-container');
    if (container && t.erreurChargement) {
        const p = container.querySelector('p');
        if (p && (p.textContent.includes('Erreur') || p.textContent.includes('Error') || p.textContent.includes('오류'))) p.textContent = t.erreurChargement;
        else if (p && (p.textContent.includes('Aucun événement') || p.textContent.includes('No events') || p.textContent.includes('예정된'))) p.textContent = t.aucunEvenement;
    }
}

function translatePortailPage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;
    
    translateSection('Services disponibles', t.services);
    
    // Traduire les éléments de formulaire
    document.querySelectorAll('input[type="email"]').forEach(input => {
        if (input.placeholder.includes('Adresse email') || input.placeholder.includes('Email')) {
            input.placeholder = t.email;
        }
    });
    document.querySelectorAll('input[type="password"]').forEach(input => {
        if (input.placeholder.includes('Mot de passe')) {
            input.placeholder = t.motDePasse;
        }
    });
    
    document.querySelectorAll('button[type="submit"]').forEach(button => {
        if (button.textContent.includes('Se connecter')) {
            button.textContent = t.seConnecter;
        }
    });
}

function translateSitemapPage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;
    
    translateSection('Pages principales', t.pagesPrincipales);
    translateSection('Sections du site', t.sections);
    translateSection('Liens utiles', t.liensUtiles);
}

function translatePolitiqueConfidentialitePage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;
    
    translateSection('Données collectées', t.donnees);
    translateSection('Utilisation des données', t.utilisation);
    translateSection('Protection des données', t.protection);
    translateSection('Contact pour la confidentialité', t.contact);
}

function translateMentionsLegalesPage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;
    
    translateSection('Éditeur du site', t.editeur);
    translateSection('Directeur de la publication', t.directeur);
    translateSection('Hébergement', t.hebergement);
    translateSection('Propriété intellectuelle', t.propriete);
}

function translatePartenariatsPage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;
    
    translateSection('Partenariats internationaux', t.internationaux);
    translateSection('Partenaires locaux', t.locaux);
    translateSection('Entreprises partenaires', t.entreprises);
    translateSection('Opportunités de partenariat', t.opportunes);
}

function translateGaleriePage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;
    
    translateSection('Vie du campus', t.campus);
    translateSection('Événements', t.evenements);
    translateSection('Infrastructures', t.infrastructures);
    translateSection('Activités sportives', t.sport);
}

function translateCarrieresPage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;
    
    translateSection('Offres d\'emploi', t.offres);
    translateSection('Comment postuler', t.postuler);
    translateSection('Avantages de travailler à l\'UPL', t.benefices);
    translateSection('Culture d\'entreprise', t.culture);
}

function translateRecherchePage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;
    
    translateSection('Projets de recherche', t.projets);
    translateSection('Publications scientifiques', t.publications);
    translateSection('Nos laboratoires', t.laboratoires);
    translateSection('Collaborations', t.collaborations);
}

function translateVieEtudiantePage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;

    translateSection('Associations étudiantes', t.associations);
    translateSection('Activités sportives', t.sport);
    translateSection('Activités culturelles', t.culture);
    translateSection('Services étudiants', t.services);
}

function translateFraisPage(t) {
    const heroH1 = document.querySelector('main section h1');
    if (heroH1) heroH1.textContent = t.heroTitle;
    const heroP = document.querySelector('main section p.text-gray-100');
    if (heroP) heroP.textContent = t.heroSubtitle;

    // Section titles
    document.querySelectorAll('h2').forEach(h2 => {
        const txt = h2.textContent.trim();
        if (txt.includes('Frais de scolarité') || txt.includes('Tuition Fees') || txt.includes('등록금')) {
            h2.textContent = t.fraisScolarite;
        } else if (txt.includes('Autres frais') || txt.includes('Other Fees') || txt.includes('기타 수수료')) {
            h2.textContent = t.autresFrais;
        }
    });

    // Table headers
    document.querySelectorAll('th').forEach(th => {
        const txt = th.textContent.trim();
        if (txt === 'FACULTE' || txt === 'FACULTY' || txt === '학부') th.textContent = t.faculte;
        if (txt === 'TRANCHE 1' || txt === 'INSTALLMENT 1' || txt === '1차 분할') th.textContent = t.tranche1;
        if (txt === 'TRANCHE 2' || txt === 'INSTALLMENT 2' || txt === '2차 분할') th.textContent = t.tranche2;
        if (txt === 'TRANCHE 3' || txt === 'INSTALLMENT 3' || txt === '3차 분할') th.textContent = t.tranche3;
        if (txt === 'TRANCHE 4' || txt === 'INSTALLMENT 4' || txt === '4차 분할') th.textContent = t.tranche4;
        if (txt === 'TOTAL' || txt === '총계') th.textContent = t.total;
        if (txt === 'LIBELLÉ' || txt === 'DESCRIPTION' || txt === '설명') th.textContent = t.libelle;
        if (txt === 'MONTANT' || txt === 'AMOUNT' || txt === '금액') th.textContent = t.montant;
    });

    // Master note
    document.querySelectorAll('p').forEach(p => {
        const txt = p.textContent.trim();
        if (txt.includes('cycle de Master') || txt.includes('Master cycle') || txt.includes('석사 과정')) {
            p.textContent = t.masterNote;
        }
        // Abbreviations
        if (txt.startsWith('INFO:') || txt.includes('정보:')) {
            p.textContent = t.info;
        } else if (txt.startsWith('SIC:') || txt.includes('커뮤니케이션:')) {
            p.textContent = t.sic;
        } else if (txt.startsWith('SEM:') || txt.includes('경영:')) {
            p.textContent = t.sem;
        } else if (txt.startsWith('LSH:') || txt.includes('문학:')) {
            p.textContent = t.lsh;
        } else if (txt.startsWith('DRT:') || txt.includes('법학:')) {
            p.textContent = t.drt;
        } else if (txt.startsWith('POLY:') || txt.includes('공과:')) {
            p.textContent = t.poly;
        } else if (txt.startsWith('ARCHI:') || txt.includes('건축:')) {
            p.textContent = t.archi;
        }
    });
}

function translate404Page(t) {
    const wrap = document.querySelector('.page-404');
    if (!wrap) return;
    const errLabel = wrap.querySelector('p.text-sm.font-semibold');
    if (errLabel) errLabel.textContent = t.erreur;
    const h2 = wrap.querySelector('h2');
    if (h2) h2.textContent = t.titre;
    const desc = wrap.querySelector('p.text-gray-600');
    if (desc) desc.textContent = t.description;
    const linkAccueil = wrap.querySelector('a[href="index.html"]');
    if (linkAccueil) linkAccueil.textContent = t.accueil;
    const linkSitemap = wrap.querySelector('a[href="pages/sitemap.html"]');
    if (linkSitemap) linkSitemap.textContent = t.planSite;
}

// Traduction pour les pages de facultés
function translateFacultePage(t, pageKey) {
    const tf = t[pageKey];
    const tcommon = t.faculte;
    if (!tf || !tcommon) return;

    // Hero section
    const heroH1 = document.querySelector('.page-hero h1');
    if (heroH1 && tf.heroTitle) heroH1.textContent = tf.heroTitle;
    const heroP = document.querySelector('.page-hero p.text-gray-100');
    if (heroP && tf.heroSubtitle) heroP.textContent = tf.heroSubtitle;

    // Section Présentation
    const presSection = document.querySelector('main section');
    if (presSection) {
        // Label "Présentation"
        const presLabel = presSection.querySelector('span.text-upl.font-bold');
        if (presLabel && tcommon.presentation) presLabel.textContent = tcommon.presentation;

        // Titre présentation
        const presH2 = presSection.querySelector('h2');
        if (presH2 && tf.presentationTitle) presH2.textContent = tf.presentationTitle;

        // Paragraphes présentation
        const presParas = presSection.querySelectorAll('.grid > div:first-child p');
        if (presParas[0] && tf.presentationText1) presParas[0].textContent = tf.presentationText1;
        if (presParas[1] && tf.presentationText2) presParas[1].textContent = tf.presentationText2;

        // Stats cards
        const statCards = presSection.querySelectorAll('.grid.grid-cols-2 > div');
        if (statCards.length >= 4 && tcommon.stats) {
            const statKeys = ['etudiants', 'enseignants', 'laboratoires', 'insertion'];
            statCards.forEach((card, i) => {
                if (i < 4) {
                    const label = card.querySelector('div:last-child');
                    if (label && tcommon.stats[statKeys[i]]) label.textContent = tcommon.stats[statKeys[i]];
                }
            });
        }
    }

    // Section Nos Filières
    const filieresSection = document.querySelector('main section:nth-of-type(2)');
    if (filieresSection) {
        const filH2 = filieresSection.querySelector('h2');
        if (filH2 && tcommon.nosFilieres) filH2.textContent = tcommon.nosFilieres;

        // Cards des filières
        const filCards = filieresSection.querySelectorAll('.grid.md\\:grid-cols-1 > div, .grid.md\\:grid-cols-2 > div, .grid.lg\\:grid-cols-4 > div');
        if (tf.specialites && tf.specialitesDesc && filCards.length > 0) {
            filCards.forEach((card, i) => {
                if (i < tf.specialites.length) {
                    const h3 = card.querySelector('h3');
                    const p = card.querySelector('p.text-sm');
                    if (h3) h3.textContent = tf.specialites[i];
                    if (p) p.textContent = tf.specialitesDesc[i];
                }
            });
        }
    }

    // Section Programme / Structure des études
    const progSection = document.querySelector('main .bg-gray-50.border');
    if (progSection) {
        const progLabel = progSection.querySelector('span.text-upl.font-bold');
        if (progLabel && tcommon.programme) progLabel.textContent = tcommon.programme;

        const progH2 = progSection.querySelector('h2');
        if (progH2 && tcommon.structureEtudes) progH2.textContent = tcommon.structureEtudes;

        // Années d'étude (pour sciences-info)
        if (tf.annee1 && tf.annee2 && tf.annee3) {
            const yearCards = progSection.querySelectorAll('.bg-white.border');
            const yearTitles = [tf.annee1, tf.annee2, tf.annee3];
            if (tf.annee4) yearTitles.push(tf.annee4);

            yearCards.forEach((card, i) => {
                if (i < yearTitles.length) {
                    const h3 = card.querySelector('h3.font-semibold.text-lg');
                    if (h3) h3.textContent = yearTitles[i];
                }
            });
        }
    }

    // Section CTA (Prêt à rejoindre)
    const ctaSection = document.querySelector('main section.bg-upl');
    if (ctaSection && tcommon) {
        const ctaH2 = ctaSection.querySelector('h2');
        if (ctaH2 && tcommon.pretRejoindre) ctaH2.textContent = tcommon.pretRejoindre;

        const ctaP = ctaSection.querySelector('p');
        if (ctaP && tcommon.admissionsOuvertes) ctaP.textContent = tcommon.admissionsOuvertes;

        const ctaLinks = ctaSection.querySelectorAll('a');
        if (ctaLinks[0] && tcommon.voirConditions) ctaLinks[0].textContent = tcommon.voirConditions;
        if (ctaLinks[1] && tcommon.contacterFaculte) ctaLinks[1].textContent = tcommon.contacterFaculte;
    }
}

// Fonctions utilitaires
function translateSection(searchText, newText) {
    document.querySelectorAll('h1, h2, h3, h4').forEach(element => {
        if (element.textContent.includes(searchText)) {
            element.textContent = newText;
        }
    });
}

function translateTextContent(sectionTitle, ...texts) {
    const section = Array.from(document.querySelectorAll('h2')).find(h2 => 
        h2.textContent.includes(sectionTitle) || h2.textContent.includes(sectionTitle.replace('Notre ', ''))
    );
    if (section) {
        const parent = section.closest('section');
        if (parent) {
            const paragraphs = parent.querySelectorAll('p');
            texts.forEach((text, index) => {
                if (paragraphs[index]) {
                    paragraphs[index].innerHTML = text;
                }
            });
        }
    }
}

// Améliorer la fonction de traduction principale avec gestion d'erreurs
function safeTranslatePage(lang) {
    try {
        translatePage(lang);
    } catch (error) {
        console.warn('Translation error:', error);
        // Fallback to French if translation fails
        if (lang !== 'fr') {
            translatePage('fr');
        }
    }
}

// Initialiser la traduction
document.addEventListener('DOMContentLoaded', function() {
    const langSelector = document.getElementById('lang-selector');
    if (langSelector) {
        const savedLang = localStorage.getItem('preferred-language') || 'fr';
        langSelector.value = savedLang;
        if (savedLang !== 'fr') {
            safeTranslatePage(savedLang);
        }

        langSelector.addEventListener('change', (e) => {
            const lang = e.target.value;
            safeTranslatePage(lang);
        });
    } else {
        // Si pas de sélecteur, vérifier quand même la langue sauvegardée
        const savedLang = localStorage.getItem('preferred-language');
        if (savedLang && savedLang !== 'fr') {
            safeTranslatePage(savedLang);
        }
    }
});
