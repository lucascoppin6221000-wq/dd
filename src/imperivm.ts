
"use strict";
/* =========================================================================
   BASE DE DONNEES — CODE PÉNAL IMPERIVM
   ========================================================================= */
// [num, titre, article, amende]
type ContraventionRow = readonly [num: string, title: string, article: string, fine: number];
// [num, titre, article, amende, gav (null = aucune), prison (null = aucune), mesure, peineNonPrécisée, condition?, saisie?]
type DelitRow = readonly [num: string, title: string, article: string, fine: number, gav: number | null, prison: number | null, measure: string | null, unspecified: boolean, condition?: string | null, seizure?: string | null];
type CrimeRow = readonly [num: string, title: string, article: string, fine: number, gav: number | null, prison: number | null];
const CONTRAVENTIONS: ContraventionRow[] = [
    ["01", "Klaxon abusif", "R416-1", 250],
    ["02", "Changement de direction sans clignotant", "R412-10", 250],
    ["03", "Non-respect des distances de sécurité", "R412-12", 250],
    ["04", "Dépassement dangereux", "R414-4", 350],
    ["05", "Circulation en sens interdit", "R412-28", 450],
    ["06", "Non-respect d’un stop", "R415-6", 300],
    ["07", "Non-respect d’un feu rouge", "R412-30", 400],
    ["08", "Stationnement gênant", "R417-10", 100],
    ["09", "Stationnement très gênant", "R417-11", 250],
    ["10", "Défaut d’éclairage", "R416-11", 150],
    ["11", "Non-port de la ceinture", "R412-1", 200],
    ["12", "Téléphone au volant", "R412-6-1", 250],
    ["13", "Excès de vitesse inférieur à 20 km/h", "R413-14", 150],
    ["14", "Excès de vitesse de 20 à 49 km/h", "R413-14", 400],
    ["15", "Circulation sur un trottoir", "R412-7", 250],
    ["16", "Non-respect d’une priorité", "R415-5", 350],
    ["17", "Non-port du casque à moto", "R431-1", 300],
    ["18", "Défaut de gants à moto", "R431-1-2", 150],
    ["19", "Plaque d’immatriculation illisible", "R317-8", 200],
    ["20", "Défaut de présentation d’un document obligatoire", "Selon le document", 100],
    ["21", "Véhicule avec équipement non conforme", "Selon l’équipement", 250],
    ["22", "Tapage nocturne", "R623-2", 200],
    ["23", "Bruit excessif de voisinage", "R1336-5 CSP", 150],
    ["24", "Dégradation légère d’un bien", "R635-1", 400],
    ["25", "Dépôt sauvage de déchets", "R632-1", 250],
    ["26", "Jet de détritus sur la voie publique", "R634-2", 100],
    ["27", "Divagation d’un animal dangereux", "R622-2", 350],
    ["28", "Excitation d’un animal dangereux", "R623-3", 300],
    ["29", "Ivresse publique et manifeste", "L3341-1 CSP", 250],
    ["30", "Uriner sur la voie publique", "Arrêté local", 100],
    ["31", "Dégradation légère du mobilier urbain", "R635-1", 750],
    ["32", "Non-respect d’une règle de sécurité publique", "Selon les faits", 400],
    ["33", "Intrusion dans une zone temporairement interdite", "Selon les faits", 450],
    ["34", "Non-respect d’un arrêté municipal", "R610-5", 250],
    ["35", "Occupation irrégulière de la voie publique", "Arrêté local", 250],
    ["36", "Mendicité agressive sans violence", "Selon les faits", 200],
    ["37", "Véhicule excessivement bruyant", "R318-3", 600],
    ["38", "Défaut de contrôle technique", "R323-1", 400],
    ["39", "Absence de gilet de sécurité obligatoire", "R416-19", 150],
    ["40", "Absence de triangle de présignalisation", "R416-19", 100],
    ["41", "Stationnement hors emplacement autorisé", "R417-1", 350],
    ["42", "Arrêt dangereux", "R417-9", 600],
    ["43", "Circulation sur une voie réservée", "Selon la voie", 350],
    ["44", "Non-respect d’une signalisation routière", "R411-25", 200],
    ["45", "Transport dangereux d’un passager", "Selon les faits", 450],
    ["46", "Non-respect des règles de circulation d’un deux-roues", "Selon les faits", 450],
    ["47", "Passager sans ceinture", "R412-1", 250],
    ["48", "Utilisation abusive des avertisseurs sonores", "R416-1", 100],
    ["49", "Stationnement sur un emplacement interdit", "R417-1", 350],
    ["50", "Dégradation légère d’une clôture", "R635-1", 500],
    ["51", "Bruit gênant causé par un véhicule", "R318-3", 350],
    ["52", "Non-respect des limitations propres à une zone", "R413-14", 250],
    ["53", "Non-respect d’une ligne continue", "R412-19", 500],
    ["54", "Circulation sur une bande d’arrêt d’urgence sans motif", "R412-8", 800],
    ["55", "Arrêt sur un passage piéton", "R417-11", 350],
    ["56", "Stationnement sur un trottoir", "R417-11", 350],
    ["57", "Stationnement sur une piste cyclable", "R417-11", 200],
    ["58", "Défaut de maîtrise du véhicule", "R413-17", 850],
    ["59", "Non-respect des règles de dépassement d’un cycliste", "R414-4", 250],
    ["60", "Défaut de dispositif réfléchissant obligatoire", "Selon le véhicule", 250],
    ["61", "Non-respect d’une interdiction de tourner", "R412-28", 450],
    ["62", "Non-respect d’une obligation de tourner", "Signalisation applicable", 250],
    ["63", "Circulation sur une voie de bus", "Selon la signalisation", 350],
    ["64", "Usage abusif des feux de route", "R416-6", 200],
    ["65", "Défaut de clignotants fonctionnels", "R313-14", 400],
    ["66", "Pneumatiques manifestement dangereux", "R314-1", 350],
    ["67", "Rétroviseur obligatoire manquant", "R316-6", 250],
    ["68", "Non-respect d’une zone de rencontre", "R110-2", 250],
    ["69", "Non-respect d’une zone piétonne", "R412-7", 300],
    ["70", "Non-respect d’une priorité aux piétons", "R415-11", 450],
    ["71", "Non-respect d’une signalisation temporaire de travaux", "R411-25", 300],
    ["72", "Dégradation légère d’un panneau de signalisation", "R635-1", 350],
    ["73", "Jet d’objet depuis un véhicule", "Selon les faits", 250],
    ["74", "Transport d’un chargement mal arrimé", "R312-19", 300],
    ["75", "Dépassement non autorisé par la droite", "R414-6", 400],
    ["76", "Circulation à cheval sur deux voies sans nécessité", "R412-9", 250],
    ["77", "Non-respect d’une obligation de céder le passage", "R415-5", 450],
    ["78", "Non-respect d’une interdiction d’accès", "R411-25", 250],
    ["79", "Usage abusif des feux antibrouillard", "R416-7", 100],
    ["80", "Défaut de signalement d’un changement de direction", "R412-10", 150],
    ["81", "Circulation avec une portière mal fermée", "Selon les faits", 300],
    ["82", "Dépôt d’encombrants sur la voie publique", "R632-1", 250],
    ["83", "Nourrissage interdit d’animaux en lieu public", "Arrêté local", 500],
    ["84", "Dégradation légère d’un espace vert", "R635-1", 350],
    ["85", "Non-respect d’une interdiction de baignade", "Arrêté local", 400],
    ["86", "Non-respect d’une interdiction d’accès à un parc", "Arrêté local", 350],
    ["87", "Consommation interdite dans une zone réglementée", "Arrêté local", 300],
    ["88", "Affichage sauvage", "R581-85 Code de l’environnement", 200],
    ["89", "Dégradation légère d’un abribus", "R635-1", 850],
    ["90", "Dégradation légère d’un banc public", "R635-1", 500],
    ["91", "Trouble mineur à la tranquillité publique", "Selon les faits", 350],
    ["92", "Non-respect d’une consigne de sécurité municipale", "Arrêté local", 400],
    ["93", "Non-respect d’une interdiction de fumer", "R3512-2 CSP", 400],
    ["94", "Dégradation légère d’un équipement public", "R635-1", 600],
    ["95", "Utilisation non autorisée d’un espace public réglementé", "Arrêté local", 200],
    ["96", "Stationnement sur une place réservée sans autorisation", "R417-11", 400],
    ["98", "Chargement dépassant les limites autorisées", "R312-2", 500],
    ["99", "Utilisation abusive d’un avertisseur lumineux", "Selon le véhicule", 200],
    ["100", "Non-respect d’une interdiction temporaire de circulation", "R411-25", 700],
    ["101", "Non-respect d’une consigne de stationnement lors d’un événement", "Arrêté local", 350],
    ["102", "Vitesse excessive eu égard aux circonstances", "R413-17", 750]
];
const M_IMMO = "Immobilisation du véhicule, mise en fourrière possible et saisie judiciaire selon les circonstances.";
const M_IMMO2 = "Immobilisation immédiate, mise en fourrière et saisie judiciaire possible.";
const M_IMMO3 = "Immobilisation immédiate, mise en fourrière, saisie judiciaire et confiscation possible.";
const M_FUITE = "Immobilisation, mise en fourrière et saisie judiciaire possible pour les besoins de l’enquête.";
const M_SIMPLE = "Immobilisation, mise en fourrière et saisie judiciaire possible.";
const M_CONFISC = "Immobilisation, mise en fourrière, saisie judiciaire et confiscation possible.";
const M_VITESSE = "Immobilisation, saisie judiciaire possible. Confiscation possible selon les conditions légales.";
// [num, titre, article, amende, gav (null = aucune), prison (null = aucune), mesure, peineNonPrécisée, condition?, saisie?]
const DELITS: DelitRow[] = [
    ["01", "Vol simple", "311-3", 4000, 24, 0, null, false],
    ["02", "Vol aggravé", "311-4", 8500, 24, 0, null, false],
    ["03", "Vol avec effraction", "311-4", 7800, 24, 3, null, false],
    ["04", "Recel de biens volés", "321-1", 5600, 24, 2, null, false],
    ["05", "Escroquerie", "313-1", 5000, 24, 2, null, false],
    ["06", "Abus de confiance", "314-1", 4500, 24, 2, null, false],
    ["07", "Faux et usage de faux", "441-1", 4800, 24, 3, null, false],
    ["08", "Usurpation d’identité", "226-4-1", 4800, 24, 2, null, false],
    ["09", "Usurpation de fonction", "433-12", 8000, 24, 3, null, false],
    ["10", "Port illégal d’un uniforme officiel", "433-15", 6800, 24, 1, null, false],
    ["11", "Outrage à agent public", "433-5", 3800, 24, 1, null, false],
    ["12", "Rébellion", "433-6", 5800, 24, 2, null, false],
    ["13", "Menaces de mort", "222-17", 6500, 24, 3, null, false],
    ["14", "Harcèlement", "222-33-2-2", 5600, 24, 2, null, false],
    ["15", "Violences volontaires avec ITT", "222-11 et suivants", 6000, 24, 3, null, false],
    ["16", "Violences sur agent public", "222-12", 8800, 24, 4, null, false],
    ["17", "Menaces contre un agent public", "433-3", 5800, 24, 3, null, false],
    ["18", "Violation de domicile", "226-4", 4000, 24, 2, null, false],
    ["19", "Dégradation volontaire importante", "322-1", 9000, 24, 3, null, false],
    ["20", "Destruction d’un véhicule", "322-1", 9000, 24, 4, null, false],
    ["21", "Trafic de stupéfiants", "222-37", 18000, 24, 5, null, false],
    ["22", "Usage de stupéfiants", "L3421-1 CSP", 1200, null, null, null, false],
    ["23", "Détention de stupéfiants", "222-37", 5800, 24, 3, null, false],
    ["24", "Conduite sans permis", "L221-2", 5000, 24, 2, M_IMMO, false],
    ["25", "Conduite sans assurance", "L324-2", 3000, 24, 1, M_IMMO, false],
    ["26", "Conduite sous alcool délictuel", "L234-1", 4500, 24, 3, M_IMMO2, false],
    ["27", "Conduite après usage de stupéfiants", "L235-1", 4500, 24, 3, M_IMMO3, false],
    ["28", "Refus d’obtempérer", "L233-1", 9800, 24, 4, M_IMMO3, false],
    ["29", "Délit de fuite après accident", "434-10", 6800, 24, 4, M_FUITE, false],
    ["30", "Conduite malgré suspension du permis", "L224-16", 6400, 24, 3, M_SIMPLE, false],
    ["31", "Mise en danger délibérée d’autrui", "223-1", 8900, 24, 3, null, false],
    ["32", "Non-assistance à personne en danger", "223-6", 5600, 24, 2, null, false],
    ["33", "Entrave à une intervention de secours", "Selon les faits", 5800, 24, 2, null, false],
    ["34", "Port illégal d’une arme", "Selon la catégorie", 10000, 24, 4, null, false],
    ["35", "Détention illégale d’une arme", "Selon la catégorie", 11000, 24, 4, null, false],
    ["36", "Fabrication de faux documents", "441-1", 8000, 24, 4, null, false],
    ["37", "Corruption active", "433-1", 8900, 24, 5, null, false],
    ["38", "Corruption passive", "432-11", 9700, 24, 5, null, false],
    ["39", "Favoritisme", "432-14", 4200, 24, 4, null, false],
    ["40", "Détournement de biens publics", "432-15", 5250, 24, 5, null, false],
    ["41", "Atteinte à l’intimité de la vie privée", "226-1", 5200, 24, 2, null, false],
    ["42", "Diffusion non autorisée d’images intimes", "226-2-1", 4800, 24, 4, null, false],
    ["43", "Organisation de jeux d’argent illégaux", "Selon les faits", 6500, 24, 3, null, false],
    ["44", "Travail dissimulé", "L8221-1", 11500, 24, 4, null, false],
    ["45", "Exploitation de la mendicité", "225-12-5", 6400, 24, 4, null, false],
    ["46", "Proxénétisme", "225-5", 9600, 24, 5, null, false],
    ["47", "Exhibition sexuelle", "222-32", 5000, 24, 1, null, false],
    ["48", "Chantage", "312-10", 4900, 24, 3, null, false],
    ["49", "Extorsion", "312-1", 6000, 24, 4, null, false],
    ["50", "Association de malfaiteurs en vue d’un délit", "450-1", 5800, 24, 4, null, false],
    ["51", "Menaces avec arme", "222-17 et 222-18", 7800, 24, 4, null, false],
    ["52", "Violences en réunion", "222-12", 5000, 24, 4, null, false],
    ["53", "Séquestration", "224-1", 11500, 24, 5, null, false],
    ["54", "Dégradation d’un véhicule de police", "322-1", 9800, 24, 4, null, false],
    ["55", "Entrave à une enquête", "Selon les faits", 5700, 24, 3, null, false],
    ["56", "Faux témoignage devant une juridiction", "434-13", 6800, 24, 3, null, false],
    ["57", "Subornation de témoin", "434-15", 8600, 24, 4, null, false],
    ["58", "Accès frauduleux à un système informatique", "323-1", 4200, 24, 4, null, false],
    ["59", "Escroquerie en bande organisée", "313-2", 10000, 24, 5, null, false],
    ["60", "Transport de stupéfiants", "222-37", 15000, 24, 4, null, false],
    ["61", "Revente de stupéfiants", "222-37", 12000, 24, 5, null, false],
    ["62", "Détention d’une arme prohibée", "Selon la catégorie", 6800, 24, 4, null, false],
    ["63", "Refus de se soumettre à certaines vérifications légales", "Selon le contrôle", 4500, 24, 2, null, false],
    ["64", "Conduite dangereuse aggravée", "Selon les faits", 12000, 24, 3, M_IMMO2, false],
    ["65", "Organisation d’un rodéo motorisé", "L236-1", 7800, 24, 4, M_CONFISC, false],
    ["66", "Fausse alerte aux services de secours", "322-14", 5600, 24, 2, null, false],
    ["67", "Destruction de preuves", "Selon les faits", 6700, 24, 3, null, false],
    ["68", "Menace de commettre un crime contre une personne", "222-17", 5800, 24, 4, null, false],
    ["69", "Aide à l’entrée ou au séjour irrégulier", "L823-1 CESEDA", 7900, 24, 4, null, false],
    ["70", "Recel en bande organisée", "321-2", 8000, 24, 5, null, false],
    ["71", "Excès de vitesse grave (50 km/h ou plus au-dessus de la limite)", "L413-1", 9800, 24, 2, M_VITESSE, false],
    ["72", "Refus d’obtempérer aggravé", "L233-1-1", 13000, 24, 5, M_IMMO3, false],
    ["72", "Trafic d’armes", "222-52", 16000, 24, 4, null, false],
    ["73", "Transport illégal d’armes", "222-54", 11500, 24, 3, null, false],
    ["74", "Blanchiment d’argent", "324-1", 30000, 24, 5, null, false],
    ["75", "Vol avec violences sans ITT", "311-4", 8000, 24, 4, null, false],
    ["76", "Cambriolage de domicile", "311-5", 6000, 24, 3, null, false],
    ["77", "Vol de véhicule", "311-3", 9000, 24, 3, null, false],
    ["78", "Vol de marchandises", "311-3", 3500, 24, 2, null, false],
    ["79", "Recel de biens volés", "321-1", 6000, 24, 3, null, false],
    ["80", "Détournement de fonds publics", "432-15", 28000, 24, 5, null, false],
    ["81", "Association de malfaiteurs", "450-1", 18000, 24, 4, null, false],
    ["82", "Vol de carburant", "311-3", 3000, 12, 1, null, false],
    ["83", "Vol avec effraction", "311-5", 9000, 24, 4, null, false],
    ["84", "Forçage d’un barrage de police", "L233-1", 20000, 24, 2, "Saisie du véhicule et immobilisation immédiate.", false],
    ["85", "Détention illégale d’or", "321-1", 15000, null, null, null, false, "Possession de plus de 25 Gold Nuggets et de 2 Gold Bars.", "Totalité de l’or détenu."]
];
// [num, titre, article, amende, gav, prison]
const CRIMES: CrimeRow[] = [
    ["01", "Meurtre", "221-1", 80000, 48, 5],
    ["02", "Assassinat avec préméditation", "221-3", 95000, 48, 7],
    ["03", "Meurtre sur agent public dans l’exercice de ses fonctions", "221-4", 70000, 48, 7],
    ["04", "Empoisonnement", "221-5", 45000, 48, 6],
    ["05", "Torture et actes de barbarie", "222-1", 50000, 48, 6],
    ["08", "Enlèvement et séquestration aggravés", "224-1", 60000, 48, 5],
    ["09", "Enlèvement avec demande de rançon", "224-1", 65000, 48, 7],
    ["10", "Vol avec arme", "311-8", 45000, 48, 4],
    ["11", "Vol en bande organisée avec arme", "311-9", 55000, 48, 6],
    ["12", "Vol ayant entraîné la mort", "311-10", 55000, 48, 7],
    ["13", "Trafic de stupéfiants en bande organisée", "222-34", 65000, 48, 7],
    ["14", "Direction d’un réseau de trafic de stupéfiants", "222-34", 100000, 48, 7],
    ["15", "Destruction volontaire par incendie aggravée", "322-6", 70000, 48, 5],
    ["16", "Destruction d’un bâtiment par explosif", "322-6", 80000, 48, 6],
    ["17", "Attentat ayant entraîné la mort", "421-3", 120000, 48, 7],
    ["18", "Participation à une entreprise terroriste criminelle", "421-2-1", 80000, 48, 7],
    ["19", "Prise d’otage aggravée", "224-2", 65000, 48, 7],
    ["20", "Séquestration ayant entraîné la mort", "224-2", 75000, 48, 7],
    ["21", "Violences ayant entraîné la mort sans intention de la donner", "222-7", 48000, 48, 6],
    ["22", "Violences ayant entraîné une infirmité permanente", "222-9", 45000, 48, 5],
    ["23", "Violences aggravées ayant entraîné une mutilation", "222-10", 40000, 48, 6],
    ["24", "Violences mortelles sur agent public", "222-8", 80000, 48, 7],
    ["25", "Proxénétisme aggravé en bande organisée", "225-7", 50000, 48, 5],
    ["26", "Traite des êtres humains aggravée", "225-4-2", 45000, 48, 6],
    ["27", "Réduction en esclavage", "224-1 A", 75000, 48, 7],
    ["28", "Piraterie aérienne ou maritime", "224-6", 65000, 48, 6],
    ["29", "Association de malfaiteurs en vue de préparer un crime", "450-1", 55000, 48, 4],
    ["30", "Tentative de meurtre", "221-1", 45000, 48, 5],
    ["31", "Tentative d’assassinat", "221-3", 45000, 48, 6],
    ["32", "Tentative d’enlèvement aggravé", "224-1", 35000, 48, 5],
    ["33", "Tentative de vol avec arme", "311-8", 30000, 48, 3],
    ["35", "Incendie volontaire ayant exposé des personnes à un danger", "322-6", 45000, 48, 6],
    ["36", "Destruction volontaire ayant entraîné la mort", "322-6", 110000, 48, 7],
    ["37", "Enlèvement d’un agent public", "224-1", 85000, 48, 7],
    ["38", "Séquestration avec actes de torture", "222-1 et 224-1", 60000, 48, 7],
    ["39", "Violences ayant entraîné une infirmité permanente sur agent public", "222-10", 55000, 48, 7],
    ["40", "Meurtre commis en bande organisée", "221-4", 60000, 48, 7],
    ["41", "Assassinat commis en bande organisée", "221-3", 60000, 48, 7],
    ["42", "Empoisonnement de plusieurs personnes", "221-5", 75000, 48, 7],
    ["43", "Torture ayant entraîné la mort", "222-2", 75000, 48, 7],
    ["46", "Vol avec arme ayant entraîné des blessures graves", "311-8", 40000, 48, 6],
    ["47", "Vol avec arme ayant entraîné une infirmité permanente", "311-10", 45000, 48, 7],
    ["48", "Destruction par incendie ayant entraîné la mort", "322-6", 100000, 48, 7],
    ["49", "Attaque terroriste ayant entraîné des blessures graves", "421-3", 75000, 48, 7],
    ["50", "Crime organisé ayant entraîné la mort d’une personne", "Selon les faits", 80000, 48, 7],
    ["51", "Vol à main armée", "311-8", 35000, 24, 5],
    ["52", "Braquage de supérette", "311-8", 30000, 24, 3],
    ["53", "Braquage de station-service", "311-8", 28000, 24, 4],
    ["54", "Braquage de bijouterie", "311-8", 60000, 24, 6],
    ["55", "Braquage de banque", "311-8", 95000, 24, 7],
    ["56", "Braquage de fourgon blindé", "311-8", 55000, 24, 8],
    ["57", "Braquage d’armurerie", "311-8", 30000, 24, 7]
];
/* ----- Normalisation ----- */
type Category = "contravention" | "delit" | "crime";
type Filter = "all" | Category | "selected" | "favorite";
type PvViewMode = "document" | "raw";

interface Infraction {
    id: string;
    category: Category;
    num: string;
    title: string;
    article: string;
    fine: number;
    gav: number;
    prison: number;
    measure: string | null;
    unspecified: boolean;
    condition: string | null;
    seizure: string | null;
}

interface CategoryMeta {
    label: string;
    pill: string;
    css: string;
}

const DATA: Infraction[] = [
    ...CONTRAVENTIONS.map((r, i): Infraction => ({
        id: "contra_" + i, category: "contravention",
        num: r[0], title: r[1], article: r[2], fine: r[3],
        gav: 0, prison: 0, measure: null, unspecified: false, condition: null, seizure: null
    })),
    ...DELITS.map((r, i): Infraction => ({
        id: "delit_" + i, category: "delit",
        num: r[0], title: r[1], article: r[2], fine: r[3],
        gav: r[4] ?? 0, prison: r[5] ?? 0, measure: r[6], unspecified: r[7],
        condition: r[8] ?? null, seizure: r[9] ?? null
    })),
    ...CRIMES.map((r, i): Infraction => ({
        id: "crime_" + i, category: "crime",
        num: r[0], title: r[1], article: r[2], fine: r[3],
        gav: r[4] ?? 0, prison: r[5] ?? 0, measure: null, unspecified: false, condition: null, seizure: null
    }))
];
const DATA_BY_ID = new Map<string, Infraction>(DATA.map(item => [item.id, item]));
/* Index de recherche normalisé, calculé une seule fois pour les 239 infractions. */
const SEARCH_HAYSTACKS = new Map<string, string>();
DATA.forEach(item => {
    SEARCH_HAYSTACKS.set(item.id, normalizeText(item.num + " " + item.title + " " + item.article + " " + (item.measure || "") + " " + (item.condition || "") + " " + (item.seizure || "")));
});
/* Cache de normalisation caractère par caractère (accents → lettres simples). */
const NORMALIZED_CHARS = new Map<string, string>();
let activeSearchTokens: string[] = [];
const CATEGORY_META: Record<Category, CategoryMeta> = {
    contravention: { label: "I. Contraventions", pill: "Contravention", css: "cat-contravention" },
    delit: { label: "II. Délits", pill: "Délit", css: "cat-delit" },
    crime: { label: "III. Crimes", pill: "Crime", css: "cat-crime" }
};

/* =========================================================================
   ETAT
   ========================================================================= */
const STORAGE_KEY = "imperivm_dossier_v1";
const PV_HISTORY_KEY = "imperivm-pv-history-v1";
const PV_HISTORY_LIMIT = 40;
interface DossierState {
    filter: Filter;
    search: string;
    selected: Set<string>;
}
const state: DossierState = {
    filter: "all",
    search: "",
    selected: new Set<string>()
};
const IDENTITY_FIELDS = [
    "pvNumber", "incidentPlace", "vehicleInvolved", "controlFile",
    "suspectName", "suspectSex", "suspectDob", "suspectAge", "suspectNationality", "suspectJob", "suspectAddress",
    "interpellationAt", "gavStartAt", "medicalExamAt", "auditionAt", "defermentAt",
    "rightsNotified", "rightsNotifiedAt", "prosecutorNotified", "prosecutorDetails",
    "factsDescription", "officerName", "agentUnit"
] as const;
type IdentityFieldId = typeof IDENTITY_FIELDS[number];
type TextField = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
const IDENTITY_DEFAULTS: Partial<Record<IdentityFieldId, string>> = {
    suspectSex: "",
    rightsNotified: "Non",
    prosecutorNotified: "Non"
};
const RIGHTS_ART_63_1 = [
    "Droit d’être informé de la nature et de la qualification des faits reprochés",
    "Droit de se faire assister par un avocat",
    "Droit de faire prévenir un proche ou son employeur",
    "Droit de se faire examiner par un médecin",
    "Droit de connaître la durée maximale de la garde à vue et ses prolongations",
    "Droit de garder le silence et de ne pas s’auto-incriminer"
] as const;

/* =========================================================================
   DOM
   ========================================================================= */
function $<T extends HTMLElement = HTMLElement>(id: string): T {
    const node = document.getElementById(id);
    if (!node)
        throw new Error("Élément introuvable : #" + id);
    return node as T;
}
function requireElement<T extends Element>(root: ParentNode, selector: string): T {
    const node = root.querySelector<T>(selector);
    if (!node)
        throw new Error("Élément introuvable : " + selector);
    return node;
}
function isFilter(value: string | undefined): value is Filter {
    return value === "all" || value === "contravention" || value === "delit" || value === "crime" || value === "selected" || value === "favorite";
}
const catalogContainer = $<HTMLElement>("catalogContainer");
const searchInput = $<HTMLInputElement>("searchInput");
const clearSearchBtn = $<HTMLButtonElement>("clearSearchBtn");
const filterBar = $<HTMLElement>("filterBar");
const countAllEl = $<HTMLElement>("countAll");
const countContraEl = $<HTMLElement>("countContra");
const countDelitEl = $<HTMLElement>("countDelit");
const countCrimeEl = $<HTMLElement>("countCrime");
const countSelectedEl = $<HTMLElement>("countSelected");
const countFavoriteEl = $<HTMLElement>("countFavorite");
const chefCounterBadge = $<HTMLElement>("chefCounterBadge");
const totalFineDisplay = $<HTMLElement>("totalFineDisplay");
const totalPrisonDisplay = $<HTMLElement>("totalPrisonDisplay");
const maxGavDisplay = $<HTMLElement>("maxGavDisplay");
const measuresBox = $<HTMLElement>("measuresBox");
const measuresList = $<HTMLUListElement>("measuresList");
const selectedChefsList = $<HTMLElement>("selectedChefsList");
const uncheckAllBtn = $<HTMLButtonElement>("uncheckAllBtn");
const resetDossierBtn = $<HTMLButtonElement>("resetDossierBtn");
const copyPvBtn = $<HTMLButtonElement>("copyPvBtn");
const copyPvLabel = requireElement<HTMLSpanElement>(copyPvBtn, "span:last-child");
const pvPreviewContent = $<HTMLElement>("pvPreviewContent");
const toastBox = $<HTMLElement>("toastBox");
const factsDescriptionInput = $<HTMLTextAreaElement>("factsDescription");
const factsCharCount = $<HTMLElement>("factsCharCount");
const mobileFine = $<HTMLElement>("mobileFine");
const mobilePrison = $<HTMLElement>("mobilePrison");
const mobileGav = $<HTMLElement>("mobileGav");
const totalsGrid = $<HTMLElement>("totalsGrid");
const rightsTotalCard = $<HTMLElement>("rightsTotalCard");
const rightsScoreDisplay = $<HTMLElement>("rightsScoreDisplay");
const totalPrisonHint = $<HTMLElement>("totalPrisonHint");
const pvNumberInput = $<HTMLInputElement>("pvNumber");
const pvNumberBadge = $<HTMLElement>("pvNumberBadge");
const identityBadge = $<HTMLElement>("identityBadge");
const chronoBadge = $<HTMLElement>("chronoBadge");
const finGavAuto = $<HTMLElement>("finGavAuto");
const rightsSectionBadge = $<HTMLElement>("rightsSectionBadge");
const rightsChecklistScore = $<HTMLElement>("rightsChecklistScore");
const rightsChecklistEl = $<HTMLElement>("rightsChecklist");
const rightsNotifiedSelect = $<HTMLSelectElement>("rightsNotified");
const rightsNotifiedAtInput = $<HTMLInputElement>("rightsNotifiedAt");
const rightsCheckboxes = Array.from(rightsChecklistEl.querySelectorAll<HTMLInputElement>('input[type="checkbox"][data-right-index]'));
const factsBadge = $<HTMLElement>("factsBadge");
const selectedChefsBadge = $<HTMLElement>("selectedChefsBadge");
const agentBadge = $<HTMLElement>("agentBadge");
const signaturePad = $<HTMLCanvasElement>("signaturePad");
const signatureStatus = $<HTMLElement>("signatureStatus");
const clearSignatureBtn = $<HTMLButtonElement>("clearSignatureBtn");
const pvSectionNav = $<HTMLElement>("pvSectionNav");
const pvHistoryList = $<HTMLElement>("pvHistoryList");
const pvHistoryCount = $<HTMLElement>("pvHistoryCount");
const pvCompareBox = $<HTMLElement>("pvCompareBox");
const archiveDossierBtn = $<HTMLButtonElement>("archiveDossierBtn");
const exportJsonBtn = $<HTMLButtonElement>("exportJsonBtn");
const importJsonBtn = $<HTMLButtonElement>("importJsonBtn");
const importJsonInput = $<HTMLInputElement>("importJsonInput");
const regeneratePvNumberBtn = $<HTMLButtonElement>("regeneratePvNumberBtn");

/* =========================================================================
   UTILITAIRES
   ========================================================================= */
function el<K extends keyof HTMLElementTagNameMap>(
    tag: K,
    className?: string | null,
    text?: string | number | null
): HTMLElementTagNameMap[K] {
    const node = document.createElement(tag);
    if (className)
        node.className = className;
    if (text !== undefined && text !== null)
        node.textContent = String(text);
    return node;
}
const NUMBER_FORMAT_FR = new Intl.NumberFormat("fr-FR");
function formatCurrency(value: number): string {
    return NUMBER_FORMAT_FR.format(Number(value || 0)) + " €";
}
function plural(n: number, singular: string, pluralForm: string): string {
    return n > 1 ? pluralForm : singular;
}
function normalizeText(str: string | null | undefined): string {
    return String(str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}
function calculateAgeFromDob(isoDate: string): string {
    if (!isoDate)
        return "";
    const birth = new Date(isoDate);
    if (isNaN(birth.getTime()))
        return "";
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate()))
        age--;
    return age >= 0 && age < 130 ? String(age) : "";
}
function formatDateFr(value: string | null | undefined): string {
    const raw = String(value || "").trim();
    const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (iso) {
        const date = new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
        if (date.getFullYear() === Number(iso[1]) && date.getMonth() === Number(iso[2]) - 1 && date.getDate() === Number(iso[3]))
            return iso[3] + "/" + iso[2] + "/" + iso[1];
    }
    const fr = raw.match(/^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/);
    if (fr) {
        const day = Number(fr[1]), month = Number(fr[2]), year = Number(fr[3]);
        const date = new Date(year, month - 1, day);
        if (date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day)
            return String(day).padStart(2, "0") + "/" + String(month).padStart(2, "0") + "/" + year;
    }
    return "";
}
function pad2(value: number): string {
    return String(value).padStart(2, "0");
}
function toLocalDateTimeValue(date: Date): string {
    return date.getFullYear() + "-" + pad2(date.getMonth() + 1) + "-" + pad2(date.getDate()) + "T" + pad2(date.getHours()) + ":" + pad2(date.getMinutes());
}
function parseLocalDateTime(value: string): Date | null {
    const match = String(value || "").trim().match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/);
    if (!match)
        return null;
    const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), Number(match[4]), Number(match[5]));
    return isNaN(date.getTime()) ? null : date;
}
function formatDateTimeFr(value: string): string {
    const date = parseLocalDateTime(value);
    if (!date)
        return "";
    return pad2(date.getDate()) + "/" + pad2(date.getMonth() + 1) + "/" + date.getFullYear() + " " + pad2(date.getHours()) + ":" + pad2(date.getMinutes());
}
function formatIsoDateTimeFr(value: string): string {
    const date = new Date(value);
    if (isNaN(date.getTime()))
        return "";
    return pad2(date.getDate()) + "/" + pad2(date.getMonth() + 1) + "/" + date.getFullYear() + " " + pad2(date.getHours()) + ":" + pad2(date.getMinutes());
}
function formatShortDateTimeFr(value: string): string {
    const date = parseLocalDateTime(value);
    return date ? pad2(date.getDate()) + "/" + pad2(date.getMonth() + 1) + " " + pad2(date.getHours()) + ":" + pad2(date.getMinutes()) : "";
}
function currentTimeHm(): string {
    const now = new Date();
    return pad2(now.getHours()) + ":" + pad2(now.getMinutes());
}
function generatePvNumber(): string {
    const now = new Date();
    const datePart = now.getFullYear() + pad2(now.getMonth() + 1) + pad2(now.getDate());
    let suffix = 1000 + Math.floor(Math.random() * 9000);
    if (window.crypto && window.crypto.getRandomValues) {
        const values = new Uint32Array(1);
        window.crypto.getRandomValues(values);
        suffix = 1000 + (values[0] % 9000);
    }
    return "PV-" + datePart + "-" + suffix;
}
function irlMinutesFromDays(days: number): number {
    /* Conversion IRL : 1 heure de prison = 1 minute dans la vie réelle. */
    return Math.max(0, Math.round(Number(days || 0) * 24));
}
let toastTimer: number | null = null;
function showToast(message: string, isError: boolean): void {
    toastBox.textContent = message;
    toastBox.className = "toast" + (isError ? " error" : "") + " show";
    if (toastTimer !== null)
        clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
        toastBox.classList.remove("show");
        toastTimer = null;
    }, 2900);
}

/* =========================================================================
   PERSISTANCE (facultative)
   ========================================================================= */
interface SavedDossier {
    selected?: unknown;
    identity?: Record<string, unknown>;
    rights?: unknown;
    signature?: unknown;
    signatureAt?: unknown;
}
const store = {
    read(): SavedDossier | null {
        try {
            const raw: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
            return raw && typeof raw === "object" ? raw as SavedDossier : null;
        }
        catch (e) {
            return null;
        }
    },
    write(payload: SavedDossier): void {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        }
        catch (e) { /* stockage indisponible : on ignore */ }
    }
};
let identityNodes: TextField[] | null = null;
function getIdentityNodes(): TextField[] {
    if (!identityNodes)
        identityNodes = IDENTITY_FIELDS.map(id => $<TextField>(id));
    return identityNodes;
}
function getIdentitySnapshot(): Record<string, string> {
    const identity: Record<string, string> = {};
    const nodes = getIdentityNodes();
    IDENTITY_FIELDS.forEach((id, index) => { identity[id] = nodes[index].value; });
    return identity;
}
/* Sauvegarde différée : pas d'écriture localStorage à chaque frappe. */
let saveTimer: number | null = null;
let lastSavedPayload = "";
function writeStateNow(): void {
    if (saveTimer !== null) {
        clearTimeout(saveTimer);
        saveTimer = null;
    }
    const payload: SavedDossier = {
        selected: [...state.selected],
        identity: getIdentitySnapshot(),
        rights: rightsCheckboxes.map(box => box.checked),
        signature: cloneSignatureStrokes(signatureStrokes),
        signatureAt
    };
    const serialized = JSON.stringify(payload);
    if (serialized === lastSavedPayload)
        return;
    lastSavedPayload = serialized;
    store.write(payload);
}
function saveState(): void {
    if (saveTimer !== null)
        clearTimeout(saveTimer);
    saveTimer = window.setTimeout(writeStateNow, 380);
}
function flushSaveState(): void {
    if (saveTimer !== null)
        writeStateNow();
}
function loadState(): void {
    const saved = store.read();
    if (!saved)
        return;
    if (Array.isArray(saved.selected)) {
        saved.selected.forEach((id: unknown) => {
            if (typeof id === "string" && DATA_BY_ID.has(id))
                state.selected.add(id);
        });
    }
    if (saved.identity && typeof saved.identity === "object") {
        IDENTITY_FIELDS.forEach((id, index) => {
            const value = saved.identity?.[id];
            if (typeof value !== "string")
                return;
            const node = getIdentityNodes()[index];
            if (node instanceof HTMLSelectElement) {
                if (Array.from(node.options).some(option => option.value === value))
                    node.value = value;
            }
            else {
                node.value = value;
            }
        });
    }
    if (Array.isArray(saved.rights)) {
        const rightsRaw = saved.rights;
        rightsCheckboxes.forEach((box, index) => { box.checked = rightsRaw[index] === true; });
    }
    signatureStrokes = sanitizeSignatureStrokes(saved.signature);
    signatureAt = typeof saved.signatureAt === "string" ? saved.signatureAt : "";
    if (signatureStrokes.length && !signatureAt)
        signatureAt = new Date().toISOString();
    if (!signatureStrokes.length)
        signatureAt = "";
}

/* =========================================================================
   CATALOGUE
   ========================================================================= */
function getFilteredItems(): Infraction[] {
    const tokens = normalizeText(state.search.trim()).split(/\s+/).filter(Boolean);
    activeSearchTokens = tokens;
    const onlySelected = state.filter === "selected";
    const onlyFavorite = state.filter === "favorite";
    const favorites = onlyFavorite ? getFavoriteIds() : null;
    const category = state.filter === "contravention" || state.filter === "delit" || state.filter === "crime" ? state.filter : null;
    return DATA.filter(item => {
        if (onlySelected && !state.selected.has(item.id))
            return false;
        if (onlyFavorite && (!favorites || !favorites.has(item.id)))
            return false;
        if (category && item.category !== category)
            return false;
        if (!tokens.length)
            return true;
        const haystack = SEARCH_HAYSTACKS.get(item.id) || "";
        return tokens.every(token => haystack.includes(token));
    });
}
function buildBadges(item: Infraction): HTMLElement {
    const wrap = el("div", "infraction-badges");
    if (item.unspecified) {
        wrap.appendChild(el("span", "badge badge-neutral", "Peine non précisée"));
        return wrap;
    }
    wrap.appendChild(el("span", "badge badge-fine", "Amende : " + formatCurrency(item.fine)));
    if (item.gav > 0)
        wrap.appendChild(el("span", "badge badge-gav", "GAV : " + item.gav + " h"));
    else if (item.category === "delit")
        wrap.appendChild(el("span", "badge badge-neutral", "GAV : Aucune"));
    if (item.prison > 0)
        wrap.appendChild(el("span", "badge badge-prison", "Prison : " + item.prison + " j"));
    else if (item.category === "delit")
        wrap.appendChild(el("span", "badge badge-neutral", "Prison : Aucune"));
    return wrap;
}
interface TextRange {
    start: number;
    end: number;
}
function normalizeChar(character: string): string {
    let normalized = NORMALIZED_CHARS.get(character);
    if (normalized === undefined) {
        normalized = normalizeText(character);
        NORMALIZED_CHARS.set(character, normalized);
    }
    return normalized;
}
function appendHighlightedText(container: HTMLElement, text: string): void {
    const tokens = activeSearchTokens;
    if (!tokens.length) {
        container.textContent = text;
        return;
    }
    // Cas courant : le texte ne contient aucun terme recherché, aucun surlignage à calculer.
    const quick = normalizeText(text);
    if (!tokens.some(token => quick.includes(token))) {
        container.textContent = text;
        return;
    }
    // Mappe chaque caractère normalisé vers sa position d'origine pour garder
    // un surlignage juste même lorsque le texte contient des accents.
    let normalized = "";
    const sourceMap: TextRange[] = [];
    for (let i = 0; i < text.length;) {
        const codePoint = text.codePointAt(i);
        if (codePoint === undefined)
            break;
        const character = String.fromCodePoint(codePoint);
        const part = normalizeChar(character);
        for (const normalizedCharacter of part) {
            normalized += normalizedCharacter;
            sourceMap.push({ start: i, end: i + character.length });
        }
        i += character.length;
    }
    const ranges: TextRange[] = [];
    tokens.forEach(token => {
        let from = 0;
        let index: number;
        while ((index = normalized.indexOf(token, from)) !== -1) {
            const first = sourceMap[index];
            const last = sourceMap[index + token.length - 1];
            if (first && last)
                ranges.push({ start: first.start, end: last.end });
            from = index + Math.max(1, token.length);
        }
    });
    if (!ranges.length) {
        container.textContent = text;
        return;
    }
    ranges.sort((a, b) => a.start - b.start || a.end - b.end);
    const merged: TextRange[] = [];
    ranges.forEach(range => {
        const previous = merged[merged.length - 1];
        if (previous && range.start <= previous.end)
            previous.end = Math.max(previous.end, range.end);
        else
            merged.push({ ...range });
    });
    let cursor = 0;
    merged.forEach(range => {
        if (range.start > cursor)
            container.appendChild(document.createTextNode(text.slice(cursor, range.start)));
        container.appendChild(el("mark", "search-mark", text.slice(range.start, range.end)));
        cursor = range.end;
    });
    if (cursor < text.length)
        container.appendChild(document.createTextNode(text.slice(cursor)));
}
function buildRow(item: Infraction): HTMLLabelElement {
    const row = el("label", "infraction-row" + (state.selected.has(item.id) ? " selected" : ""));
    row.dataset.id = item.id;
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "infraction-checkbox";
    checkbox.dataset.id = item.id;
    checkbox.checked = state.selected.has(item.id);
    checkbox.setAttribute("aria-label", "Sélectionner " + item.title + ", article " + item.article);
    row.appendChild(checkbox);
    const body = el("div", "infraction-body");
    const top = el("div", "infraction-top");
    const name = el("div", "infraction-name");
    name.appendChild(el("span", "infraction-num", item.num + " –"));
    const titleNode = el("span", null);
    appendHighlightedText(titleNode, item.title);
    name.appendChild(titleNode);
    top.appendChild(name);
    top.appendChild(el("span", "cat-pill " + item.category, CATEGORY_META[item.category].pill));
    body.appendChild(top);
    const article = el("div", "infraction-article");
    appendHighlightedText(article, "Article : " + item.article);
    body.appendChild(article);
    body.appendChild(buildBadges(item));
    const appendInfoLine = (label: string, value: string): void => {
        const info = el("div", "infraction-measure");
        info.appendChild(el("strong", null, label));
        info.appendChild(document.createTextNode(value));
        body.appendChild(info);
    };
    if (item.condition)
        appendInfoLine("Infraction : ", item.condition);
    if (item.measure)
        appendInfoLine("Mesure : ", item.measure);
    if (item.seizure)
        appendInfoLine("Saisie : ", item.seizure);
    row.appendChild(body);
    const favorite = getFavoriteIds().has(item.id);
    const favBtn = el("button", "fav-btn" + (favorite ? " is-active" : ""), favorite ? "★" : "☆");
    favBtn.type = "button";
    favBtn.dataset.favoriteId = item.id;
    favBtn.setAttribute("aria-pressed", String(favorite));
    favBtn.setAttribute("aria-label", (favorite ? "Retirer des favoris : " : "Ajouter aux favoris : ") + item.title);
    favBtn.title = favorite ? "Retirer des favoris" : "Ajouter aux favoris";
    row.appendChild(favBtn);
    return row;
}
const CATALOG_ORDER: readonly Category[] = ["contravention", "delit", "crime"];
const CATEGORY_ICON_PARTS: Record<Category, readonly string[]> = {
    contravention: ["M12 3 4 6v5c0 5 3.4 8.3 8 10 4.6-1.7 8-5 8-10V6l-8-3Z", "m8.5 12 2.2 2.2 4.8-4.8"],
    delit: ["M12 3 3.5 7.5 12 12l8.5-4.5L12 3Z", "M5 10.5v5L12 20l7-4.5v-5", "M12 12v8"],
    crime: ["M12 3 2.8 20h18.4L12 3Z", "M12 9v4", "M12 16.5v.01"]
};
function buildPvTeamCounter(): HTMLElement {
    const card = el("section", "pv-team-card");
    card.setAttribute("aria-label", "Compteur PV de l’équipe");
    const intro = el("div", "pv-team-intro");
    intro.append(
        el("span", "pv-team-kicker", "Accueil · Activité PV"),
        el("h2", "pv-team-title", "PV de l’équipe"),
        el("p", "pv-team-sub", "Total des procès-verbaux archivés par l’équipe, tous rôles confondus.")
    );
    const rolesRow = el("div", "pv-team-roles");
    rolesRow.appendChild(el("span", "pv-team-roles-label", "Votre rôle"));
    const roleLabels = getPNProfileRoleLabels(currentPNProfile);
    if (roleLabels.length) {
        const chips = el("span", "pn-role-chips");
        getPNProfileRoles(currentPNProfile).forEach(roleId => {
            const role = PN_ROLES.find(item => item.id === roleId);
            if (role)
                chips.appendChild(el("span", "pn-role-chip", role.label));
        });
        rolesRow.appendChild(chips);
    }
    else {
        rolesRow.appendChild(el("span", "pv-team-no-role", "Aucun rôle attribué"));
    }
    intro.appendChild(rolesRow);
    const stats = el("div", "pv-team-stats");
    const count = el("div", "pv-team-count");
    count.append(
        el("strong", "pv-team-count-value", String(PN_REPORTS.length)),
        el("span", "pv-team-count-label", PN_REPORTS.length > 1 ? "PV générés" : "PV généré")
    );
    const profile = currentPNProfile;
    const mine = profile ? PN_REPORTS.filter(report => report.createdByCode === profile.code).length : 0;
    const hint = el("span", "pv-team-mine", mine > 0 ? "dont " + mine + " par vous" : "Aucun PV de votre code pour l’instant");
    stats.append(count, hint);
    card.append(intro, stats);
    return card;
}
function refreshPvTeamCounter(): void {
    const card = catalogContainer.querySelector(".pv-team-card");
    if (card)
        card.replaceWith(buildPvTeamCounter());
}
function renderCatalog(): void {
    const filtered = getFilteredItems();
    updateFavoriteCount();
    catalogContainer.replaceChildren();
    /* Les rendus suivants (recherche, filtres, retrait d'un chef) sont instantanés :
       plus de rejeu des 239 animations d'entrée à chaque frappe. */
    catalogContainer.classList.add("is-settled");
    if (currentPNProfile)
        catalogContainer.appendChild(buildPvTeamCounter());
    if (filtered.length === 0) {
        const empty = el("div", "empty-state");
        empty.textContent = state.search.trim()
            ? "Aucune infraction trouvée pour cette recherche ou ce filtre."
            : state.filter === "selected"
                ? "Aucune infraction sélectionnée. Cochez des infractions dans le catalogue pour préparer le PV."
                : state.filter === "favorite"
                    ? "Aucun favori pour le moment. Touchez l’étoile d’une infraction pour la retrouver ici."
                    : "Aucune infraction disponible.";
        catalogContainer.appendChild(empty);
        return;
    }
    for (const key of CATALOG_ORDER) {
        const items = filtered.filter(i => i.category === key);
        if (items.length === 0)
            continue;
        const block = el("div", "category-block " + CATEGORY_META[key].css);
        const header = el("div", "category-header");
        const title = el("div", "category-title");
        const iconWrap = el("span", "category-icon");
        const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        icon.setAttribute("viewBox", "0 0 24 24");
        icon.setAttribute("aria-hidden", "true");
        CATEGORY_ICON_PARTS[key].forEach(d => {
            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            path.setAttribute("d", d);
            icon.appendChild(path);
        });
        iconWrap.appendChild(icon);
        title.appendChild(iconWrap);
        title.appendChild(el("span", null, CATEGORY_META[key].label));
        header.appendChild(title);
        header.appendChild(el("span", "category-meta", items.length + " " + plural(items.length, "infraction", "infractions")));
        const list = el("div", "infraction-list");
        items.forEach(item => {
            list.appendChild(buildRow(item));
        });
        block.appendChild(header);
        block.appendChild(list);
        catalogContainer.appendChild(block);
    }
}
/* =========================================================================
   TOTAUX & PROCÈS-VERBAL
   ========================================================================= */
function readPvField(id: IdentityFieldId, ignoredLabels: readonly string[] = []): string {
    const value = $<TextField>(id).value.trim();
    const normalized = normalizeText(value).replace(/\s+/g, " ").trim();
    if (!value || ignoredLabels.includes(normalized))
        return "";
    return value;
}
// Codes d'accès RP : remplace les codes par ceux attribués à tes agents.
// Dans un fichier HTML autonome, ces codes restent visibles dans le code source.
type PNRoleId = "formateur" | "opj" | "raid" | "bravm";
interface PNRoleDef {
    id: PNRoleId;
    label: string;
    description: string;
}
const PN_ROLES: readonly PNRoleDef[] = [
    { id: "formateur", label: "Formateur", description: "Accès aux corrigés réservés et aux documents de formateur" },
    { id: "opj", label: "OPJ", description: "Officier de police judiciaire" },
    { id: "raid", label: "RAID", description: "Recherche, assistance, intervention et dissuasion" },
    { id: "bravm", label: "BRAVM", description: "Unité de brigade routière et motorisée" }
];
function isPNRoleId(value: unknown): value is PNRoleId {
    return typeof value === "string" && PN_ROLES.some(role => role.id === value);
}
/* Fonctionnalités attribuables à chaque grade (en plus des rôles). */
type PNFeatureId = "corriges" | "codes" | "consignes" | "tableau_equipe" | "stats_equipe" | "audit" | "modeles_equipe" | "sauvegarde" | "sync";
interface PNFeatureDef {
    id: PNFeatureId;
    label: string;
    description: string;
}
const PN_FEATURES: readonly PNFeatureDef[] = [
    { id: "corriges", label: "Corrigés", description: "Accès aux corrigés et documents de formateur" },
    { id: "codes", label: "Gestion des codes", description: "Générer et révoquer des codes, modifier les grades" },
    { id: "consignes", label: "Consignes", description: "Publier, épingler et supprimer les consignes de service" },
    { id: "tableau_equipe", label: "Tableau d’équipe", description: "Voir le tableau général de tous les agents" },
    { id: "stats_equipe", label: "Statistiques", description: "Voir les statistiques consolidées de l’équipe" },
    { id: "audit", label: "Journal d’audit", description: "Consulter le journal d’audit horodaté" },
    { id: "modeles_equipe", label: "Modèles d’équipe", description: "Créer et supprimer les modèles de faits partagés" },
    { id: "sauvegarde", label: "Sauvegarde", description: "Exporter ou restaurer la configuration de l’équipe" },
    { id: "sync", label: "Synchro cloud", description: "Lancer manuellement la synchronisation Supabase" }
];
const PN_STAFF_FEATURE_IDS: readonly PNFeatureId[] = ["consignes", "tableau_equipe", "stats_equipe", "audit", "modeles_equipe", "sauvegarde", "sync"];
function isPNFeatureId(value: unknown): value is PNFeatureId {
    return typeof value === "string" && PN_FEATURES.some(feature => feature.id === value);
}
function sanitizePNFeatures(value: unknown): PNFeatureId[] | undefined {
    if (!Array.isArray(value)) return undefined;
    const features: PNFeatureId[] = [];
    value.forEach(feature => {
        if (isPNFeatureId(feature) && !features.includes(feature)) features.push(feature);
    });
    return PN_FEATURES.map(feature => feature.id).filter(id => features.includes(id));
}
interface PNProfile {
    code: string;
    grade: string;
    corps: string;
    holderName?: string;
    isAdmin?: boolean;
    gradeId?: string;
    roles?: PNRoleId[];
    manager?: boolean;
}
interface PNCodeEntry extends PNProfile {
    gradeId?: string;
    createdByCode?: string;
    createdByGrade?: string;
    createdAt?: string;
}
interface PNReport {
    id: string;
    text: string;
    createdAt: string;
    createdByCode?: string;
    createdByGrade?: string;
    fine?: number;
    prison?: number;
    gav?: number;
    suspect?: string;
    pvNumber?: string;
}
interface PNGradeDef {
    id: string;
    code: string | null;
    grade: string;
    corps: string;
    roles: PNRoleId[];
    manager: boolean;
    builtin: boolean;
    features?: PNFeatureId[];
}
const PN_GRADES_KEY = "imperivm-pn-grades-v1";
const PN_CORPS_MAITRISE = "Corps de maîtrise et d’application";
const PN_CORPS_COMMANDEMENT = "Corps de commandement et d’encadrement";
const PN_CORPS_DIRECTION = "Corps de conception et de direction";
const PN_CORPS_ADMIN = "Administration du système";
const PN_DEFAULT_GRADES: readonly PNGradeDef[] = [
    { id: "PN-1001", code: "PN-1001", grade: "Gardien de la paix stagiaire", corps: PN_CORPS_MAITRISE, roles: [], manager: false, builtin: true },
    { id: "PN-1002", code: "PN-1002", grade: "Gardien de la paix", corps: PN_CORPS_MAITRISE, roles: [], manager: false, builtin: true },
    { id: "PN-1003", code: "PN-1003", grade: "Sous-brigadier de police", corps: PN_CORPS_MAITRISE, roles: [], manager: false, builtin: true },
    { id: "PN-1004", code: "PN-1004", grade: "Brigadier", corps: PN_CORPS_MAITRISE, roles: [], manager: false, builtin: true },
    { id: "PN-1005", code: "PN-1005", grade: "Brigadier-chef", corps: PN_CORPS_MAITRISE, roles: ["bravm"], manager: false, builtin: true },
    { id: "PN-1006", code: "PN-1006", grade: "Brigadier-major", corps: PN_CORPS_MAITRISE, roles: ["bravm"], manager: false, builtin: true },
    { id: "PN-2001", code: "PN-2001", grade: "Élève lieutenant de police", corps: PN_CORPS_COMMANDEMENT, roles: [], manager: false, builtin: true },
    { id: "PN-2002", code: "PN-2002", grade: "Lieutenant stagiaire", corps: PN_CORPS_COMMANDEMENT, roles: ["opj"], manager: false, builtin: true },
    { id: "PN-2003", code: "PN-2003", grade: "Lieutenant", corps: PN_CORPS_COMMANDEMENT, roles: ["opj"], manager: false, builtin: true },
    { id: "PN-2004", code: "PN-2004", grade: "Capitaine", corps: PN_CORPS_COMMANDEMENT, roles: ["opj", "bravm"], manager: false, builtin: true },
    { id: "PN-2005", code: "PN-2005", grade: "Commandant", corps: PN_CORPS_COMMANDEMENT, roles: ["opj", "raid", "bravm"], manager: false, builtin: true },
    { id: "PN-3001", code: "PN-3001", grade: "Commissaire de police", corps: PN_CORPS_DIRECTION, roles: ["opj", "formateur"], manager: false, builtin: true },
    { id: "PN-3002", code: "PN-3002", grade: "Commissaire principal", corps: PN_CORPS_DIRECTION, roles: ["opj", "formateur"], manager: true, builtin: true },
    { id: "PN-3003", code: "PN-3003", grade: "Commissaire divisionnaire", corps: PN_CORPS_DIRECTION, roles: ["opj", "raid", "formateur"], manager: true, builtin: true },
    { id: "PN-3004", code: "PN-3004", grade: "Contrôleur général", corps: PN_CORPS_DIRECTION, roles: ["opj", "formateur"], manager: true, builtin: true },
    { id: "PN-3005", code: "PN-3005", grade: "Inspecteur général", corps: PN_CORPS_DIRECTION, roles: ["opj", "raid", "formateur"], manager: true, builtin: true },
    { id: "PN-3006", code: "PN-3006", grade: "Directeur des services actifs", corps: PN_CORPS_DIRECTION, roles: ["opj", "raid", "bravm", "formateur"], manager: true, builtin: true }
];
const PN_ADMIN_CODE = "1252";
const PN_REMEMBER_KEY = "imperivm-pn-remembered-code-v1";
const PN_GRADE_TEXT_MAX = 60;
const PN_CORPS_TEXT_MAX = 80;
function sanitizePNRoles(value: unknown): PNRoleId[] {
    if (!Array.isArray(value)) return [];
    const roles: PNRoleId[] = [];
    value.forEach(role => {
        if (isPNRoleId(role) && !roles.includes(role)) roles.push(role);
    });
    return roles;
}
function normalizeGradeText(value: unknown, maxLength = PN_GRADE_TEXT_MAX): string {
    if (typeof value !== "string") return "";
    return value
        .replace(/[\u0000-\u001f\u007f]/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, maxLength)
        .trim();
}
function loadPNGrades(): PNGradeDef[] {
    const defaults = PN_DEFAULT_GRADES.map(def => ({ ...def, roles: [...def.roles] }));
    try {
        const raw: unknown = JSON.parse(localStorage.getItem(PN_GRADES_KEY) || "null");
        if (!isRecord(raw) || !Array.isArray(raw.grades)) return defaults;
        const savedBuiltins = new Map<string, PNGradeDef>();
        const savedCustom: PNGradeDef[] = [];
        const seenIds = new Set<string>();
        const defaultIds = new Set(defaults.map(def => def.id));
        raw.grades.forEach((item: unknown) => {
            if (!isRecord(item)) return;
            const grade = normalizeGradeText(item.grade);
            const corps = normalizeGradeText(item.corps, PN_CORPS_TEXT_MAX);
            if (!grade || !corps) return;
            const builtin = item.builtin === true;
            if (builtin) {
                const code = typeof item.code === "string" ? item.code.toUpperCase() : "";
                if (!defaultIds.has(code) || savedBuiltins.has(code)) return;
                savedBuiltins.set(code, { id: code, code, grade, corps, roles: sanitizePNRoles(item.roles), manager: item.manager === true, builtin: true, features: sanitizePNFeatures(item.features) });
                return;
            }
            if (typeof item.id !== "string" || !/^custom-[a-z0-9-]{3,34}$/i.test(item.id) || seenIds.has(item.id)) return;
            seenIds.add(item.id);
            savedCustom.push({ id: item.id, code: null, grade, corps, roles: sanitizePNRoles(item.roles), manager: item.manager === true, builtin: false, features: sanitizePNFeatures(item.features) });
        });
        return [...defaults.map(def => savedBuiltins.get(def.id) || def), ...savedCustom];
    } catch (error) {
        return defaults;
    }
}
let PN_GRADES: PNGradeDef[] = loadPNGrades();
function savePNGrades(): boolean {
    try {
        localStorage.setItem(PN_GRADES_KEY, JSON.stringify({ version: 1, grades: PN_GRADES }));
        scheduleCloudPush("grades");
        return true;
    } catch (error) {
        showToast("Stockage indisponible : impossible d'enregistrer les grades sur cet appareil.", true);
        return false;
    }
}
const PN_DYNAMIC_CODES_KEY = "imperivm-pn-generated-codes-v1";
const PN_REPORTS_KEY = "imperivm-pn-pv-reports-v1";
function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object";
}
function isPNReport(item: Record<string, unknown>): boolean {
  return typeof item.id === "string" && typeof item.text === "string" && typeof item.createdAt === "string";
}
function isPNCodeEntry(item: Record<string, unknown>): boolean {
  return typeof item.code === "string" && typeof item.grade === "string" &&
    typeof item.corps === "string" && /^PN-\d{6}$/.test(item.code) &&
    (item.holderName === undefined || typeof item.holderName === "string") &&
    (item.gradeId === undefined || typeof item.gradeId === "string");
}
const PN_HOLDER_NAME_MAX = 60;
function normalizeHolderName(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, PN_HOLDER_NAME_MAX)
    .trim();
}
function getPNHolderName(profile: PNProfile | null): string {
  return profile ? normalizeHolderName(profile.holderName) : "";
}
function getPNGradeForProfile(profile: PNProfile | null): PNGradeDef | null {
  if (!profile || profile.isAdmin) return null;
  return (profile.gradeId ? PN_GRADES.find(def => def.id === profile.gradeId) : undefined)
    || PN_GRADES.find(def => def.grade === profile.grade)
    || null;
}
function getPNProfileRoles(profile: PNProfile | null): PNRoleId[] {
  if (!profile) return [];
  if (profile.isAdmin) return PN_ROLES.map(role => role.id);
  const def = getPNGradeForProfile(profile);
  return def ? [...def.roles] : [...(profile.roles || [])];
}
function getPNProfileRoleLabels(profile: PNProfile | null): string[] {
  const roles = getPNProfileRoles(profile);
  return PN_ROLES.filter(role => roles.includes(role.id)).map(role => role.label);
}
function getDefaultGradeFeatures(def: PNGradeDef): PNFeatureId[] {
    const list: PNFeatureId[] = [];
    if (def.roles.includes("formateur")) list.push("corriges");
    if (def.manager) list.push("codes", ...PN_STAFF_FEATURE_IDS);
    return list;
}
function getGradeFeatures(def: PNGradeDef | null): PNFeatureId[] {
    if (!def) return [];
    return def.features ? [...def.features] : getDefaultGradeFeatures(def);
}
function getPNProfileFeatures(profile: PNProfile | null = currentPNProfile): PNFeatureId[] {
    if (!profile) return [];
    if (profile.isAdmin) return PN_FEATURES.map(feature => feature.id);
    const def = getPNGradeForProfile(profile);
    if (def) return getGradeFeatures(def);
    const list: PNFeatureId[] = [];
    if (getPNProfileRoles(profile).includes("formateur")) list.push("corriges");
    if (profile.manager) list.push("codes", ...PN_STAFF_FEATURE_IDS);
    return list;
}
function canUsePNFeature(id: PNFeatureId, profile: PNProfile | null = currentPNProfile): boolean {
    return getPNProfileFeatures(profile).includes(id);
}
function canAccessPNCorriges(profile: PNProfile | null = currentPNProfile): boolean {
  return !!profile && (profile.isAdmin === true || getPNProfileRoles(profile).includes("formateur") || canUsePNFeature("corriges", profile));
}
function buildPNProfileFromGrade(code: string, def: PNGradeDef): PNProfile {
  return {
    code,
    grade: def.grade,
    corps: def.corps,
    gradeId: def.id,
    roles: [...def.roles],
    manager: def.manager
  };
}
/* Le titulaire doit être désigné par son nom ET son prénom (au moins deux mots). */
function isFullHolderName(value: unknown): boolean {
  const name = normalizeHolderName(value);
  const parts = name.split(" ").filter(part => /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(part));
  return parts.length >= 2 && parts.every(part => part.length >= 2) && name.length >= 5;
}
function loadPNReports(): PNReport[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(PN_REPORTS_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((item: unknown): item is PNReport => isRecord(item) && isPNReport(item));
  } catch (error) { return []; }
}
let PN_REPORTS: PNReport[] = loadPNReports();
function savePNReports(): boolean {
  try {
    localStorage.setItem(PN_REPORTS_KEY, JSON.stringify(PN_REPORTS));
    scheduleCloudPush("pv_reports");
    return true;
  } catch (error) {
    showToast("Stockage indisponible : rapport non archivé sur cet appareil.", true);
    return false;
  }
}
function archivePNReport(reportText: string): boolean {
  if (!currentPNProfile || !reportText) return false;
  if (PN_REPORTS.some(report => report.text === reportText)) return false;
  const metrics = extractReportMetrics(reportText);
  const entry: PNReport = {
    id: "PV-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
    text: reportText,
    createdAt: new Date().toISOString(),
    createdByCode: currentPNProfile.code,
    createdByGrade: currentPNProfile.grade,
    fine: metrics.fine,
    prison: metrics.prison,
    gav: metrics.gav,
    suspect: metrics.suspect,
    pvNumber: metrics.pvNumber
  };
  PN_REPORTS.push(entry);
  if (!savePNReports()) {
    PN_REPORTS.pop();
    return false;
  }
  refreshPvTeamCounter();
  afterPNReportArchived(entry);
  return true;
}
function loadPNDynamicCodes(): PNCodeEntry[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(PN_DYNAMIC_CODES_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((item: unknown): item is PNCodeEntry => isRecord(item) && isPNCodeEntry(item));
  } catch (error) {
    return [];
  }
}
let PN_DYNAMIC_CODES: PNCodeEntry[] = loadPNDynamicCodes();

let currentPNProfile: PNProfile | null = null;

let pvViewMode: PvViewMode = "document";
let lastTotalsSignature: string | null = null;
let lastSelectionSignature: string | null = null;
let lastPvSignature: string | null = null;
let previewTimer: number | null = null;
interface PvPreviewField { label: string; value: string; }
interface PvPreviewOffence { index: string; category: string; num: string; title: string; fields: PvPreviewField[]; }
interface PvPreviewSection { title: string; fields: PvPreviewField[]; paragraphs: string[]; notes: string[]; offences: PvPreviewOffence[]; measures: string[]; totals: PvPreviewField[]; }

/* =========================================================================
   SIGNATURE DE L'AGENT — tracé vectoriel normalisé, persisté et exporté
   ========================================================================= */
type SignaturePoint = readonly [number, number];
type SignatureStroke = SignaturePoint[];
let signatureStrokes: SignatureStroke[] = [];
let signatureAt = "";
let activeSignatureStroke: SignatureStroke | null = null;
let activeSignaturePointer: number | null = null;
let signatureResizeTimer: number | null = null;
let signatureContext: CanvasRenderingContext2D | null = null;
const SIGNATURE_MAX_STROKES = 80;
const SIGNATURE_MAX_POINTS = 600;

function sanitizeSignatureStrokes(value: unknown): SignatureStroke[] {
    if (!Array.isArray(value))
        return [];
    const strokes: SignatureStroke[] = [];
    for (const rawStroke of value.slice(0, SIGNATURE_MAX_STROKES)) {
        if (!Array.isArray(rawStroke))
            continue;
        const stroke: SignaturePoint[] = [];
        for (const rawPoint of rawStroke.slice(0, SIGNATURE_MAX_POINTS)) {
            if (!Array.isArray(rawPoint) || rawPoint.length < 2)
                continue;
            const x = Number(rawPoint[0]), y = Number(rawPoint[1]);
            if (!Number.isFinite(x) || !Number.isFinite(y))
                continue;
            stroke.push([Math.min(1, Math.max(0, x)), Math.min(1, Math.max(0, y))]);
        }
        if (stroke.length)
            strokes.push(stroke);
    }
    return strokes;
}
function cloneSignatureStrokes(strokes: SignatureStroke[]): SignatureStroke[] {
    return strokes.map(stroke => stroke.map(point => [point[0], point[1]] as SignaturePoint));
}
function hasSignature(): boolean {
    return signatureStrokes.length > 0;
}
function isSignatureSigned(): boolean {
    return hasSignature() && !!signatureAt && !isNaN(new Date(signatureAt).getTime());
}
function getSignatureDateLabel(): string {
    return isSignatureSigned() ? formatIsoDateTimeFr(signatureAt) : "";
}
function drawSignatureStroke(ctx: CanvasRenderingContext2D, stroke: SignatureStroke, width: number, height: number, color: string, lineWidth: number): void {
    if (!stroke.length)
        return;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const points = stroke.map(point => [point[0] * width, point[1] * height] as const);
    if (points.length === 1) {
        ctx.beginPath();
        ctx.arc(points[0][0], points[0][1], lineWidth * 0.7, 0, Math.PI * 2);
        ctx.fill();
        return;
    }
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length - 1; i++) {
        const midX = (points[i][0] + points[i + 1][0]) / 2;
        const midY = (points[i][1] + points[i + 1][1]) / 2;
        ctx.quadraticCurveTo(points[i][0], points[i][1], midX, midY);
    }
    const last = points[points.length - 1];
    ctx.lineTo(last[0], last[1]);
    ctx.stroke();
}
function redrawSignaturePad(): void {
    const rect = signaturePad.getBoundingClientRect();
    const width = Math.round(rect.width), height = Math.round(rect.height);
    if (width < 10 || height < 10)
        return;
    const ratio = Math.max(1, window.devicePixelRatio || 1);
    signaturePad.width = Math.round(width * ratio);
    signaturePad.height = Math.round(height * ratio);
    const ctx = signaturePad.getContext("2d");
    if (!ctx)
        return;
    signatureContext = ctx;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.strokeStyle = "rgba(150,185,255,.2)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.moveTo(18, height - 26);
    ctx.lineTo(width - 18, height - 26);
    ctx.stroke();
    ctx.restore();
    const lineWidth = Math.max(2.2, Math.min(4, width / 170));
    signatureStrokes.forEach(stroke => drawSignatureStroke(ctx, stroke, width, height, "#eaf3ff", lineWidth));
}
function renderSignatureDataUrl(): string {
    if (!hasSignature())
        return "";
    const offscreen = document.createElement("canvas");
    offscreen.width = 640;
    offscreen.height = 200;
    const ctx = offscreen.getContext("2d");
    if (!ctx)
        return "";
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 640, 200);
    signatureStrokes.forEach(stroke => drawSignatureStroke(ctx, stroke, 640, 200, "#0e2a52", 6));
    return offscreen.toDataURL("image/jpeg", 0.86);
}
function signatureDataUrlToBytes(dataUrl: string): Uint8Array<ArrayBuffer> | null {
    const base64 = dataUrl.split(",")[1];
    if (!base64)
        return null;
    try {
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++)
            bytes[i] = binary.charCodeAt(i);
        return bytes;
    }
    catch (error) {
        return null;
    }
}
function signatureDataUrlToBinary(dataUrl: string): string {
    const base64 = dataUrl.split(",")[1];
    if (!base64)
        return "";
    try {
        return atob(base64);
    }
    catch (error) {
        return "";
    }
}
function updateSignatureMeta(): void {
    const signed = isSignatureSigned();
    const dateLabel = getSignatureDateLabel();
    setNodeText(signatureStatus, signed ? "Signature : Signée (" + dateLabel + ")" : "Signature : Non signée");
    signatureStatus.classList.toggle("is-signed", signed);
    signaturePad.classList.toggle("is-signed", signed);
    clearSignatureBtn.disabled = !hasSignature();
    setNodeText(agentBadge, signed ? "Signée" : "Non signée");
    agentBadge.classList.toggle("is-signed", signed);
}
function signaturePointFromEvent(event: PointerEvent): SignaturePoint {
    const rect = signaturePad.getBoundingClientRect();
    const x = rect.width ? (event.clientX - rect.left) / rect.width : 0;
    const y = rect.height ? (event.clientY - rect.top) / rect.height : 0;
    return [Math.min(1, Math.max(0, x)), Math.min(1, Math.max(0, y))];
}
function initSignaturePad(): void {
    signaturePad.addEventListener("pointerdown", event => {
        if (event.pointerType === "mouse" && event.button !== 0)
            return;
        event.preventDefault();
        if (signatureStrokes.length >= SIGNATURE_MAX_STROKES) {
            showToast("Signature saturée : effacez-la pour recommencer.", true);
            return;
        }
        const stroke: SignatureStroke = [signaturePointFromEvent(event)];
        signatureStrokes.push(stroke);
        activeSignatureStroke = stroke;
        activeSignaturePointer = event.pointerId;
        if (!signatureAt)
            signatureAt = new Date().toISOString();
        try { signaturePad.setPointerCapture(event.pointerId); } catch (error) { /* pointeur déjà relâché */ }
        redrawSignaturePad();
        updateSignatureMeta();
    });
    signaturePad.addEventListener("pointermove", event => {
        if (activeSignaturePointer !== event.pointerId || !activeSignatureStroke)
            return;
        event.preventDefault();
        const stroke = activeSignatureStroke;
        const samples = typeof event.getCoalescedEvents === "function" ? event.getCoalescedEvents() : [event];
        let changed = false;
        for (const sample of samples.length ? samples : [event]) {
            if (stroke.length >= SIGNATURE_MAX_POINTS)
                break;
            const point = signaturePointFromEvent(sample);
            const prev = stroke[stroke.length - 1];
            const dx = (point[0] - prev[0]) * signaturePad.clientWidth;
            const dy = (point[1] - prev[1]) * signaturePad.clientHeight;
            if (Math.hypot(dx, dy) >= 1.1) {
                stroke.push(point);
                changed = true;
            }
        }
        if (changed)
            redrawSignaturePad();
    });
    const finishStroke = (event: PointerEvent): void => {
        if (activeSignaturePointer !== event.pointerId)
            return;
        activeSignaturePointer = null;
        activeSignatureStroke = null;
        try { signaturePad.releasePointerCapture(event.pointerId); } catch (error) { /* déjà relâché */ }
        redrawSignaturePad();
        updateSignatureMeta();
        saveState();
        schedulePvPreview();
    };
    signaturePad.addEventListener("pointerup", finishStroke);
    signaturePad.addEventListener("pointercancel", finishStroke);
    clearSignatureBtn.addEventListener("click", () => {
        if (!hasSignature() && !signatureAt)
            return;
        signatureStrokes = [];
        signatureAt = "";
        activeSignatureStroke = null;
        activeSignaturePointer = null;
        redrawSignaturePad();
        updateSignatureMeta();
        saveState();
        schedulePvPreview();
        showToast("Signature effacée.", false);
    });
    if (typeof ResizeObserver === "function") {
        const observer = new ResizeObserver(() => {
            if (signatureResizeTimer !== null)
                window.clearTimeout(signatureResizeTimer);
            signatureResizeTimer = window.setTimeout(() => {
                signatureResizeTimer = null;
                redrawSignaturePad();
            }, 60);
        });
        observer.observe(signaturePad);
    }
    window.addEventListener("resize", () => {
        if (signatureResizeTimer !== null)
            window.clearTimeout(signatureResizeTimer);
        signatureResizeTimer = window.setTimeout(() => {
            signatureResizeTimer = null;
            redrawSignaturePad();
        }, 160);
    });
    redrawSignaturePad();
    updateSignatureMeta();
}

/* =========================================================================
   HISTORIQUE DES PV — archivage local, rechargement, comparaison, JSON
   ========================================================================= */
interface PvSnapshot {
    identity: Record<string, string>;
    selected: string[];
    rights: boolean[];
    signature: SignatureStroke[];
    signatureAt: string;
}
interface PvHistoryEntry {
    id: string;
    createdAt: string;
    pvNumber: string;
    holderName: string;
    totalFine: number;
    totalPrison: number;
    maxGav: number;
    rightsCount: number;
    snapshot: PvSnapshot;
}
interface PvSnapshotStats {
    totalFine: number;
    totalPrison: number;
    maxGav: number;
    rightsCount: number;
}
const PV_FIELD_LABELS: Record<IdentityFieldId, string> = {
    pvNumber: "N° Procédure / PV",
    incidentPlace: "Lieu des faits",
    vehicleInvolved: "Véhicule impliqué",
    controlFile: "Contrôle / Fichier",
    suspectName: "Nom & Prénom",
    suspectSex: "Sexe",
    suspectDob: "Date de naissance",
    suspectAge: "Âge",
    suspectNationality: "Nationalité",
    suspectJob: "Métier / Profession",
    suspectAddress: "Adresse",
    interpellationAt: "Interpellation",
    gavStartAt: "Début GAV",
    medicalExamAt: "Examen médical",
    auditionAt: "Audition",
    defermentAt: "Déferrement",
    rightsNotified: "Droits notifiés ?",
    rightsNotifiedAt: "Moment / Heure",
    prosecutorNotified: "Procureur prévenu ?",
    prosecutorDetails: "Précisions Parquet",
    factsDescription: "Description des faits",
    officerName: "Grade & Nom",
    agentUnit: "Matricule / Unité"
};
const PV_DATETIME_FIELDS = new Set<IdentityFieldId>([
    "interpellationAt", "gavStartAt", "medicalExamAt", "auditionAt", "defermentAt"
]);
function createPvHistoryId(): string {
    return "pv-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
}
function snapshotFromCurrentState(): PvSnapshot {
    return {
        identity: getIdentitySnapshot(),
        selected: [...state.selected].filter(id => DATA_BY_ID.has(id)),
        rights: rightsCheckboxes.map(box => box.checked),
        signature: cloneSignatureStrokes(signatureStrokes),
        signatureAt
    };
}
function computeSnapshotStats(snapshot: PvSnapshot): PvSnapshotStats {
    let totalFine = 0, totalPrison = 0, maxGav = 0;
    for (const id of snapshot.selected) {
        const item = DATA_BY_ID.get(id);
        if (!item)
            continue;
        totalFine += item.fine || 0;
        totalPrison += item.prison || 0;
        if ((item.gav || 0) > maxGav)
            maxGav = item.gav;
    }
    const rightsCount = snapshot.rights.reduce((count, checked) => count + (checked ? 1 : 0), 0);
    return { totalFine, totalPrison, maxGav, rightsCount };
}
function sanitizeSnapshot(value: unknown): PvSnapshot | null {
    if (!isRecord(value))
        return null;
    const identity: Record<string, string> = {};
    const identitySource = isRecord(value.identity) ? value.identity : {};
    IDENTITY_FIELDS.forEach(id => {
        const raw = identitySource[id];
        if (typeof raw === "string")
            identity[id] = raw.slice(0, 12000);
    });
    const selected = Array.isArray(value.selected)
        ? Array.from(new Set(value.selected.filter((id): id is string => typeof id === "string" && DATA_BY_ID.has(id))))
        : [];
    const rights = RIGHTS_ART_63_1.map((_, index) => Array.isArray(value.rights) && value.rights[index] === true);
    const signature = sanitizeSignatureStrokes(value.signature);
    let signatureAt = typeof value.signatureAt === "string" && !isNaN(new Date(value.signatureAt).getTime()) ? value.signatureAt : "";
    if (signature.length && !signatureAt)
        signatureAt = new Date().toISOString();
    if (!signature.length)
        signatureAt = "";
    return { identity, selected, rights, signature, signatureAt };
}
function buildHistoryEntry(snapshot: PvSnapshot, meta: { id?: string; createdAt?: string } = {}): PvHistoryEntry {
    const stats = computeSnapshotStats(snapshot);
    const createdAt = meta.createdAt && !isNaN(new Date(meta.createdAt).getTime()) ? meta.createdAt : new Date().toISOString();
    return {
        id: meta.id || createPvHistoryId(),
        createdAt,
        pvNumber: snapshot.identity.pvNumber || "",
        holderName: snapshot.identity.suspectName || "",
        totalFine: stats.totalFine,
        totalPrison: stats.totalPrison,
        maxGav: stats.maxGav,
        rightsCount: stats.rightsCount,
        snapshot
    };
}
function loadPvHistory(): PvHistoryEntry[] {
    try {
        const raw: unknown = JSON.parse(localStorage.getItem(PV_HISTORY_KEY) || "[]");
        if (!Array.isArray(raw))
            return [];
        const entries: PvHistoryEntry[] = [];
        raw.forEach(item => {
            if (!isRecord(item))
                return;
            const snapshot = sanitizeSnapshot(item.snapshot);
            if (!snapshot)
                return;
            entries.push(buildHistoryEntry(snapshot, {
                id: typeof item.id === "string" && item.id ? item.id : undefined,
                createdAt: typeof item.createdAt === "string" ? item.createdAt : undefined
            }));
        });
        return entries.slice(0, PV_HISTORY_LIMIT);
    } catch (error) {
        return [];
    }
}
let PV_HISTORY: PvHistoryEntry[] = loadPvHistory();
function savePvHistory(): boolean {
    try {
        localStorage.setItem(PV_HISTORY_KEY, JSON.stringify(PV_HISTORY));
        return true;
    } catch (error) {
        showToast("Stockage saturé : impossible d'enregistrer l'historique.", true);
        return false;
    }
}
function formatHistorySubline(entry: PvHistoryEntry): string {
    return formatCurrency(entry.totalFine) + " • " + entry.totalPrison + " j (" + irlMinutesFromDays(entry.totalPrison) + " min IRL)";
}
let comparedHistoryId: string | null = null;
function hidePvCompare(): void {
    comparedHistoryId = null;
    pvCompareBox.hidden = true;
    pvCompareBox.replaceChildren();
    pvHistoryList.querySelectorAll<HTMLButtonElement>(".pv-history-btn.is-cmp.is-active").forEach(btn => btn.classList.remove("is-active"));
}
function showPvCompare(entry: PvHistoryEntry): void {
    pvCompareBox.replaceChildren();
    pvCompareBox.hidden = false;
    const head = el("div", "pv-compare-head");
    head.appendChild(el("strong", null, "Comparaison — archive " + (entry.pvNumber || "sans numéro") + " → dossier actuel"));
    const close = el("button", "pv-compare-close", "✕");
    close.type = "button";
    close.setAttribute("aria-label", "Fermer la comparaison");
    close.addEventListener("click", hidePvCompare);
    head.appendChild(close);
    pvCompareBox.appendChild(head);
    const diffs = computeHistoryDiff(entry);
    if (!diffs.length) {
        pvCompareBox.appendChild(el("p", "pv-compare-same", "Aucune différence : le dossier actuel est identique à cette archive."));
    } else {
        const list = el("ul", "pv-compare-list");
        diffs.slice(0, 16).forEach(line => list.appendChild(el("li", null, line)));
        pvCompareBox.appendChild(list);
        if (diffs.length > 16)
            pvCompareBox.appendChild(el("p", "pv-compare-more", "+ " + (diffs.length - 16) + " autre(s) différence(s)"));
    }
    if (typeof pvCompareBox.scrollIntoView === "function")
        pvCompareBox.scrollIntoView({ block: "nearest" });
}
function formatDiffValue(id: IdentityFieldId, raw: string): string {
    const value = raw.trim();
    if (!value)
        return "—";
    if (PV_DATETIME_FIELDS.has(id))
        return formatShortDateTimeFr(value) || value;
    if (id === "suspectDob")
        return formatDateFr(value) || value;
    const flat = value.replace(/\s+/g, " ");
    return flat.length > 72 ? flat.slice(0, 70).replace(/\s+\S*$/, "") + "…" : flat;
}
function computeHistoryDiff(entry: PvHistoryEntry): string[] {
    const diffs: string[] = [];
    const current = snapshotFromCurrentState();
    const beforeSnap = entry.snapshot;
    IDENTITY_FIELDS.forEach(id => {
        const before = beforeSnap.identity[id] || "";
        const after = current.identity[id] || "";
        if (before.trim() !== after.trim())
            diffs.push(PV_FIELD_LABELS[id] + " : « " + formatDiffValue(id, before) + " » → « " + formatDiffValue(id, after) + " »");
    });
    const beforeSet = new Set(beforeSnap.selected);
    const afterSet = new Set(current.selected);
    const labelOf = (id: string): string => {
        const item = DATA_BY_ID.get(id);
        return item ? item.num + " – " + item.title : id;
    };
    const added = current.selected.filter(id => !beforeSet.has(id));
    const removed = beforeSnap.selected.filter(id => !afterSet.has(id));
    if (added.length)
        diffs.push("Chefs ajoutés (" + added.length + ") : " + added.map(labelOf).join(" ; "));
    if (removed.length)
        diffs.push("Chefs retirés (" + removed.length + ") : " + removed.map(labelOf).join(" ; "));
    const beforeRights = beforeSnap.rights.reduce((n, checked) => n + (checked ? 1 : 0), 0);
    const afterRights = current.rights.reduce((n, checked) => n + (checked ? 1 : 0), 0);
    if (beforeSnap.rights.join("|") !== current.rights.join("|"))
        diffs.push("Droits art. 63-1 : " + beforeRights + " / 6 → " + afterRights + " / 6");
    const beforeSigned = beforeSnap.signature.length > 0 && !!beforeSnap.signatureAt;
    const afterSigned = current.signature.length > 0 && !!current.signatureAt;
    if (beforeSigned !== afterSigned || (beforeSigned && JSON.stringify(beforeSnap.signature) !== JSON.stringify(current.signature)))
        diffs.push("Signature : " + (beforeSigned ? "signée" : "non signée") + " → " + (afterSigned ? "signée (" + formatIsoDateTimeFr(current.signatureAt) + ")" : "non signée"));
    return diffs;
}
function scrollDossierToTop(): void {
    const scroller = dossierPanel.querySelector<HTMLElement>(".dossier-scroll");
    if (scroller)
        scroller.scrollTo({ top: 0, behavior: "smooth" });
}
function applySnapshotToDossier(snapshot: PvSnapshot): void {
    cancelPendingPreview();
    state.selected.clear();
    snapshot.selected.forEach(id => {
        if (DATA_BY_ID.has(id))
            state.selected.add(id);
    });
    const nodes = getIdentityNodes();
    IDENTITY_FIELDS.forEach((id, index) => {
        const value = snapshot.identity[id];
        nodes[index].value = typeof value === "string" ? value : "";
    });
    applyIdentitySelectDefaults();
    rightsCheckboxes.forEach((box, index) => { box.checked = snapshot.rights[index] === true; });
    signatureStrokes = sanitizeSignatureStrokes(snapshot.signature);
    signatureAt = signatureStrokes.length ? (snapshot.signatureAt || new Date().toISOString()) : "";
    activeSignatureStroke = null;
    activeSignaturePointer = null;
    const dobInput = $<HTMLInputElement>("suspectDob");
    const ageInput = $<HTMLInputElement>("suspectAge");
    if (!ageInput.value && dobInput.value) {
        const age = calculateAgeFromDob(dobInput.value);
        if (age !== "")
            ageInput.value = age;
    }
    redrawSignaturePad();
    updateSignatureMeta();
    if (state.filter === "selected")
        renderCatalog();
    else
        syncCatalogSelection();
    updatePanel();
    saveState();
}
function archiveCurrentPv(): boolean {
    const snapshot = sanitizeSnapshot(snapshotFromCurrentState());
    if (!snapshot)
        return false;
    const entry = buildHistoryEntry(snapshot);
    const previous = PV_HISTORY.slice();
    PV_HISTORY.unshift(entry);
    if (PV_HISTORY.length > PV_HISTORY_LIMIT)
        PV_HISTORY.length = PV_HISTORY_LIMIT;
    if (!savePvHistory()) {
        PV_HISTORY = previous;
        return false;
    }
    renderPvHistory();
    return true;
}
function renderPvHistory(): void {
    pvHistoryList.replaceChildren();
    setNodeText(pvHistoryCount, String(PV_HISTORY.length));
    pvHistoryCount.title = PV_HISTORY.length + (PV_HISTORY.length > 1 ? " dossiers archivés" : " dossier archivé");
    if (!PV_HISTORY.length) {
        pvHistoryList.appendChild(el("p", "pv-history-empty", "Aucun dossier archivé. Utilisez « Archiver » pour conserver une copie du PV."));
        return;
    }
    PV_HISTORY.forEach(entry => {
        const item = el("article", "pv-history-item");
        item.dataset.historyId = entry.id;
        const info = el("div", "pv-history-info");
        const title = (entry.pvNumber || "Sans numéro") + (entry.holderName ? " — " + entry.holderName : "");
        info.appendChild(el("strong", "pv-history-title", title));
        info.appendChild(el("span", "pv-history-sub", formatHistorySubline(entry)));
        const created = new Date(entry.createdAt);
        const dateLabel = isNaN(created.getTime()) ? "" : created.toLocaleString("fr-FR", {
            day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit"
        });
        info.appendChild(el("span", "pv-history-date", (dateLabel ? "Archivé le " + dateLabel + " · " : "") + "Droits " + entry.rightsCount + " / 6"));
        const actions = el("div", "pv-history-actions");
        const loadBtn = el("button", "pv-history-btn is-load", "Charger");
        loadBtn.type = "button";
        loadBtn.title = "Recharger ce dossier dans le formulaire";
        loadBtn.addEventListener("click", () => {
            const snapshot = sanitizeSnapshot(entry.snapshot);
            if (!snapshot) {
                showToast("Archive illisible.", true);
                return;
            }
            hidePvCompare();
            applySnapshotToDossier(snapshot);
            showToast("Dossier « " + (entry.pvNumber || "sans numéro") + " » chargé.", false);
            scrollDossierToTop();
        });
        const cmpBtn = el("button", "pv-history-btn is-cmp" + (comparedHistoryId === entry.id ? " is-active" : ""), "Cmp");
        cmpBtn.type = "button";
        cmpBtn.title = "Comparer cette archive avec le dossier actuel";
        cmpBtn.setAttribute("aria-label", "Comparer l'archive " + (entry.pvNumber || "sans numéro") + " avec le dossier actuel");
        cmpBtn.addEventListener("click", () => {
            if (comparedHistoryId === entry.id && !pvCompareBox.hidden) {
                hidePvCompare();
                return;
            }
            comparedHistoryId = entry.id;
            pvHistoryList.querySelectorAll<HTMLButtonElement>(".pv-history-btn.is-cmp").forEach(btn => btn.classList.remove("is-active"));
            cmpBtn.classList.add("is-active");
            showPvCompare(entry);
        });
        actions.append(loadBtn, cmpBtn);
        item.append(info, actions);
        pvHistoryList.appendChild(item);
    });
}
function buildDossierJsonPayload(): string {
    const snapshot = sanitizeSnapshot(snapshotFromCurrentState()) || snapshotFromCurrentState();
    return JSON.stringify({
        app: "Imperivm PV",
        version: 1,
        exportedAt: new Date().toISOString(),
        dossier: snapshot,
        history: PV_HISTORY
    }, null, 2);
}
function buildJsonExportFilename(): string {
    const number = ($<HTMLInputElement>("pvNumber").value.trim() || "dossier").replace(/[^A-Za-z0-9_-]+/g, "_");
    const now = new Date();
    return "Imperivm_" + number + "_" + now.getFullYear() + pad2(now.getMonth() + 1) + pad2(now.getDate()) + "_" + pad2(now.getHours()) + "h" + pad2(now.getMinutes()) + ".json";
}
function sanitizeImportedEntries(source: unknown[]): PvHistoryEntry[] {
    const entries: PvHistoryEntry[] = [];
    source.forEach(raw => {
        if (!isRecord(raw))
            return;
        const rawSnapshot = isRecord(raw.snapshot) ? raw.snapshot : raw;
        const snapshot = sanitizeSnapshot(rawSnapshot);
        if (!snapshot)
            return;
        entries.push(buildHistoryEntry(snapshot, {
            id: typeof raw.id === "string" && raw.id ? raw.id : undefined,
            createdAt: typeof raw.createdAt === "string" ? raw.createdAt : undefined
        }));
    });
    return entries.slice(0, PV_HISTORY_LIMIT);
}
function applyImportedJson(rawText: string): boolean {
    let parsed: unknown;
    try {
        parsed = JSON.parse(rawText);
    } catch (error) {
        showToast("Fichier JSON invalide : lecture impossible.", true);
        return false;
    }
    let importedEntries: PvHistoryEntry[] = [];
    let importedSnapshot: PvSnapshot | null = null;
    if (Array.isArray(parsed)) {
        importedEntries = sanitizeImportedEntries(parsed);
    } else if (isRecord(parsed)) {
        if (Array.isArray(parsed.history))
            importedEntries = sanitizeImportedEntries(parsed.history);
        if (isRecord(parsed.dossier))
            importedSnapshot = sanitizeSnapshot(parsed.dossier);
        else if (isRecord(parsed.identity) || Array.isArray(parsed.selected))
            importedSnapshot = sanitizeSnapshot(parsed);
    }
    if (!importedSnapshot && !importedEntries.length) {
        showToast("Aucun dossier ni historique exploitable dans ce fichier JSON.", true);
        return false;
    }
    let added = 0;
    if (importedEntries.length) {
        const known = new Set(PV_HISTORY.map(entry => entry.id));
        const fresh: PvHistoryEntry[] = [];
        importedEntries.forEach(entry => {
            if (known.has(entry.id))
                return;
            known.add(entry.id);
            fresh.push(entry);
        });
        if (fresh.length) {
            const previous = PV_HISTORY.slice();
            PV_HISTORY = [...fresh, ...PV_HISTORY].slice(0, PV_HISTORY_LIMIT);
            if (!savePvHistory()) {
                PV_HISTORY = previous;
                return false;
            }
            added = fresh.length;
        }
    }
    if (importedSnapshot) {
        hidePvCompare();
        applySnapshotToDossier(importedSnapshot);
    }
    renderPvHistory();
    const summary: string[] = [];
    if (importedSnapshot)
        summary.push("dossier restauré");
    if (added)
        summary.push(added + (added > 1 ? " archives ajoutées" : " archive ajoutée"));
    else if (importedEntries.length)
        summary.push("archives déjà présentes");
    showToast("Import JSON réussi : " + summary.join(" et ") + ".", false);
    addAuditEvent("json_importe", "Import JSON : " + summary.join(" et "));
    return true;
}
function readFileText(file: File): Promise<string> {
    if (typeof file.text === "function")
        return file.text();
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(reader.error || new Error("Lecture impossible"));
        reader.readAsText(file);
    });
}
const PV_PREVIEW_CATEGORY_CLASS: Record<string, string> = {
    CONTRAVENTION: "cat-contravention",
    "DÉLIT": "cat-delit",
    CRIME: "cat-crime"
};
const PV_PREVIEW_HALF_FIELDS = new Set<string>(["Article", "Amende", "Prison", "Garde à vue"]);
const PV_PREVIEW_FULL_FIELDS = new Set<string>(["Nom et prénom"]);
function pvPreviewFieldValueClass(label: string): string {
    if (label === "Amende")
        return " is-fine";
    if (label === "Prison" || label === "Sanction")
        return " is-prison";
    if (label === "Garde à vue")
        return " is-gav";
    if (label === "Article")
        return " is-article";
    return "";
}
function pvPreviewFieldCell(field: PvPreviewField, className: string): HTMLElement {
    const cell = el("div", className);
    cell.appendChild(el("span", "pv-doc-label", field.label));
    const value = field.value || "—";
    const valueClass = "pv-doc-value" + pvPreviewFieldValueClass(field.label) + (isPlaceholderValue(value) ? " is-placeholder" : "");
    cell.appendChild(el("strong", valueClass, value));
    return cell;
}
function renderPvDocument(text: string): void {
    const rawLines = text.split("\n");
    const metaFields: PvPreviewField[] = [];
    rawLines.forEach((raw, index) => {
        if (classifyPvLine(raw, index) === "meta")
            metaFields.push(splitPvFieldLine(raw.trim()));
    });
    const dateHeure = metaFields.find(field => field.label === "Date et heure")?.value || "";
    const pvNumberMeta = metaFields.find(field => field.label === "N° Procédure")?.value || "";
    const reference = pvNumberMeta && !isPlaceholderValue(pvNumberMeta) ? pvNumberMeta : buildPvReference(dateHeure);
    const sections: PvPreviewSection[] = [];
    let currentSection: PvPreviewSection | null = null;
    let currentOffence: PvPreviewOffence | null = null;
    const openSection = (title: string): PvPreviewSection => {
        const block: PvPreviewSection = { title, fields: [], paragraphs: [], notes: [], offences: [], measures: [], totals: [] };
        sections.push(block);
        return block;
    };
    rawLines.forEach((raw, index) => {
        const kind = classifyPvLine(raw, index);
        const trimmed = raw.trim();
        if (kind === "title" || kind === "subtitle" || kind === "blank" || kind === "separator" || kind === "meta")
            return;
        if (kind === "section") {
            currentSection = openSection(trimmed);
            currentOffence = null;
            return;
        }
        if (!currentSection)
            currentSection = openSection("");
        const section: PvPreviewSection = currentSection;
        if (kind === "offence") {
            const match = trimmed.match(/^(\d+)\.\s+(CONTRAVENTION|DÉLIT|CRIME)\s+n°\s*([^\s—]+)\s+—\s+(.*)$/);
            if (match) {
                currentOffence = { index: match[1], category: match[2], num: match[3], title: match[4], fields: [] };
            } else {
                const loose = trimmed.match(/^(\d+)\.\s+(.*)$/);
                currentOffence = { index: loose ? loose[1] : "•", category: "DÉLIT", num: "", title: loose ? loose[2] : trimmed, fields: [] };
            }
            section.offences.push(currentOffence);
            return;
        }
        if (kind === "field") {
            const field = splitPvFieldLine(trimmed);
            if (currentOffence && PV_OFFENCE_FIELD_LABELS.has(field.label)) {
                currentOffence.fields.push(field);
                return;
            }
            currentOffence = null;
            section.fields.push(field);
            return;
        }
        if (kind === "measure") {
            currentOffence = null;
            section.measures.push(trimmed);
            return;
        }
        if (kind === "total") {
            currentOffence = null;
            section.totals.push(splitPvFieldLine(trimmed));
            return;
        }
        if (kind === "note") {
            currentOffence = null;
            section.notes.push(trimmed);
            return;
        }
        currentOffence = null;
        section.paragraphs.push(trimmed);
    });

    const paper = el("article", "pv-paper");
    const watermark = el("div", "pv-doc-watermark", "IMPERIVM");
    watermark.setAttribute("aria-hidden", "true");
    paper.appendChild(watermark);

    /* En-tête */
    const hero = el("header", "pv-doc-hero");
    const heroMain = el("div", "pv-doc-hero-main");
    const emblem = el("span", "pv-doc-emblem");
    emblem.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v6c0 4.4 2.9 7.7 7 9 4.1-1.3 7-4.6 7-9V6l-7-3Z"/><path d="m9 12 2.2 2.2L15.2 10"/></svg>';
    heroMain.appendChild(emblem);
    const heroText = el("div", "pv-doc-hero-text");
    heroText.appendChild(el("span", "pv-doc-kicker", "POLICE NATIONALE · IMPERIVM"));
    heroText.appendChild(el("h3", "pv-doc-title", "Procès-verbal"));
    heroText.appendChild(el("span", "pv-doc-subtitle", "CODE PÉNAL IMPERIVM — BUREAU PÉNAL"));
    heroMain.appendChild(heroText);
    hero.appendChild(heroMain);
    const heroSide = el("div", "pv-doc-hero-side");
    heroSide.appendChild(el("span", "pv-doc-badge", "Document officiel"));
    heroSide.appendChild(el("span", "pv-doc-ref", "Réf. " + reference));
    if (dateHeure)
        heroSide.appendChild(el("span", "pv-doc-hero-date", dateHeure));
    hero.appendChild(heroSide);
    paper.appendChild(hero);

    /* Carte des métadonnées */
    if (metaFields.length) {
        const metaGrid = el("div", "pv-doc-meta-grid");
        metaFields.forEach(field => {
            const chip = el("div", "pv-doc-meta-chip");
            chip.appendChild(el("span", "pv-doc-meta-label", field.label));
            chip.appendChild(el("strong", "pv-doc-meta-value", field.value || "—"));
            metaGrid.appendChild(chip);
        });
        paper.appendChild(metaGrid);
    }

    const appendSectionHeading = (rawTitle: string): void => {
        const match = rawTitle.match(/^([IVX]+)\.\s+(.*)$/);
        const heading = el("h4", "pv-doc-section");
        if (match) {
            heading.appendChild(el("span", "pv-doc-section-num", match[1]));
            heading.appendChild(el("span", "pv-doc-section-label", match[2]));
        } else {
            heading.appendChild(el("span", "pv-doc-section-label", rawTitle));
        }
        paper.appendChild(heading);
    };
    const appendIdentity = (fields: PvPreviewField[]): void => {
        if (!fields.length)
            return;
        const grid = el("div", "pv-doc-id-grid");
        for (let i = 0; i < fields.length;) {
            const field = fields[i];
            const full = PV_PREVIEW_FULL_FIELDS.has(field.label);
            if (!full && i + 1 < fields.length && !PV_PREVIEW_FULL_FIELDS.has(fields[i + 1].label)) {
                grid.appendChild(pvPreviewFieldCell(field, "pv-doc-id-cell is-half"));
                grid.appendChild(pvPreviewFieldCell(fields[i + 1], "pv-doc-id-cell is-half"));
                i += 2;
            } else {
                grid.appendChild(pvPreviewFieldCell(field, "pv-doc-id-cell is-full"));
                i++;
            }
        }
        paper.appendChild(grid);
    };
    const appendFacts = (paragraphs: string[]): void => {
        const content = paragraphs.join(" ").trim();
        if (!content)
            return;
        const panel = el("div", "pv-doc-facts-panel");
        panel.appendChild(el("p", "pv-doc-facts", content));
        paper.appendChild(panel);
    };
    const appendNote = (value: string): void => {
        paper.appendChild(el("p", "pv-doc-note", value));
    };
    const appendOffence = (offence: PvPreviewOffence): void => {
        const card = el("div", "pv-doc-offence-card " + (PV_PREVIEW_CATEGORY_CLASS[offence.category] || "cat-delit"));
        const head = el("div", "pv-doc-offence-head");
        head.appendChild(el("span", "pv-doc-offence-index", offence.index));
        const titleWrap = el("div", "pv-doc-offence-titlewrap");
        const tags = el("div", "pv-doc-offence-tags");
        tags.appendChild(el("span", "pv-doc-pill", offence.category));
        if (offence.num)
            tags.appendChild(el("span", "pv-doc-num", "n°" + offence.num));
        titleWrap.appendChild(tags);
        titleWrap.appendChild(el("strong", "pv-doc-offence-title", offence.title));
        head.appendChild(titleWrap);
        card.appendChild(head);
        if (offence.fields.length) {
            const grid = el("div", "pv-doc-offence-fields");
            for (let i = 0; i < offence.fields.length;) {
                const field = offence.fields[i];
                if (PV_PREVIEW_HALF_FIELDS.has(field.label) && i + 1 < offence.fields.length && PV_PREVIEW_HALF_FIELDS.has(offence.fields[i + 1].label)) {
                    grid.appendChild(pvPreviewFieldCell(field, "pv-doc-offence-field is-half"));
                    grid.appendChild(pvPreviewFieldCell(offence.fields[i + 1], "pv-doc-offence-field is-half"));
                    i += 2;
                } else {
                    grid.appendChild(pvPreviewFieldCell(field, "pv-doc-offence-field is-full"));
                    i++;
                }
            }
            card.appendChild(grid);
        }
        paper.appendChild(card);
    };
    const appendMeasures = (measures: string[]): void => {
        if (!measures.length)
            return;
        const panel = el("div", "pv-doc-measures-panel");
        measures.forEach(raw => {
            const body = raw.replace(/^•\s*/, "");
            const match = body.match(/^\[([^\]]+)\]\s*(.*)$/);
            const item = el("div", "pv-doc-measure");
            item.appendChild(el("span", "pv-doc-measure-dot"));
            const textWrap = el("p", "pv-doc-measure-text");
            if (match) {
                textWrap.appendChild(el("strong", "pv-doc-measure-num", "[" + match[1] + "] "));
                textWrap.appendChild(document.createTextNode(match[2]));
            } else {
                textWrap.appendChild(document.createTextNode(body));
            }
            item.appendChild(textWrap);
            panel.appendChild(item);
        });
        paper.appendChild(panel);
    };
    const appendTotals = (totals: PvPreviewField[]): void => {
        if (!totals.length)
            return;
        const grid = el("div", "pv-doc-totals");
        totals.forEach(total => {
            const label = total.label.toUpperCase();
            const isFine = label.includes("AMENDE");
            const isPrison = label.includes("PRISON");
            const isRights = label.includes("DROITS");
            const kind = isFine ? "is-fine" : isPrison ? "is-prison" : isRights ? "is-rights" : "is-gav";
            const hint = isFine ? "Cumul des amendes" : isPrison ? "1 h = 1 min IRL" : isRights ? "Garanties notifiées" : "Maximum non cumulable";
            const card = el("div", "pv-doc-total-card " + kind);
            card.appendChild(el("span", "pv-doc-total-label", label));
            card.appendChild(el("strong", "pv-doc-total-value", total.value || "—"));
            card.appendChild(el("span", "pv-doc-total-hint", hint));
            grid.appendChild(card);
        });
        paper.appendChild(grid);
    };

    sections.forEach(section => {
        const flat = normalizeText(section.title);
        if (section.title)
            appendSectionHeading(section.title);
        if (flat.includes("identification")) {
            appendIdentity(section.fields);
            appendFacts(section.paragraphs);
            section.notes.forEach(appendNote);
            return;
        }
        if (flat.includes("faits")) {
            appendFacts(section.paragraphs);
            section.notes.forEach(appendNote);
            return;
        }
        if (flat.includes("chefs")) {
            section.offences.forEach(appendOffence);
            appendFacts(section.paragraphs);
            section.notes.forEach(appendNote);
            return;
        }
        if (flat.includes("mesures")) {
            appendMeasures(section.measures);
            section.paragraphs.forEach(appendNote);
            section.notes.forEach(appendNote);
            return;
        }
        if (flat.includes("recapitulatif")) {
            appendTotals(section.totals);
            section.paragraphs.forEach(appendNote);
            return;
        }
        if (flat.includes("agent")) {
            appendIdentity(section.fields);
            const signatureField = section.fields.find(field => field.label === "Signature");
            if (signatureField && /^Signée/i.test(signatureField.value) && hasSignature()) {
                const sigWrap = el("div", "pv-doc-signature");
                sigWrap.appendChild(el("span", "pv-doc-label", "Signature de l’agent"));
                const img = document.createElement("img");
                img.className = "pv-doc-signature-img";
                img.src = renderSignatureDataUrl();
                img.alt = "Signature de l’agent";
                sigWrap.appendChild(img);
                paper.appendChild(sigWrap);
            }
            section.offences.forEach(appendOffence);
            appendMeasures(section.measures);
            appendTotals(section.totals);
            appendFacts(section.paragraphs);
            section.notes.forEach(appendNote);
            return;
        }
        appendIdentity(section.fields);
        section.offences.forEach(appendOffence);
        appendMeasures(section.measures);
        appendTotals(section.totals);
        appendFacts(section.paragraphs);
        section.notes.forEach(appendNote);
    });

    paper.appendChild(el("div", "pv-doc-end", "FIN DU PROCÈS-VERBAL"));
    pvPreviewContent.replaceChildren(paper);
}
function renderPvPreview(text: string): void {
    if (pvViewMode === "raw") {
        pvPreviewContent.classList.remove("rendered");
        pvPreviewContent.textContent = text;
    } else {
        pvPreviewContent.classList.add("rendered");
        renderPvDocument(text);
    }
}
interface PvBuildResult {
    text: string;
    selectedItems: Infraction[];
    totalFine: number;
    totalPrison: number;
    maxGav: number;
    measures: string[];
}
function getRightsCheckedCount(): number {
    return rightsCheckboxes.reduce((count, box) => count + (box.checked ? 1 : 0), 0);
}
function getSelectedGavDuration(selectedItems: Infraction[]): number {
    if (!selectedItems.length)
        return 24;
    let maxGav = 0;
    for (const item of selectedItems) {
        if ((item.gav || 0) > maxGav)
            maxGav = item.gav;
    }
    return maxGav;
}
function getFinGavInfo(selectedItems: Infraction[]): { text: string; endLabel: string; hours: number } {
    const hours = getSelectedGavDuration(selectedItems);
    if (hours <= 0)
        return { text: "Non applicable (infractions sans GAV)", endLabel: "Non applicable", hours };
    const start = parseLocalDateTime($<HTMLInputElement>("gavStartAt").value);
    if (!start)
        return { text: "Renseignez le début GAV", endLabel: "Non renseignée", hours };
    const end = new Date(start.getTime() + hours * 3600000);
    const endLabel = pad2(end.getDate()) + "/" + pad2(end.getMonth() + 1) + "/" + end.getFullYear() + " " + pad2(end.getHours()) + ":" + pad2(end.getMinutes());
    return { text: endLabel + " (+" + hours + " h)", endLabel, hours };
}
function buildPv(): PvBuildResult {
    const selectedItems = DATA.filter(i => state.selected.has(i.id));
    const suspect = readPvField("suspectName", ["nom prenom", "nom et prenom", "nom & prenom", "ex ex"]);
    const sex = readPvField("suspectSex", ["sexe"]);
    const dobRaw = $<HTMLInputElement>("suspectDob").value.trim();
    const dob = formatDateFr(dobRaw);
    const ageRaw = readPvField("suspectAge", ["age", "ans"]);
    const age = /^\d{1,3}$/.test(ageRaw) && Number(ageRaw) < 130 ? ageRaw : "";
    const nationality = readPvField("suspectNationality", ["nationalite", "natiianalite", "nationalite du mis en cause"]);
    const job = readPvField("suspectJob", ["metier", "profession", "metier profession"]);
    const address = readPvField("suspectAddress", ["adresse", "non adresse", "non renseigne", "non renseignee"]);
    const pvNumber = readPvField("pvNumber", ["n° procedure / pv", "n° procedure", "n° pv"]);
    const place = readPvField("incidentPlace", ["lieu des faits"]);
    const vehicle = readPvField("vehicleInvolved", ["vehicule implique"]);
    const controlFile = readPvField("controlFile", ["controle / fichier"]);
    const interpellation = formatDateTimeFr($<HTMLInputElement>("interpellationAt").value);
    const gavStart = formatDateTimeFr($<HTMLInputElement>("gavStartAt").value);
    const finGav = getFinGavInfo(selectedItems);
    const medicalExam = formatDateTimeFr($<HTMLInputElement>("medicalExamAt").value);
    const audition = formatDateTimeFr($<HTMLInputElement>("auditionAt").value);
    const deferment = formatDateTimeFr($<HTMLInputElement>("defermentAt").value);
    const rightsNotified = readPvField("rightsNotified", ["droits notifies ?", "droits notifies"]);
    const rightsNotifiedAt = readPvField("rightsNotifiedAt", ["moment / heure"]);
    const prosecutorNotified = readPvField("prosecutorNotified", ["procureur prevenu ?", "procureur prevenu"]);
    const prosecutorDetails = readPvField("prosecutorDetails", ["precisions parquet"]);
    const facts = readPvField("factsDescription", ["description", "description des faits", "rapport des faits"]);
    const officer = readPvField("officerName", ["grade & nom", "grade et nom", "agent verbalisateur"]);
    const agentUnit = readPvField("agentUnit", ["matricule / unite", "matricule / unité"]);
    const rightsCount = getRightsCheckedCount();
    const rightsLines = RIGHTS_ART_63_1
        .filter((_, index) => !!rightsCheckboxes[index]?.checked)
        .map(label => "• Droit art. 63-1 : " + label);
    const signed = isSignatureSigned();
    const signatureLabel = signed ? "Signée le " + getSignatureDateLabel() : "Non signée";
    const separator = "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
    const thinSeparator = "──────────────────────────────────────────";

    let totalFine = 0;
    let totalPrison = 0;
    let maxGav = 0;
    const measures: string[] = [];
    const blocks = selectedItems.map((item, idx) => {
        totalFine += item.fine || 0;
        totalPrison += item.prison || 0;
        if ((item.gav || 0) > maxGav)
            maxGav = item.gav;
        if (item.measure) {
            const line = "• [" + item.num + "] " + item.title + " : " + item.measure;
            if (!measures.includes(line))
                measures.push(line);
        }
        if (item.seizure) {
            const line = "• [" + item.num + "] " + item.title + " — Saisie : " + item.seizure;
            if (!measures.includes(line))
                measures.push(line);
        }
        const categoryLabel = item.category === "contravention" ? "CONTRAVENTION"
            : item.category === "delit" ? "DÉLIT" : "CRIME";
        const lines: string[] = [
            (idx + 1) + ". " + categoryLabel + " n°" + item.num + " — " + item.title,
            "Article : " + item.article
        ];
        if (item.condition)
            lines.push("Infraction : " + item.condition);
        if (item.unspecified) {
            lines.push("Sanction : Peine non précisée");
        } else {
            lines.push("Amende : " + formatCurrency(item.fine));
            if (item.prison > 0)
                lines.push("Prison : " + item.prison + " " + plural(item.prison, "jour", "jours"));
            if (item.gav > 0)
                lines.push("Garde à vue : " + item.gav + " h");
        }
        if (item.measure)
            lines.push("Mesure complémentaire : " + item.measure);
        if (item.seizure)
            lines.push("Saisie : " + item.seizure);
        return lines.join("\n");
    });
    const irlMinutes = irlMinutesFromDays(totalPrison);

    const nowStr = new Date().toLocaleString("fr-FR", {
        day: "2-digit", month: "2-digit", year: "numeric",
        hour: "2-digit", minute: "2-digit"
    });
    const lines: string[] = [
        "⚖️ PROCÈS-VERBAL",
        "CODE PÉNAL IMPERIVM",
        "Date et heure : " + nowStr,
        "N° Procédure : " + (pvNumber || "Non renseigné")
    ];
    if (currentPNProfile?.grade)
        lines.push("Grade de l’agent : " + currentPNProfile.grade);
    if (officer)
        lines.push("Agent verbalisateur : " + officer);

    lines.push(
        "",
        separator,
        "I. IDENTIFICATION DU MIS EN CAUSE",
        "Nom et prénom : " + (suspect || "Non renseigné"),
        "Sexe : " + (sex || "Non renseigné"),
        "Date de naissance : " + (dob || "Non renseignée"),
        "Âge : " + (age ? age + " ans" : "Non renseigné"),
        "Nationalité : " + (nationality || "Non renseignée"),
        "Métier / Profession : " + (job || "Non renseigné"),
        "Adresse : " + (address || "Non renseignée"),
        "",
        separator,
        "II. CADRE DE L’INTERPELLATION",
        "Lieu des faits : " + (place || "Non renseigné"),
        "Véhicule impliqué : " + (vehicle || "Non renseigné"),
        "Contrôle / Fichier : " + (controlFile || "Non renseigné"),
        "Interpellation : " + (interpellation || "Non renseignée"),
        "Début GAV : " + (gavStart || "Non renseigné"),
        "Fin GAV max : " + finGav.endLabel + (finGav.hours > 0 ? " (" + finGav.hours + " h)" : ""),
        "Examen médical : " + (medicalExam || "Non renseigné"),
        "Audition : " + (audition || "Non renseignée"),
        "Déferrement : " + (deferment || "Non renseigné"),
        "",
        separator,
        "III. PROCÉDURE & GARANTIES LÉGALES",
        "Droits notifiés : " + rightsNotified,
        "Moment / Heure : " + (rightsNotifiedAt || "Non renseigné"),
        "Procureur prévenu : " + prosecutorNotified,
        "Précisions Parquet : " + (prosecutorDetails || "Non renseignées"),
        "Droits art. 63-1 : " + rightsCount + " / 6",
        ...(rightsLines.length ? rightsLines : ["Aucun droit notifié."]),
        "",
        separator,
        "IV. DESCRIPTION DES FAITS",
        facts || "Aucune description des faits renseignée.",
        "",
        separator,
        "V. CHEFS D'INFRACTION RETENUS (" + selectedItems.length + ")",
        ""
    );

    lines.push(blocks.length ? blocks.join("\n" + thinSeparator + "\n") : "Aucune infraction retenue.");
    lines.push(
        "",
        separator,
        "VI. MESURES COMPLÉMENTAIRES",
        ...(measures.length ? measures : ["Aucune mesure complémentaire."]),
        "",
        separator,
        "VII. AGENT RÉDACTEUR & SIGNATURE",
        "Grade & Nom : " + (officer || "Non renseigné"),
        "Matricule / Unité : " + (agentUnit || "Non renseigné"),
        "Signature : " + signatureLabel,
        "",
        separator,
        "VIII. RÉCAPITULATIF DES SANCTIONS",
        "TOTAL AMENDE : " + formatCurrency(totalFine),
        "PEINE DE PRISON (CUMUL) : " + totalPrison + " " + plural(totalPrison, "jour", "jours") + " (" + irlMinutes + " min IRL)",
        "GARDE À VUE (MAX NON CUMULABLE) : " + maxGav + " h",
        "DROITS ART. 63-1 : " + rightsCount + " / 6",
        separator
    );

    return { text: lines.join("\n"), selectedItems, totalFine, totalPrison, maxGav, measures };
}

/* =========================================================================
   EXPORTS — PDF / WORD (.docx) / TXT (100 % local, sans bibliothèque)
   ========================================================================= */
type PvExportFormat = "pdf" | "docx" | "txt";
type PvLineKind = "title" | "subtitle" | "meta" | "separator" | "section" | "offence" | "field" | "measure" | "total" | "facts" | "note" | "blank";

const PV_OFFENCE_FIELD_LABELS = new Set<string>(["Article", "Infraction", "Amende", "Prison", "Garde à vue", "Sanction", "Mesure complémentaire", "Saisie"]);

function classifyPvLine(line: string, index: number): PvLineKind {
    const trimmed = line.trim();
    if (!trimmed)
        return "blank";
    if (index === 0)
        return "title";
    if (index === 1)
        return "subtitle";
    if (/^[━─-]{8,}$/.test(trimmed))
        return "separator";
    if (/^[IVX]+\.\s/.test(trimmed))
        return "section";
    if (/^\d+\.\s(?:CONTRAVENTION|DÉLIT|CRIME)/.test(trimmed))
        return "offence";
    if (/^(TOTAL AMENDE|PEINE DE PRISON|GARDE À VUE|DROITS ART\. 63-1)/.test(trimmed))
        return "total";
    if (trimmed.startsWith("•"))
        return "measure";
    if (/^(Nom et prénom|Sexe|Date de naissance|Âge|Nationalité|Métier \/ Profession|Adresse|Lieu des faits|Véhicule impliqué|Contrôle \/ Fichier|Interpellation|Début GAV|Fin GAV max|Examen médical|Audition|Déferrement|Droits notifiés|Moment \/ Heure|Procureur prévenu|Précisions Parquet|Droits art\. 63-1|Grade & Nom|Matricule \/ Unité|Signature|Article|Infraction|Amende|Prison|Garde à vue|Sanction|Mesure complémentaire|Saisie)\s*:/.test(trimmed))
        return "field";
    if (/^(Date et heure|N° Procédure|Grade de l’agent|Agent verbalisateur)\s*:/.test(trimmed))
        return "meta";
    if (/^Aucun(e)?\s/.test(trimmed))
        return "note";
    return "facts";
}
function splitPvFieldLine(line: string): { label: string; value: string } {
    const at = line.indexOf(":");
    if (at < 0)
        return { label: "", value: line.trim() };
    return { label: line.slice(0, at).trim(), value: line.slice(at + 1).trim() };
}
function nextNonBlankKind(lines: string[], start: number): PvLineKind | null {
    for (let i = start; i < lines.length; i++) {
        if (lines[i].trim())
            return classifyPvLine(lines[i], i);
    }
    return null;
}
function buildPvFilename(format: PvExportFormat): string {
    const now = new Date();
    const pad = (value: number): string => String(value).padStart(2, "0");
    return "PV_Imperivm_" + now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate()) +
        "_" + pad(now.getHours()) + "h" + pad(now.getMinutes()) + "." + format;
}
function downloadBlob(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.rel = "noopener";
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/* ---------- Encodage WinAnsi + métriques Helvetica pour le PDF ---------- */
const PV_WINANSI_SPECIAL: Record<string, number> = {
    "€": 0x80, "‚": 0x82, "ƒ": 0x83, "„": 0x84, "…": 0x85, "†": 0x86, "‡": 0x87,
    "ˆ": 0x88, "‰": 0x89, "Š": 0x8A, "‹": 0x8B, "Œ": 0x8C, "Ž": 0x8E,
    "‘": 0x91, "’": 0x92, "“": 0x93, "”": 0x94, "•": 0x95, "–": 0x96, "—": 0x97,
    "˜": 0x98, "™": 0x99, "š": 0x9A, "›": 0x9B, "œ": 0x9C, "ž": 0x9E, "Ÿ": 0x9F,
    "\u00a0": 0x20, "\u202f": 0x20, "\u2011": 0x2D
};
const PV_WIDTH_FOLD: Record<string, string> = {
    "€": "E", "‚": ",", "ƒ": "f", "„": "\"", "…": ".", "†": "+", "‡": "+", "ˆ": "^", "‰": "%",
    "Š": "S", "‹": "<", "Œ": "O", "Ž": "Z", "‘": "'", "’": "'", "“": "\"", "”": "\"",
    "•": "*", "–": "-", "—": "-", "˜": "~", "™": "T", "š": "s", "›": ">", "œ": "o", "ž": "z", "Ÿ": "Y"
};
const HELVETICA_WIDTHS: readonly number[] = [
    278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278,
    556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556,
    1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778,
    667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556,
    333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556,
    556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584
];
const HELVETICA_BOLD_WIDTHS: readonly number[] = [
    278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278,
    556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611,
    975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778,
    667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556,
    333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611,
    611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584
];
function pvToWinAnsi(value: string): string {
    let out = "";
    for (const ch of Array.from(value.normalize("NFC"))) {
        const code = ch.codePointAt(0) || 0;
        if (code === 10 || code === 13 || code === 9) {
            out += " ";
            continue;
        }
        if ((code >= 32 && code <= 126) || (code >= 160 && code <= 255)) {
            out += ch;
            continue;
        }
        const mapped = PV_WINANSI_SPECIAL[ch];
        if (mapped !== undefined) {
            out += String.fromCharCode(mapped);
            continue;
        }
        if (ch === "⚖" || ch === "\ufe0f" || ch === "\u200d" || (code >= 0x1F000 && code <= 0x1FAFF)) {
            continue;
        }
        if (ch === "→") { out += "->"; continue; }
        if (ch === "≤") { out += "<="; continue; }
        if (ch === "≥") { out += ">="; continue; }
        if (ch === "✓") { out += "v"; continue; }
        if (ch === "✕" || ch === "✗") { out += "x"; continue; }
        const folded = ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        if (folded && folded !== ch) {
            for (const part of Array.from(folded)) {
                const pc = part.codePointAt(0) || 0;
                if ((pc >= 32 && pc <= 126) || (pc >= 160 && pc <= 255))
                    out += part;
            }
            continue;
        }
        out += "?";
    }
    return out;
}
function pvCharWidth(ch: string, bold: boolean): number {
    const table = bold ? HELVETICA_BOLD_WIDTHS : HELVETICA_WIDTHS;
    const code = ch.charCodeAt(0);
    if (code >= 32 && code <= 126)
        return table[code - 32];
    const folded = PV_WIDTH_FOLD[ch] || ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "").charAt(0) || "?";
    const fc = folded.charCodeAt(0);
    if (fc >= 32 && fc <= 126)
        return table[fc - 32];
    return 556;
}
function pvTextWidth(value: string, size: number, bold = false): number {
    let total = 0;
    for (const ch of Array.from(pvToWinAnsi(value))) {
        total += pvCharWidth(ch, bold);
    }
    return total * size / 1000;
}
function pvWrapWords(words: string[], maxWidth: number, size: number, bold: boolean): string[] {
    const lines: string[] = [];
    let current = "";
    for (const word of words) {
        const candidate = current ? current + " " + word : word;
        if (pvTextWidth(candidate, size, bold) <= maxWidth) {
            current = candidate;
            continue;
        }
        if (current) {
            lines.push(current);
            current = "";
        }
        if (pvTextWidth(word, size, bold) <= maxWidth) {
            current = word;
            continue;
        }
        let chunk = "";
        for (const ch of Array.from(word)) {
            if (chunk && pvTextWidth(chunk + ch, size, bold) > maxWidth) {
                lines.push(chunk);
                chunk = ch;
            } else {
                chunk += ch;
            }
        }
        current = chunk;
    }
    if (current)
        lines.push(current);
    return lines.length ? lines : [""];
}
function pvWrapText(value: string, maxWidth: number, size: number, bold = false): string[] {
    const words = value.replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
    return pvWrapWords(words, maxWidth, size, bold);
}
function latin1Bytes(text: string): Uint8Array<ArrayBuffer> {
    const bytes = new Uint8Array(text.length);
    for (let i = 0; i < text.length; i++)
        bytes[i] = text.charCodeAt(i) & 0xFF;
    return bytes;
}
function concatBytes(parts: Uint8Array[]): Uint8Array<ArrayBuffer> {
    let total = 0;
    for (const part of parts)
        total += part.length;
    const out = new Uint8Array(total);
    let offset = 0;
    for (const part of parts) {
        out.set(part, offset);
        offset += part.length;
    }
    return out;
}

/* ---------- Générateur PDF (A4, Helvetica / Helvetica-Bold, WinAnsi) ---------- */
type PdfRgb = readonly [number, number, number];
const PDF_RGB = {
    deep: [0.027, 0.071, 0.169] as PdfRgb,
    navyPanel: [0.042, 0.105, 0.245] as PdfRgb,
    accent: [0.239, 0.49, 1] as PdfRgb,
    accentLight: [0.56, 0.74, 1] as PdfRgb,
    accentSoft: [0.90, 0.935, 1] as PdfRgb,
    ink: [0.08, 0.115, 0.18] as PdfRgb,
    muted: [0.38, 0.43, 0.52] as PdfRgb,
    line: [0.80, 0.84, 0.91] as PdfRgb,
    border: [0.85, 0.89, 0.95] as PdfRgb,
    soft: [0.957, 0.97, 0.99] as PdfRgb,
    white: [1, 1, 1] as PdfRgb,
    gold: [0.72, 0.54, 0.13] as PdfRgb,
    lightText: [0.78, 0.85, 0.97] as PdfRgb,
    green: [0.04, 0.55, 0.42] as PdfRgb,
    greenSoft: [0.925, 0.985, 0.97] as PdfRgb,
    red: [0.80, 0.17, 0.34] as PdfRgb,
    redSoft: [1, 0.945, 0.958] as PdfRgb,
    amber: [0.64, 0.43, 0.03] as PdfRgb,
    amberSoft: [1, 0.968, 0.885] as PdfRgb,
    rights: [0.10, 0.34, 0.82] as PdfRgb,
    rightsSoft: [0.925, 0.952, 1] as PdfRgb,
    water: [0.925, 0.945, 0.978] as PdfRgb,
    shadow: [0.90, 0.925, 0.965] as PdfRgb,
    ringA: [0.11, 0.22, 0.44] as PdfRgb,
    ringB: [0.09, 0.18, 0.37] as PdfRgb,
    pillNavy: [0.11, 0.24, 0.50] as PdfRgb,
    barLight: [0.60, 0.80, 1] as PdfRgb
};
interface PdfCategoryColors {
    main: PdfRgb;
    soft: PdfRgb;
    dark: PdfRgb;
}
const PDF_CATEGORY: Record<string, PdfCategoryColors> = {
    CONTRAVENTION: { main: [0.239, 0.49, 1], soft: [0.925, 0.955, 1], dark: [0.11, 0.31, 0.74] },
    "DÉLIT": { main: [0.86, 0.61, 0.06], soft: [1, 0.965, 0.875], dark: [0.53, 0.36, 0.02] },
    CRIME: { main: [0.88, 0.24, 0.38], soft: [1, 0.94, 0.955], dark: [0.68, 0.11, 0.25] }
};
interface PdfField {
    label: string;
    value: string;
}
interface PdfOffenceBlock {
    index: string;
    category: string;
    num: string;
    title: string;
    fields: PdfField[];
}
interface PdfSectionBlock {
    title: string;
    fields: PdfField[];
    paragraphs: string[];
    notes: string[];
    offences: PdfOffenceBlock[];
    measures: string[];
    totals: PdfField[];
}
function pdfRgb(color: PdfRgb): string {
    return color[0] + " " + color[1] + " " + color[2];
}
function escapePdfString(value: string): string {
    return value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)").replace(/\r?\n/g, " ");
}
function pdfTextCommand(x: number, y: number, text: string, size: number, bold: boolean, color: PdfRgb, charSpacing = 0): string {
    const safe = pvToWinAnsi(text);
    if (!safe)
        return "";
    const spacing = charSpacing ? " " + charSpacing + " Tc" : "";
    const reset = charSpacing ? " 0 Tc" : "";
    return "BT /" + (bold ? "F2" : "F1") + " " + size + " Tf" + spacing + " " + pdfRgb(color) + " rg 1 0 0 1 " +
        x.toFixed(2) + " " + y.toFixed(2) + " Tm (" + escapePdfString(safe) + ") Tj" + reset + " ET";
}
function pdfRectCommand(x: number, y: number, width: number, height: number, color: PdfRgb): string {
    return pdfRgb(color) + " rg " + x.toFixed(2) + " " + y.toFixed(2) + " " + width.toFixed(2) + " " + height.toFixed(2) + " re f";
}
function pdfLineCommand(x1: number, y1: number, x2: number, y2: number, width: number, color: PdfRgb, dash: string | null = null): string {
    return (dash ? "[" + dash + "] 0 d" : "[] 0 d") + " " + width + " w " + pdfRgb(color) + " RG " +
        x1.toFixed(2) + " " + y1.toFixed(2) + " m " + x2.toFixed(2) + " " + y2.toFixed(2) + " l S";
}
function pdfRoundRectCommand(x: number, y: number, width: number, height: number, radius: number, fill: PdfRgb | null, stroke: PdfRgb | null = null, lineWidth = 0.6): string {
    const r = Math.max(0, Math.min(radius, width / 2, height / 2));
    const k = r * 0.5523;
    const fmt = (value: number): string => value.toFixed(2);
    const path = [
        fmt(x + r) + " " + fmt(y) + " m",
        fmt(x + width - r) + " " + fmt(y) + " l",
        fmt(x + width - r + k) + " " + fmt(y) + " " + fmt(x + width) + " " + fmt(y + r - k) + " " + fmt(x + width) + " " + fmt(y + r) + " c",
        fmt(x + width) + " " + fmt(y + height - r) + " l",
        fmt(x + width) + " " + fmt(y + height - r + k) + " " + fmt(x + width - r + k) + " " + fmt(y + height) + " " + fmt(x + width - r) + " " + fmt(y + height) + " c",
        fmt(x + r) + " " + fmt(y + height) + " l",
        fmt(x + r - k) + " " + fmt(y + height) + " " + fmt(x) + " " + fmt(y + height - r + k) + " " + fmt(x) + " " + fmt(y + height - r) + " c",
        fmt(x) + " " + fmt(y + r) + " l",
        fmt(x) + " " + fmt(y + r - k) + " " + fmt(x + r - k) + " " + fmt(y) + " " + fmt(x + r) + " " + fmt(y) + " c",
        "h"
    ].join(" ");
    let colors: string;
    let op: string;
    if (fill && stroke) {
        colors = pdfRgb(fill) + " rg " + pdfRgb(stroke) + " RG " + lineWidth + " w";
        op = "B";
    } else if (fill) {
        colors = pdfRgb(fill) + " rg";
        op = "f";
    } else if (stroke) {
        colors = pdfRgb(stroke) + " RG " + lineWidth + " w";
        op = "S";
    } else {
        return "";
    }
    return "q " + colors + " " + path + " " + op + " Q";
}
function pdfCirclePath(cx: number, cy: number, r: number): string {
    const k = r * 0.5523;
    const fmt = (value: number): string => value.toFixed(2);
    return [
        fmt(cx + r) + " " + fmt(cy) + " m",
        fmt(cx + r) + " " + fmt(cy + k) + " " + fmt(cx + k) + " " + fmt(cy + r) + " " + fmt(cx) + " " + fmt(cy + r) + " c",
        fmt(cx - k) + " " + fmt(cy + r) + " " + fmt(cx - r) + " " + fmt(cy + k) + " " + fmt(cx - r) + " " + fmt(cy) + " c",
        fmt(cx - r) + " " + fmt(cy - k) + " " + fmt(cx - k) + " " + fmt(cy - r) + " " + fmt(cx) + " " + fmt(cy - r) + " c",
        fmt(cx + k) + " " + fmt(cy - r) + " " + fmt(cx + r) + " " + fmt(cy - k) + " " + fmt(cx + r) + " " + fmt(cy) + " c",
        "h"
    ].join(" ");
}
function pdfCircleCommand(cx: number, cy: number, r: number, fill: PdfRgb): string {
    return "q " + pdfRgb(fill) + " rg " + pdfCirclePath(cx, cy, r) + " f Q";
}
function pdfCircleStrokeCommand(cx: number, cy: number, r: number, width: number, color: PdfRgb): string {
    return "q " + pdfRgb(color) + " RG " + width + " w " + pdfCirclePath(cx, cy, r) + " S Q";
}
function pdfShieldCommand(cx: number, top: number, width: number, height: number, fill: PdfRgb, stroke: PdfRgb, lineWidth: number): string {
    const fmt = (value: number): string => value.toFixed(2);
    const left = cx - width / 2, right = cx + width / 2;
    const shoulder = top + height * 0.14;
    const mid = top + height * 0.56;
    const tip = top + height;
    const path = [
        fmt(cx) + " " + fmt(top) + " m",
        fmt(right) + " " + fmt(shoulder) + " l",
        fmt(right) + " " + fmt(mid) + " l",
        fmt(right) + " " + fmt(mid + (tip - mid) * 0.58) + " " + fmt(cx + width * 0.30) + " " + fmt(tip - height * 0.05) + " " + fmt(cx) + " " + fmt(tip) + " c",
        fmt(cx - width * 0.30) + " " + fmt(tip - height * 0.05) + " " + fmt(left) + " " + fmt(mid + (tip - mid) * 0.58) + " " + fmt(left) + " " + fmt(mid) + " c",
        fmt(left) + " " + fmt(shoulder) + " l",
        "h"
    ].join(" ");
    return "q " + pdfRgb(fill) + " rg " + pdfRgb(stroke) + " RG " + lineWidth + " w 1 J 1 j " + path + " B Q";
}
function pdfShieldCheckCommand(cx: number, top: number, width: number, height: number, color: PdfRgb, lineWidth: number): string {
    const fmt = (value: number): string => value.toFixed(2);
    const x1 = cx - width * 0.20, y1 = top + height * 0.47;
    const x2 = cx - width * 0.04, y2 = top + height * 0.63;
    const x3 = cx + width * 0.24, y3 = top + height * 0.34;
    return "q " + pdfRgb(color) + " RG " + lineWidth + " w 1 J 1 j " + fmt(x1) + " " + fmt(y1) + " m " + fmt(x2) + " " + fmt(y2) + " l " + fmt(x3) + " " + fmt(y3) + " l S Q";
}
function pdfWatermarkCommand(text: string, pageW: number, pageH: number, size: number, color: PdfRgb): string {
    const safe = pvToWinAnsi(text);
    if (!safe)
        return "";
    const angle = -32 * Math.PI / 180;
    const a = Math.cos(angle), b = Math.sin(angle), c = -Math.sin(angle), d = Math.cos(angle);
    const width = pvTextWidth(text, size, true);
    const lx = width / 2, ly = size * 0.33;
    const cx = pageW / 2, cy = pageH / 2 + 24;
    const e = cx - (a * lx + c * ly);
    const f = cy - (b * lx + d * ly);
    return "q " + a.toFixed(4) + " " + b.toFixed(4) + " " + c.toFixed(4) + " " + d.toFixed(4) + " " + e.toFixed(2) + " " + f.toFixed(2) +
        " cm BT /F2 " + size + " Tf " + pdfRgb(color) + " rg 0 0 Td (" + escapePdfString(safe) + ") Tj ET Q";
}
function isPlaceholderValue(value: string): boolean {
    return /^Non renseign/i.test(value.trim());
}
function buildPvReference(dateHeure: string): string {
    const match = dateHeure.match(/(\d{2})\/(\d{2})\/(\d{4})\D+(\d{2}):(\d{2})/);
    if (match)
        return "PV-" + match[3] + match[2] + match[1] + "-" + match[4] + match[5];
    const now = new Date();
    const pad = (value: number): string => String(value).padStart(2, "0");
    return "PV-" + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate()) + "-" + pad(now.getHours()) + pad(now.getMinutes());
}
function pdfFitText(value: string, maxWidth: number, size: number, bold: boolean, minSize = 6.5): { text: string; size: number } {
    const clean = value.replace(/\s+/g, " ").trim();
    if (pvTextWidth(clean, size, bold) <= maxWidth)
        return { text: clean, size };
    let current = size;
    while (current > minSize && pvTextWidth(clean, current, bold) > maxWidth)
        current -= 0.25;
    if (pvTextWidth(clean, current, bold) <= maxWidth)
        return { text: clean, size: current };
    let cut = clean;
    while (cut.length > 1 && pvTextWidth(cut + "…", current, bold) > maxWidth)
        cut = cut.slice(0, -1);
    return { text: cut.trimEnd() + "…", size: current };
}
function buildPvPdf(text: string): Uint8Array<ArrayBuffer> {
    const PAGE_W = 595.28, PAGE_H = 841.89, LEFT = 48, RIGHT = PAGE_W - 48, CONTENT_W = RIGHT - LEFT, BOTTOM = 62;
    const pages: string[][] = [];
    let ops: string[] = [];
    let y = 0;
    const signatureAsset: { binary: string | null } = { binary: null };
    const push = (op: string): void => {
        if (op)
            ops.push(op);
    };

    /* ---- Pré-analyse : métadonnées, référence et sections du PV ---- */
    const rawLines = text.split("\n");
    const metaFields: PdfField[] = [];
    rawLines.forEach((raw, index) => {
        if (classifyPvLine(raw, index) === "meta")
            metaFields.push(splitPvFieldLine(raw.trim()));
    });
    const dateHeure = metaFields.find(field => field.label === "Date et heure")?.value || "";
    const reference = buildPvReference(dateHeure);
    const sections: PdfSectionBlock[] = [];
    let currentSection: PdfSectionBlock | null = null;
    let currentOffence: PdfOffenceBlock | null = null;
    const openSection = (title: string): PdfSectionBlock => {
        const block: PdfSectionBlock = { title, fields: [], paragraphs: [], notes: [], offences: [], measures: [], totals: [] };
        sections.push(block);
        return block;
    };
    rawLines.forEach((raw, index) => {
        const kind = classifyPvLine(raw, index);
        const trimmed = raw.trim();
        if (kind === "title" || kind === "subtitle" || kind === "blank" || kind === "separator" || kind === "meta")
            return;
        if (kind === "section") {
            currentSection = openSection(trimmed);
            currentOffence = null;
            return;
        }
        if (!currentSection)
            currentSection = openSection("");
        const section: PdfSectionBlock = currentSection;
        if (kind === "offence") {
            const match = trimmed.match(/^(\d+)\.\s+(CONTRAVENTION|DÉLIT|CRIME)\s+n°\s*([^\s—]+)\s+—\s+(.*)$/);
            if (match) {
                currentOffence = { index: match[1], category: match[2], num: match[3], title: match[4], fields: [] };
            } else {
                const loose = trimmed.match(/^(\d+)\.\s+(.*)$/);
                currentOffence = { index: loose ? loose[1] : "•", category: "DÉLIT", num: "", title: loose ? loose[2] : trimmed, fields: [] };
            }
            section.offences.push(currentOffence);
            return;
        }
        if (kind === "field") {
            const field = splitPvFieldLine(trimmed);
            if (currentOffence && PV_OFFENCE_FIELD_LABELS.has(field.label)) {
                currentOffence.fields.push(field);
                return;
            }
            currentOffence = null;
            section.fields.push(field);
            return;
        }
        if (kind === "measure") {
            currentOffence = null;
            section.measures.push(trimmed);
            return;
        }
        if (kind === "total") {
            currentOffence = null;
            section.totals.push(splitPvFieldLine(trimmed));
            return;
        }
        if (kind === "note") {
            currentOffence = null;
            section.notes.push(trimmed);
            return;
        }
        currentOffence = null;
        section.paragraphs.push(trimmed);
    });

    /* ---- Habillage des pages ---- */
    const drawFirstHeader = (): void => {
        push(pdfRectCommand(0, PAGE_H - 126, PAGE_W, 126, PDF_RGB.deep));
        push(pdfRectCommand(PAGE_W - 150, PAGE_H - 126, 150, 126, PDF_RGB.navyPanel));
        push(pdfCircleStrokeCommand(PAGE_W - 40, PAGE_H - 6, 96, 1.1, PDF_RGB.ringA));
        push(pdfCircleStrokeCommand(PAGE_W - 40, PAGE_H - 6, 70, 1.0, PDF_RGB.ringB));
        push(pdfShieldCommand(70, PAGE_H - 97, 40, 46, PDF_RGB.accent, PDF_RGB.white, 1.1));
        push(pdfShieldCheckCommand(70, PAGE_H - 97, 40, 46, PDF_RGB.white, 2.2));
        push(pdfTextCommand(104, PAGE_H - 45, "POLICE NATIONALE · IMPERIVM", 7.2, true, PDF_RGB.accentLight, 1.5));
        push(pdfTextCommand(104, PAGE_H - 77, "PROCÈS-VERBAL", 26, true, PDF_RGB.white));
        push(pdfTextCommand(104, PAGE_H - 96, "CODE PÉNAL IMPERIVM — BUREAU PÉNAL", 7.6, true, PDF_RGB.lightText, 1.6));
        const pillLabel = "DOCUMENT OFFICIEL";
        const pillW = pvTextWidth(pillLabel, 6.6, true) + 18;
        push(pdfRoundRectCommand(RIGHT - pillW, PAGE_H - 53, pillW, 17, 8.5, PDF_RGB.pillNavy, PDF_RGB.accent, 0.6));
        push(pdfTextCommand(RIGHT - pillW + 9, PAGE_H - 47, pillLabel, 6.6, true, PDF_RGB.white, 0.9));
        const refLine = "Réf. " + reference;
        push(pdfTextCommand(RIGHT - pvTextWidth(refLine, 8.4, true), PAGE_H - 78, refLine, 8.4, true, PDF_RGB.white));
        if (dateHeure) {
            const fit = pdfFitText(dateHeure, 160, 7.2, false, 6);
            push(pdfTextCommand(RIGHT - pvTextWidth(fit.text, fit.size, false), PAGE_H - 94, fit.text, fit.size, false, PDF_RGB.lightText));
        }
        push(pdfRectCommand(0, PAGE_H - 129, PAGE_W, 3, PDF_RGB.accent));
        push(pdfRectCommand(0, PAGE_H - 129, 150, 3, PDF_RGB.barLight));
    };
    const drawMetaCard = (): void => {
        if (!metaFields.length) {
            y = PAGE_H - 126 - 26;
            return;
        }
        const cardTop = PAGE_H - 144, cardH = 52, cardBottom = cardTop - cardH;
        push(pdfRoundRectCommand(LEFT + 1, cardBottom - 2, CONTENT_W, cardH, 11, PDF_RGB.shadow));
        push(pdfRoundRectCommand(LEFT, cardBottom, CONTENT_W, cardH, 11, PDF_RGB.white, PDF_RGB.border, 0.7));
        push(pdfRoundRectCommand(LEFT, cardBottom, 4, cardH, 2, PDF_RGB.accent));
        const count = metaFields.length;
        const colW = CONTENT_W / count;
        metaFields.forEach((field, index) => {
            const x = LEFT + index * colW + 16;
            if (index > 0)
                push(pdfLineCommand(LEFT + index * colW, cardBottom + 12, LEFT + index * colW, cardTop - 12, 0.6, PDF_RGB.border));
            push(pdfTextCommand(x, cardTop - 17, field.label.toUpperCase(), 6.4, true, PDF_RGB.muted, 0.8));
            const fit = pdfFitText(field.value || "—", colW - 28, 9.2, true, 6.8);
            push(pdfTextCommand(x, cardTop - 35, fit.text, fit.size, true, PDF_RGB.deep));
        });
        y = cardBottom - 22;
    };
    const drawNextHeader = (): void => {
        push(pdfRectCommand(0, PAGE_H - 34, PAGE_W, 34, PDF_RGB.deep));
        push(pdfRectCommand(0, PAGE_H - 36, PAGE_W, 2, PDF_RGB.accent));
        push(pdfShieldCommand(LEFT + 6.5, PAGE_H - 26, 13, 15, PDF_RGB.accent, PDF_RGB.white, 0.6));
        push(pdfTextCommand(LEFT + 20, PAGE_H - 20.5, "PROCÈS-VERBAL — CODE PÉNAL IMPERIVM", 7.2, true, PDF_RGB.white, 0.9));
        const refLabel = "Réf. " + reference;
        push(pdfTextCommand(RIGHT - pvTextWidth(refLabel, 7.2, true), PAGE_H - 20.5, refLabel, 7.2, true, PDF_RGB.lightText));
    };
    const beginPage = (first: boolean): void => {
        if (ops.length)
            pages.push(ops);
        ops = [];
        push(pdfWatermarkCommand("IMPERIVM", PAGE_W, PAGE_H, 58, PDF_RGB.water));
        if (first) {
            drawFirstHeader();
            drawMetaCard();
        } else {
            drawNextHeader();
            y = PAGE_H - 36 - 26;
        }
    };
    const ensure = (space: number): void => {
        if (y - space < BOTTOM)
            beginPage(false);
    };

    /* ---- Titres de section ---- */
    const drawSection = (rawTitle: string, minFollow = 0): void => {
        ensure(54 + minFollow);
        y -= 10;
        const match = rawTitle.match(/^([IVX]+)\.\s+(.*)$/);
        const numeral = match ? match[1] : "";
        const label = match ? match[2] : rawTitle;
        const top = y;
        if (numeral) {
            push(pdfRoundRectCommand(LEFT, top - 22, 22, 22, 6, PDF_RGB.deep));
            push(pdfTextCommand(LEFT + 11 - pvTextWidth(numeral, 7.8, true) / 2, top - 14.4, numeral, 7.8, true, PDF_RGB.white));
        }
        const labelX = numeral ? LEFT + 31 : LEFT;
        const fit = pdfFitText(label, RIGHT - labelX - 36, 10.4, true, 8.2);
        push(pdfTextCommand(labelX, top - 15, fit.text, fit.size, true, PDF_RGB.deep, 0.5));
        const textEnd = labelX + pvTextWidth(fit.text, fit.size, true) + fit.text.length * 0.5;
        if (textEnd + 18 < RIGHT)
            push(pdfLineCommand(textEnd + 12, top - 11, RIGHT, top - 11, 0.8, PDF_RGB.line));
        y = top - 22 - 13;
    };

    /* ---- Grille d'identité du mis en cause ---- */
    const drawIdentityGrid = (fields: PdfField[]): void => {
        if (!fields.length)
            return;
        const GAP = 8;
        const halfW = (CONTENT_W - GAP) / 2;
        const fullLabels = new Set<string>(["Nom et prénom", "Adresse"]);
        interface IdCell { field: PdfField; x: number; w: number; }
        const rows: IdCell[][] = [];
        for (let i = 0; i < fields.length;) {
            const field = fields[i];
            if (fullLabels.has(field.label)) {
                rows.push([{ field, x: LEFT, w: CONTENT_W }]);
                i++;
            } else if (i + 1 < fields.length && !fullLabels.has(fields[i + 1].label)) {
                rows.push([{ field, x: LEFT, w: halfW }, { field: fields[i + 1], x: LEFT + halfW + GAP, w: halfW }]);
                i += 2;
            } else {
                rows.push([{ field, x: LEFT, w: CONTENT_W }]);
                i++;
            }
        }
        for (const row of rows) {
            const prepared = row.map(cell => {
                const value = cell.field.value || "—";
                const placeholder = isPlaceholderValue(value);
                const lines = pvWrapText(value, cell.w - 20, 9.8, true);
                const height = Math.max(40, 31 + lines.length * 12.4);
                return { cell, placeholder, lines, height };
            });
            const rowH = Math.max(...prepared.map(item => item.height));
            ensure(rowH + 2);
            for (const item of prepared) {
                const top = y, bottom = y - rowH;
                push(pdfRoundRectCommand(item.cell.x, bottom, item.cell.w, rowH, 7, PDF_RGB.soft, PDF_RGB.border, 0.6));
                push(pdfTextCommand(item.cell.x + 10, top - 14.5, item.cell.field.label.toUpperCase(), 6.5, true, PDF_RGB.muted, 0.8));
                item.lines.forEach((line, lineIndex) => {
                    push(pdfTextCommand(item.cell.x + 10, top - 28.5 - lineIndex * 12.4, line, 9.8, true, item.placeholder ? PDF_RGB.muted : PDF_RGB.deep));
                });
            }
            y -= rowH + GAP;
        }
        y -= 2;
    };

    /* ---- Paragraphe encadré (faits, notes) ---- */
    const drawNoteBox = (value: string): void => {
        const fit = pvWrapText(value, CONTENT_W - 34, 9.2, false);
        const lineH = 13.2, padY = 10;
        const boxH = padY * 2 + fit.length * lineH - 2;
        ensure(boxH + 4);
        const top = y, bottom = top - boxH;
        push(pdfRoundRectCommand(LEFT, bottom, CONTENT_W, boxH, 8, PDF_RGB.soft, PDF_RGB.border, 0.6));
        push(pdfCircleCommand(LEFT + 16, top - padY - 4, 2.2, PDF_RGB.accent));
        fit.forEach((line, lineIndex) => {
            push(pdfTextCommand(LEFT + 26, top - padY - 7.4 - lineIndex * lineH, line, 9.2, false, PDF_RGB.muted));
        });
        y = bottom - 8;
    };
    const drawFacts = (value: string): void => {
        const content = value.trim();
        if (!content)
            return;
        const lines = pvWrapText(content, CONTENT_W - 34, 9.6, false);
        const LINE_H = 14, PAD_Y = 12, PAD_X = 16;
        let cursor = 0;
        while (cursor < lines.length) {
            ensure(PAD_Y * 2 + LINE_H + 4);
            const maxLines = Math.max(1, Math.floor((y - BOTTOM - PAD_Y * 2) / LINE_H));
            const take = Math.min(lines.length - cursor, maxLines);
            const boxH = PAD_Y * 2 + take * LINE_H - 2;
            const top = y, bottom = top - boxH;
            push(pdfRoundRectCommand(LEFT, bottom, CONTENT_W, boxH, 8, PDF_RGB.soft, PDF_RGB.border, 0.6));
            push(pdfRectCommand(LEFT, bottom + 2, 3.2, boxH - 4, PDF_RGB.accent));
            for (let lineIndex = 0; lineIndex < take; lineIndex++) {
                push(pdfTextCommand(LEFT + PAD_X + 2, top - PAD_Y - 8.6 - lineIndex * LINE_H, lines[cursor + lineIndex], 9.6, false, PDF_RGB.ink));
            }
            cursor += take;
            y = bottom - 8;
            if (cursor < lines.length)
                beginPage(false);
        }
    };

    /* ---- Fiches d'infraction (cartes colorées par catégorie) ---- */
    const OFFENCE_HALF_FIELDS = new Set<string>(["Article", "Amende", "Prison", "Garde à vue"]);
    const offenceValueStyle = (label: string): { color: PdfRgb; bold: boolean } => {
        if (label === "Amende")
            return { color: PDF_RGB.green, bold: true };
        if (label === "Prison")
            return { color: PDF_RGB.red, bold: true };
        if (label === "Garde à vue")
            return { color: PDF_RGB.amber, bold: true };
        if (label === "Article")
            return { color: PDF_RGB.deep, bold: true };
        if (label === "Sanction")
            return { color: PDF_RGB.red, bold: true };
        return { color: PDF_RGB.ink, bold: false };
    };
    const drawOffenceCard = (offence: PdfOffenceBlock): void => {
        const cat = PDF_CATEGORY[offence.category] || PDF_CATEGORY["DÉLIT"];
        const PAD = 12, PAD_L = 16, GAP_X = 10, GAP_Y = 6;
        const innerX = LEFT + PAD_L;
        const innerW = CONTENT_W - PAD_L - PAD;
        const halfW = (innerW - GAP_X) / 2;
        const badgeSize = 24;
        const pillLabel = offence.category;
        const pillW = pvTextWidth(pillLabel, 6.4, true) + pillLabel.length * 0.7 + 16;
        const numLabel = offence.num ? "n°" + offence.num : "";
        const numW = numLabel ? pvTextWidth(numLabel, 8.8, true) : 0;
        const headerTextX = innerX + badgeSize + 10;
        const headerMaxW = RIGHT - PAD - headerTextX;
        const title = offence.title.replace(/\s+/g, " ").trim();
        const titleFirstMax = headerMaxW - pillW - 8 - (numLabel ? numW + 8 : 0);
        const words = title.split(" ").filter(Boolean);
        let titleLines: string[] = [];
        let sameLine = false;
        if (titleFirstMax >= 130) {
            let used = 0, first = "";
            while (used < words.length) {
                const candidate = first ? first + " " + words[used] : words[used];
                if (pvTextWidth(candidate, 9.8, true) <= titleFirstMax) {
                    first = candidate;
                    used++;
                } else {
                    break;
                }
            }
            if (first) {
                titleLines.push(first);
                if (used < words.length)
                    titleLines.push(...pvWrapWords(words.slice(used), headerMaxW, 9.8, true));
                sameLine = true;
            }
        }
        if (!sameLine)
            titleLines = pvWrapWords(words, headerMaxW, 9.8, true);
        const firstBaselineRel = sameLine ? -15.5 : -28.7;
        const lastBaselineRel = firstBaselineRel - Math.max(0, titleLines.length - 1) * 12.8;
        const headerContentBottomRel = Math.min(-badgeSize, lastBaselineRel - 3.2);
        const dividerRel = headerContentBottomRel - 9;
        const headerBlockH = -dividerRel;

        interface OffCell { field: PdfField; w: number; lines: string[]; color: PdfRgb; bold: boolean; }
        interface OffRow { cells: OffCell[]; height: number; }
        const buildCell = (field: PdfField, width: number): OffCell => {
            const style = offenceValueStyle(field.label);
            const lines = pvWrapText(field.value || "—", width - 16, 8.9, style.bold);
            return { field, w: width, lines, color: style.color, bold: style.bold };
        };
        const rows: OffRow[] = [];
        for (let i = 0; i < offence.fields.length;) {
            const field = offence.fields[i];
            if (OFFENCE_HALF_FIELDS.has(field.label) && i + 1 < offence.fields.length && OFFENCE_HALF_FIELDS.has(offence.fields[i + 1].label)) {
                const leftCell = buildCell(field, halfW);
                const rightCell = buildCell(offence.fields[i + 1], halfW);
                const maxLines = Math.max(leftCell.lines.length, rightCell.lines.length);
                rows.push({ cells: [leftCell, rightCell], height: 24 + maxLines * 11.8 });
                i += 2;
            } else {
                const cell = buildCell(field, innerW);
                rows.push({ cells: [cell], height: 24 + cell.lines.length * 11.8 });
                i++;
            }
        }
        const rowsBodyH = rows.reduce((sum, row) => sum + row.height + GAP_Y, 0);
        const cardH = PAD + headerBlockH + 9 + Math.max(0, rowsBodyH - GAP_Y) + PAD;
        const maxPageH = PAGE_H - 36 - 26 - BOTTOM;

        const drawSegment = (group: OffRow[], continued: boolean): void => {
            const groupBodyH = group.reduce((sum, row) => sum + row.height + GAP_Y, 0);
            const segH = PAD + headerBlockH + 9 + Math.max(0, groupBodyH - GAP_Y) + PAD;
            const top = y, bottom = top - segH;
            const badgeTop = top - PAD;
            push(pdfRoundRectCommand(LEFT + 1, bottom - 2, CONTENT_W, segH, 10, PDF_RGB.shadow));
            push(pdfRoundRectCommand(LEFT, bottom, CONTENT_W, segH, 10, PDF_RGB.white, PDF_RGB.border, 0.7));
            push(pdfRoundRectCommand(LEFT, bottom, 4, segH, 2, cat.main));
            push(pdfRoundRectCommand(innerX, badgeTop - badgeSize, badgeSize, badgeSize, 7, cat.main));
            const indexFit = pdfFitText(continued ? "+" : offence.index, badgeSize - 6, 9.6, true, 7);
            push(pdfTextCommand(innerX + badgeSize / 2 - pvTextWidth(indexFit.text, indexFit.size, true) / 2, badgeTop - 15.6, indexFit.text, indexFit.size, true, PDF_RGB.white));
            push(pdfRoundRectCommand(headerTextX, badgeTop - 19.5, pillW, 15, 7.5, cat.soft, cat.main, 0.5));
            push(pdfTextCommand(headerTextX + 8, badgeTop - 14.9, pillLabel, 6.4, true, cat.dark, 0.7));
            if (numLabel)
                push(pdfTextCommand(headerTextX + pillW + 6, badgeTop - 15.4, numLabel, 8.8, true, cat.dark));
            if (sameLine && titleLines.length) {
                push(pdfTextCommand(headerTextX + pillW + 8 + (numLabel ? numW + 8 : 0), badgeTop - 15.5, titleLines[0], 9.8, true, PDF_RGB.deep));
            }
            for (let lineIndex = sameLine ? 1 : 0; lineIndex < titleLines.length; lineIndex++) {
                const baseline = badgeTop + firstBaselineRel - lineIndex * 12.8;
                push(pdfTextCommand(headerTextX, baseline, titleLines[lineIndex], 9.8, true, PDF_RGB.deep));
            }
            const dividerY = badgeTop + dividerRel;
            push(pdfLineCommand(innerX, dividerY, RIGHT - PAD, dividerY, 0.6, PDF_RGB.border));
            let rowTop = dividerY - 9;
            for (const row of group) {
                let cellX = innerX;
                for (const cell of row.cells) {
                    push(pdfRoundRectCommand(cellX, rowTop - row.height, cell.w, row.height, 6, PDF_RGB.soft));
                    push(pdfTextCommand(cellX + 8, rowTop - 10.5, cell.field.label.toUpperCase(), 6.3, true, PDF_RGB.muted, 0.7));
                    cell.lines.forEach((line, lineIndex) => {
                        push(pdfTextCommand(cellX + 8, rowTop - 22.4 - lineIndex * 11.8, line, 8.9, cell.bold, cell.color));
                    });
                    cellX += cell.w + GAP_X;
                }
                rowTop -= row.height + GAP_Y;
            }
            y = bottom - 9;
        };

        if (cardH <= maxPageH) {
            if (y - cardH < BOTTOM)
                beginPage(false);
            drawSegment(rows, false);
            return;
        }
        /* Carte exceptionnellement longue : découpage propre sur plusieurs pages. */
        let remaining = rows.slice();
        let continued = false;
        while (remaining.length) {
            if (y - (PAD + headerBlockH + 9 + PAD + 20) < BOTTOM)
                beginPage(false);
            const available = y - BOTTOM;
            let usedH = PAD + headerBlockH + 9 + PAD - GAP_Y;
            const group: OffRow[] = [];
            while (remaining.length) {
                const nextH = remaining[0].height + GAP_Y;
                if (group.length && usedH + nextH > available)
                    break;
                group.push(remaining[0]);
                usedH += nextH;
                remaining = remaining.slice(1);
            }
            drawSegment(group, continued);
            continued = true;
            if (remaining.length)
                beginPage(false);
        }
    };

    /* ---- Mesures complémentaires ---- */
    const drawMeasures = (measures: string[]): void => {
        if (!measures.length)
            return;
        interface MeasureItem { prefix: string; prefixW: number; lines: string[]; height: number; }
        const avail = CONTENT_W - 46;
        const prepared: MeasureItem[] = measures.map(raw => {
            const body = raw.replace(/^•\s*/, "");
            const match = body.match(/^\[([^\]]+)\]\s*(.*)$/);
            const prefix = match ? "[" + match[1] + "] " : "";
            const rest = (match ? match[2] : body).replace(/\s+/g, " ").trim();
            const prefixW = prefix ? pvTextWidth(prefix, 8.9, true) : 0;
            const words = rest.split(" ").filter(Boolean);
            const lines: string[] = [];
            let first = "", used = 0;
            while (used < words.length) {
                const candidate = first ? first + " " + words[used] : words[used];
                if (pvTextWidth(candidate, 8.9, false) <= Math.max(70, avail - prefixW)) {
                    first = candidate;
                    used++;
                } else {
                    break;
                }
            }
            if (first)
                lines.push(first);
            if (used < words.length)
                lines.push(...pvWrapWords(words.slice(used), avail, 8.9, false));
            if (!lines.length)
                lines.push("");
            return { prefix, prefixW, lines, height: lines.length * 12.6 };
        });
        const PAD = 12, PAD_L = 18, GAP_ITEM = 5;
        let cursor = 0;
        while (cursor < prepared.length) {
            ensure(PAD * 2 + prepared[cursor].height + 4);
            const available = y - BOTTOM - PAD * 2;
            let usedH = 0;
            const groupStart = cursor;
            while (cursor < prepared.length) {
                const nextH = prepared[cursor].height + (cursor > groupStart ? GAP_ITEM : 0);
                if (cursor > groupStart && usedH + nextH > available)
                    break;
                usedH += nextH;
                cursor++;
            }
            const boxH = PAD * 2 + usedH - 2;
            const top = y, bottom = top - boxH;
            push(pdfRoundRectCommand(LEFT, bottom, CONTENT_W, boxH, 8, PDF_RGB.soft, PDF_RGB.border, 0.6));
            push(pdfRectCommand(LEFT, bottom + 2, 3.2, boxH - 4, PDF_RGB.accent));
            let lineY = top - PAD - 9.2;
            for (let i = groupStart; i < cursor; i++) {
                const item = prepared[i];
                push(pdfCircleCommand(LEFT + PAD_L, lineY + 3.2, 2.2, PDF_RGB.accent));
                if (item.prefix)
                    push(pdfTextCommand(LEFT + 26, lineY, item.prefix, 8.9, true, PDF_RGB.accent));
                item.lines.forEach((line, lineIndex) => {
                    const x = LEFT + 26 + (lineIndex === 0 ? item.prefixW : 0);
                    push(pdfTextCommand(x, lineY, line, 8.9, false, PDF_RGB.ink));
                    if (lineIndex < item.lines.length - 1)
                        lineY -= 12.6;
                });
                lineY -= 12.6 + GAP_ITEM;
            }
            y = bottom - 8;
            if (cursor < prepared.length)
                beginPage(false);
        }
    };

    /* ---- Récapitulatif des sanctions en trois cartes ---- */
    const drawTotals = (totals: PdfField[]): void => {
        if (!totals.length)
            return;
        const GAP = 10;
        const cardW = (CONTENT_W - GAP * (totals.length - 1)) / totals.length;
        const cardH = 76;
        ensure(cardH + 6);
        const top = y, bottom = top - cardH;
        totals.forEach((total, index) => {
            const x = LEFT + index * (cardW + GAP);
            const label = total.label.toUpperCase();
            const isFine = label.includes("AMENDE");
            const isPrison = label.includes("PRISON");
            const isRights = label.includes("DROITS");
            const accent = isFine ? PDF_RGB.green : isPrison ? PDF_RGB.red : isRights ? PDF_RGB.rights : PDF_RGB.amber;
            const tint = isFine ? PDF_RGB.greenSoft : isPrison ? PDF_RGB.redSoft : isRights ? PDF_RGB.rightsSoft : PDF_RGB.amberSoft;
            const hint = isFine ? "Cumul des amendes" : isPrison ? "1 h = 1 min IRL" : isRights ? "Garanties notifiées" : "Maximum non cumulable";
            push(pdfRoundRectCommand(x + 1, bottom - 2, cardW, cardH, 9, PDF_RGB.shadow));
            push(pdfRoundRectCommand(x, bottom, cardW, cardH, 9, tint, PDF_RGB.border, 0.7));
            push(pdfRoundRectCommand(x, top - 4, cardW, 4, 2, accent));
            const labelLines = pvWrapWords(label.split(" ").filter(Boolean), cardW - 20, 6.6, true);
            labelLines.slice(0, 2).forEach((line, lineIndex) => {
                push(pdfTextCommand(x + 10, top - 17 - lineIndex * 9.2, line, 6.6, true, PDF_RGB.muted, 0.6));
            });
            const valueFit = pdfFitText(total.value || "—", cardW - 20, 15.5, true, 7.2);
            push(pdfTextCommand(x + 10, top - 50, valueFit.text, valueFit.size, true, accent));
            push(pdfTextCommand(x + 10, top - 64, hint, 6.6, false, PDF_RGB.muted));
        });
        y = bottom - 8;
    };

    /* ---- Encadré de signature manuscrite (image JPEG intégrée) ---- */
    const drawSignatureBox = (caption: string): void => {
        if (typeof document === "undefined" || typeof hasSignature !== "function" || !hasSignature())
            return;
        let binary = "";
        try {
            const dataUrl = renderSignatureDataUrl();
            binary = dataUrl ? signatureDataUrlToBinary(dataUrl) : "";
        } catch (error) {
            binary = "";
        }
        if (!binary)
            return;
        signatureAsset.binary = binary;
        const boxH = 108;
        ensure(boxH + 8);
        const top = y, bottom = top - boxH;
        push(pdfRoundRectCommand(LEFT, bottom, CONTENT_W, boxH, 8, PDF_RGB.white, PDF_RGB.border, 0.7));
        push(pdfRoundRectCommand(LEFT, bottom, 4, boxH, 2, PDF_RGB.accent));
        push(pdfTextCommand(LEFT + 16, top - 15, "SIGNATURE DE L'AGENT", 6.6, true, PDF_RGB.muted, 0.8));
        const imgW = 220, imgH = 68.75;
        const imgX = LEFT + 16, imgY = bottom + 10;
        push("q " + imgW + " 0 0 " + imgH + " " + imgX + " " + imgY + " cm /Sig1 Do Q");
        const capX = imgX + imgW + 18;
        const capW = Math.max(70, RIGHT - 14 - capX);
        const fit = pdfFitText(caption || "Signée", capW, 8.6, true, 6.6);
        push(pdfTextCommand(capX, top - 44, fit.text, fit.size, true, PDF_RGB.deep));
        push(pdfTextCommand(capX, top - 60, "Signature électronique", 7.2, false, PDF_RGB.muted));
        push(pdfTextCommand(capX, top - 72, "Imperivm · Bureau pénal", 7.2, false, PDF_RGB.muted));
        y = bottom - 8;
    };

    /* ---- Rendu séquentiel des sections ---- */
    beginPage(true);
    sections.forEach(section => {
        const title = section.title;
        const flat = normalizeText(title);
        let follow = 0;
        if (flat.includes("identification"))
            follow = 56;
        else if (flat.includes("faits"))
            follow = 64;
        else if (flat.includes("chefs"))
            follow = section.offences.length ? 200 : 56;
        else if (flat.includes("mesures"))
            follow = 64;
        else if (flat.includes("recapitulatif"))
            follow = 80;
        if (title)
            drawSection(title, follow);
        if (flat.includes("identification")) {
            drawIdentityGrid(section.fields);
            if (section.paragraphs.length)
                drawFacts(section.paragraphs.join(" "));
            section.notes.forEach(drawNoteBox);
            return;
        }
        if (flat.includes("faits")) {
            if (section.paragraphs.length)
                drawFacts(section.paragraphs.join(" "));
            section.notes.forEach(drawNoteBox);
            return;
        }
        if (flat.includes("chefs")) {
            section.offences.forEach(drawOffenceCard);
            if (section.paragraphs.length)
                drawFacts(section.paragraphs.join(" "));
            section.notes.forEach(drawNoteBox);
            return;
        }
        if (flat.includes("mesures")) {
            drawMeasures(section.measures);
            section.paragraphs.forEach(drawNoteBox);
            section.notes.forEach(drawNoteBox);
            return;
        }
        if (flat.includes("recapitulatif")) {
            drawTotals(section.totals);
            section.paragraphs.forEach(drawNoteBox);
            return;
        }
        if (flat.includes("agent")) {
            drawIdentityGrid(section.fields);
            const signatureField = section.fields.find(field => field.label === "Signature");
            if (signatureField && /^Signée/i.test(signatureField.value))
                drawSignatureBox(signatureField.value);
            section.offences.forEach(drawOffenceCard);
            drawMeasures(section.measures);
            drawTotals(section.totals);
            if (section.paragraphs.length)
                drawFacts(section.paragraphs.join(" "));
            section.notes.forEach(drawNoteBox);
            return;
        }
        drawIdentityGrid(section.fields);
        section.offences.forEach(drawOffenceCard);
        drawMeasures(section.measures);
        drawTotals(section.totals);
        if (section.paragraphs.length)
            drawFacts(section.paragraphs.join(" "));
        section.notes.forEach(drawNoteBox);
    });

    /* ---- Fin du document ---- */
    if (y - 18 < 47)
        beginPage(false);
    y -= 6;
    push(pdfLineCommand(LEFT, y, RIGHT, y, 0.6, PDF_RGB.line));
    y -= 12;
    const endLabel = "FIN DU PROCÈS-VERBAL";
    const endSpacing = 1.4;
    const endWidth = pvTextWidth(endLabel, 7, true) + endLabel.length * endSpacing;
    push(pdfTextCommand(PAGE_W / 2 - endWidth / 2, y, endLabel, 7, true, PDF_RGB.muted, endSpacing));

    if (ops.length)
        pages.push(ops);
    const pageCount = pages.length;
    pages.forEach((pageOps, index) => {
        pageOps.push(pdfLineCommand(LEFT, 44, RIGHT, 44, 0.6, PDF_RGB.border));
        pageOps.push(pdfTextCommand(LEFT, 31, "Imperivm • Bureau pénal — Document confidentiel", 7.2, false, PDF_RGB.muted));
        const centerLabel = "Réf. " + reference;
        const centerW = pvTextWidth(centerLabel, 7, true);
        pageOps.push(pdfTextCommand(PAGE_W / 2 - centerW / 2, 31, centerLabel, 7, true, PDF_RGB.muted));
        const pageLabel = "Page " + (index + 1) + " / " + pageCount;
        pageOps.push(pdfTextCommand(RIGHT - pvTextWidth(pageLabel, 7.6, true), 31, pageLabel, 7.6, true, PDF_RGB.deep));
    });

    const now = new Date();
    const pad = (value: number): string => String(value).padStart(2, "0");
    const pdfDate = "D:" + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate()) + pad(now.getHours()) + pad(now.getMinutes()) + pad(now.getSeconds());
    const kids = pages.map((_, idx) => (6 + idx * 2) + " 0 R").join(" ");
    const objs: (string | undefined)[] = [];
    objs[1] = "<< /Type /Catalog /Pages 2 0 R >>";
    objs[2] = "<< /Type /Pages /Kids [" + kids + "] /Count " + pageCount + " >>";
    objs[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
    objs[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
    objs[5] = "<< /Title (" + escapePdfString(pvToWinAnsi("Procès-verbal " + reference + " - Imperivm")) + ") /Author (Imperivm) /Subject (Code pénal Imperivm) /Creator (Imperivm) /Producer (Imperivm PDF) /CreationDate (" + pdfDate + ") >>";
    const signatureBinary = signatureAsset.binary;
    const signatureObjId = signatureBinary ? 6 + pageCount * 2 : 0;
    const xobjectResources = signatureBinary ? " /XObject << /Sig1 " + signatureObjId + " 0 R >>" : "";
    pages.forEach((pageOps, idx) => {
        const pageId = 6 + idx * 2;
        const contentId = pageId + 1;
        const stream = pageOps.join("\n");
        objs[pageId] = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + PAGE_W + " " + PAGE_H + "] /Resources << /Font << /F1 3 0 R /F2 4 0 R >>" + xobjectResources + " >> /Contents " + contentId + " 0 R >>";
        objs[contentId] = "<< /Length " + latin1Bytes(stream).length + " >>\nstream\n" + stream + "\nendstream";
    });
    if (signatureBinary) {
        objs[signatureObjId] = "<< /Type /XObject /Subtype /Image /Width 640 /Height 200 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + signatureBinary.length + " >>\nstream\n" + signatureBinary + "\nendstream";
    }
    let pdf = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
    const offsets: number[] = [];
    for (let id = 1; id < objs.length; id++) {
        const obj = objs[id];
        if (obj === undefined)
            throw new Error("Objet PDF manquant : " + id);
        offsets[id] = pdf.length;
        pdf += id + " 0 obj\n" + obj + "\nendobj\n";
    }
    const xrefOffset = pdf.length;
    pdf += "xref\n0 " + objs.length + "\n0000000000 65535 f \n";
    for (let id = 1; id < objs.length; id++)
        pdf += String(offsets[id]).padStart(10, "0") + " 00000 n \n";
    pdf += "trailer\n<< /Size " + objs.length + " /Root 1 0 R /Info 5 0 R >>\nstartxref\n" + xrefOffset + "\n%%EOF";
    return latin1Bytes(pdf);
}

/* ---------- Générateur Word (.docx) : ZIP stocké + XML Office Open XML ---------- */
let pvCrcTable: Uint32Array | null = null;
function getPvCrcTable(): Uint32Array {
    if (pvCrcTable)
        return pvCrcTable;
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++)
            c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        table[n] = c >>> 0;
    }
    pvCrcTable = table;
    return table;
}
function pvCrc32(bytes: Uint8Array): number {
    const table = getPvCrcTable();
    let crc = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++)
        crc = table[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
}
function createStoredZip(files: Array<{ name: string; data: Uint8Array }>): Uint8Array<ArrayBuffer> {
    const encoder = new TextEncoder();
    const now = new Date();
    const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | Math.floor(now.getSeconds() / 2);
    const dosDate = ((Math.max(1980, now.getFullYear()) - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    const localChunks: Uint8Array[] = [];
    const centralChunks: Uint8Array[] = [];
    let offset = 0;
    for (const file of files) {
        const nameBytes = encoder.encode(file.name);
        const crc = pvCrc32(file.data);
        const local = new Uint8Array(30 + nameBytes.length + file.data.length);
        const lv = new DataView(local.buffer);
        lv.setUint32(0, 0x04034b50, true);
        lv.setUint16(4, 20, true);
        lv.setUint16(6, 0x0800, true);
        lv.setUint16(8, 0, true);
        lv.setUint16(10, dosTime, true);
        lv.setUint16(12, dosDate, true);
        lv.setUint32(14, crc, true);
        lv.setUint32(18, file.data.length, true);
        lv.setUint32(22, file.data.length, true);
        lv.setUint16(26, nameBytes.length, true);
        lv.setUint16(28, 0, true);
        local.set(nameBytes, 30);
        local.set(file.data, 30 + nameBytes.length);
        localChunks.push(local);
        const central = new Uint8Array(46 + nameBytes.length);
        const cv = new DataView(central.buffer);
        cv.setUint32(0, 0x02014b50, true);
        cv.setUint16(4, 20, true);
        cv.setUint16(6, 20, true);
        cv.setUint16(8, 0x0800, true);
        cv.setUint16(10, 0, true);
        cv.setUint16(12, dosTime, true);
        cv.setUint16(14, dosDate, true);
        cv.setUint32(16, crc, true);
        cv.setUint32(20, file.data.length, true);
        cv.setUint32(24, file.data.length, true);
        cv.setUint16(28, nameBytes.length, true);
        cv.setUint16(30, 0, true);
        cv.setUint16(32, 0, true);
        cv.setUint16(34, 0, true);
        cv.setUint16(36, 0, true);
        cv.setUint32(38, 0, true);
        cv.setUint32(42, offset, true);
        central.set(nameBytes, 46);
        centralChunks.push(central);
        offset += local.length;
    }
    const centralOffset = offset;
    let centralSize = 0;
    for (const chunk of centralChunks)
        centralSize += chunk.length;
    const end = new Uint8Array(22);
    const ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, centralOffset, true);
    ev.setUint16(20, 0, true);
    return concatBytes([...localChunks, ...centralChunks, end]);
}
function escapeXml(value: string): string {
    return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
interface DocxRunStyle {
    bold?: boolean;
    italic?: boolean;
    color?: string;
    size?: number;
    spacing?: number;
    caps?: boolean;
}
function docxRun(text: string, style: DocxRunStyle = {}): string {
    const props: string[] = [];
    if (style.bold) props.push("<w:b/>");
    if (style.italic) props.push("<w:i/>");
    if (style.caps) props.push("<w:caps/>");
    if (style.color) props.push("<w:color w:val=\"" + style.color + "\"/>");
    if (style.spacing !== undefined) props.push("<w:spacing w:val=\"" + style.spacing + "\"/>");
    if (style.size !== undefined) props.push("<w:sz w:val=\"" + Math.round(style.size * 2) + "\"/><w:szCs w:val=\"" + Math.round(style.size * 2) + "\"/>");
    return "<w:r>" + (props.length ? "<w:rPr>" + props.join("") + "</w:rPr>" : "") + "<w:t xml:space=\"preserve\">" + escapeXml(text) + "</w:t></w:r>";
}
interface DocxParagraphStyle {
    align?: "left" | "center" | "right" | "both";
    before?: number;
    after?: number;
    line?: number;
    shading?: string;
    bottomBorder?: string;
    leftBorder?: string;
    indent?: number;
    hanging?: number;
    keepNext?: boolean;
}
function docxParagraph(runs: string, style: DocxParagraphStyle = {}): string {
    const props: string[] = [];
    if (style.keepNext) props.push("<w:keepNext/>");
    if (style.bottomBorder || style.leftBorder) {
        const borders: string[] = [];
        if (style.leftBorder) borders.push("<w:left w:val=\"single\" w:sz=\"24\" w:space=\"8\" w:color=\"" + style.leftBorder + "\"/>");
        if (style.bottomBorder) borders.push("<w:bottom w:val=\"single\" w:sz=\"8\" w:space=\"4\" w:color=\"" + style.bottomBorder + "\"/>");
        props.push("<w:pBdr>" + borders.join("") + "</w:pBdr>");
    }
    if (style.shading) props.push("<w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"" + style.shading + "\"/>");
    const spacing: string[] = [];
    if (style.before !== undefined) spacing.push("w:before=\"" + style.before + "\"");
    if (style.after !== undefined) spacing.push("w:after=\"" + style.after + "\"");
    if (style.line !== undefined) spacing.push("w:line=\"" + style.line + "\" w:lineRule=\"auto\"");
    if (spacing.length) props.push("<w:spacing " + spacing.join(" ") + "/>");
    if (style.indent !== undefined || style.hanging !== undefined) {
        props.push("<w:ind" + (style.indent !== undefined ? " w:left=\"" + style.indent + "\"" : "") + (style.hanging !== undefined ? " w:hanging=\"" + style.hanging + "\"" : "") + "/>");
    }
    if (style.align) props.push("<w:jc w:val=\"" + style.align + "\"/>");
    return "<w:p>" + (props.length ? "<w:pPr>" + props.join("") + "</w:pPr>" : "") + runs + "</w:p>";
}
function buildPvDocx(text: string): Uint8Array<ArrayBuffer> {
    const encoder = new TextEncoder();
    const body: string[] = [];
    const TABLE_W = 9638;
    const HALF_W = 4819;
    let signatureJpeg: Uint8Array<ArrayBuffer> | null = null;
    const SIG_EMU_W = 2926080, SIG_EMU_H = 914400;
    const DOCX_CATEGORY: Record<string, { main: string; soft: string; dark: string }> = {
        CONTRAVENTION: { main: "3D7DFF", soft: "EAF2FF", dark: "1F4E9C" },
        "DÉLIT": { main: "D99A0B", soft: "FFF6E0", dark: "8A5A00" },
        CRIME: { main: "E03E5E", soft: "FDEDF1", dark: "A8163A" }
    };
    const docxFieldColor = (label: string): string => {
        if (label === "Amende")
            return "0B7A5A";
        if (label === "Prison" || label === "Sanction")
            return "C4234F";
        if (label === "Garde à vue")
            return "B07A06";
        if (label === "Article")
            return "0E2A52";
        return "1B2436";
    };
    const spacer = (twips = 120): string =>
        "<w:p><w:pPr><w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + twips + "\" w:lineRule=\"exact\"/><w:rPr><w:sz w:val=\"4\"/><w:szCs w:val=\"4\"/></w:rPr></w:pPr></w:p>";
    interface DocxCellOptions {
        width: number;
        fill?: string;
        leftBorder?: string;
        topBorder?: string;
        bottomBorder?: string;
        span?: number;
        valign?: "top" | "center";
    }
    const docxCell = (paragraphs: string, opts: DocxCellOptions): string => {
        const tcPr: string[] = ["<w:tcW w:w=\"" + opts.width + "\" w:type=\"dxa\"/>"];
        if (opts.span && opts.span > 1)
            tcPr.push("<w:gridSpan w:val=\"" + opts.span + "\"/>");
        const borders: string[] = [];
        if (opts.topBorder)
            borders.push("<w:top w:val=\"single\" w:sz=\"24\" w:space=\"0\" w:color=\"" + opts.topBorder + "\"/>");
        if (opts.leftBorder)
            borders.push("<w:left w:val=\"single\" w:sz=\"24\" w:space=\"0\" w:color=\"" + opts.leftBorder + "\"/>");
        if (opts.bottomBorder)
            borders.push("<w:bottom w:val=\"single\" w:sz=\"24\" w:space=\"0\" w:color=\"" + opts.bottomBorder + "\"/>");
        if (borders.length)
            tcPr.push("<w:tcBorders>" + borders.join("") + "</w:tcBorders>");
        if (opts.fill)
            tcPr.push("<w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"" + opts.fill + "\"/>");
        tcPr.push("<w:vAlign w:val=\"" + (opts.valign || "center") + "\"/>");
        return "<w:tc><w:tcPr>" + tcPr.join("") + "</w:tcPr>" + paragraphs + "</w:tc>";
    };
    interface DocxTableOptions {
        border?: string;
        cellMar?: number;
        sideMar?: number;
    }
    const docxTable = (cols: number[], rows: string[], opts: DocxTableOptions = {}): string => {
        const total = cols.reduce((sum, width) => sum + width, 0);
        const borderColor = opts.border || "D5DEEE";
        const border = (side: string): string =>
            "<w:" + side + " w:val=\"single\" w:sz=\"4\" w:space=\"0\" w:color=\"" + borderColor + "\"/>";
        const cellMar = opts.cellMar === undefined ? 100 : opts.cellMar;
        const sideMar = opts.sideMar === undefined ? 140 : opts.sideMar;
        return "<w:tbl><w:tblPr><w:tblW w:w=\"" + total + "\" w:type=\"dxa\"/>" +
            "<w:tblBorders>" + border("top") + border("left") + border("bottom") + border("right") + border("insideH") + border("insideV") + "</w:tblBorders>" +
            "<w:tblLayout w:type=\"fixed\"/>" +
            "<w:tblCellMar><w:top w:w=\"" + cellMar + "\" w:type=\"dxa\"/><w:left w:w=\"" + sideMar + "\" w:type=\"dxa\"/><w:bottom w:w=\"" + cellMar + "\" w:type=\"dxa\"/><w:right w:w=\"" + sideMar + "\" w:type=\"dxa\"/></w:tblCellMar>" +
            "</w:tblPr><w:tblGrid>" + cols.map(width => "<w:gridCol w:w=\"" + width + "\"/>").join("") + "</w:tblGrid>" +
            rows.map(cells => "<w:tr><w:trPr><w:cantSplit/></w:trPr>" + cells + "</w:tr>").join("") + "</w:tbl>";
    };

    /* ---- Pré-analyse du PV ---- */
    const rawLines = text.split("\n");
    const metaFields: PvPreviewField[] = [];
    rawLines.forEach((raw, index) => {
        if (classifyPvLine(raw, index) === "meta")
            metaFields.push(splitPvFieldLine(raw.trim()));
    });
    const dateHeure = metaFields.find(field => field.label === "Date et heure")?.value || "";
    const reference = buildPvReference(dateHeure);
    const sections: PvPreviewSection[] = [];
    let currentSection: PvPreviewSection | null = null;
    let currentOffence: PvPreviewOffence | null = null;
    const openSection = (title: string): PvPreviewSection => {
        const block: PvPreviewSection = { title, fields: [], paragraphs: [], notes: [], offences: [], measures: [], totals: [] };
        sections.push(block);
        return block;
    };
    rawLines.forEach((raw, index) => {
        const kind = classifyPvLine(raw, index);
        const trimmed = raw.trim();
        if (kind === "title" || kind === "subtitle" || kind === "blank" || kind === "separator" || kind === "meta")
            return;
        if (kind === "section") {
            currentSection = openSection(trimmed);
            currentOffence = null;
            return;
        }
        if (!currentSection)
            currentSection = openSection("");
        const section: PvPreviewSection = currentSection;
        if (kind === "offence") {
            const match = trimmed.match(/^(\d+)\.\s+(CONTRAVENTION|DÉLIT|CRIME)\s+n°\s*([^\s—]+)\s+—\s+(.*)$/);
            if (match) {
                currentOffence = { index: match[1], category: match[2], num: match[3], title: match[4], fields: [] };
            } else {
                const loose = trimmed.match(/^(\d+)\.\s+(.*)$/);
                currentOffence = { index: loose ? loose[1] : "•", category: "DÉLIT", num: "", title: loose ? loose[2] : trimmed, fields: [] };
            }
            section.offences.push(currentOffence);
            return;
        }
        if (kind === "field") {
            const field = splitPvFieldLine(trimmed);
            if (currentOffence && PV_OFFENCE_FIELD_LABELS.has(field.label)) {
                currentOffence.fields.push(field);
                return;
            }
            currentOffence = null;
            section.fields.push(field);
            return;
        }
        if (kind === "measure") {
            currentOffence = null;
            section.measures.push(trimmed);
            return;
        }
        if (kind === "total") {
            currentOffence = null;
            section.totals.push(splitPvFieldLine(trimmed));
            return;
        }
        if (kind === "note") {
            currentOffence = null;
            section.notes.push(trimmed);
            return;
        }
        currentOffence = null;
        section.paragraphs.push(trimmed);
    });

    /* ---- Bandeau d'en-tête ---- */
    const headerParagraphs =
        docxParagraph(docxRun("POLICE NATIONALE · IMPERIVM", { bold: true, color: "6FA0FF", size: 8, spacing: 30 }), { after: 40, line: 240 }) +
        docxParagraph(docxRun("PROCÈS-VERBAL", { bold: true, color: "FFFFFF", size: 26 }), { after: 20, line: 300 }) +
        docxParagraph(docxRun("CODE PÉNAL IMPERIVM — BUREAU PÉNAL", { bold: true, color: "C7D9F5", size: 8.5, spacing: 30 }), { after: 80, line: 260 }) +
        "<w:p><w:pPr><w:tabs><w:tab w:val=\"right\" w:pos=\"9260\"/></w:tabs><w:spacing w:before=\"0\" w:after=\"20\" w:line=\"260\" w:lineRule=\"auto\"/></w:pPr>" +
        docxRun("DOCUMENT OFFICIEL", { bold: true, color: "FFFFFF", size: 7.5, spacing: 24 }) +
        "<w:r><w:tab/></w:r>" +
        docxRun("Réf. " + reference, { bold: true, color: "FFFFFF", size: 8.5 }) + "</w:p>" +
        (dateHeure
            ? docxParagraph(docxRun(dateHeure, { color: "C7D9F5", size: 8.5 }), { after: 0, line: 240, align: "right" })
            : "");
    const headerCell = docxCell(headerParagraphs, { width: TABLE_W, fill: "071731", bottomBorder: "3D7DFF", valign: "center" });
    body.push(docxTable([TABLE_W], [headerCell], { border: "0B2148", cellMar: 240, sideMar: 340 }), spacer(140));

    /* ---- Carte des métadonnées ---- */
    if (metaFields.length) {
        const count = metaFields.length;
        const baseW = Math.floor(TABLE_W / count);
        const cols = metaFields.map((_, index) => index === count - 1 ? TABLE_W - baseW * (count - 1) : baseW);
        const cells = metaFields.map((field, index) => docxCell(
            docxParagraph(docxRun(field.label.toUpperCase(), { bold: true, color: "52627C", size: 6.8, spacing: 14 }), { after: 20, line: 220 }) +
            docxParagraph(docxRun(field.value || "—", { bold: true, color: "0E2A52", size: 10 }), { after: 0, line: 260 }),
            { width: cols[index], fill: "F1F6FF", leftBorder: "3D7DFF" }
        ));
        body.push(docxTable(cols, [cells.join("")], { border: "D5DEEE", cellMar: 90 }), spacer(140));
    }

    const fieldCell = (field: PvPreviewField, width: number, span: number): string => {
        const value = field.value || "—";
        const placeholder = isPlaceholderValue(value);
        const paragraphs = docxParagraph(docxRun(field.label.toUpperCase(), { bold: true, color: "52627C", size: 6.8, spacing: 14 }), { after: 20, line: 220 }) +
            docxParagraph(docxRun(value, { bold: !placeholder, italic: placeholder, color: placeholder ? "6B7A94" : docxFieldColor(field.label), size: 9.5 }), { after: 0, line: 260 });
        return docxCell(paragraphs, { width, span, fill: "F7F9FD", valign: "top" });
    };
    const sectionHeading = (rawTitle: string): string => {
        const match = rawTitle.match(/^([IVX]+)\.\s+(.*)$/);
        const runs = match
            ? docxRun(match[1] + "  ", { bold: true, color: "3D7DFF", size: 12 }) + docxRun(match[2], { bold: true, color: "0E2A52", size: 11.5, spacing: 10 })
            : docxRun(rawTitle, { bold: true, color: "0E2A52", size: 11.5, spacing: 10 });
        return docxParagraph(runs, { before: 220, after: 90, line: 280, shading: "EAF2FF", leftBorder: "3D7DFF", indent: 140, keepNext: true });
    };
    const boxedParagraph = (paragraph: string): string => {
        const cell = docxCell(paragraph, { width: TABLE_W, fill: "F4F7FC", leftBorder: "3D7DFF", valign: "top" });
        return docxTable([TABLE_W], [cell], { border: "D5DEEE", cellMar: 110, sideMar: 180 });
    };
    const appendIdentity = (fields: PvPreviewField[]): void => {
        if (!fields.length)
            return;
        const rows: string[] = [];
        for (let i = 0; i < fields.length;) {
            const field = fields[i];
            const full = PV_PREVIEW_FULL_FIELDS.has(field.label);
            if (!full && i + 1 < fields.length && !PV_PREVIEW_FULL_FIELDS.has(fields[i + 1].label)) {
                rows.push(fieldCell(field, HALF_W, 1) + fieldCell(fields[i + 1], HALF_W, 1));
                i += 2;
            } else {
                rows.push(fieldCell(field, TABLE_W, 2));
                i++;
            }
        }
        body.push(docxTable([HALF_W, HALF_W], rows, { border: "D5DEEE", cellMar: 90 }), spacer(140));
    };
    const appendFacts = (paragraphs: string[]): void => {
        const content = paragraphs.join(" ").trim();
        if (!content)
            return;
        body.push(boxedParagraph(docxParagraph(docxRun(content, { color: "1B2436", size: 9.5 }), { after: 0, line: 300, align: "both" })), spacer(140));
    };
    const appendNote = (value: string): void => {
        body.push(docxParagraph(docxRun(value, { italic: true, color: "52627C", size: 9.5 }), { after: 70, line: 280, align: "both" }));
    };
    const appendOffence = (offence: PvPreviewOffence): void => {
        const cat = DOCX_CATEGORY[offence.category] || DOCX_CATEGORY["DÉLIT"];
        const tag = offence.category + (offence.num ? " n°" + offence.num : "");
        const headParagraphs =
            docxParagraph(docxRun(tag, { bold: true, color: cat.dark, size: 8, spacing: 24 }), { after: 20, line: 230, keepNext: true }) +
            docxParagraph(docxRun(offence.title, { bold: true, color: "0E2A52", size: 10.5 }), { after: 0, line: 270, keepNext: true });
        const rows: string[] = [docxCell(headParagraphs, { width: TABLE_W, span: 2, fill: cat.soft, leftBorder: cat.main, valign: "center" })];
        for (let i = 0; i < offence.fields.length;) {
            const field = offence.fields[i];
            if (PV_PREVIEW_HALF_FIELDS.has(field.label) && i + 1 < offence.fields.length && PV_PREVIEW_HALF_FIELDS.has(offence.fields[i + 1].label)) {
                rows.push(fieldCell(field, HALF_W, 1) + fieldCell(offence.fields[i + 1], HALF_W, 1));
                i += 2;
            } else {
                rows.push(fieldCell(field, TABLE_W, 2));
                i++;
            }
        }
        body.push(docxTable([HALF_W, HALF_W], rows, { border: "D5DEEE", cellMar: 85 }), spacer(160));
    };
    const measureParagraph = (raw: string): string => {
        const content = raw.replace(/^•\s*/, "");
        const match = content.match(/^\[([^\]]+)\]\s*(.*)$/);
        const runs = match
            ? docxRun("•  ", { bold: true, color: "3D7DFF", size: 9.5 }) + docxRun("[" + match[1] + "] ", { bold: true, color: "1F4E9C", size: 9.5 }) + docxRun(match[2], { color: "1B2436", size: 9.5 })
            : docxRun("•  ", { bold: true, color: "3D7DFF", size: 9.5 }) + docxRun(content, { color: "1B2436", size: 9.5 });
        return docxParagraph(runs, { after: 30, line: 270, indent: 180, hanging: 180 });
    };
    const appendMeasures = (measures: string[]): void => {
        if (!measures.length)
            return;
        const paragraphs = measures.map(measureParagraph).join("");
        body.push(boxedParagraph(paragraphs), spacer(140));
    };
    const appendTotals = (totals: PvPreviewField[]): void => {
        if (!totals.length)
            return;
        const count = totals.length;
        const baseW = Math.floor(TABLE_W / count);
        const cols = totals.map((_, index) => index === count - 1 ? TABLE_W - baseW * (count - 1) : baseW);
        const cells = totals.map((total, index) => {
            const label = total.label.toUpperCase();
            const isFine = label.includes("AMENDE");
            const isPrison = label.includes("PRISON");
            const isRights = label.includes("DROITS");
            const accent = isFine ? "0B8A66" : isPrison ? "C4234F" : isRights ? "1F5FCC" : "B07A06";
            const fill = isFine ? "EAF8F3" : isPrison ? "FDEEF2" : isRights ? "EAF2FF" : "FFF6E0";
            const hint = isFine ? "Cumul des amendes" : isPrison ? "1 h = 1 min IRL" : isRights ? "Garanties notifiées" : "Maximum non cumulable";
            const paragraphs =
                docxParagraph(docxRun(label, { bold: true, color: "52627C", size: 6.8, spacing: 14 }), { after: 20, line: 220 }) +
                docxParagraph(docxRun(total.value || "—", { bold: true, color: accent, size: 14 }), { after: 10, line: 280 }) +
                docxParagraph(docxRun(hint, { color: "52627C", size: 7.5 }), { after: 0, line: 220 });
            return docxCell(paragraphs, { width: cols[index], fill, topBorder: accent });
        });
        body.push(docxTable(cols, [cells.join("")], { border: "D5DEEE", cellMar: 110 }), spacer(140));
    };
    const appendSignatureImage = (caption: string): void => {
        if (typeof document === "undefined" || typeof hasSignature !== "function" || !hasSignature())
            return;
        let bytes: Uint8Array<ArrayBuffer> | null = null;
        try {
            const dataUrl = renderSignatureDataUrl();
            bytes = dataUrl ? signatureDataUrlToBytes(dataUrl) : null;
        } catch (error) {
            bytes = null;
        }
        if (!bytes || !bytes.length)
            return;
        signatureJpeg = bytes;
        const labelParagraph = docxParagraph(docxRun("SIGNATURE DE L'AGENT", { bold: true, color: "52627C", size: 7.5, spacing: 20 }), { before: 80, after: 30, line: 220, keepNext: true });
        const captionParagraph = docxParagraph(docxRun(caption || "Signée", { bold: true, color: "0E2A52", size: 9.5 }), { before: 30, after: 0, line: 240 });
        const imageParagraph = "<w:p><w:pPr><w:spacing w:before=\"0\" w:after=\"60\" w:line=\"240\" w:lineRule=\"auto\"/></w:pPr><w:r><w:drawing>" +
            "<wp:inline distT=\"0\" distB=\"0\" distL=\"0\" distR=\"0\">" +
            "<wp:extent cx=\"" + SIG_EMU_W + "\" cy=\"" + SIG_EMU_H + "\"/>" +
            "<wp:effectExtent l=\"0\" t=\"0\" r=\"0\" b=\"0\"/>" +
            "<wp:docPr id=\"1\" name=\"Signature de l'agent\" descr=\"Signature de l'agent\"/>" +
            "<wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" noChangeAspect=\"1\"/></wp:cNvGraphicFramePr>" +
            "<a:graphic xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\">" +
            "<a:graphicData uri=\"http://schemas.openxmlformats.org/drawingml/2006/picture\">" +
            "<pic:pic xmlns:pic=\"http://schemas.openxmlformats.org/drawingml/2006/picture\">" +
            "<pic:nvPicPr><pic:cNvPr id=\"0\" name=\"signature.jpeg\" descr=\"Signature de l'agent\"/><pic:cNvPicPr/></pic:nvPicPr>" +
            "<pic:blipFill><a:blip r:embed=\"rIdSig1\"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>" +
            "<pic:spPr><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"" + SIG_EMU_W + "\" cy=\"" + SIG_EMU_H + "\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></pic:spPr>" +
            "</pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>";
        body.push(labelParagraph, imageParagraph, captionParagraph, spacer(120));
    };

    /* ---- Rendu séquentiel des sections ---- */
    sections.forEach(section => {
        const flat = normalizeText(section.title);
        if (section.title)
            body.push(sectionHeading(section.title));
        if (flat.includes("identification")) {
            appendIdentity(section.fields);
            appendFacts(section.paragraphs);
            section.notes.forEach(appendNote);
            return;
        }
        if (flat.includes("faits")) {
            appendFacts(section.paragraphs);
            section.notes.forEach(appendNote);
            return;
        }
        if (flat.includes("chefs")) {
            section.offences.forEach(appendOffence);
            appendFacts(section.paragraphs);
            section.notes.forEach(appendNote);
            return;
        }
        if (flat.includes("mesures")) {
            appendMeasures(section.measures);
            section.paragraphs.forEach(appendNote);
            section.notes.forEach(appendNote);
            return;
        }
        if (flat.includes("recapitulatif")) {
            appendTotals(section.totals);
            section.paragraphs.forEach(appendNote);
            return;
        }
        if (flat.includes("agent")) {
            appendIdentity(section.fields);
            const signatureField = section.fields.find(field => field.label === "Signature");
            if (signatureField && /^Signée/i.test(signatureField.value))
                appendSignatureImage(signatureField.value);
            section.offences.forEach(appendOffence);
            appendMeasures(section.measures);
            appendTotals(section.totals);
            appendFacts(section.paragraphs);
            section.notes.forEach(appendNote);
            return;
        }
        appendIdentity(section.fields);
        section.offences.forEach(appendOffence);
        appendMeasures(section.measures);
        appendTotals(section.totals);
        appendFacts(section.paragraphs);
        section.notes.forEach(appendNote);
    });

    body.push(docxParagraph(docxRun("FIN DU PROCÈS-VERBAL", { bold: true, color: "52627C", size: 8, spacing: 40 }), {
        before: 120, after: 0, line: 240, align: "center", bottomBorder: "D5DEEE"
    }));

    const sectPr = "<w:sectPr><w:footerReference w:type=\"default\" r:id=\"rId2\"/>" +
        "<w:pgSz w:w=\"11906\" w:h=\"16838\"/><w:pgMar w:top=\"1134\" w:right=\"1134\" w:bottom=\"1134\" w:left=\"1134\" w:header=\"708\" w:footer=\"708\" w:gutter=\"0\"/></w:sectPr>";
    const documentXml = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>" +
        "<w:document xmlns:w=\"http://schemas.openxmlformats.org/wordprocessingml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" xmlns:wp=\"http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing\">" +
        "<w:body>" + body.join("") + sectPr + "</w:body></w:document>";
    const stylesXml = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>" +
        "<w:styles xmlns:w=\"http://schemas.openxmlformats.org/wordprocessingml/2006/main\">" +
        "<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii=\"Calibri\" w:hAnsi=\"Calibri\" w:eastAsia=\"Calibri\" w:cs=\"Calibri\"/>" +
        "<w:sz w:val=\"21\"/><w:szCs w:val=\"21\"/><w:lang w:val=\"fr-FR\" w:eastAsia=\"fr-FR\" w:bidi=\"ar-SA\"/></w:rPr></w:rPrDefault>" +
        "<w:pPrDefault><w:pPr><w:spacing w:after=\"100\" w:line=\"276\" w:lineRule=\"auto\"/></w:pPr></w:pPrDefault></w:docDefaults>" +
        "<w:style w:type=\"paragraph\" w:default=\"1\" w:styleId=\"Normal\"><w:name w:val=\"Normal\"/><w:qFormat/></w:style>" +
        "</w:styles>";
    const footerParagraph = "<w:p><w:pPr><w:pBdr><w:top w:val=\"single\" w:sz=\"6\" w:space=\"6\" w:color=\"B9C9E6\"/></w:pBdr>" +
        "<w:tabs><w:tab w:val=\"center\" w:pos=\"4819\"/><w:tab w:val=\"right\" w:pos=\"9638\"/></w:tabs>" +
        "<w:spacing w:before=\"0\" w:after=\"0\" w:line=\"240\" w:lineRule=\"auto\"/></w:pPr>" +
        docxRun("Imperivm • Bureau pénal — document confidentiel", { color: "52627C", size: 7.5 }) +
        "<w:r><w:tab/></w:r>" +
        docxRun("Réf. " + reference, { bold: true, color: "52627C", size: 7.5 }) +
        "<w:r><w:tab/></w:r>" +
        docxRun("Page ", { bold: true, color: "52627C", size: 7.5 }) +
        "<w:r><w:fldChar w:fldCharType=\"begin\"/></w:r><w:r><w:instrText xml:space=\"preserve\"> PAGE </w:instrText></w:r><w:r><w:fldChar w:fldCharType=\"separate\"/></w:r>" +
        docxRun("1", { bold: true, color: "0E2A52", size: 7.5 }) +
        "<w:r><w:fldChar w:fldCharType=\"end\"/></w:r>" +
        docxRun(" / ", { bold: true, color: "52627C", size: 7.5 }) +
        "<w:r><w:fldChar w:fldCharType=\"begin\"/></w:r><w:r><w:instrText xml:space=\"preserve\"> NUMPAGES </w:instrText></w:r><w:r><w:fldChar w:fldCharType=\"separate\"/></w:r>" +
        docxRun("1", { bold: true, color: "0E2A52", size: 7.5 }) +
        "<w:r><w:fldChar w:fldCharType=\"end\"/></w:r></w:p>";
    const footerXml = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>" +
        "<w:ftr xmlns:w=\"http://schemas.openxmlformats.org/wordprocessingml/2006/main\">" + footerParagraph + "</w:ftr>";
    const jpegContentType = signatureJpeg
        ? "<Default Extension=\"jpeg\" ContentType=\"image/jpeg\"/>"
        : "";
    const contentTypesXml = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>" +
        "<Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\">" +
        "<Default Extension=\"rels\" ContentType=\"application/vnd.openxmlformats-package.relationships+xml\"/>" +
        "<Default Extension=\"xml\" ContentType=\"application/xml\"/>" +
        jpegContentType +
        "<Override PartName=\"/word/document.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml\"/>" +
        "<Override PartName=\"/word/styles.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml\"/>" +
        "<Override PartName=\"/word/footer1.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml\"/>" +
        "<Override PartName=\"/docProps/core.xml\" ContentType=\"application/vnd.openxmlformats-package.core-properties+xml\"/>" +
        "<Override PartName=\"/docProps/app.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.extended-properties+xml\"/></Types>";
    const rootRelsXml = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>" +
        "<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">" +
        "<Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument\" Target=\"word/document.xml\"/>" +
        "<Relationship Id=\"rId2\" Type=\"http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties\" Target=\"docProps/core.xml\"/>" +
        "<Relationship Id=\"rId3\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties\" Target=\"docProps/app.xml\"/>" +
        "</Relationships>";
    const signatureRel = signatureJpeg
        ? "<Relationship Id=\"rIdSig1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/image\" Target=\"media/signature.jpeg\"/>"
        : "";
    const documentRelsXml = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>" +
        "<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">" +
        "<Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles\" Target=\"styles.xml\"/>" +
        "<Relationship Id=\"rId2\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer\" Target=\"footer1.xml\"/>" +
        signatureRel +
        "</Relationships>";
    const iso = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
    const coreXml = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>" +
        "<cp:coreProperties xmlns:cp=\"http://schemas.openxmlformats.org/package/2006/metadata/core-properties\" xmlns:dc=\"http://purl.org/dc/elements/1.1/\" xmlns:dcterms=\"http://purl.org/dc/terms/\" xmlns:dcmitype=\"http://purl.org/dc/dcmitype/\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\">" +
        "<dc:title>Procès-verbal " + escapeXml(reference) + " — Imperivm</dc:title><dc:creator>Imperivm</dc:creator><cp:lastModifiedBy>Imperivm</cp:lastModifiedBy>" +
        "<dcterms:created xsi:type=\"dcterms:W3CDTF\">" + iso + "</dcterms:created><dcterms:modified xsi:type=\"dcterms:W3CDTF\">" + iso + "</dcterms:modified></cp:coreProperties>";
    const appXml = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>" +
        "<Properties xmlns=\"http://schemas.openxmlformats.org/officeDocument/2006/extended-properties\" xmlns:vt=\"http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes\">" +
        "<Application>Imperivm</Application><DocSecurity>0</DocSecurity><ScaleCrop>false</ScaleCrop><Company>Imperivm</Company><AppVersion>1.0</AppVersion></Properties>";
    const zipFiles: Array<{ name: string; data: Uint8Array }> = [
        { name: "[Content_Types].xml", data: encoder.encode(contentTypesXml) },
        { name: "_rels/.rels", data: encoder.encode(rootRelsXml) },
        { name: "docProps/core.xml", data: encoder.encode(coreXml) },
        { name: "docProps/app.xml", data: encoder.encode(appXml) },
        { name: "word/document.xml", data: encoder.encode(documentXml) },
        { name: "word/styles.xml", data: encoder.encode(stylesXml) },
        { name: "word/_rels/document.xml.rels", data: encoder.encode(documentRelsXml) },
        { name: "word/footer1.xml", data: encoder.encode(footerXml) }
    ];
    if (signatureJpeg)
        zipFiles.push({ name: "word/media/signature.jpeg", data: signatureJpeg });
    return createStoredZip(zipFiles);
}

function buildPvExport(text: string, format: PvExportFormat): { blob: Blob; filename: string } {
    const filename = buildPvFilename(format);
    if (format === "pdf") {
        return { blob: new Blob([buildPvPdf(text)], { type: "application/pdf" }), filename };
    }
    if (format === "docx") {
        return {
            blob: new Blob([buildPvDocx(text)], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" }),
            filename
        };
    }
    const txt = "\ufeff" + text.replace(/\r?\n/g, "\r\n");
    return { blob: new Blob([txt], { type: "text/plain;charset=utf-8" }), filename };
}
function exportPvText(text: string, format: PvExportFormat, archive: boolean, button?: HTMLButtonElement | null): void {
    if (button) {
        if (button.classList.contains("is-busy"))
            return;
        button.classList.add("is-busy");
        button.disabled = true;
    }
    try {
        const { blob, filename } = buildPvExport(text, format);
        downloadBlob(blob, filename);
        const archived = archive ? archivePNReport(text) : false;
        const label = format === "pdf" ? "PDF" : format === "docx" ? "Word (.docx)" : "TXT";
        addAuditEvent("pv_exporte", "Procès-verbal exporté en " + label);
        showToast("Procès-verbal exporté en " + label + (archived ? " et archivé." : "."), false);
    } catch (error) {
        showToast("Export " + format.toUpperCase() + " impossible sur ce navigateur.", true);
    } finally {
        if (button) {
            button.classList.remove("is-busy");
            button.disabled = false;
        }
    }
}
function getDossierExportText(): string | null {
    const { text, selectedItems } = buildPv();
    const hasIdentity = $<HTMLInputElement>("suspectName").value.trim() || factsDescriptionInput.value.trim();
    if (selectedItems.length === 0 && !hasIdentity) {
        showToast("Renseignez le dossier ou cochez une infraction avant d'exporter.", true);
        return null;
    }
    return text;
}
const exportPdfBtn = $<HTMLButtonElement>("exportPdfBtn");
const exportDocxBtn = $<HTMLButtonElement>("exportDocxBtn");
const exportTxtBtn = $<HTMLButtonElement>("exportTxtBtn");
exportPdfBtn.addEventListener("click", () => {
    const text = getDossierExportText();
    if (text)
        exportPvText(text, "pdf", true, exportPdfBtn);
});
exportDocxBtn.addEventListener("click", () => {
    const text = getDossierExportText();
    if (text)
        exportPvText(text, "docx", true, exportDocxBtn);
});
exportTxtBtn.addEventListener("click", () => {
    const text = getDossierExportText();
    if (text)
        exportPvText(text, "txt", true, exportTxtBtn);
});

function renderSelectedList(selectedItems: Infraction[]): void {
    selectedChefsList.classList.add("is-settled");
    selectedChefsList.replaceChildren();
    if (selectedItems.length === 0) {
        const empty = el("div", "empty-chefs", "Aucune infraction sélectionnée. Cliquez sur une ligne à gauche pour l'ajouter.");
        selectedChefsList.appendChild(empty);
        return;
    }
    selectedItems.forEach(item => {
        const row = el("div", "selected-chef-item");
        const info = el("div", "selected-chef-info");
        info.appendChild(el("div", "selected-chef-title", item.num + " – " + item.title));
        const catShort = item.category === "contravention" ? "Contrav." : item.category === "delit" ? "Délit" : "Crime";
        let details: string;
        if (item.unspecified) {
            details = "Peine non précisée";
        }
        else {
            details = formatCurrency(item.fine);
            if (item.prison > 0)
                details += " • " + item.prison + "j prison";
            if (item.gav > 0)
                details += " • GAV " + item.gav + "h";
        }
        info.appendChild(el("div", "selected-chef-meta", catShort + " (Art. " + item.article + ") • " + details));
        const remove = el("button", "btn-remove-chef", "✕");
        remove.type = "button";
        remove.dataset.removeId = item.id;
        remove.title = "Retirer ce chef";
        remove.setAttribute("aria-label", "Retirer " + item.title + " du dossier");
        row.appendChild(info);
        row.appendChild(remove);
        selectedChefsList.appendChild(row);
    });
}
function setNodeText(node: HTMLElement, value: string): void {
    if (node.textContent !== value)
        node.textContent = value;
}
function updateFactsCount(): void {
    const factsLength = factsDescriptionInput.value.length;
    setNodeText(factsCharCount, factsLength + " caractère" + (factsLength > 1 ? "s" : ""));
    setNodeText(factsBadge, factsLength + " car.");
}
function getSelectedItems(): Infraction[] {
    return DATA.filter(item => state.selected.has(item.id));
}
function collectMeasures(selectedItems: Infraction[]): string[] {
    const measures: string[] = [];
    for (const item of selectedItems) {
        if (item.measure) {
            const line = "• [" + item.num + "] " + item.title + " : " + item.measure;
            if (!measures.includes(line))
                measures.push(line);
        }
        if (item.seizure) {
            const line = "• [" + item.num + "] " + item.title + " — Saisie : " + item.seizure;
            if (!measures.includes(line))
                measures.push(line);
        }
    }
    return measures;
}
function renderPvFromState(force = false): void {
    const text = buildPv().text;
    if (!force && text === lastPvSignature)
        return;
    lastPvSignature = text;
    renderPvPreview(text);
}
function cancelPendingPreview(): void {
    if (previewTimer !== null) {
        clearTimeout(previewTimer);
        previewTimer = null;
    }
}
/* Aperçu du PV différé pendant la saisie : le texte et l'identité restent fluides. */
function schedulePvPreview(): void {
    cancelPendingPreview();
    previewTimer = window.setTimeout(() => {
        previewTimer = null;
        renderPvFromState();
    }, 110);
}
/* Synchronise le libellé du bouton mobile et la barre de progression du dossier. */
let lastSelectedCount = 0;
function syncOpenDossierLabel(count: number): void {
    const btn = document.getElementById("openDossierBtn");
    const panel = document.getElementById("dossierPanel");
    if (btn) {
        const open = !!panel && panel.classList.contains("open");
        const next = open ? "Fermer" : (count > 0 ? "Ouvrir · " + count : "Ouvrir");
        if (btn.textContent !== next)
            btn.textContent = next;
    }
    const fill = document.getElementById("mobileProgressFill");
    if (fill) {
        const pct = Math.max(0, Math.min(100, (count / Math.max(1, DATA.length)) * 100));
        fill.style.width = pct.toFixed(1) + "%";
    }
}
/* Valeurs par défaut des listes déroulantes (après reset, import ou stockage ancien). */
function applyIdentitySelectDefaults(): void {
    const nodes = getIdentityNodes();
    IDENTITY_FIELDS.forEach((id, index) => {
        const node = nodes[index];
        if (!(node instanceof HTMLSelectElement))
            return;
        const fallback = IDENTITY_DEFAULTS[id] ?? "";
        const valid = Array.from(node.options).some(option => option.value === node.value);
        if (!valid)
            node.value = fallback;
    });
}
/* Fin GAV maximale calculée : début GAV + plus haute durée de GAV parmi les chefs cochés. */
function updateChronoAuto(selectedItems: Infraction[] = getSelectedItems()): void {
    const info = getFinGavInfo(selectedItems);
    setNodeText(finGavAuto, info.text);
    finGavAuto.classList.toggle("is-empty", info.text.startsWith("Renseignez"));
    finGavAuto.classList.toggle("is-off", info.hours <= 0);
    refreshGavCountdown();
}
/* Pastilles de synthèse des sections (numéro, identité, chrono, droits, faits, chefs). */
function refreshSectionBadges(): void {
    const pvNumber = pvNumberInput.value.trim();
    setNodeText(pvNumberBadge, pvNumber || "PV-…");
    const suspect = $<HTMLInputElement>("suspectName").value.trim();
    setNodeText(identityBadge, suspect || "—");
    const interpellation = $<HTMLInputElement>("interpellationAt").value;
    setNodeText(chronoBadge, interpellation ? (formatShortDateTimeFr(interpellation) || "—") : "—");
    const rightsCount = getRightsCheckedCount();
    setNodeText(rightsSectionBadge, rightsCount + " / " + RIGHTS_ART_63_1.length);
    rightsSectionBadge.classList.toggle("is-complete", rightsCount === RIGHTS_ART_63_1.length);
    const factsLength = factsDescriptionInput.value.length;
    setNodeText(factsBadge, factsLength + " car.");
}
/* Mise à jour complète du dossier (sélection, totaux, mesures, chefs, aperçu). */
function updatePanel(): void {
    cancelPendingPreview();
    const selectedItems = getSelectedItems();
    let totalFine = 0, totalPrison = 0, maxGav = 0;
    for (const item of selectedItems) {
        totalFine += item.fine || 0;
        totalPrison += item.prison || 0;
        if ((item.gav || 0) > maxGav)
            maxGav = item.gav;
    }
    const count = selectedItems.length;
    lastSelectedCount = count;
    syncOpenDossierLabel(count);
    setNodeText(countSelectedEl, String(count));
    setNodeText(chefCounterBadge, count + " chef" + (count > 1 ? "s" : ""));
    const uncheckDisplay = count > 0 ? "inline-block" : "none";
    if (uncheckAllBtn.style.display !== uncheckDisplay)
        uncheckAllBtn.style.display = uncheckDisplay;
    const fineShort = formatCurrency(totalFine);
    const prisonLong = totalPrison + " " + plural(totalPrison, "jour", "jours");
    const gavShort = maxGav + " h";
    setNodeText(totalFineDisplay, fineShort);
    setNodeText(totalPrisonDisplay, prisonLong);
    setNodeText(totalPrisonHint, irlMinutesFromDays(totalPrison) + " min IRL");
    setNodeText(selectedChefsBadge, String(count));
    setNodeText(maxGavDisplay, gavShort);
    setNodeText(mobileFine, fineShort);
    setNodeText(mobilePrison, totalPrison + " j");
    setNodeText(mobileGav, gavShort);
    const rightsCount = getRightsCheckedCount();
    const rightsLabel = rightsCount + " / " + RIGHTS_ART_63_1.length;
    const rightsComplete = rightsCount === RIGHTS_ART_63_1.length;
    setNodeText(rightsScoreDisplay, rightsLabel);
    setNodeText(rightsChecklistScore, rightsLabel);
    rightsTotalCard.classList.toggle("is-complete", rightsComplete);
    rightsTotalCard.classList.toggle("has-progress", rightsCount > 0 && !rightsComplete);
    rightsChecklistEl.classList.toggle("is-complete", rightsComplete);
    rightsChecklistScore.classList.toggle("is-complete", rightsComplete);
    const totalsSignature = [totalFine, totalPrison, maxGav, rightsCount].join("|");
    if (totalsSignature !== lastTotalsSignature) {
        /* Un seul reflow pour les quatre compteurs et les cartes, uniquement quand un total change. */
        const values: HTMLElement[] = [totalFineDisplay, totalPrisonDisplay, maxGavDisplay, rightsScoreDisplay];
        const cards = document.querySelectorAll<HTMLElement>(".total-card");
        values.forEach(node => node.classList.remove("bump"));
        cards.forEach(card => card.classList.remove("total-refresh"));
        void totalFineDisplay.offsetWidth;
        values.forEach(node => node.classList.add("bump"));
        cards.forEach(card => card.classList.add("total-refresh"));
        lastTotalsSignature = totalsSignature;
    }
    updateFactsCount();
    updateChronoAuto(selectedItems);
    refreshSectionBadges();
    const measures = collectMeasures(selectedItems);
    if (measures.length) {
        measuresBox.classList.add("visible");
        measuresList.replaceChildren(...measures.map(m => el("li", null, m.replace(/^•\s*/, ""))));
    }
    else {
        measuresBox.classList.remove("visible");
        if (measuresList.childElementCount)
            measuresList.replaceChildren();
    }
    const selectionSignature = selectedItems.map(item => item.id).join("|");
    if (selectionSignature !== lastSelectionSignature) {
        renderSelectedList(selectedItems);
        lastSelectionSignature = selectionSignature;
    }
    renderPvFromState();
}
/* =========================================================================
   EVENEMENTS
   ========================================================================= */
/* Synchronise les lignes affichées sans reconstruire tout le catalogue. */
function syncCatalogSelection(): void {
    catalogContainer.querySelectorAll<HTMLElement>(".infraction-row").forEach(row => {
        const selected = !!row.dataset.id && state.selected.has(row.dataset.id);
        row.classList.toggle("selected", selected);
        const checkbox = row.querySelector<HTMLInputElement>(".infraction-checkbox");
        if (checkbox && checkbox.checked !== selected)
            checkbox.checked = selected;
    });
}
catalogContainer.addEventListener("click", event => {
    const favBtn = event.target instanceof Element ? event.target.closest<HTMLButtonElement>(".fav-btn") : null;
    if (!favBtn)
        return;
    event.preventDefault();
    event.stopPropagation();
    const id = favBtn.dataset.favoriteId;
    if (id)
        toggleFavoriteInfraction(id);
});
catalogContainer.addEventListener("change", event => {
    const checkbox = event.target instanceof HTMLInputElement && event.target.classList.contains("infraction-checkbox")
        ? event.target : null;
    if (!checkbox)
        return;
    const id = checkbox.dataset.id;
    if (!id)
        return;
    if (checkbox.checked)
        state.selected.add(id);
    else
        state.selected.delete(id);
    const row = checkbox.closest<HTMLElement>(".infraction-row");
    if (row)
        row.classList.toggle("selected", checkbox.checked);
    if (state.filter === "selected")
        renderCatalog();
    updatePanel();
    saveState();
});
selectedChefsList.addEventListener("click", event => {
    const btn = event.target instanceof Element
        ? event.target.closest<HTMLButtonElement>("[data-remove-id]") : null;
    const removeId = btn?.dataset.removeId;
    if (!removeId)
        return;
    state.selected.delete(removeId);
    if (state.filter === "selected")
        renderCatalog();
    else
        syncCatalogSelection();
    updatePanel();
    saveState();
});
uncheckAllBtn.addEventListener("click", () => {
    state.selected.clear();
    if (state.filter === "selected")
        renderCatalog();
    else
        syncCatalogSelection();
    updatePanel();
    saveState();
    showToast("Toutes les infractions ont été décochées.", false);
});
resetDossierBtn.addEventListener("click", () => {
    const hasContent = state.selected.size > 0
        || IDENTITY_FIELDS.some(id => $<TextField>(id).value.trim())
        || hasSignature()
        || rightsCheckboxes.some(box => box.checked);
    if (!hasContent) {
        showToast("Le dossier est déjà vide.", false);
        return;
    }
    if (!confirm("Réinitialiser l'identité, les faits, les droits et toutes les infractions du dossier ?"))
        return;
    state.selected.clear();
    IDENTITY_FIELDS.forEach(id => { $<TextField>(id).value = ""; });
    applyIdentitySelectDefaults();
    rightsCheckboxes.forEach(box => { box.checked = false; });
    signatureStrokes = [];
    signatureAt = "";
    activeSignatureStroke = null;
    activeSignaturePointer = null;
    hidePvCompare();
    pvNumberInput.value = generatePvNumber();
    redrawSignaturePad();
    updateSignatureMeta();
    if (state.filter === "selected")
        renderCatalog();
    else
        syncCatalogSelection();
    updatePanel();
    saveState();
    addAuditEvent("dossier_reinitialise", "Nouveau dossier initialisé");
    showToast("Nouveau dossier initialisé.", false);
});
/* Recherche différée (70 ms) : on évite de reconstruire 239 lignes à chaque frappe. */
let searchTimer: number | null = null;
function runCatalogRender(): void {
    if (searchTimer !== null) {
        clearTimeout(searchTimer);
        searchTimer = null;
    }
    renderCatalog();
}
searchInput.addEventListener("input", () => {
    state.search = searchInput.value;
    clearSearchBtn.classList.toggle("visible", state.search.length > 0);
    if (searchTimer !== null)
        clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => {
        searchTimer = null;
        renderCatalog();
    }, 70);
});
clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    searchInput.value = "";
    clearSearchBtn.classList.remove("visible");
    runCatalogRender();
    searchInput.focus();
});
filterBar.addEventListener("click", event => {
    const btn = event.target instanceof Element ? event.target.closest<HTMLButtonElement>(".tab-btn") : null;
    if (!btn)
        return;
    const filter = btn.dataset.filter;
    if (!isFilter(filter))
        return;
    filterBar.querySelectorAll<HTMLButtonElement>(".tab-btn").forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    state.filter = filter;
    runCatalogRender();
});
$<HTMLInputElement>("suspectDob").addEventListener("change", event => {
    const target = event.target as HTMLInputElement;
    const age = calculateAgeFromDob(target.value);
    if (age !== "") {
        const ageInput = $<HTMLInputElement>("suspectAge");
        if (ageInput.value !== age)
            ageInput.value = age;
    }
    cancelPendingPreview();
    renderPvFromState();
    saveState();
});
/* Saisie (identité, faits, agent) : seuls le compteur de caractères et un aperçu
   différé sont mis à jour ; les totaux et la liste des chefs ne bougent pas. */
factsDescriptionInput.addEventListener("input", () => {
    updateFactsCount();
    schedulePvPreview();
    saveState();
});
IDENTITY_FIELDS.forEach(id => {
    const node = $<TextField>(id);
    if (id === "factsDescription")
        return;
    node.addEventListener("input", () => {
        refreshSectionBadges();
        updateChronoAuto();
        schedulePvPreview();
        saveState();
    });
});
addEventListener("pagehide", flushSaveState);
document.addEventListener("visibilitychange", () => {
    if (document.hidden)
        flushSaveState();
});
function showPvCopied(): void {
    addAuditEvent("pv_copie", "Procès-verbal copié dans le presse-papiers");
    copyPvBtn.classList.add("copied");
    copyPvLabel.textContent = "Copié ✓";
    setTimeout(() => {
        copyPvBtn.classList.remove("copied");
        copyPvLabel.textContent = "Copier le Procès-Verbal complet";
    }, 2200);
}
copyPvBtn.addEventListener("click", async () => {
    const { text, selectedItems } = buildPv();
    const hasIdentity = $<HTMLInputElement>("suspectName").value.trim() || factsDescriptionInput.value.trim();
    if (selectedItems.length === 0 && !hasIdentity) {
        showToast("Renseignez le dossier ou cochez une infraction avant de copier.", true);
        return;
    }
    try {
        await navigator.clipboard.writeText(text);
        const archived = archivePNReport(text);
        showToast(archived ? "Procès-Verbal complet copié et archivé !" : "Procès-Verbal complet copié !", false);
        showPvCopied();
    }
    catch (err) {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        try {
            const copied = document.execCommand("copy");
            if (!copied) throw new Error("Copie refusée");
            const archived = archivePNReport(text);
            showToast(archived ? "Procès-Verbal complet copié et archivé !" : "Procès-Verbal complet copié !", false);
            showPvCopied();
        }
        catch (err2) {
            showToast("Impossible de copier automatiquement. Utilisez l'aperçu ci-dessous.", true);
        }
        document.body.removeChild(textarea);
    }
});
// Raccourcis clavier : / ou Ctrl/Cmd+K ouvre la recherche ; Échap ferme le tiroir.
document.addEventListener("keydown", event => {
    const target = event.target instanceof HTMLElement ? event.target : null;
    const tag = (target?.tagName || "").toLowerCase();
    const editing = !!target?.isContentEditable || ["input", "textarea", "select"].includes(tag);
    if (activeHomeView === "pv" && ((event.key === "/" && !event.ctrlKey && !event.metaKey) || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k")) && !editing) {
        event.preventDefault();
        searchInput.focus();
    }
    if (event.key === "Escape" && dossierPanel.classList.contains("open")) {
        event.preventDefault();
        setDossierOpen(false);
        openDossierBtn?.focus();
    }
});
// Modes d'affichage du PV et tiroir dossier mobile
document.querySelectorAll<HTMLButtonElement>(".pv-view-btn").forEach(button => {
    button.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();
        document.querySelectorAll<HTMLButtonElement>(".pv-view-btn").forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        const mode = button.dataset.pvMode;
        if (mode === "document" || mode === "raw") {
            pvViewMode = mode;
            cancelPendingPreview();
            renderPvFromState(true);
        }
    });
});
const openDossierBtn = $<HTMLButtonElement>("openDossierBtn");
const dossierPanel = $<HTMLElement>("dossierPanel");
const dossierBackdrop = $<HTMLButtonElement>("dossierBackdrop");
const dossierGrab = $<HTMLButtonElement>("dossierGrab");
function setDossierOpen(open: boolean): void {
    const compact = window.matchMedia("(max-width: 1100px)").matches;
    if (!compact) {
        dossierPanel.classList.remove("open");
        dossierPanel.removeAttribute("aria-hidden");
        dossierPanel.inert = false;
        dossierBackdrop.classList.remove("visible");
        document.body.classList.remove("drawer-open");
        openDossierBtn.setAttribute("aria-expanded", "false");
        openDossierBtn.textContent = lastSelectedCount > 0 ? "Ouvrir · " + lastSelectedCount : "Ouvrir";
        return;
    }
    dossierPanel.classList.toggle("open", open);
    dossierPanel.setAttribute("aria-hidden", String(!open));
    dossierPanel.inert = !open;
    dossierBackdrop.classList.toggle("visible", open);
    document.body.classList.toggle("drawer-open", open);
    openDossierBtn.setAttribute("aria-expanded", String(open));
    openDossierBtn.textContent = open ? "Fermer" : (lastSelectedCount > 0 ? "Ouvrir · " + lastSelectedCount : "Ouvrir");
}
function syncDossierMode(): void {
    const compact = window.matchMedia("(max-width: 1100px)").matches;
    if (compact) {
        const open = dossierPanel.classList.contains("open");
        dossierPanel.setAttribute("aria-hidden", String(!open));
        dossierPanel.inert = !open;
        document.body.classList.toggle("drawer-open", open);
    } else {
        setDossierOpen(false);
    }
}
openDossierBtn.addEventListener("click", () => setDossierOpen(!dossierPanel.classList.contains("open")));
dossierBackdrop.addEventListener("click", () => setDossierOpen(false));
dossierGrab?.addEventListener("click", () => setDossierOpen(false));
window.addEventListener("resize", syncDossierMode);
window.addEventListener("orientationchange", () => window.setTimeout(syncDossierMode, 120));
syncDossierMode();
/* Placeholder de recherche adapté aux petits écrans. */
const searchCompact = window.matchMedia("(max-width: 700px)");
function syncSearchPlaceholder(): void {
    const next = searchCompact.matches
        ? "Rechercher une infraction…"
        : "Rechercher une infraction, un numéro ou un article…";
    if (searchInput.placeholder !== next)
        searchInput.placeholder = next;
}
if (typeof searchCompact.addEventListener === "function")
    searchCompact.addEventListener("change", syncSearchPlaceholder);
syncSearchPlaceholder();
/* AUTHENTIFICATION RP — code personnel associé à un grade. */
const pnAuthGate = $<HTMLElement>("pnAuthGate");
const pnAuthForm = $<HTMLFormElement>("pnAuthForm");
const pnAccessCode = $<HTMLInputElement>("pnAccessCode");
const pnAuthError = $<HTMLElement>("pnAuthError");
const pnAuthCard = requireElement<HTMLElement>(pnAuthGate, ".pn-auth-card");
const pnSessionLine = $<HTMLElement>("pnSessionLine");
const pnSessionName = $<HTMLElement>("pnSessionName");
const pnSessionRank = $<HTMLElement>("pnSessionRank");
const pnSessionSep = $<HTMLElement>("pnSessionSep");
const pnSessionCorps = $<HTMLElement>("pnSessionCorps");
const pnSessionRoles = $<HTMLElement>("pnSessionRoles");
const pnLogoutBtn = $<HTMLButtonElement>("pnLogoutBtn");
const pnOpenCodeManagerBtn = $<HTMLButtonElement>("pnOpenCodeManagerBtn");
const pnWelcome = $<HTMLElement>("pnWelcome");
const pnWelcomeTitle = $<HTMLElement>("pnWelcomeTitle");
const pnWelcomeSub = $<HTMLElement>("pnWelcomeSub");
const pnWelcomeRoles = $<HTMLElement>("pnWelcomeRoles");
const pnAuthRankGroups = $<HTMLElement>("pnAuthRankGroups");
const pnCodeManager = $<HTMLElement>("pnCodeManager");
const pnCodeManagerBackdrop = $<HTMLElement>("pnCodeManagerBackdrop");
const pnCloseCodeManagerBtn = $<HTMLButtonElement>("pnCloseCodeManagerBtn");
const pnCodeHolderName = $<HTMLInputElement>("pnCodeHolderName");
const pnCodeRankSelect = $<HTMLSelectElement>("pnCodeRankSelect");
const pnGenerateCodeBtn = $<HTMLButtonElement>("pnGenerateCodeBtn");
const pnGeneratedCodeBox = $<HTMLElement>("pnGeneratedCodeBox");
const pnGeneratedCodeValue = $<HTMLElement>("pnGeneratedCodeValue");
const pnGeneratedCodeGrade = $<HTMLElement>("pnGeneratedCodeGrade");
const pnCopyGeneratedCodeBtn = $<HTMLButtonElement>("pnCopyGeneratedCodeBtn");
const pnGeneratedCodeList = $<HTMLElement>("pnGeneratedCodeList");
const pnGeneratedCodeCount = $<HTMLElement>("pnGeneratedCodeCount");
const pnAdminReportList = $<HTMLElement>("pnAdminReportList");
const pnReportCount = $<HTMLElement>("pnReportCount");
const pnGradeList = $<HTMLElement>("pnGradeList");
const pnGradeCount = $<HTMLElement>("pnGradeCount");
const pnNewGradeName = $<HTMLInputElement>("pnNewGradeName");
const pnNewGradeCorps = $<HTMLInputElement>("pnNewGradeCorps");
const pnCorpsSuggestions = $<HTMLDataListElement>("pnCorpsSuggestions");
const pnAddGradeBtn = $<HTMLButtonElement>("pnAddGradeBtn");
const pnResetGradesBtn = $<HTMLButtonElement>("pnResetGradesBtn");

function setPNApplicationLocked(locked: boolean): void {
  const protectedNodes = [
    document.querySelector<HTMLElement>(".app-header"),
    document.querySelector<HTMLElement>(".main-container"),
    dossierBackdrop,
    document.querySelector<HTMLElement>(".mobile-dossier-bar"),
    toastBox
  ].filter((node): node is HTMLElement => node !== null);
  protectedNodes.forEach(node => {
    node.inert = locked;
    if (locked) node.setAttribute("aria-hidden", "true");
    else node.removeAttribute("aria-hidden");
  });
  document.body.classList.toggle("pn-auth-locked", locked);
}
function getPNProfileFromCode(rawCode: string): PNProfile | null {
  const code = String(rawCode || "").trim().toUpperCase().replace(/\s+/g, "");
  if (code === PN_ADMIN_CODE) {
    return {
      code: PN_ADMIN_CODE,
      grade: "Administrateur IMPERIVM",
      corps: PN_CORPS_ADMIN,
      isAdmin: true,
      roles: PN_ROLES.map(role => role.id),
      manager: true
    };
  }
  const staticGrade = PN_GRADES.find(def => def.builtin && def.code && def.code.toUpperCase() === code);
  if (staticGrade && staticGrade.code)
    return buildPNProfileFromGrade(staticGrade.code, staticGrade);
  const dynamicEntry = PN_DYNAMIC_CODES.find(entry => entry.code.toUpperCase() === code);
  if (!dynamicEntry)
    return null;
  const def = getPNGradeForProfile({ ...dynamicEntry, isAdmin: false });
  return {
    ...dynamicEntry,
    grade: def ? def.grade : dynamicEntry.grade,
    corps: def ? def.corps : dynamicEntry.corps,
    gradeId: def ? def.id : dynamicEntry.gradeId,
    roles: def ? [...def.roles] : sanitizePNRoles(dynamicEntry.roles),
    manager: def ? def.manager : false
  };
}
function canManagePNCodes(profile: PNProfile | null = currentPNProfile): boolean {
  if (!profile) return false;
  if (profile.isAdmin === true) return true;
  const def = getPNGradeForProfile(profile);
  if (def) return def.manager || getGradeFeatures(def).includes("codes");
  return profile.manager === true;
}
function savePNDynamicCodes(): boolean {
  try {
    localStorage.setItem(PN_DYNAMIC_CODES_KEY, JSON.stringify(PN_DYNAMIC_CODES));
    scheduleCloudPush("generated_codes");
    return true;
  } catch (error) {
    showToast("Stockage indisponible : impossible d'enregistrer ce code sur cet appareil.", true);
    return false;
  }
}
function generateUniquePNCode(): string {
  const used = new Set<string>([
    PN_ADMIN_CODE,
    ...PN_GRADES.filter(def => def.builtin && def.code).map(def => def.code!.toUpperCase()),
    ...PN_DYNAMIC_CODES.map(item => item.code.toUpperCase())
  ]);
  let candidate = "";
  for (let attempt = 0; attempt < 100; attempt++) {
    const values = new Uint32Array(1);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(values);
    } else {
      values[0] = Math.floor(Math.random() * 0xFFFFFFFF);
    }
    candidate = "PN-" + String(values[0] % 1000000).padStart(6, "0");
    if (!used.has(candidate))
      return candidate;
  }
  throw new Error("Impossible de produire un code unique. Réessaie.");
}
function copyPNCode(code: string): void {
  const fallbackCopy = (): boolean => {
    const temp = document.createElement("textarea");
    temp.value = code;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    const copied = document.execCommand("copy");
    temp.remove();
    return copied;
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code)
      .then(() => showToast("Code " + code + " copié.", false))
      .catch(() => {
        const copied = fallbackCopy();
        showToast(copied ? "Code " + code + " copié." : "Copie impossible.", !copied);
      });
  } else {
    const copied = fallbackCopy();
    showToast(copied ? "Code " + code + " copié." : "Copie impossible.", !copied);
  }
}

function setPNAuthError(message: string): void {
  pnAuthError.textContent = message || "";
  pnAccessCode.setAttribute("aria-invalid", message ? "true" : "false");
  pnAuthCard.classList.remove("auth-shake");
  if (message) { void pnAuthCard.offsetWidth; pnAuthCard.classList.add("auth-shake"); }
}
let pnWelcomeTimer: number | null = null;
let pnWelcomeHideTimer: number | null = null;
function clearPNWelcomeTimers(): void {
  if (pnWelcomeTimer !== null) { window.clearTimeout(pnWelcomeTimer); pnWelcomeTimer = null; }
  if (pnWelcomeHideTimer !== null) { window.clearTimeout(pnWelcomeHideTimer); pnWelcomeHideTimer = null; }
}
function hidePNWelcome(immediate = false): void {
  clearPNWelcomeTimers();
  if (pnWelcome.hidden) {
    pnWelcome.classList.remove("is-leaving");
    return;
  }
  if (immediate) {
    pnWelcome.hidden = true;
    pnWelcome.classList.remove("is-leaving");
    return;
  }
  pnWelcome.classList.add("is-leaving");
  pnWelcomeHideTimer = window.setTimeout(() => {
    pnWelcome.hidden = true;
    pnWelcome.classList.remove("is-leaving");
    pnWelcomeHideTimer = null;
  }, 320);
}
function renderPNRoleChips(container: HTMLElement, labels: readonly string[]): void {
  container.replaceChildren();
  labels.forEach(label => container.appendChild(el("span", "pn-role-chip", label)));
  container.hidden = labels.length === 0;
}
function showPNWelcome(profile: PNProfile): void {
  clearPNWelcomeTimers();
  const holder = getPNHolderName(profile);
  pnWelcomeTitle.textContent = holder ? "Bienvenue, " + holder : "Bienvenue";
  pnWelcomeSub.textContent = profile.grade + " · " + profile.corps;
  renderPNRoleChips(pnWelcomeRoles, getPNProfileRoleLabels(profile));
  pnWelcome.hidden = false;
  pnWelcome.classList.remove("is-leaving");
  const card = pnWelcome.querySelector<HTMLElement>(".pn-welcome-card");
  if (card) {
    card.style.animation = "none";
    void card.offsetWidth;
    card.style.animation = "";
  }
  pnWelcomeTimer = window.setTimeout(() => hidePNWelcome(), 3600);
}
function applyPNProfile(profile: PNProfile | null, persist = true, greet = false): void {
  currentPNProfile = profile;
  if (profile) {
    const holder = getPNHolderName(profile);
    if (persist) {
      try { sessionStorage.setItem("imperivm-pn-session", profile.code); }
      catch (err) { /* Session active jusqu'au rechargement si le stockage est bloqué. */ }
      try { localStorage.setItem(PN_REMEMBER_KEY, profile.code); }
      catch (err) { /* Reconnaissance automatique indisponible si le stockage est bloqué. */ }
    }
    pnSessionName.textContent = holder || profile.grade;
    pnSessionRank.textContent = profile.grade;
    pnSessionRank.hidden = !holder;
    pnSessionSep.hidden = !holder;
    pnSessionCorps.textContent = profile.corps;
    renderPNRoleChips(pnSessionRoles, getPNProfileRoleLabels(profile));
    pnOpenCodeManagerBtn.hidden = !canManagePNCodes(profile);
    pnSessionLine.hidden = false;
    pnAuthGate.classList.add("is-hidden");
    pnAuthGate.setAttribute("aria-hidden", "true");
    setPNApplicationLocked(false);
    setPNAuthError("");
    pnAccessCode.value = "";
    refreshPNRoleViews();
    if (greet) showPNWelcome(profile);
    else hidePNWelcome(true);
  } else {
    hidePNWelcome(true);
    noteEditingId = null;
    noteDraftTitle = "";
    noteDraftBody = "";
    try { sessionStorage.removeItem("imperivm-pn-session"); } catch (err) {}
    if (persist) {
      try { localStorage.removeItem(PN_REMEMBER_KEY); } catch (err) {}
    }
    pnSessionLine.hidden = true;
    pnSessionRoles.replaceChildren();
    pnSessionRoles.hidden = true;
    pnOpenCodeManagerBtn.hidden = true;
    pnCodeManager.hidden = true;
    document.body.style.overflow = "";
    pnAuthGate.classList.remove("is-hidden");
    pnAuthGate.setAttribute("aria-hidden", "false");
    setPNApplicationLocked(true);
    setPNAuthError("");
    pnAccessCode.value = "";
    requestAnimationFrame(() => pnAccessCode.focus());
    refreshPNRoleViews();
  }
}
function populatePNGradeSelect(): void {
  const previous = pnCodeRankSelect.value;
  pnCodeRankSelect.replaceChildren();
  PN_GRADES.forEach(def => {
    const option = document.createElement("option");
    option.value = def.id;
    option.textContent = def.grade;
    pnCodeRankSelect.appendChild(option);
  });
  if (PN_GRADES.some(def => def.id === previous))
    pnCodeRankSelect.value = previous;
}
function renderPNCorpsSuggestions(): void {
  if (!pnCorpsSuggestions) return;
  const corpsList: string[] = [PN_CORPS_MAITRISE, PN_CORPS_COMMANDEMENT, PN_CORPS_DIRECTION, "Unité spécialisée", "Unité d’intervention", "Brigade spécialisée"];
  PN_GRADES.forEach(def => {
    if (!corpsList.includes(def.corps)) corpsList.push(def.corps);
  });
  pnCorpsSuggestions.replaceChildren();
  corpsList.forEach(corps => {
    const option = document.createElement("option");
    option.value = corps;
    pnCorpsSuggestions.appendChild(option);
  });
}
function renderPNAuthRanks(): void {
  if (!pnAuthRankGroups) return;
  const groups: readonly { title: string; tone: string; corps: readonly string[] }[] = [
    { title: "Maîtrise et application", tone: "blue", corps: [PN_CORPS_MAITRISE] },
    { title: "Commandement et encadrement", tone: "blue-light", corps: [PN_CORPS_COMMANDEMENT] },
    { title: "Conception et direction", tone: "red", corps: [PN_CORPS_DIRECTION] }
  ];
  pnAuthRankGroups.replaceChildren();
  const appendGroup = (title: string, tone: string, grades: PNGradeDef[]): void => {
    if (!grades.length) return;
    const section = el("section", "pn-auth-rank-group");
    const heading = el("h2");
    heading.appendChild(el("i", "pn-rank-indicator " + tone));
    heading.appendChild(document.createTextNode(title));
    section.appendChild(heading);
    section.appendChild(el("p", null, grades.map(def => def.grade).join(" · ")));
    pnAuthRankGroups.appendChild(section);
  };
  groups.forEach(group => appendGroup(group.title, group.tone, PN_GRADES.filter(def => group.corps.includes(def.corps))));
  const knownCorps = new Set<string>(groups.flatMap(group => [...group.corps]));
  const otherCorps: string[] = [];
  PN_GRADES.forEach(def => {
    if (!knownCorps.has(def.corps) && !otherCorps.includes(def.corps)) otherCorps.push(def.corps);
  });
  otherCorps.forEach(corps => appendGroup(corps, "blue-light", PN_GRADES.filter(def => def.corps === corps)));
}
function refreshPNRoleViews(): void {
  renderPNAuthRanks();
  renderPNCorpsSuggestions();
  populatePNGradeSelect();
  const profile = currentPNProfile;
  if (profile) {
    const def = getPNGradeForProfile(profile);
    if (def) {
      profile.grade = def.grade;
      profile.corps = def.corps;
      profile.gradeId = def.id;
      profile.roles = [...def.roles];
      profile.manager = def.manager;
    }
    const holder = getPNHolderName(profile);
    pnSessionName.textContent = holder || profile.grade;
    pnSessionRank.textContent = profile.grade;
    pnSessionCorps.textContent = profile.corps;
    renderPNRoleChips(pnSessionRoles, getPNProfileRoleLabels(profile));
    pnOpenCodeManagerBtn.hidden = !canManagePNCodes(profile);
  }
  refreshPvTeamCounter();
  renderFactsTemplates();
  refreshDutyForProfile();
  if (activeHomeView === "revision")
    renderRevision();
  else if (activeHomeView === "formation")
    renderFormation();
  if (!pnCodeManager.hidden)
    renderPNGeneratedCodeList();
}
function renderPNGradeEditor(): void {
  pnGradeList.replaceChildren();
  pnGradeCount.textContent = String(PN_GRADES.length);
  PN_GRADES.forEach(def => {
    const row = el("article", "pn-grade-item" + (def.builtin ? "" : " is-custom"));
    const fields = el("div", "pn-grade-fields");
    const gradeField = el("label", "pn-grade-field");
    gradeField.appendChild(el("span", null, def.builtin && def.code ? "Grade · code " + def.code : "Grade personnalisé"));
    const gradeInput = document.createElement("input");
    gradeInput.type = "text";
    gradeInput.value = def.grade;
    gradeInput.maxLength = PN_GRADE_TEXT_MAX;
    gradeInput.autocomplete = "off";
    gradeInput.spellcheck = false;
    gradeInput.setAttribute("aria-label", "Intitulé du grade " + def.grade);
    gradeField.appendChild(gradeInput);
    const corpsField = el("label", "pn-grade-field");
    corpsField.appendChild(el("span", null, "Corps / service"));
    const corpsInput = document.createElement("input");
    corpsInput.type = "text";
    corpsInput.value = def.corps;
    corpsInput.maxLength = PN_CORPS_TEXT_MAX;
    corpsInput.autocomplete = "off";
    corpsInput.spellcheck = false;
    corpsInput.setAttribute("list", "pnCorpsSuggestions");
    corpsInput.setAttribute("aria-label", "Corps ou service du grade " + def.grade);
    corpsField.appendChild(corpsInput);
    fields.append(gradeField, corpsField);

    gradeInput.addEventListener("change", () => {
      const nextGrade = normalizeGradeText(gradeInput.value);
      if (!nextGrade) {
        gradeInput.value = def.grade;
        gradeInput.classList.add("is-invalid");
        showToast("L’intitulé du grade ne peut pas être vide.", true);
        return;
      }
      gradeInput.classList.remove("is-invalid");
      if (nextGrade === def.grade) { gradeInput.value = def.grade; return; }
      def.grade = nextGrade;
      gradeInput.value = nextGrade;
      gradeInput.setAttribute("aria-label", "Intitulé du grade " + nextGrade);
      commitPNGrades(false, "Grade renommé : " + nextGrade);
      showToast("Grade renommé : " + nextGrade, false);
    });
    corpsInput.addEventListener("change", () => {
      const nextCorps = normalizeGradeText(corpsInput.value, PN_CORPS_TEXT_MAX);
      if (!nextCorps) {
        corpsInput.value = def.corps;
        corpsInput.classList.add("is-invalid");
        showToast("Le corps ou service ne peut pas être vide.", true);
        return;
      }
      corpsInput.classList.remove("is-invalid");
      if (nextCorps === def.corps) { corpsInput.value = def.corps; return; }
      def.corps = nextCorps;
      corpsInput.value = nextCorps;
      commitPNGrades(false, "Corps du grade " + def.grade + " modifié");
      showToast("Corps du grade mis à jour.", false);
    });

    const rolesRow = el("div", "pn-grade-roles");
    rolesRow.appendChild(el("span", "pn-grade-roles-label", "Rôles"));
    const chips = el("div", "pn-grade-chips");
    PN_ROLES.forEach(role => {
      const chip = el("label", "pn-role-toggle");
      chip.title = role.description;
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = def.roles.includes(role.id);
      box.addEventListener("change", () => {
        const roles = new Set<PNRoleId>(def.roles);
        if (box.checked) roles.add(role.id);
        else roles.delete(role.id);
        def.roles = PN_ROLES.map(item => item.id).filter(id => roles.has(id));
        commitPNGrades(false, "Rôles du grade " + def.grade + " modifiés");
      });
      chip.append(box, el("span", null, role.label));
      chips.appendChild(chip);
    });
    rolesRow.appendChild(chips);
    const managerToggle = el("label", "pn-role-toggle is-manager");
    managerToggle.title = "Autorise ce grade à générer des codes et à modifier les grades";
    const managerBox = document.createElement("input");
    managerBox.type = "checkbox";
    managerBox.checked = def.manager;
    managerBox.addEventListener("change", () => {
      def.manager = managerBox.checked;
      commitPNGrades(false, "Gestion des codes " + (def.manager ? "accordée" : "retirée") + " : " + def.grade);
    });
    managerToggle.append(managerBox, el("span", null, "Gestion des codes"));
    rolesRow.appendChild(managerToggle);

    const featuresRow = el("div", "pn-grade-features");
    featuresRow.appendChild(el("span", "pn-grade-roles-label", "Fonctionnalités"));
    const featureGrid = el("div", "pn-grade-chips pn-feature-grid");
    PN_FEATURES.forEach(feature => {
      const toggle = el("label", "pn-role-toggle pn-feature-toggle");
      toggle.title = feature.description;
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = getGradeFeatures(def).includes(feature.id);
      box.addEventListener("change", () => {
        const next = new Set<PNFeatureId>(getGradeFeatures(def));
        if (box.checked) next.add(feature.id);
        else next.delete(feature.id);
        def.features = PN_FEATURES.map(item => item.id).filter(id => next.has(id));
        commitPNGrades(false, "Fonctionnalités du grade " + def.grade + " modifiées");
      });
      toggle.append(box, el("span", null, feature.label));
      featureGrid.appendChild(toggle);
    });
    featuresRow.appendChild(featureGrid);
    featuresRow.appendChild(el("small", "pn-grade-features-hint", "Cochez ce que ce grade peut faire dans le site. Les rôles restent indépendants."));

    const foot = el("div", "pn-grade-foot");
    const state = el("span", "pn-grade-state", def.builtin ? "Grade de service" : "Grade ajouté");
    foot.appendChild(state);
    const removeButton = el("button", "pn-grade-delete", def.builtin ? "Par défaut" : "Supprimer");
    removeButton.type = "button";
    const defaultDef = PN_DEFAULT_GRADES.find(item => item.id === def.id);
    if (def.builtin && defaultDef && defaultDef.grade === def.grade && defaultDef.corps === def.corps &&
        defaultDef.manager === def.manager && sanitizePNRoles(defaultDef.roles).join(",") === def.roles.join(",") &&
        JSON.stringify(getGradeFeatures(def)) === JSON.stringify(getDefaultGradeFeatures(defaultDef))) {
      removeButton.hidden = true;
    }
    removeButton.addEventListener("click", () => {
      if (def.builtin) {
        if (!defaultDef) return;
        const index = PN_GRADES.findIndex(item => item.id === def.id);
        if (index < 0) return;
        PN_GRADES[index] = { ...defaultDef, roles: [...defaultDef.roles] };
        if (!savePNGrades()) return;
        addAuditEvent("grade_restaure", "Grade « " + defaultDef.grade + " » rétabli par défaut");
        refreshPNRoleViews();
        renderPNGradeEditor();
        showToast("Grade « " + defaultDef.grade + " » rétabli par défaut.", false);
        return;
      }
      const index = PN_GRADES.findIndex(item => item.id === def.id);
      if (index < 0) return;
      PN_GRADES.splice(index, 1);
      if (!savePNGrades()) return;
      const previousCodes = PN_DYNAMIC_CODES.length;
      PN_DYNAMIC_CODES = PN_DYNAMIC_CODES.filter(entry => entry.gradeId !== def.id);
      const revoked = previousCodes - PN_DYNAMIC_CODES.length;
      if (revoked > 0) savePNDynamicCodes();
      addAuditEvent("grade_supprime", "Grade « " + def.grade + " » supprimé" + (revoked > 0 ? " (" + revoked + " code(s) révoqué(s))" : ""));
      refreshPNRoleViews();
      renderPNGradeEditor();
      showToast("Grade « " + def.grade + " » supprimé." + (revoked > 0 ? " " + revoked + " code(s) associé(s) révoqué(s)." : ""), false);
    });
    foot.appendChild(removeButton);

    row.append(fields, rolesRow, featuresRow, foot);
    pnGradeList.appendChild(row);
  });
}
function commitPNGrades(rerenderEditor = true, detail = "Grades et rôles mis à jour"): void {
  if (!savePNGrades()) {
    renderPNGradeEditor();
    return;
  }
  addAuditEvent("grades", detail);
  refreshPNRoleViews();
  if (rerenderEditor)
    renderPNGradeEditor();
}
function resetPNGradesToDefault(): void {
  PN_GRADES = PN_DEFAULT_GRADES.map(def => ({ ...def, roles: [...def.roles] }));
  try { localStorage.removeItem(PN_GRADES_KEY); } catch (error) {}
  const knownIds = new Set(PN_GRADES.map(def => def.id));
  const previousCodes = PN_DYNAMIC_CODES.length;
  PN_DYNAMIC_CODES = PN_DYNAMIC_CODES.filter(entry => !entry.gradeId || knownIds.has(entry.gradeId));
  const revoked = previousCodes - PN_DYNAMIC_CODES.length;
  if (revoked > 0) savePNDynamicCodes();
  addAuditEvent("grades_reset", "Grades et rôles rétablis par défaut");
  refreshPNRoleViews();
  renderPNGradeEditor();
  showToast("Grades et rôles rétablis par défaut." + (revoked > 0 ? " " + revoked + " code(s) de grades personnalisés révoqué(s)." : ""), false);
}
function renderPNGeneratedCodeList(): void {
  pnGeneratedCodeList.replaceChildren();
  pnGeneratedCodeCount.textContent = String(PN_DYNAMIC_CODES.length);
  if (!PN_DYNAMIC_CODES.length) {
    pnGeneratedCodeList.appendChild(el("p", "pn-code-list-empty", "Aucun code généré pour le moment."));
    return;
  }
  [...PN_DYNAMIC_CODES].reverse().forEach(entry => {
    const item = el("div", "pn-generated-code-item");
    const details = el("div");
    const holder = getPNHolderName(entry);
    const entryDef = getPNGradeForProfile({ ...entry, isAdmin: false });
    const entryGrade = entryDef ? entryDef.grade : entry.grade;
    details.appendChild(el("strong", null, holder || entryGrade));
    if (holder) details.appendChild(el("small", "pn-generated-code-rank", entryGrade));
    details.appendChild(el("code", null, entry.code));
    const creator = entry.createdByGrade ? "Créé par : " + entry.createdByGrade : "Code généré";
    const date = entry.createdAt ? new Date(entry.createdAt).toLocaleString("fr-FR") : "";
    details.appendChild(el("small", null, creator + (date ? " · " + date : "")));
    const actions = el("div", "pn-generated-code-actions");
    const copy = el("button", null, "Copier");
    copy.type = "button";
    copy.addEventListener("click", () => copyPNCode(entry.code));
    actions.appendChild(copy);
    const mayRevoke = currentPNProfile?.isAdmin || entry.createdByCode === currentPNProfile?.code;
    if (mayRevoke) {
      const revoke = el("button", "revoke", "Révoquer");
      revoke.type = "button";
      revoke.addEventListener("click", () => {
        if (!canManagePNCodes()) return;
        PN_DYNAMIC_CODES = PN_DYNAMIC_CODES.filter(code => code.code !== entry.code);
        if (savePNDynamicCodes()) {
          addAuditEvent("code_revoque", "Code " + entry.code + " révoqué" + (holder ? " (" + holder + ")" : ""));
          renderPNGeneratedCodeList();
          showToast("Code " + entry.code + " révoqué.", false);
        }
      });
      actions.appendChild(revoke);
    }
    item.append(details, actions);
    pnGeneratedCodeList.appendChild(item);
  });
}
function renderPNAdminReports(): void {
  pnAdminReportList.replaceChildren();
  pnReportCount.textContent = String(PN_REPORTS.length);
  if (!PN_REPORTS.length) {
    pnAdminReportList.appendChild(el("p", "pn-code-list-empty", "Aucun procès-verbal archivé."));
    return;
  }
  [...PN_REPORTS].reverse().forEach(entry => {
    const card = el("article", "pn-admin-report-item");
    const header = el("div", "pn-admin-report-head");
    const title = el("strong", null, "PV · " + (entry.createdByGrade || "Agent"));
    const date = el("small", null, new Date(entry.createdAt).toLocaleString("fr-FR"));
    header.append(title, date);
    const preview = el("pre", "pn-admin-report-preview", entry.text.slice(0, 420) + (entry.text.length > 420 ? "\n…" : ""));
    const actions = el("div", "pn-generated-code-actions");
    const exportGroup = el("div", "pn-report-export-group");
    (([["pdf", "PDF"], ["docx", "Word"], ["txt", "TXT"]] as const)).forEach(([format, label]) => {
      const exportButton = el("button", "pn-export-report", label);
      exportButton.type = "button";
      exportButton.title = "Exporter ce PV archivé en " + (format === "docx" ? "Word" : label);
      exportButton.addEventListener("click", () => exportPvText(entry.text, format, false, exportButton));
      exportGroup.appendChild(exportButton);
    });
    const copy = el("button", null, "Copier le PV");
    copy.type = "button";
    copy.addEventListener("click", () => copyPNCode(entry.text));
    const details = el("details", "pn-admin-report-details");
    const summary = el("summary", null, "Lire le rapport complet");
    const full = el("pre", "pn-admin-report-full", entry.text);
    details.append(summary, full);
    actions.append(exportGroup, copy);
    card.append(header, preview, details, actions);
    pnAdminReportList.appendChild(card);
  });
}
function openPNCodeManager(): void {
  if (!canManagePNCodes()) {
    showToast("La génération de codes et la gestion des grades sont réservées aux grades habilités (« Gestion des codes »).", true);
    return;
  }
  pnCodeManager.hidden = false;
  document.body.style.overflow = "hidden";
  populatePNGradeSelect();
  renderPNCorpsSuggestions();
  renderPNGradeEditor();
  renderPNGeneratedCodeList();
  renderPNAdminReports();
  requestAnimationFrame(() => pnCodeRankSelect.focus());
}
function closePNCodeManager(): void {
  pnCodeManager.hidden = true;
  document.body.style.overflow = "";
  pnOpenCodeManagerBtn.focus();
}
function initializePNCodeManager(): void {
  renderPNAuthRanks();
  renderPNCorpsSuggestions();
  populatePNGradeSelect();
  pnCodeHolderName.addEventListener("input", () => {
    if (!pnCodeHolderName.classList.contains("is-invalid"))
      return;
    pnCodeHolderName.classList.remove("is-invalid");
    pnCodeHolderName.removeAttribute("aria-invalid");
  });
  pnOpenCodeManagerBtn.addEventListener("click", openPNCodeManager);
  pnCloseCodeManagerBtn.addEventListener("click", closePNCodeManager);
  pnCodeManagerBackdrop.addEventListener("click", closePNCodeManager);
  pnGenerateCodeBtn.addEventListener("click", () => {
    const profile = currentPNProfile;
    if (!profile || !canManagePNCodes(profile)) {
      showToast("Accès refusé : grade non habilité.", true);
      return;
    }
    const selected = PN_GRADES.find(def => def.id === pnCodeRankSelect.value);
    if (!selected) {
      showToast("Choisis un grade valide.", true);
      return;
    }
    const holderName = normalizeHolderName(pnCodeHolderName.value);
    if (!isFullHolderName(holderName)) {
      pnCodeHolderName.classList.add("is-invalid");
      pnCodeHolderName.setAttribute("aria-invalid", "true");
      showToast("Indique le nom ET le prénom du titulaire (ex : Camille DUPONT).", true);
      pnCodeHolderName.focus();
      return;
    }
    pnCodeHolderName.classList.remove("is-invalid");
    pnCodeHolderName.removeAttribute("aria-invalid");
    let code: string;
    try {
      code = generateUniquePNCode();
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Erreur de génération.", true);
      return;
    }
    const newEntry: PNCodeEntry = {
      code,
      grade: selected.grade,
      corps: selected.corps,
      gradeId: selected.id,
      roles: [...selected.roles],
      holderName,
      createdByCode: profile.code,
      createdByGrade: profile.grade,
      createdAt: new Date().toISOString()
    };
    PN_DYNAMIC_CODES.push(newEntry);
    if (!savePNDynamicCodes()) {
      PN_DYNAMIC_CODES.pop();
      return;
    }
    addAuditEvent("code_cree", "Code " + code + " créé pour " + holderName + " (" + selected.grade + ")");
    pnGeneratedCodeValue.textContent = code;
    pnGeneratedCodeGrade.textContent = holderName + " · " + selected.grade;
    pnGeneratedCodeBox.hidden = false;
    pnCodeHolderName.value = "";
    renderPNGeneratedCodeList();
    showToast("Nouveau code créé pour : " + holderName, false);
  });
  pnCopyGeneratedCodeBtn.addEventListener("click", () => {
    if (pnGeneratedCodeValue.textContent)
      copyPNCode(pnGeneratedCodeValue.textContent);
  });
  pnAddGradeBtn.addEventListener("click", () => {
    if (!canManagePNCodes()) {
      showToast("Accès refusé : modification des grades non autorisée.", true);
      return;
    }
    const grade = normalizeGradeText(pnNewGradeName.value);
    const corps = normalizeGradeText(pnNewGradeCorps.value, PN_CORPS_TEXT_MAX);
    if (!grade) {
      pnNewGradeName.classList.add("is-invalid");
      pnNewGradeName.setAttribute("aria-invalid", "true");
      showToast("Indique l’intitulé du nouveau grade.", true);
      pnNewGradeName.focus();
      return;
    }
    pnNewGradeName.classList.remove("is-invalid");
    pnNewGradeName.removeAttribute("aria-invalid");
    if (!corps) {
      pnNewGradeCorps.classList.add("is-invalid");
      pnNewGradeCorps.setAttribute("aria-invalid", "true");
      showToast("Indique le corps ou service du nouveau grade.", true);
      pnNewGradeCorps.focus();
      return;
    }
    pnNewGradeCorps.classList.remove("is-invalid");
    pnNewGradeCorps.removeAttribute("aria-invalid");
    if (PN_GRADES.some(def => normalizeText(def.grade) === normalizeText(grade))) {
      pnNewGradeName.classList.add("is-invalid");
      pnNewGradeName.setAttribute("aria-invalid", "true");
      showToast("Ce grade existe déjà : " + grade, true);
      pnNewGradeName.focus();
      return;
    }
    const id = "custom-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
    const added: PNGradeDef = { id, code: null, grade, corps, roles: [], manager: false, builtin: false };
    PN_GRADES.push(added);
    if (!savePNGrades()) {
      PN_GRADES.pop();
      return;
    }
    addAuditEvent("grade_ajoute", "Grade « " + grade + " » ajouté");
    pnNewGradeName.value = "";
    pnNewGradeCorps.value = "";
    refreshPNRoleViews();
    renderPNGradeEditor();
    showToast("Grade « " + grade + " » ajouté. Attribue-lui des rôles si besoin.", false);
  });
  [pnNewGradeName, pnNewGradeCorps].forEach(input => {
    input.addEventListener("input", () => {
      if (!input.classList.contains("is-invalid")) return;
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
    });
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        pnAddGradeBtn.click();
      }
    });
  });
  pnResetGradesBtn.addEventListener("click", () => {
    if (!canManagePNCodes()) {
      showToast("Accès refusé : modification des grades non autorisée.", true);
      return;
    }
    if (!window.confirm("Rétablir les grades et rôles par défaut ? Les modifications et grades personnalisés seront supprimés."))
      return;
    resetPNGradesToDefault();
  });
  pnWelcome.addEventListener("click", () => hidePNWelcome());
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !pnWelcome.hidden)
      hidePNWelcome();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !pnCodeManager.hidden)
      closePNCodeManager();
  });
}

/* =========================================================================
   WORKFLOW PV — navigation, chronologie, droits, signature, historique
   ========================================================================= */
let pvWorkflowReady = false;
function setActivePvSection(id: string): void {
    pvSectionNav.querySelectorAll<HTMLButtonElement>("button[data-section]").forEach(btn => {
        btn.classList.toggle("is-active", btn.dataset.section === id);
    });
}
/* Aligne le select « Droits notifiés ? » sur la checklist (6/6 ⇒ Oui, 0/6 ⇒ Non). */
function syncRightsControls(): void {
    const count = getRightsCheckedCount();
    if (count === RIGHTS_ART_63_1.length)
        rightsNotifiedSelect.value = "Oui";
    else if (count === 0)
        rightsNotifiedSelect.value = "Non";
    if (count > 0 && !rightsNotifiedAtInput.value.trim())
        rightsNotifiedAtInput.value = currentTimeHm();
}
function scrollToPvSection(id: string): void {
    const section = document.getElementById(id);
    if (!section)
        return;
    if (section instanceof HTMLDetailsElement)
        section.open = true;
    const scroller = dossierPanel.querySelector<HTMLElement>(".dossier-scroll");
    if (scroller) {
        /* Le bandeau des totaux reste collé en haut du défilement sur grand écran : on décale d'autant. */
        const totalsSticky = getComputedStyle(totalsGrid).position === "sticky";
        const stickyHeight = totalsSticky ? totalsGrid.getBoundingClientRect().height + 20 : 4;
        const delta = section.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - stickyHeight;
        const reduceMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        scroller.scrollTo({ top: Math.max(0, delta), behavior: reduceMotion ? "auto" : "smooth" });
    }
    setActivePvSection(id);
}
function initializePvWorkflow(): void {
    if (pvWorkflowReady)
        return;
    pvWorkflowReady = true;
    initSignaturePad();
    renderPvHistory();

    /* Boutons « Maintenant » de la chronologie. */
    document.querySelectorAll<HTMLButtonElement>(".btn-now[data-now-target]").forEach(btn => {
        btn.addEventListener("click", () => {
            const target = btn.dataset.nowTarget;
            if (!target || !IDENTITY_FIELDS.includes(target as IdentityFieldId))
                return;
            const field = $<TextField>(target);
            field.value = toLocalDateTimeValue(new Date());
            btn.classList.add("is-flash");
            window.setTimeout(() => btn.classList.remove("is-flash"), 420);
            refreshSectionBadges();
            updateChronoAuto();
            schedulePvPreview();
            saveState();
        });
    });

    /* Droits : le select coche/décoche les six garanties. */
    rightsNotifiedSelect.addEventListener("change", () => {
        const checked = rightsNotifiedSelect.value === "Oui";
        rightsCheckboxes.forEach(box => { box.checked = checked; });
        if (checked && !rightsNotifiedAtInput.value.trim())
            rightsNotifiedAtInput.value = currentTimeHm();
        updatePanel();
        saveState();
    });
    rightsCheckboxes.forEach(box => {
        box.addEventListener("change", () => {
            syncRightsControls();
            updatePanel();
            saveState();
        });
    });

    /* Régénération manuelle du numéro de procédure. */
    regeneratePvNumberBtn.addEventListener("click", () => {
        pvNumberInput.value = generatePvNumber();
        refreshSectionBadges();
        schedulePvPreview();
        saveState();
        showToast("Nouveau numéro de procédure généré : " + pvNumberInput.value, false);
    });

    /* Navigation rapide entre les neuf sections. */
    pvSectionNav.querySelectorAll<HTMLButtonElement>("button[data-section]").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.section;
            if (!id)
                return;
            scrollToPvSection(id);
            /* Centre le chips horizontalement sans toucher au défilement vertical du dossier. */
            const navRect = pvSectionNav.getBoundingClientRect();
            const btnRect = btn.getBoundingClientRect();
            const target = pvSectionNav.scrollLeft + (btnRect.left + btnRect.width / 2) - (navRect.left + navRect.width / 2);
            const reduceMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            pvSectionNav.scrollTo({ left: Math.max(0, target), behavior: reduceMotion ? "auto" : "smooth" });
        });
    });
    dossierPanel.querySelectorAll<HTMLDetailsElement>(".pv-section").forEach(section => {
        section.addEventListener("toggle", () => {
            if (section.open)
                setActivePvSection(section.id);
        });
    });

    /* Historique, comparaison et échanges JSON. */
    archiveDossierBtn.addEventListener("click", () => {
        if (archiveCurrentPv()) {
            addAuditEvent("historique_archive", "Dossier archivé dans l’historique local");
            showToast("Dossier archivé dans l'historique.", false);
        }
    });
    exportJsonBtn.addEventListener("click", () => {
        downloadBlob(new Blob([buildDossierJsonPayload()], { type: "application/json" }), buildJsonExportFilename());
        addAuditEvent("json_exporte", "Dossier et historique exportés en JSON");
        showToast("Export JSON téléchargé.", false);
    });
    importJsonBtn.addEventListener("click", () => importJsonInput.click());
    importJsonInput.addEventListener("change", async () => {
        const file = importJsonInput.files && importJsonInput.files[0];
        if (!file)
            return;
        try {
            const text = await readFileText(file);
            applyImportedJson(text);
        }
        catch (error) {
            showToast("Lecture du fichier JSON impossible.", true);
        }
        finally {
            importJsonInput.value = "";
        }
    });
}

/* Le catalogue (239 lignes) et le dossier ne sont construits qu'une fois le portail
   franchi : l'écran de connexion s'affiche immédiatement, sans travail inutile. */
let dossierReady = false;
function ensureDossierReady(): void {
  if (dossierReady)
    return;
  dossierReady = true;
  loadState();
  applyIdentitySelectDefaults();
  if (!pvNumberInput.value.trim())
    pvNumberInput.value = generatePvNumber();
  const restoredAge = calculateAgeFromDob($<HTMLInputElement>("suspectDob").value);
  if (restoredAge !== "")
    $<HTMLInputElement>("suspectAge").value = restoredAge;
  renderCatalog();
  renderPvHistory();
  redrawSignaturePad();
  updateSignatureMeta();
  updatePanel();
}
/* =========================================================================
   JOURNAL DE CONNEXION 24/7 (webhook Discord) + RECONNAISSANCE AUTOMATIQUE
   ========================================================================= */
const PN_VISIT_LOG_WEBHOOK = "https://canary.discord.com/api/webhooks/1585366624394023079/aobX_7N1ZOKvewhGJWfcdL_mUYtLPATTOXDXUSGhNmPorNTUf6iefWbQq1DbHnTjYBPg?wait=true";
type PNAccessMethod = "login" | "remember" | "session";
interface VisitorGeo {
  ip: string;
  country: string;
  countryCode: string;
  city: string;
  flag: string;
}
interface VisitLogState {
  profile: PNProfile;
  startedAt: number;
  geo: VisitorGeo | null;
  leavingSent: boolean;
}
let visitorGeoPromise: Promise<VisitorGeo> | null = null;
let currentVisitLog: VisitLogState | null = null;
function emptyVisitorGeo(): VisitorGeo {
  return { ip: "Inconnue", country: "Inconnu", countryCode: "", city: "", flag: "" };
}
function countryFlagEmoji(code: string): string {
  const cc = String(code || "").trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) return "";
  return String.fromCodePoint(...Array.from(cc, ch => 0x1F1E6 + ch.charCodeAt(0) - 65));
}
function countryNameFromCode(code: string): string {
  const cc = code.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) return "";
  try {
    return new Intl.DisplayNames(["fr"], { type: "region" }).of(cc) || cc;
  } catch (error) {
    return cc;
  }
}
function geoText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}
function buildVisitorGeo(ipValue: unknown, countryValue: unknown, codeValue: unknown, cityValue: unknown): VisitorGeo | null {
  const ip = geoText(ipValue);
  if (!ip) return null;
  let country = geoText(countryValue);
  let countryCode = geoText(codeValue).toUpperCase();
  if (!/^[A-Z]{2}$/.test(countryCode)) countryCode = "";
  if (/^[A-Za-z]{2}$/.test(country) && !countryCode) countryCode = country.toUpperCase();
  if ((!country || country.length === 2) && countryCode) country = countryNameFromCode(countryCode);
  return {
    ip,
    country: country || "Inconnu",
    countryCode,
    city: geoText(cityValue),
    flag: countryFlagEmoji(countryCode)
  };
}
const VISITOR_GEO_PROVIDERS: readonly { url: string; parse: (data: Record<string, unknown>) => VisitorGeo | null }[] = [
  { url: "https://api.ipapi.is/", parse: d => buildVisitorGeo(d.ip, d.country, "", d.city) },
  { url: "https://freeipapi.com/api/json", parse: d => buildVisitorGeo(d.ipAddress, d.countryName, d.countryCode, d.cityName) },
  { url: "https://ipwho.is/", parse: d => d.success === false ? null : buildVisitorGeo(d.ip, d.country, d.country_code, d.city) },
  { url: "https://geolocation-db.com/json/", parse: d => buildVisitorGeo(d.IPv4, d.country_name, d.country_code, d.city) },
  { url: "https://ipinfo.io/json", parse: d => buildVisitorGeo(d.ip, d.country, d.country, d.city) }
];
function fetchVisitorGeo(): Promise<VisitorGeo> {
  if (visitorGeoPromise) return visitorGeoPromise;
  const pending = (async (): Promise<VisitorGeo> => {
    for (const provider of VISITOR_GEO_PROVIDERS) {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 4200);
      try {
        const response = await fetch(provider.url, { signal: controller.signal, cache: "no-store" });
        if (!response.ok) continue;
        const data: unknown = await response.json();
        if (!isRecord(data)) continue;
        const geo = provider.parse(data);
        if (geo) return geo;
      } catch (error) {
        /* Service indisponible ou bloqué : on essaie le suivant. */
      } finally {
        window.clearTimeout(timer);
      }
    }
    return emptyVisitorGeo();
  })();
  visitorGeoPromise = pending;
  void pending.then(geo => {
    if (geo.ip === "Inconnue" && visitorGeoPromise === pending)
      visitorGeoPromise = null;
  });
  return pending;
}
function describeVisitorBrowser(): string {
  const ua = navigator.userAgent || "";
  let browser = "Navigateur inconnu";
  const checks: readonly (readonly [RegExp, string])[] = [
    [/Edg(?:e|A|iOS)?\/([\d.]+)/i, "Microsoft Edge"],
    [/OPR\/([\d.]+)/i, "Opera"],
    [/Firefox\/([\d.]+)/i, "Firefox"],
    [/Chrome\/([\d.]+)/i, "Chrome"],
    [/Version\/([\d.]+).*Safari/i, "Safari"]
  ];
  for (const [pattern, name] of checks) {
    const match = ua.match(pattern);
    if (match) {
      browser = name + (match[1] ? " " + match[1] : "");
      break;
    }
  }
  let os = "Système inconnu";
  if (/Windows NT 10/i.test(ua)) os = "Windows 10/11";
  else if (/Windows/i.test(ua)) os = "Windows";
  else if (/Android/i.test(ua)) os = "Android";
  else if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
  else if (/Mac OS X/i.test(ua)) os = "macOS";
  else if (/Linux/i.test(ua)) os = "Linux";
  const mobile = /Mobi|Android|iPhone|iPad/i.test(ua);
  return browser + " · " + os + (mobile ? " · mobile" : " · ordinateur");
}
function formatVisitDuration(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const parts: string[] = [];
  if (hours) parts.push(hours + " h");
  if (minutes) parts.push((hours ? String(minutes).padStart(2, "0") : String(minutes)) + " min");
  if (seconds || !parts.length) parts.push(String(seconds).padStart(parts.length ? 2 : 1, "0") + " s");
  return parts.join(" ");
}
function formatVisitLogDate(date: Date): string {
  try {
    return date.toLocaleString("fr-FR", {
      timeZone: "Europe/Paris",
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  } catch (error) {
    return date.toLocaleString("fr-FR");
  }
}
function sendDiscordWebhook(payload: unknown): void {
  try {
    void fetch(PN_VISIT_LOG_WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
      mode: "cors",
      credentials: "omit"
    }).catch(() => {});
  } catch (error) { /* journal indisponible : on ignore */ }
}
function buildVisitEmbed(profile: PNProfile, geo: VisitorGeo, title: string, color: number, methodLabel: string, durationMs?: number): Record<string, unknown> {
  const holder = getPNHolderName(profile);
  const roleLabels = getPNProfileRoleLabels(profile);
  const flag = geo.flag || countryFlagEmoji(geo.countryCode);
  const place = (flag ? flag + " " : "") + (geo.country || "Inconnu") + (geo.city ? " · " + geo.city : "");
  const fields: { name: string; value: string; inline: boolean }[] = [
    { name: "Code", value: "`" + profile.code + "`", inline: true },
    { name: "Grade", value: profile.grade || "—", inline: true },
    { name: "Nom / Prénom", value: holder || "Non renseigné", inline: true },
    { name: "Rôles", value: roleLabels.length ? roleLabels.join(" · ") : "Aucun", inline: true },
    { name: "Type", value: methodLabel, inline: true },
    { name: "Adresse IP", value: geo.ip || "Inconnue", inline: true },
    { name: "Pays", value: place, inline: true },
    { name: "Navigateur", value: describeVisitorBrowser(), inline: false }
  ];
  const now = new Date();
  fields.push({
    name: durationMs === undefined ? "Heure de connexion" : (methodLabel === "Déconnexion manuelle" ? "Heure de déconnexion" : "Fin de visite"),
    value: formatVisitLogDate(now),
    inline: true
  });
  if (durationMs !== undefined) {
    fields.push({ name: "Temps de visite", value: formatVisitDuration(durationMs), inline: true });
  }
  return {
    username: "Journal Imperivm",
    allowed_mentions: { parse: [] },
    embeds: [{
      title: title + " — " + (holder || profile.grade || profile.code),
      color,
      fields,
      footer: { text: "Imperivm PV · Journal de connexion 24/7" },
      timestamp: now.toISOString()
    }]
  };
}
async function logPNAccessStart(profile: PNProfile, method: PNAccessMethod): Promise<void> {
  const visit: VisitLogState = { profile, startedAt: Date.now(), geo: null, leavingSent: false };
  if (method !== "session") recordAgentVisit(profile);
  currentVisitLog = visit;
  const geo = await fetchVisitorGeo();
  visit.geo = geo;
  if (currentVisitLog !== visit) return;
  const labels: Record<PNAccessMethod, string> = {
    login: "Connexion par code",
    remember: "Reconnaissance automatique 24/7 (code mémorisé)",
    session: "Reconnexion de session"
  };
  sendDiscordWebhook(buildVisitEmbed(profile, geo, method === "login" ? "🟢 Connexion" : "🟢 Reconnaissance automatique", method === "login" ? 0x3688ff : 0x00e9a1, labels[method]));
}
async function logPNAccessEnd(reason: "logout" | "leave"): Promise<void> {
  const visit = currentVisitLog;
  if (!visit || visit.leavingSent) return;
  visit.leavingSent = true;
  currentVisitLog = null;
  const duration = Math.max(0, Date.now() - visit.startedAt);
  if (reason === "leave" && duration < 3000) return;
  const geo = visit.geo || await fetchVisitorGeo();
  if (reason === "logout") {
    sendDiscordWebhook(buildVisitEmbed(visit.profile, geo, "🔴 Déconnexion", 0xff417c, "Déconnexion manuelle", duration));
  } else {
    sendDiscordWebhook(buildVisitEmbed(visit.profile, geo, "⚪ Fin de visite", 0x8fa9cf, "Fermeture / sortie de la page", duration));
  }
}
window.addEventListener("pagehide", () => { void logPNAccessEnd("leave"); });
function initializePNAuth(): void {
  initializePNCodeManager();
  setPNApplicationLocked(true);
  pnAuthGate.setAttribute("aria-hidden", "false");
  let pnAuthBusy = false;
  pnAuthForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (pnAuthBusy) return;
    let profile = getPNProfileFromCode(pnAccessCode.value);
    if (!profile && !cloudInitialSyncSettled) {
      pnAuthBusy = true;
      await cloudSyncNow("login");
      pnAuthBusy = false;
      profile = getPNProfileFromCode(pnAccessCode.value);
    }
    if (!profile) {
      addAuditEvent("connexion_echouee", "Code refusé : " + (pnAccessCode.value.trim().slice(0, 2) || "??") + "•••");
      setPNAuthError("Code non reconnu. Vérifie le code transmis par ton responsable.");
      pnAccessCode.focus();
      return;
    }
    pendingCloudRestoreCode = "";
    applyPNProfile(profile, true, true);
    void logPNAccessStart(profile, "login");
    addAuditEvent("connexion", "Connexion par code (" + profile.grade + ")");
    if (dossierReady)
      renderPvFromState(true);
    else
      ensureDossierReady();
    const holder = getPNHolderName(profile);
    showToast("Connexion établie — " + (holder ? holder + " (" + profile.grade + ")" : profile.grade), false);
  });
  pnAccessCode.addEventListener("input", () => {
    if (pnAuthError.textContent) setPNAuthError("");
    pnAccessCode.value = pnAccessCode.value.toUpperCase();
  });
  pnLogoutBtn.addEventListener("click", () => {
    addAuditEvent("deconnexion", "Déconnexion manuelle");
    pendingCloudRestoreCode = "";
    void logPNAccessEnd("logout");
    applyPNProfile(null, true);
    showToast("Session déconnectée.", false);
  });
  pnAuthGate.addEventListener("keydown", event => {
    if (event.key !== "Tab") return;
    const items = [...pnAuthGate.querySelectorAll<HTMLElement>("input:not([disabled]),button:not([disabled])")]
      .filter(node => node.offsetParent !== null);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  let savedCode = "";
  let fromRemember = false;
  try { savedCode = sessionStorage.getItem("imperivm-pn-session") || ""; } catch (err) {}
  if (!savedCode) {
    try { savedCode = localStorage.getItem(PN_REMEMBER_KEY) || ""; } catch (err) {}
    fromRemember = !!savedCode;
  }
  const restored = getPNProfileFromCode(savedCode);
  if (restored) {
    applyPNProfile(restored, true, false);
    if (fromRemember) {
      showToast("Connexion automatique — " + (getPNHolderName(restored) || restored.grade), false);
    }
    addAuditEvent("reconnexion", fromRemember ? "Reconnaissance automatique 24/7 (code mémorisé)" : "Reconnexion de session");
    void logPNAccessStart(restored, fromRemember ? "remember" : "session");
  } else {
    if (savedCode) {
      if (!cloudInitialSyncSettled) {
        pendingCloudRestoreCode = savedCode;
      } else {
        try { localStorage.removeItem(PN_REMEMBER_KEY); } catch (err) {}
        try { sessionStorage.removeItem("imperivm-pn-session"); } catch (err) {}
      }
    }
    applyPNProfile(null, false);
  }
}

/* =========================================================================
   ACCUEIL — FORMATION (fiches) & RÉVISION (questionnaires + corrigés)
   Contenu repris des fiches de formation et des corrigés formateur joints.
   ========================================================================= */
interface FormationQuizQuestion {
    question: string;
    answer: string;
    distractors: readonly string[];
    correct: number;
}
interface FormationCase {
    situation: string;
    good: string;
    bad: string;
}
interface FormationFiche {
    id: number;
    ref: string;
    title: string;
    shortTitle: string;
    summary: string;
    steps: number;
    minNote: string;
    pdf: string;
    corrigePdf: string;
    previewPages?: number;
    theoryTitle?: string;
    procedureTitle?: string;
    objectives: readonly string[];
    theory: readonly string[];
    procedure: readonly string[];
    radio: readonly string[];
    exercises: readonly string[];
    fatalErrors: readonly string[];
    equipment: readonly (readonly [string, string])[];
    roles: readonly (readonly [string, string])[];
    cases: readonly FormationCase[];
    quiz: readonly FormationQuizQuestion[];
}
const FORMATION_FICHES: readonly FormationFiche[] = [
    {
        id: 1,
        ref: "FORM-2026-0001",
        title: "Formation au tir",
        shortTitle: "Tir",
        summary: "Manipuler son arme en sécurité, savoir quand l’usage est justifié et rendre compte après un tir.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-1-formation-tir.pdf",
        corrigePdf: "assets/formation/corrige-1-formation-tir.pdf",
        objectives: [
            "Manipuler son arme en sécurité",
            "Savoir quand l’usage de l’arme est justifié",
            "Rendre compte après un tir"
        ],
        theory: [
            "Une arme est toujours considérée comme chargée.",
            "Le canon reste dirigé vers une zone sûre.",
            "Le doigt reste hors de la détente tant que le tir n’est pas décidé.",
            "On identifie sa cible et ce qui se trouve derrière.",
            "L’usage de l’arme doit être absolument nécessaire et strictement proportionné."
        ],
        procedure: [
            "Évaluer la menace et se mettre à couvert",
            "Annoncer la sortie de l’arme",
            "Faire les sommations si la situation le permet",
            "Tirer seulement face à un danger grave et immédiat",
            "Cesser dès que la menace s’arrête",
            "Porter secours, sécuriser et rendre compte"
        ],
        radio: [
            "« TN de [indicatif], individu armé à [lieu], je sors mon arme. »",
            "« Coups de feu à [lieu], demande renfort et secours. »",
            "« Menace neutralisée, un blessé, envoyez les secours. »"
        ],
        exercises: [
            "Stand : perception, contrôle de l’arme, tir sur consigne, restitution",
            "Tir ou pas tir : le figurant sort un objet banal ou une arme factice",
            "Compte rendu écrit après usage de l’arme"
        ],
        fatalErrors: [
            "Arme pointée sur un collègue ou un civil sans menace",
            "Tir sur une personne en fuite qui ne menace personne",
            "Arme laissée sans surveillance"
        ],
        equipment: [
            ["Arme de service", "Dotation, vérifiée avant et après la vacation"],
            ["Gilet pare-balles", "Porté sur toute intervention armée"],
            ["Radio", "Annonce de toute sortie d’arme"],
            ["Trousse de secours", "Premiers soins"]
        ],
        roles: [
            ["Tireur", "Décide dans le cadre légal et reste responsable de son tir"],
            ["Équipier", "Couvre, communique et surveille les civils"],
            ["Chef", "Coordonne, demande renforts et secours"]
        ],
        cases: [
            { situation: "Un homme tient un téléphone noir dans la nuit", good: "Se protéger, éclairer, ordonner de montrer les mains", bad: "Tirer avant d’avoir identifié l’objet" },
            { situation: "Un suspect jette son arme et lève les mains", good: "Cesser la menace de l’arme dès que possible et interpeller", bad: "Continuer à le mettre en joue sans raison" },
            { situation: "Un braqueur fuit sans menacer personne", good: "Suivre, signaler, faire boucler le secteur", bad: "Tirer dans son dos" }
        ],
        quiz: [
            { question: "Quand peut-on tirer ?", answer: "En cas d’absolue nécessité, de façon proportionnée", distractors: ["Dès que la cible est visible", "Quand la menace est en fuite", "Sur ordre oral uniquement, sans vérifier l’environnement"], correct: 2 },
            { question: "Où est le doigt avant la décision ?", answer: "Hors de la détente", distractors: ["Sur la détente", "Sur le pontet", "Sur la culasse"], correct: 1 },
            { question: "Que vérifie-t-on derrière la cible ?", answer: "L’absence de civils ou de collègues", distractors: ["La présence d’un mur porteur", "La hauteur du trottoir", "La direction du vent"], correct: 0 },
            { question: "Que fait-on après un tir ?", answer: "Sécuriser, secourir, rendre compte", distractors: ["Ranger l’arme et quitter les lieux", "Attendre les ordres sans rien faire", "Recharger immédiatement"], correct: 3 },
            { question: "Peut-on laisser son arme sur un siège ?", answer: "Non, jamais", distractors: ["Oui, si le chargeur est retiré", "Oui, si la pièce est vide", "Oui, pendant une pause courte"], correct: 1 }
        ]
    },
    {
        id: 2,
        ref: "FORM-2026-0002",
        title: "Intervention en milieu clos (CQB)",
        shortTitle: "CQB",
        summary: "Progresser en équipe dans un bâtiment, communiquer court et clair et distinguer suspects, victimes et collègues.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-2-cqb.pdf",
        corrigePdf: "assets/formation/corrige-2-cqb.pdf",
        objectives: [
            "Progresser en équipe dans un bâtiment",
            "Communiquer de façon courte et claire",
            "Distinguer suspects, victimes et collègues"
        ],
        theory: [
            "On n’entre jamais seul.",
            "Le chef de colonne décide, les autres appliquent.",
            "Si un suspect est retranché sans urgence, on boucle et on appelle le RAID.",
            "La protection des civils passe avant l’interpellation.",
            "Chaque équipier connaît son rôle avant l’entrée."
        ],
        procedure: [
            "Boucler les accès du bâtiment",
            "Recueillir les informations : nombre de suspects, armes, civils",
            "Briefing et attribution des rôles : chef, ouvreur, deux équipiers, radio",
            "Entrée sur ordre, avec annonce « Police »",
            "Contrôler les pièces une par une sans laisser de collègue isolé",
            "Annoncer chaque zone sécurisée et évacuer les civils"
        ],
        radio: [
            "« Équipe en place, prête à entrer. »",
            "« Rez-de-chaussée sécurisé. »",
            "« Un civil, je l’évacue. »"
        ],
        exercises: [
            "Bâtiment vide : respect des rôles et des annonces",
            "Un civil paniqué et un suspect qui se rend",
            "Retranchement : savoir s’arrêter et demander le RAID"
        ],
        fatalErrors: [
            "Entrer seul",
            "Ignorer l’ordre du chef",
            "Tirer sans avoir identifié la cible"
        ],
        equipment: [
            ["Gilet lourd", "Obligatoire pour toute l’équipe"],
            ["Casque", "Protection de la tête"],
            ["Lampe", "Identifier les personnes"],
            ["Radio", "Une seule personne parle à la fois"]
        ],
        roles: [
            ["Chef", "Décide de l’entrée, de l’arrêt et du repli"],
            ["Ouvreur", "Ouvre sur ordre"],
            ["Équipiers", "Contrôlent les pièces et ne s’isolent pas"],
            ["Radio", "Informe le commandement"]
        ],
        cases: [
            { situation: "Des pleurs d’enfant derrière une porte", good: "Prévenir le chef, évacuer en priorité", bad: "Partir seul sans prévenir" },
            { situation: "Le suspect annonce qu’il a un otage", good: "Arrêter, contenir, demander le RAID et un négociateur", bad: "Lancer l’assaut" },
            { situation: "Un habitant surgit dans le couloir", good: "Identifier, ordonner calmement, mettre à l’abri", bad: "Le braquer sans l’écouter" }
        ],
        quiz: [
            { question: "Peut-on entrer seul ?", answer: "Non", distractors: ["Oui, si la porte est ouverte", "Oui, pour un contrôle rapide", "Oui, si le chef le demande"], correct: 0 },
            { question: "Qui donne l’ordre d’entrée ?", answer: "Le chef", distractors: ["Le premier équipier", "L’ouvreur", "La radio"], correct: 2 },
            { question: "Que faire face à un retranché sans urgence ?", answer: "Boucler et appeler le RAID", distractors: ["Lancer l’assaut immédiatement", "Entrer seul discrètement", "Quitter les lieux sans rien dire"], correct: 1 },
            { question: "Priorité absolue ?", answer: "Les vies humaines", distractors: ["L’interpellation", "La saisie des armes", "La rapidité de l’entrée"], correct: 0 },
            { question: "Qu’annonce-t-on à l’entrée ?", answer: "Police", distractors: ["Rien, il faut rester discret", "Le nom du chef de colonne", "Le numéro du bâtiment"], correct: 3 }
        ]
    },
    {
        id: 3,
        ref: "FORM-2026-0003",
        title: "Contrôle routier",
        shortTitle: "Contrôle routier",
        summary: "Choisir un lieu sûr, vérifier conducteur et véhicule et réagir à un refus d’obtempérer.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-3-controle-routier.pdf",
        corrigePdf: "assets/formation/corrige-3-controle-routier.pdf",
        objectives: [
            "Choisir un lieu de contrôle sûr",
            "Vérifier conducteur et véhicule",
            "Réagir à un refus d’obtempérer"
        ],
        theory: [
            "Équipage de deux minimum.",
            "Contrôle dans un endroit visible, hors virage.",
            "Documents : permis, carte grise, assurance, identité.",
            "Une fouille de véhicule exige un motif prévu par la loi.",
            "Rester poli et annoncer le motif."
        ],
        procedure: [
            "Annoncer le véhicule et le lieu",
            "Faire stationner et couper le moteur",
            "Se présenter et donner le motif",
            "Demander les documents",
            "Vérifier les fichiers pendant que le collègue surveille",
            "Verbaliser, avertir, interpeller ou laisser repartir"
        ],
        radio: [
            "« TN, contrôle à [lieu], [modèle], plaque [plaque], [nombre] occupants. »",
            "« Demande vérification de la plaque. »",
            "« Refus d’obtempérer, direction [lieu]. »"
        ],
        exercises: [
            "Contrôle simple en règle",
            "Conducteur agressif sans assurance",
            "Refus d’obtempérer avec annonces et abandon si trop dangereux"
        ],
        fatalErrors: [
            "Se placer devant un véhicule pour le bloquer",
            "Contrôler seul sans prévenir",
            "Insulter ou provoquer"
        ],
        equipment: [
            ["Gilet de visibilité", "De nuit comme de jour"],
            ["Cônes", "Protéger la zone"],
            ["Éthylotest", "Contrôle d’alcoolémie"],
            ["Terminal", "Vérification de la plaque et du permis"]
        ],
        roles: [
            ["Contrôleur", "Parle au conducteur et vérifie les papiers"],
            ["Couverture", "Surveille les occupants et la circulation"],
            ["Radio", "Annonce le début et la fin du contrôle"]
        ],
        cases: [
            { situation: "Le conducteur n’a pas son permis", good: "Vérifier son identité et le fichier, puis appliquer la règle", bad: "S’énerver ou fouiller sans motif" },
            { situation: "Le passager descend brusquement", good: "Demander calmement de remonter, prévenir le collègue", bad: "Perdre de vue le conducteur" },
            { situation: "Le véhicule redémarre", good: "Ne pas s’accrocher, annoncer la fuite, suivre si la sécurité le permet", bad: "Se jeter devant le véhicule" }
        ],
        quiz: [
            { question: "Combien d’agents au minimum ?", answer: "Deux", distractors: ["Un", "Trois", "Quatre"], correct: 1 },
            { question: "Premier geste radio ?", answer: "Annoncer lieu et plaque", distractors: ["Demander un renfort RAID", "Attendre la fin du contrôle", "Appeler le procureur"], correct: 2 },
            { question: "Où contrôler ?", answer: "Endroit visible et sûr", distractors: ["Dans un virage", "Sous un tunnel", "Au milieu d’une intersection"], correct: 0 },
            { question: "Quand abandonner une poursuite ?", answer: "Quand le danger devient trop grand", distractors: ["Dès que le véhicule accélère", "Après dix secondes", "Jamais, il faut toujours suivre"], correct: 3 },
            { question: "Que dit-on au conducteur ?", answer: "Le motif du contrôle", distractors: ["Rien, on vérifie seulement les papiers", "Une menace de sanction", "Son futur montant d’amende"], correct: 1 }
        ]
    },
    {
        id: 4,
        ref: "FORM-2026-0004",
        title: "Procédure judiciaire et garde à vue",
        shortTitle: "Procédure & GAV",
        summary: "Placer en garde à vue pour un motif valable, notifier les droits et rédiger un procès-verbal.",
        steps: 7,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-4-procedure-judiciaire.pdf",
        corrigePdf: "assets/formation/corrige-4-procedure-judiciaire.pdf",
        objectives: [
            "Placer en garde à vue pour un motif valable",
            "Notifier les droits",
            "Rédiger un procès-verbal"
        ],
        theory: [
            "La garde à vue suppose des raisons plausibles de soupçonner un crime ou un délit puni de prison.",
            "Elle est décidée par un OPJ et le procureur est informé dès le début.",
            "Durée : 24 h, renouvelable une fois en droit commun.",
            "Droits : connaître l’infraction, avocat, médecin, faire prévenir un proche, interprète, se taire.",
            "La personne est présumée innocente."
        ],
        procedure: [
            "Présenter la personne à l’OPJ",
            "Noter l’heure de début",
            "Notifier les droits et recueillir les demandes",
            "Inventorier les objets retirés",
            "Auditionner, avec avocat s’il est demandé",
            "Rédiger le PV",
            "Appliquer la décision : remise en liberté ou poursuites"
        ],
        radio: [
            "« Une personne interpellée pour [motif], retour au commissariat. »",
            "« OPJ demandé pour une mise en garde à vue. »"
        ],
        exercises: [
            "Notification complète des droits",
            "Audition avec un figurant qui nie les faits",
            "PV : date, heure, lieu, agent, faits, déclarations, signature"
        ],
        fatalErrors: [
            "Oublier la notification des droits",
            "Menacer ou frapper le gardé à vue",
            "Inventer des preuves"
        ],
        equipment: [
            ["Registre de garde à vue", "Heures et actes"],
            ["Procès-verbal", "Trace écrite de chaque acte"],
            ["Scellés", "Objets saisis"],
            ["Local de sûreté", "Surveillance régulière"]
        ],
        roles: [
            ["OPJ", "Décide et contrôle la mesure"],
            ["Enquêteur", "Auditionne et rédige"],
            ["Avocat", "Assiste la personne"],
            ["Procureur", "Informé, contrôle la mesure"]
        ],
        cases: [
            { situation: "La personne demande un médecin", good: "Faire prévenir le médecin et le noter", bad: "Refuser ou oublier" },
            { situation: "Elle refuse de parler", good: "Respecter son silence et le noter", bad: "Menacer pour obtenir des aveux" },
            { situation: "La durée arrive à son terme", good: "Obtenir la décision de prolongation ou remettre en liberté", bad: "Laisser la personne sans décision" }
        ],
        quiz: [
            { question: "Qui décide la garde à vue ?", answer: "Un OPJ", distractors: ["Le gardien de la paix", "Le procureur", "L’avocat"], correct: 2 },
            { question: "Durée initiale de droit commun ?", answer: "24 heures", distractors: ["12 heures", "48 heures", "72 heures"], correct: 0 },
            { question: "Peut-on se taire ?", answer: "Oui", distractors: ["Non, il faut tout expliquer", "Seulement après 24 heures", "Seulement devant le procureur"], correct: 3 },
            { question: "Qui est informé dès le début ?", answer: "Le procureur", distractors: ["Le maire", "La presse", "Le RAID"], correct: 0 },
            { question: "Que note-t-on d’abord ?", answer: "L’heure de début", distractors: ["Le nom de l’avocat", "L’adresse du commissariat", "Le numéro du PV"], correct: 2 }
        ]
    },
    {
        id: 5,
        ref: "FORM-2026-0005",
        title: "Enquête judiciaire",
        shortTitle: "Enquête",
        summary: "Préserver une scène, recueillir indices et témoignages et présenter un dossier cohérent.",
        steps: 7,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-5-enquete-judiciaire.pdf",
        corrigePdf: "assets/formation/corrige-5-enquete-judiciaire.pdf",
        objectives: [
            "Préserver une scène",
            "Recueillir indices et témoignages",
            "Présenter un dossier cohérent"
        ],
        theory: [
            "La scène est protégée avant tout examen.",
            "Chaque indice est noté, emballé et identifié.",
            "Séparer les témoins.",
            "Distinguer les faits constatés des hypothèses.",
            "Les perquisitions suivent le cadre légal."
        ],
        procedure: [
            "Porter secours et sécuriser",
            "Délimiter le périmètre",
            "Tenir la liste des personnes entrées",
            "Photographier puis collecter les indices",
            "Entendre les témoins séparément",
            "Recouper avec les caméras et fichiers disponibles",
            "Rédiger la synthèse et la transmettre"
        ],
        radio: [
            "« Périmètre en place à [lieu], demande enquêteurs. »",
            "« Indice découvert, je le préserve. »"
        ],
        exercises: [
            "Scène de braquage avec trois indices",
            "Deux témoins contradictoires",
            "Dossier final : chronologie, indices, auditions, conclusion"
        ],
        fatalErrors: [
            "Manipuler un indice sans protection",
            "Laisser des civils sur la scène",
            "Utiliser des informations non vérifiées"
        ],
        equipment: [
            ["Gants", "Éviter de contaminer les indices"],
            ["Sachets et étiquettes", "Numéro, date, lieu, agent"],
            ["Rubalise", "Délimiter le périmètre"],
            ["Appareil photo", "Photographier avant de toucher"]
        ],
        roles: [
            ["Directeur d’enquête", "Organise et conclut"],
            ["Gardien de scène", "Tient la liste des entrées"],
            ["Collecteur", "Photographie et emballe"],
            ["Auditeur", "Entend les témoins"]
        ],
        cases: [
            { situation: "Une douille est près de la sortie", good: "Numéroter, photographier, puis emballer", bad: "La mettre dans sa poche" },
            { situation: "Un proche veut entrer", good: "Le tenir hors du périmètre avec tact", bad: "Le laisser traverser la scène" },
            { situation: "Deux témoins donnent deux couleurs de voiture", good: "Noter les deux et vérifier les caméras", bad: "Choisir la version qui arrange" }
        ],
        quiz: [
            { question: "Que fait-on avant tout ?", answer: "Secourir et sécuriser", distractors: ["Photographier la scène", "Interroger les témoins", "Emballer les indices"], correct: 1 },
            { question: "Photo avant ou après collecte ?", answer: "Avant", distractors: ["Après", "Les deux au choix", "On ne photographie pas les indices"], correct: 3 },
            { question: "Témoins ensemble ou séparés ?", answer: "Séparés", distractors: ["Ensemble", "Au choix", "Jamais entendus"], correct: 0 },
            { question: "Qu’écrit-on sur un sachet ?", answer: "Numéro, date, lieu, agent", distractors: ["Seulement le numéro", "Le nom du suspect", "La peine encourue"], correct: 2 },
            { question: "Une hypothèse est-elle une preuve ?", answer: "Non", distractors: ["Oui, si elle est crédible", "Oui, si elle est écrite dans le PV", "Oui, après 24 heures"], correct: 1 }
        ]
    },
    {
        id: 6,
        ref: "FORM-2026-0006",
        title: "Interpellation",
        shortTitle: "Interpellation",
        summary: "Interpeller avec un motif clair, employer une force proportionnée et assurer la sécurité de la personne.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-6-interpellation.pdf",
        corrigePdf: "assets/formation/corrige-6-interpellation.pdf",
        objectives: [
            "Interpeller avec un motif clair",
            "Employer une force proportionnée",
            "Assurer la sécurité de la personne"
        ],
        theory: [
            "On privilégie la parole.",
            "La force n’est utilisée que si nécessaire et cesse avec la résistance.",
            "Le menottage n’est pas automatique : danger pour soi ou autrui, ou risque de fuite.",
            "La palpation de sécurité est faite, autant que possible, par un agent du même sexe.",
            "Une personne maîtrisée est sous la responsabilité des policiers."
        ],
        procedure: [
            "Identifier la personne et annoncer le renfort",
            "Se présenter et donner des ordres simples",
            "Menotter si justifié",
            "Palper et retirer les objets dangereux",
            "Annoncer le motif",
            "Vérifier l’état de santé, puis transporter"
        ],
        radio: [
            "« Interpellation en cours à [lieu], demande un équipage. »",
            "« Un interpellé, calme, retour au poste. »"
        ],
        exercises: [
            "Personne coopérative",
            "Personne qui conteste et s’énerve",
            "Fuite à pied avec annonces régulières"
        ],
        fatalErrors: [
            "Continuer la force sur une personne maîtrisée",
            "Interpeller sans motif",
            "Laisser un blessé sans secours"
        ],
        equipment: [
            ["Menottes", "Seulement si justifié"],
            ["Gants", "Palpation"],
            ["Caméra piéton", "Trace des faits"],
            ["Radio", "Demande de renfort"]
        ],
        roles: [
            ["Interpellateur", "Parle et procède"],
            ["Appui", "Surveille l’environnement"],
            ["Chauffeur", "Prépare le transport"],
            ["Chef", "Contrôle la proportionnalité"]
        ],
        cases: [
            { situation: "La personne crie mais ne bouge pas", good: "Parler calmement, laisser une chance d’obéir", bad: "Recourir aussitôt à la force" },
            { situation: "Elle se plaint de mal respirer", good: "La placer assise ou sur le côté, appeler les secours, surveiller", bad: "Maintenir une pression sur elle" },
            { situation: "Des passants filment", good: "Garder son calme et maintenir une distance", bad: "Confisquer les téléphones" }
        ],
        quiz: [
            { question: "Premier moyen ?", answer: "La parole", distractors: ["La force", "Le menottage", "Le taser"], correct: 0 },
            { question: "Menottage automatique ?", answer: "Non", distractors: ["Oui, toujours", "Oui, pour toute interpellation", "Seulement la nuit"], correct: 2 },
            { question: "Quand cesse la force ?", answer: "Dès que la résistance cesse", distractors: ["À la fin de la garde à vue", "Quand le collègue arrive", "Après le menottage"], correct: 3 },
            { question: "Qui palpe ?", answer: "Autant que possible un agent du même sexe", distractors: ["Toujours le chef de patrouille", "Un agent du RAID uniquement", "Jamais personne"], correct: 1 },
            { question: "Malaise : que faire ?", answer: "Appeler les secours et surveiller", distractors: ["Continuer la palpation", "La laisser seule", "Attendre la fin de la garde à vue"], correct: 0 }
        ]
    },
    {
        id: 7,
        ref: "FORM-2026-0007",
        title: "Brigadier-chef et major",
        shortTitle: "Brigadier-chef",
        summary: "Encadrer une équipe de gardiens de la paix, faire le lien avec les officiers et contrôler le travail et la tenue.",
        steps: 6,
        minNote: "12 / 20",
        pdf: "assets/formation/fiche-7-brigadier-chef.pdf",
        corrigePdf: "assets/formation/corrige-7-brigadier-chef.pdf",
        previewPages: 2,
        theoryTitle: "Grades et fonctions",
        procedureTitle: "Déroulé d’une prise de fonction",
        objectives: [
            "Encadrer une équipe de gardiens de la paix",
            "Faire le lien entre le terrain et les officiers",
            "Contrôler le travail et la tenue"
        ],
        theory: [
            "Brigadier-chef : Chef d’équipe ou adjoint au chef de brigade ; dirige les interventions, forme les jeunes, vérifie les écrits.",
            "Major : Plus haut grade de son corps ; chef de brigade ou d’unité, adjoint d’un officier, organise le service."
        ],
        procedure: [
            "Faire l’appel et vérifier les tenues",
            "Contrôler armes, radios et véhicules",
            "Donner les consignes et répartir les patrouilles",
            "Suivre les interventions à la radio",
            "Se rendre sur les interventions sensibles",
            "Relire les comptes rendus et informer l’officier"
        ],
        radio: [
            "« Chef de brigade à tous : prise de service, annoncez vos indicatifs. »",
            "« Je me rends sur place, attendez mon arrivée. »"
        ],
        exercises: [
            "Briefing de début de service en 5 minutes",
            "Gérer deux appels simultanés avec deux équipages",
            "Corriger un compte rendu incomplet"
        ],
        fatalErrors: [
            "Envoyer un équipage sans informations",
            "Couvrir une faute grave",
            "Ne pas rendre compte à la hiérarchie"
        ],
        equipment: [
            ["Radio", "Diriger les équipages"],
            ["Registre de service", "Tracer effectifs et événements"],
            ["Arme de service", "Dotation individuelle"]
        ],
        roles: [
            ["Chef", "Décide et répartit"],
            ["Équipiers", "Exécutent et rendent compte"],
            ["Officier", "Informé des faits importants"]
        ],
        cases: [
            { situation: "Un gardien arrive sans radio", good: "L’équiper avant le départ", bad: "Le laisser partir" },
            { situation: "Un agent s’énerve contre un usager", good: "Le relayer et reprendre calmement", bad: "Laisser faire" },
            { situation: "Deux urgences en même temps", good: "Prioriser le danger pour les personnes", bad: "Traiter dans l’ordre d’arrivée" }
        ],
        quiz: [
            { question: "Quel est le grade le plus élevé de ce corps ?", answer: "Le major", distractors: ["Le brigadier-chef", "Le gardien de la paix", "Le lieutenant"], correct: 3 },
            { question: "Qui relit les comptes rendus ?", answer: "Le chef (brigadier-chef ou major)", distractors: ["Le procureur", "Uniquement l’officier", "Le maire"], correct: 0 },
            { question: "Que vérifier à la prise de service ?", answer: "Effectifs, tenues, armes, radios, véhicules", distractors: ["Seulement les tenues", "Uniquement les véhicules", "La météo et le trafic"], correct: 1 },
            { question: "À qui rendre compte ?", answer: "À l’officier", distractors: ["Au préfet", "Au procureur", "Au maire"], correct: 2 },
            { question: "Quelle priorité entre deux appels ?", answer: "Le danger pour les personnes", distractors: ["L’ordre d’arrivée", "Le plus ancien dans la journée", "Le moins éloigné géographiquement"], correct: 3 }
        ]
    },
    {
        id: 8,
        ref: "FORM-2026-0008",
        title: "Lieutenant de police",
        shortTitle: "Lieutenant",
        summary: "Commander une unité ou un groupe, préparer et diriger les opérations et appliquer les directives du commissaire.",
        steps: 6,
        minNote: "12 / 20",
        pdf: "assets/formation/fiche-8-lieutenant.pdf",
        corrigePdf: "assets/formation/corrige-8-lieutenant.pdf",
        previewPages: 2,
        theoryTitle: "Grades et fonctions",
        procedureTitle: "Déroulé d’une prise de fonction",
        objectives: [
            "Commander une unité ou un groupe",
            "Préparer et diriger les opérations",
            "Appliquer les directives du commissaire"
        ],
        theory: [
            "Élève lieutenant : En formation à l’école des officiers ; observe et apprend.",
            "Lieutenant stagiaire : Exerce sur le terrain en étant suivi et évalué.",
            "Lieutenant : Officier : commande un groupe ou une brigade, ou dirige des enquêtes s’il est habilité."
        ],
        procedure: [
            "Prendre connaissance des événements en cours",
            "Réunir les chefs de brigade",
            "Fixer les priorités de la journée",
            "Diriger les opérations importantes",
            "Contrôler les procédures",
            "Rendre compte au capitaine ou au commissaire"
        ],
        radio: [
            "« Officier sur place, je prends la direction des opérations. »",
            "« Demande un équipage en renfort, périmètre à tenir. »"
        ],
        exercises: [
            "Préparer un contrôle coordonné à trois équipages",
            "Rédiger un compte rendu au commissaire",
            "Désigner les rôles lors d’un accident grave"
        ],
        fatalErrors: [
            "Agir sans informer la hiérarchie",
            "Exposer une équipe sans nécessité",
            "Sortir du cadre légal"
        ],
        equipment: [
            ["Radio", "Coordonner les unités"],
            ["Plan du secteur", "Placer les équipages"],
            ["Main courante", "Tracer les événements"]
        ],
        roles: [
            ["Lieutenant", "Dirige"],
            ["Major", "Seconde et encadre"],
            ["Équipages", "Exécutent"]
        ],
        cases: [
            { situation: "Manifestation imprévue", good: "Évaluer, demander des renforts, informer", bad: "Charger sans ordre" },
            { situation: "Conflit entre deux agents", good: "Les entendre séparément", bad: "Ignorer" },
            { situation: "Forcené retranché", good: "Boucler et demander le RAID", bad: "Entrer sans urgence" }
        ],
        quiz: [
            { question: "Qui suit le lieutenant stagiaire ?", answer: "Sa hiérarchie, qui l’évalue", distractors: ["Uniquement le RAID", "Le procureur", "Aucun, il travaille seul"], correct: 0 },
            { question: "Qui seconde le lieutenant ?", answer: "Le major ou le brigadier-chef", distractors: ["Le commissaire", "Le préfet", "Un civil habilité"], correct: 1 },
            { question: "Que faire face à un forcené ?", answer: "Boucler et demander le RAID", distractors: ["Entrer sans urgence", "Quitter les lieux", "Attendre sans rien faire"], correct: 2 },
            { question: "À qui rendre compte ?", answer: "Au capitaine ou au commissaire", distractors: ["Au procureur", "Au préfet", "À l’inspection"], correct: 3 },
            { question: "Que fixer en début de journée ?", answer: "Les priorités", distractors: ["Les amendes", "Les congés", "Les promotions"], correct: 0 }
        ]
    },
    {
        id: 9,
        ref: "FORM-2026-0009",
        title: "Capitaine de police",
        shortTitle: "Capitaine",
        summary: "Diriger un service ou une unité importante, coordonner plusieurs groupes et évaluer les lieutenants et gradés.",
        steps: 6,
        minNote: "12 / 20",
        pdf: "assets/formation/fiche-9-capitaine.pdf",
        corrigePdf: "assets/formation/corrige-9-capitaine.pdf",
        previewPages: 2,
        theoryTitle: "Grades et fonctions",
        procedureTitle: "Déroulé d’une prise de fonction",
        objectives: [
            "Diriger un service ou une unité importante",
            "Coordonner plusieurs groupes",
            "Évaluer les lieutenants et gradés"
        ],
        theory: [
            "Capitaine : Officier confirmé : chef d’unité ou adjoint d’un chef de service, coordonne les lieutenants, planifie les opérations et suit les enquêtes."
        ],
        procedure: [
            "Analyser l’activité des dernières 24 heures",
            "Répartir les missions entre les groupes",
            "Valider les plannings",
            "Préparer les opérations",
            "Contrôler les résultats",
            "Rendre compte au commissaire"
        ],
        radio: [
            "« Capitaine à toutes unités : dispositif en place, attendez l’ordre. »",
            "« Point de situation demandé à chaque chef de groupe. »"
        ],
        exercises: [
            "Monter un dispositif avec deux groupes",
            "Établir un planning avec un absent",
            "Faire un retour d’opération"
        ],
        fatalErrors: [
            "Donner des ordres contradictoires",
            "Négliger la sécurité des effectifs",
            "Valider une procédure sans la lire"
        ],
        equipment: [
            ["Radio", "Commander le dispositif"],
            ["Ordre de service", "Formaliser la mission"],
            ["Plan", "Positionner les groupes"]
        ],
        roles: [
            ["Capitaine", "Coordonne"],
            ["Lieutenants", "Dirigent leur groupe"],
            ["Commissaire", "Valide et décide"]
        ],
        cases: [
            { situation: "Effectif insuffisant", good: "Prioriser et demander un renfort", bad: "Maintenir tout sans prévenir" },
            { situation: "Procédure incomplète", good: "La faire corriger", bad: "La signer" },
            { situation: "Presse sur place", good: "Renvoyer vers l’autorité habilitée", bad: "Donner des détails" }
        ],
        quiz: [
            { question: "Qui le capitaine coordonne-t-il ?", answer: "Les lieutenants et leurs groupes", distractors: ["Le procureur et le préfet", "Les gardiens de la paix seuls", "Les commissaires divisionnaires"], correct: 1 },
            { question: "Que faire d’une procédure incomplète ?", answer: "La faire corriger", distractors: ["La signer", "La détruire", "La classer sans suite"], correct: 2 },
            { question: "Qui parle à la presse ?", answer: "L’autorité habilitée", distractors: ["Tous les agents", "Le gardien stagiaire", "N’importe quel témoin"], correct: 3 },
            { question: "Que valide-t-il ?", answer: "Les plannings", distractors: ["Les peines de prison", "Les jugements", "Les contrats d’assurance"], correct: 0 },
            { question: "À qui rend-il compte ?", answer: "Au commissaire", distractors: ["Au maire", "Au procureur", "Au directeur général"], correct: 1 }
        ]
    },
    {
        id: 10,
        ref: "FORM-2026-0010",
        title: "Commandant de police",
        shortTitle: "Commandant",
        summary: "Diriger un service, seconder le commissaire et organiser les moyens humains et matériels.",
        steps: 6,
        minNote: "12 / 20",
        pdf: "assets/formation/fiche-10-commandant.pdf",
        corrigePdf: "assets/formation/corrige-10-commandant.pdf",
        previewPages: 2,
        theoryTitle: "Grades et fonctions",
        procedureTitle: "Déroulé d’une prise de fonction",
        objectives: [
            "Diriger un service",
            "Seconder le commissaire",
            "Organiser les moyens humains et matériels"
        ],
        theory: [
            "Commandant : Plus haut grade des officiers : chef de service ou adjoint du commissaire, pilote les officiers, gère effectifs et moyens, conduit les grandes opérations."
        ],
        procedure: [
            "Faire le point avec les capitaines",
            "Arbitrer les moyens disponibles",
            "Valider le dispositif du jour",
            "Suivre les affaires sensibles",
            "Représenter le service en réunion",
            "Rendre compte au commissaire"
        ],
        radio: [
            "« PC, ici commandant : activation du dispositif. »",
            "« Toutes unités, levée du dispositif, compte rendu à suivre. »"
        ],
        exercises: [
            "Organiser un service d’ordre",
            "Répartir les effectifs entre deux missions",
            "Présenter un bilan au commissaire"
        ],
        fatalErrors: [
            "Décider sans informations vérifiées",
            "Abandonner le commandement en opération",
            "Cacher un incident"
        ],
        equipment: [
            ["Radio et PC", "Diriger à distance"],
            ["Tableau des effectifs", "Gérer les moyens"],
            ["Ordre d’opération", "Fixer le cadre"]
        ],
        roles: [
            ["Commandant", "Pilote le service"],
            ["Capitaines", "Coordonnent"],
            ["Commissaire", "Fixe la stratégie"]
        ],
        cases: [
            { situation: "Blessé parmi les effectifs", good: "Secours, relève, information immédiate", bad: "Poursuivre sans rien dire" },
            { situation: "Deux opérations le même jour", good: "Prioriser et répartir", bad: "Tout engager sur une seule" },
            { situation: "Faute d’un officier", good: "Établir les faits et rendre compte", bad: "Sanctionner à chaud" }
        ],
        quiz: [
            { question: "Quelle est sa place chez les officiers ?", answer: "Le grade le plus élevé", distractors: ["Le grade le plus bas", "Un grade de direction générale", "Un grade de gardien"], correct: 2 },
            { question: "Qui seconde-t-il ?", answer: "Le commissaire", distractors: ["Le lieutenant", "Le procureur", "Le maire"], correct: 3 },
            { question: "D’où dirige-t-il une grande opération ?", answer: "Du poste de commandement", distractors: ["De son domicile", "Du commissariat uniquement", "Depuis son véhicule personnel seulement"], correct: 0 },
            { question: "Que faire si un agent est blessé ?", answer: "Secours, relève, information", distractors: ["Poursuivre sans rien dire", "Attendre la fin du service", "Le renvoyer chez lui sans avis"], correct: 1 },
            { question: "Face à une faute ?", answer: "Établir les faits et rendre compte", distractors: ["Sanctionner à chaud", "Ignorer la faute", "La couvrir"], correct: 2 }
        ]
    },
    {
        id: 11,
        ref: "FORM-2026-0011",
        title: "Commissaires de police",
        shortTitle: "Commissaires",
        summary: "Diriger un commissariat ou un grand service, définir la stratégie de sécurité et travailler avec le préfet, le procureur et le maire.",
        steps: 6,
        minNote: "12 / 20",
        pdf: "assets/formation/fiche-11-commissaires.pdf",
        corrigePdf: "assets/formation/corrige-11-commissaires.pdf",
        previewPages: 2,
        theoryTitle: "Grades et fonctions",
        procedureTitle: "Déroulé d’une prise de fonction",
        objectives: [
            "Diriger un commissariat ou un grand service",
            "Définir la stratégie de sécurité du secteur",
            "Travailler avec le préfet, le procureur et le maire"
        ],
        theory: [
            "Commissaire : Chef de service : commande officiers et gardiens, magistrature administrative et judiciaire selon son poste.",
            "Commissaire principal : Ancien grade figurant sur d’anciennes planches ; il n’est plus attribué.",
            "Commissaire divisionnaire : Dirige un service ou une circonscription importante, encadre des commissaires."
        ],
        procedure: [
            "Recevoir le rapport de commandement",
            "Fixer les objectifs",
            "Décider des opérations majeures",
            "Échanger avec le procureur et le préfet",
            "Contrôler la déontologie et les procédures",
            "Évaluer les résultats"
        ],
        radio: [
            "« Autorité sur place, je prends la direction. »",
            "« Ordre validé, exécution. »"
        ],
        exercises: [
            "Réunion de commandement avec les officiers",
            "Préparer la sécurisation d’un événement",
            "Répondre à une plainte contre un agent"
        ],
        fatalErrors: [
            "Donner un ordre illégal",
            "Étouffer une faute",
            "Négliger la sécurité du public"
        ],
        equipment: [
            ["Poste de commandement", "Diriger"],
            ["Tableau de bord", "Suivre l’activité"],
            ["Ordre d’opération", "Engager les forces"]
        ],
        roles: [
            ["Commissaire", "Décide"],
            ["Commandant", "Met en œuvre"],
            ["Procureur", "Dirige la police judiciaire"]
        ],
        cases: [
            { situation: "Usage de l’arme par un agent", good: "Secours, préservation, procureur et inspection informés", bad: "Arranger la version" },
            { situation: "Plainte contre un agent", good: "Faire enquêter impartialement", bad: "Classer sans examen" },
            { situation: "Trouble grave", good: "Adapter le dispositif et informer le préfet", bad: "Agir seul sans informer" }
        ],
        quiz: [
            { question: "Qui dirige la police judiciaire ?", answer: "Le procureur de la République", distractors: ["Le maire", "Le préfet", "Le commissaire général"], correct: 3 },
            { question: "Le grade de commissaire principal est-il attribué ?", answer: "Non, c’est un ancien grade", distractors: ["Oui, à tous les commissaires", "Oui, en début de carrière", "Oui, uniquement la nuit"], correct: 0 },
            { question: "Qui encadre des commissaires ?", answer: "Le divisionnaire", distractors: ["Le major", "Le brigadier", "Le gardien"], correct: 1 },
            { question: "Qui informer d’un trouble grave ?", answer: "Le préfet", distractors: ["Le procureur uniquement", "La presse", "Personne"], correct: 2 },
            { question: "Après un tir d’agent ?", answer: "Secours, préservation, procureur et inspection", distractors: ["Rien, l’agent rédige seul", "On efface les traces", "On attend 24 heures"], correct: 3 }
        ]
    },
    {
        id: 12,
        ref: "FORM-2026-0012",
        title: "Haute direction",
        shortTitle: "Haute direction",
        summary: "Piloter la police à grande échelle, fixer les orientations et les moyens et contrôler l’action des services.",
        steps: 6,
        minNote: "12 / 20",
        pdf: "assets/formation/fiche-12-haute.pdf",
        corrigePdf: "assets/formation/corrige-12-haute.pdf",
        previewPages: 2,
        theoryTitle: "Grades et fonctions",
        procedureTitle: "Déroulé d’une prise de fonction",
        objectives: [
            "Piloter la police à grande échelle",
            "Fixer les orientations et les moyens",
            "Contrôler l’action des services"
        ],
        theory: [
            "Commissaire général : Grade de direction de très grands services (absent des anciennes planches).",
            "Contrôleur général : Dirige une structure départementale, zonale ou une sous-direction.",
            "Inspecteur général : Haute direction et missions de contrôle, d’audit ou d’inspection.",
            "Directeur des services actifs : Dirige une grande direction nationale ou de la préfecture de police."
        ],
        procedure: [
            "Analyser la situation générale",
            "Arrêter les orientations",
            "Attribuer les moyens",
            "Coordonner avec les autorités",
            "Faire contrôler les services",
            "Rendre compte au directeur général"
        ],
        radio: [
            "« Cellule de crise activée, points de situation toutes les 30 minutes. »",
            "« Décision validée par la direction. »"
        ],
        exercises: [
            "Animer une cellule de crise",
            "Répartir des renforts entre deux secteurs",
            "Présenter les conclusions d’une inspection"
        ],
        fatalErrors: [
            "Décider pour un intérêt personnel",
            "Bloquer un contrôle légitime",
            "Communiquer une information non vérifiée"
        ],
        equipment: [
            ["Salle de crise", "Suivre les événements"],
            ["Rapports", "Décider sur des faits"],
            ["Liaisons sécurisées", "Transmettre les ordres"]
        ],
        roles: [
            ["Directeur", "Arrête la stratégie"],
            ["Commissaires", "Appliquent"],
            ["Inspection", "Contrôle"]
        ],
        cases: [
            { situation: "Crise sur plusieurs sites", good: "Cellule de crise et priorités", bad: "Disperser les ordres" },
            { situation: "Alerte sur un chef de service", good: "Saisir l’inspection", bad: "Étouffer" },
            { situation: "Manque d’effectifs", good: "Arbitrer et demander des renforts", bad: "Ignorer" }
        ],
        quiz: [
            { question: "Qui mène les inspections ?", answer: "L’inspection, avec notamment les inspecteurs généraux", distractors: ["Le maire", "Les gardiens de la paix", "Les témoins"], correct: 0 },
            { question: "À qui rendre compte ?", answer: "Au directeur général", distractors: ["Au maire", "Au procureur", "Au commissaire de quartier"], correct: 1 },
            { question: "Que faire en crise multiple ?", answer: "Cellule de crise et priorités", distractors: ["Disperser les ordres", "Attendre sans agir", "Tout confier à un seul agent"], correct: 2 },
            { question: "Quel grade manque sur les anciennes planches ?", answer: "Commissaire général", distractors: ["Major", "Lieutenant", "Brigadier-chef"], correct: 3 },
            { question: "Face à une alerte sur un chef ?", answer: "Saisir l’inspection", distractors: ["Étouffer l’affaire", "Le promouvoir", "Ignorer l’alerte"], correct: 0 }
        ]
    },
    {
        id: 13,
        ref: "FORM-2026-0013",
        title: "Gardiens de la paix et brigadiers",
        shortTitle: "Gardiens & brigadiers",
        summary: "Connaître les grades de la base, tenir sa place sur le terrain et rendre compte clairement.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-13-grades-gardiens.pdf",
        corrigePdf: "assets/formation/corrige-13-grades-gardiens.pdf",
        previewPages: 2,
        objectives: [
            "Connaître la mission et ses limites",
            "Appliquer le déroulé en sécurité",
            "Rendre compte clairement"
        ],
        theory: [
            "Gardien stagiaire : Apprend sur le terrain, encadré par un titulaire.",
            "Gardien de la paix : Police secours, patrouilles, contrôles, interpellations.",
            "Sous-brigadier : Appellation d’un gardien expérimenté ; conseille les plus jeunes.",
            "Brigadier (en extinction) : Chef d’équipage ou de petite unité."
        ],
        procedure: [
            "Prendre les consignes",
            "Vérifier le matériel",
            "Partir en patrouille",
            "Traiter les appels",
            "Rendre compte",
            "Rédiger les écrits"
        ],
        radio: [
            "« Équipage en patrouille, disponible. »"
        ],
        exercises: [
            "Mise en situation simple en binôme",
            "Mise en situation avec imprévu",
            "Compte rendu oral puis écrit"
        ],
        fatalErrors: [
            "Désobéir à une consigne de sécurité",
            "Sortir du cadre légal",
            "Se mettre en danger inutilement"
        ],
        equipment: [
            ["Radio", "Vérifié avant le service"],
            ["Gilet", "Vérifié avant le service"],
            ["Menottes", "Vérifié avant le service"]
        ],
        roles: [
            ["Chef", "Décide et coordonne"],
            ["Équipier", "Exécute et protège"],
            ["Formateur", "Observe et évalue"]
        ],
        cases: [
            { situation: "Doute sur une consigne", good: "Demander au chef", bad: "Improviser" }
        ],
        quiz: [
            { question: "Qui encadre le stagiaire ?", answer: "Un titulaire", distractors: ["Le préfet", "Aucun agent", "Le procureur"], correct: 1 },
            { question: "Que vérifier avant de partir ?", answer: "Le matériel", distractors: ["La météo", "Les congés", "Le bulletin de paie"], correct: 2 }
        ]
    },
    {
        id: 14,
        ref: "FORM-2026-0014",
        title: "Police secours",
        shortTitle: "Police secours",
        summary: "Répondre aux appels 17, protéger les personnes et intervenir au moins à deux.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-14-police-secours.pdf",
        corrigePdf: "assets/formation/corrige-14-police-secours.pdf",
        previewPages: 2,
        objectives: [
            "Connaître la mission et ses limites",
            "Appliquer le déroulé en sécurité",
            "Rendre compte clairement"
        ],
        theory: [
            "Répondre aux appels 17",
            "Protéger les personnes avant tout",
            "Toujours intervenir au moins à deux"
        ],
        procedure: [
            "Prendre l’appel et noter l’adresse",
            "Annoncer son départ",
            "Sécuriser les lieux",
            "Écouter les personnes",
            "Décider de la suite",
            "Rendre compte"
        ],
        radio: [
            "« Équipage disponible, je prends l’appel. »"
        ],
        exercises: [
            "Mise en situation simple en binôme",
            "Mise en situation avec imprévu",
            "Compte rendu oral puis écrit"
        ],
        fatalErrors: [
            "Intervenir seul sans le signaler",
            "Sortir du cadre légal",
            "Se mettre en danger inutilement"
        ],
        equipment: [
            ["Radio", "Vérifié avant le service"],
            ["Gilet", "Vérifié avant le service"],
            ["Trousse de secours", "Vérifié avant le service"]
        ],
        roles: [
            ["Chef", "Décide et coordonne"],
            ["Équipier", "Exécute et protège"],
            ["Formateur", "Observe et évalue"]
        ],
        cases: [
            { situation: "Dispute de voisins", good: "Séparer et écouter", bad: "Prendre parti" }
        ],
        quiz: [
            { question: "Combien d’agents au minimum ?", answer: "Deux", distractors: ["Un", "Trois", "Quatre"], correct: 2 },
            { question: "Quelle est l’erreur éliminatoire principale ?", answer: "Intervenir seul sans le signaler", distractors: ["Appeler du renfort", "Rendre compte", "Vérifier son matériel"], correct: 3 },
            { question: "À qui rendre compte ?", answer: "Au chef ou à la hiérarchie", distractors: ["À la presse", "Au maire", "À personne"], correct: 0 }
        ]
    },
    {
        id: 15,
        ref: "FORM-2026-0015",
        title: "Brigade anti-criminalité (BAC)",
        shortTitle: "BAC",
        summary: "Observer discrètement en flagrant délit, s’identifier à l’intervention et employer une force proportionnée.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-15-brigade-anti-criminalite-bac.pdf",
        corrigePdf: "assets/formation/corrige-15-brigade-anti-criminalite-bac.pdf",
        previewPages: 2,
        objectives: [
            "Connaître la mission et ses limites",
            "Appliquer le déroulé en sécurité",
            "Rendre compte clairement"
        ],
        theory: [
            "Flagrant délit et surveillance discrète",
            "Port du brassard à l’intervention",
            "Force nécessaire et proportionnée"
        ],
        procedure: [
            "Préparer le véhicule",
            "Patrouiller discrètement",
            "Observer les faits",
            "Demander du renfort",
            "Interpeller en s’identifiant",
            "Rédiger le compte rendu"
        ],
        radio: [
            "« BAC en observation, renfort à proximité. »"
        ],
        exercises: [
            "Mise en situation simple en binôme",
            "Mise en situation avec imprévu",
            "Compte rendu oral puis écrit"
        ],
        fatalErrors: [
            "Agir sans s’identifier",
            "Sortir du cadre légal",
            "Se mettre en danger inutilement"
        ],
        equipment: [
            ["Brassard", "Vérifié avant le service"],
            ["Radio", "Vérifié avant le service"],
            ["Menottes", "Vérifié avant le service"]
        ],
        roles: [
            ["Chef", "Décide et coordonne"],
            ["Équipier", "Exécute et protège"],
            ["Formateur", "Observe et évalue"]
        ],
        cases: [
            { situation: "Vol en cours", good: "Annoncer, demander renfort", bad: "Foncer seul" }
        ],
        quiz: [
            { question: "Que porter pour s’identifier ?", answer: "Le brassard", distractors: ["Un masque", "Un casque de moto", "Aucun signe distinctif"], correct: 3 },
            { question: "Quelle est l’erreur éliminatoire principale ?", answer: "Agir sans s’identifier", distractors: ["Prévenir le chef", "Demander du renfort", "Rédiger le compte rendu"], correct: 0 },
            { question: "À qui rendre compte ?", answer: "Au chef ou à la hiérarchie", distractors: ["À la presse", "Au maire", "À personne"], correct: 1 }
        ]
    },
    {
        id: 16,
        ref: "FORM-2026-0016",
        title: "Brigade motocycliste",
        shortTitle: "Motocycliste",
        summary: "Patrouiller à moto en sécurité, contrôler sur un lieu sûr et faire passer la sécurité avant la poursuite.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-16-brigade-motocycliste.pdf",
        corrigePdf: "assets/formation/corrige-16-brigade-motocycliste.pdf",
        previewPages: 2,
        objectives: [
            "Connaître la mission et ses limites",
            "Appliquer le déroulé en sécurité",
            "Rendre compte clairement"
        ],
        theory: [
            "La sécurité passe avant la poursuite",
            "Équipement complet obligatoire",
            "Priorité aux usagers vulnérables"
        ],
        procedure: [
            "Vérifier la moto",
            "S’équiper",
            "Annoncer sa patrouille",
            "Choisir un lieu de contrôle sûr",
            "Contrôler",
            "Rendre compte"
        ],
        radio: [
            "« Motard en position, contrôle en cours. »"
        ],
        exercises: [
            "Mise en situation simple en binôme",
            "Mise en situation avec imprévu",
            "Compte rendu oral puis écrit"
        ],
        fatalErrors: [
            "Prendre un risque pour un défaut mineur",
            "Sortir du cadre légal",
            "Se mettre en danger inutilement"
        ],
        equipment: [
            ["Casque", "Vérifié avant le service"],
            ["Gants", "Vérifié avant le service"],
            ["Radio intégrée", "Vérifié avant le service"]
        ],
        roles: [
            ["Chef", "Décide et coordonne"],
            ["Équipier", "Exécute et protège"],
            ["Formateur", "Observe et évalue"]
        ],
        cases: [
            { situation: "Fuite d’un deux-roues", good: "Relever les éléments et signaler", bad: "Poursuivre dangereusement" }
        ],
        quiz: [
            { question: "Priorité lors d’une fuite ?", answer: "La sécurité", distractors: ["La vitesse", "L’interpellation à tout prix", "La poursuite sans limite"], correct: 0 },
            { question: "Quelle est l’erreur éliminatoire principale ?", answer: "Prendre un risque pour un défaut mineur", distractors: ["Contrôler un véhicule", "Signaler un danger", "Rendre compte"], correct: 1 },
            { question: "À qui rendre compte ?", answer: "Au chef ou à la hiérarchie", distractors: ["À la presse", "Au maire", "À personne"], correct: 2 }
        ]
    },
    {
        id: 17,
        ref: "FORM-2026-0017",
        title: "Maintien de l’ordre",
        shortTitle: "Maintien de l’ordre",
        summary: "Protéger le droit de manifester, agir en unité sur ordre et graduer l’usage de la force.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-17-maintien-de-lordre.pdf",
        corrigePdf: "assets/formation/corrige-17-maintien-de-lordre.pdf",
        previewPages: 2,
        objectives: [
            "Connaître la mission et ses limites",
            "Appliquer le déroulé en sécurité",
            "Rendre compte clairement"
        ],
        theory: [
            "Protéger le droit de manifester",
            "Agir en unité et sur ordre",
            "Usage de la force gradué"
        ],
        procedure: [
            "Recevoir la mission",
            "S’équiper",
            "Se placer en ligne",
            "Rester en lien avec le chef",
            "Exécuter les ordres",
            "Compter les effectifs"
        ],
        radio: [
            "« Section en place, en attente d’ordres. »"
        ],
        exercises: [
            "Mise en situation simple en binôme",
            "Mise en situation avec imprévu",
            "Compte rendu oral puis écrit"
        ],
        fatalErrors: [
            "Quitter la ligne sans ordre",
            "Sortir du cadre légal",
            "Se mettre en danger inutilement"
        ],
        equipment: [
            ["Casque", "Vérifié avant le service"],
            ["Bouclier", "Vérifié avant le service"],
            ["Protections", "Vérifié avant le service"]
        ],
        roles: [
            ["Chef", "Décide et coordonne"],
            ["Équipier", "Exécute et protège"],
            ["Formateur", "Observe et évalue"]
        ],
        cases: [
            { situation: "Insulte d’un manifestant", good: "Rester calme", bad: "Répondre ou frapper" }
        ],
        quiz: [
            { question: "Qui ordonne l’action ?", answer: "L’autorité habilitée", distractors: ["Le premier manifestant", "La foule", "Chaque agent librement"], correct: 1 },
            { question: "Quelle est l’erreur éliminatoire principale ?", answer: "Quitter la ligne sans ordre", distractors: ["Rester en lien avec le chef", "Protéger le droit de manifester", "Compter les effectifs"], correct: 2 },
            { question: "À qui rendre compte ?", answer: "Au chef ou à la hiérarchie", distractors: ["À la presse", "Au maire", "À personne"], correct: 3 }
        ]
    },
    {
        id: 18,
        ref: "FORM-2026-0018",
        title: "RAID — Sensibilisation",
        shortTitle: "RAID",
        summary: "Connaître le rôle du RAID face aux crises graves : boucler, renseigner et laisser la négociation agir.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-18-raid-sensibilisation.pdf",
        corrigePdf: "assets/formation/corrige-18-raid-sensibilisation.pdf",
        previewPages: 2,
        objectives: [
            "Connaître la mission et ses limites",
            "Appliquer le déroulé en sécurité",
            "Rendre compte clairement"
        ],
        theory: [
            "Unité d’élite pour les crises graves",
            "Les premiers agents bouclent et renseignent",
            "La négociation est privilégiée"
        ],
        procedure: [
            "Évaluer le danger",
            "Se mettre à l’abri",
            "Boucler la zone",
            "Évacuer les civils",
            "Recueillir les informations",
            "Transmettre au RAID"
        ],
        radio: [
            "« Forcené retranché, périmètre en place, demande le RAID. »"
        ],
        exercises: [
            "Mise en situation simple en binôme",
            "Mise en situation avec imprévu",
            "Compte rendu oral puis écrit"
        ],
        fatalErrors: [
            "Entrer sans urgence vitale",
            "Sortir du cadre légal",
            "Se mettre en danger inutilement"
        ],
        equipment: [
            ["Radio", "Vérifié avant le service"],
            ["Gilet", "Vérifié avant le service"],
            ["Rubalise", "Vérifié avant le service"]
        ],
        roles: [
            ["Chef", "Décide et coordonne"],
            ["Équipier", "Exécute et protège"],
            ["Formateur", "Observe et évalue"]
        ],
        cases: [
            { situation: "Individu armé enfermé", good: "Boucler et appeler", bad: "Enfoncer la porte" }
        ],
        quiz: [
            { question: "Rôle des premiers agents ?", answer: "Boucler et renseigner", distractors: ["Entrer immédiatement", "Ouvrir la négociation seul", "Quitter la zone"], correct: 2 },
            { question: "Quelle est l’erreur éliminatoire principale ?", answer: "Entrer sans urgence vitale", distractors: ["Boucler le périmètre", "Évacuer les civils", "Renseigner l’équipe"], correct: 3 },
            { question: "À qui rendre compte ?", answer: "Au chef ou à la hiérarchie", distractors: ["À la presse", "Au maire", "À personne"], correct: 0 }
        ]
    },
    {
        id: 19,
        ref: "FORM-2026-0019",
        title: "Brigade cynophile",
        shortTitle: "Cynophile",
        summary: "Employer le chien de façon encadrée sous la responsabilité de son maître.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-19-brigade-cynophile.pdf",
        corrigePdf: "assets/formation/corrige-19-brigade-cynophile.pdf",
        previewPages: 2,
        objectives: [
            "Connaître la mission et ses limites",
            "Appliquer le déroulé en sécurité",
            "Rendre compte clairement"
        ],
        theory: [
            "Le maître reste responsable du chien",
            "Emploi strictement encadré",
            "Le bien-être du chien est essentiel"
        ],
        procedure: [
            "Vérifier l’état du chien",
            "Se présenter au chef",
            "Sécuriser la zone",
            "Avertir avant tout emploi",
            "Faire le travail demandé",
            "Rendre compte"
        ],
        radio: [
            "« Équipe cynophile sur place, écartez le public. »"
        ],
        exercises: [
            "Mise en situation simple en binôme",
            "Mise en situation avec imprévu",
            "Compte rendu oral puis écrit"
        ],
        fatalErrors: [
            "Lâcher le chien sans motif",
            "Sortir du cadre légal",
            "Se mettre en danger inutilement"
        ],
        equipment: [
            ["Laisse", "Vérifié avant le service"],
            ["Muselière", "Vérifié avant le service"],
            ["Eau", "Vérifié avant le service"]
        ],
        roles: [
            ["Chef", "Décide et coordonne"],
            ["Équipier", "Exécute et protège"],
            ["Formateur", "Observe et évalue"]
        ],
        cases: [
            { situation: "Foule proche", good: "Garder en laisse courte", bad: "Lâcher le chien" }
        ],
        quiz: [
            { question: "Qui répond du chien ?", answer: "Son maître", distractors: ["Le préfet", "Le procureur", "Le maire"], correct: 3 },
            { question: "Quelle est l’erreur éliminatoire principale ?", answer: "Lâcher le chien sans motif", distractors: ["Tenir le chien en laisse", "Avertir avant l’emploi", "Vérifier l’état du chien"], correct: 0 },
            { question: "À qui rendre compte ?", answer: "Au chef ou à la hiérarchie", distractors: ["À la presse", "Au maire", "À personne"], correct: 1 }
        ]
    },
    {
        id: 20,
        ref: "FORM-2026-0020",
        title: "Police judiciaire et OPJ",
        shortTitle: "Police judiciaire",
        summary: "Travailler sous l’autorité du procureur, respecter la présomption d’innocence et consigner chaque acte.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-20-police-judiciaire-et-opj.pdf",
        corrigePdf: "assets/formation/corrige-20-police-judiciaire-et-opj.pdf",
        previewPages: 2,
        objectives: [
            "Connaître la mission et ses limites",
            "Appliquer le déroulé en sécurité",
            "Rendre compte clairement"
        ],
        theory: [
            "Travail sous l’autorité du procureur",
            "Présomption d’innocence",
            "Chaque acte est consigné"
        ],
        procedure: [
            "Prendre la saisine",
            "Informer le procureur",
            "Réaliser les constatations",
            "Auditionner",
            "Exploiter les indices",
            "Transmettre la procédure"
        ],
        radio: [
            "« OPJ avisé, je me transporte sur les lieux. »"
        ],
        exercises: [
            "Mise en situation simple en binôme",
            "Mise en situation avec imprévu",
            "Compte rendu oral puis écrit"
        ],
        fatalErrors: [
            "Antidater un procès-verbal",
            "Sortir du cadre légal",
            "Se mettre en danger inutilement"
        ],
        equipment: [
            ["Procès-verbaux", "Vérifié avant le service"],
            ["Scellés", "Vérifié avant le service"],
            ["Ordinateur", "Vérifié avant le service"]
        ],
        roles: [
            ["Chef", "Décide et coordonne"],
            ["Équipier", "Exécute et protège"],
            ["Formateur", "Observe et évalue"]
        ],
        cases: [
            { situation: "Témoignages opposés", good: "Vérifier par les faits", bad: "Choisir au hasard" }
        ],
        quiz: [
            { question: "Qui dirige l’enquête ?", answer: "Le procureur", distractors: ["Le maire", "Le préfet", "Le témoin"], correct: 0 },
            { question: "Quelle est l’erreur éliminatoire principale ?", answer: "Antidater un procès-verbal", distractors: ["Informer le procureur", "Auditionner un témoin", "Placer sous scellés"], correct: 1 },
            { question: "À qui rendre compte ?", answer: "Au chef ou à la hiérarchie", distractors: ["À la presse", "Au maire", "À personne"], correct: 2 }
        ]
    },
    {
        id: 21,
        ref: "FORM-2026-0021",
        title: "Police technique et scientifique",
        shortTitle: "PTS",
        summary: "Préserver la scène, photographier avant de prélever et assurer la traçabilité des indices.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-21-police-technique-et-scientifique.pdf",
        corrigePdf: "assets/formation/corrige-21-police-technique-et-scientifique.pdf",
        previewPages: 2,
        objectives: [
            "Connaître la mission et ses limites",
            "Appliquer le déroulé en sécurité",
            "Rendre compte clairement"
        ],
        theory: [
            "Ne rien toucher avant fixation",
            "Éviter la contamination",
            "Assurer la traçabilité"
        ],
        procedure: [
            "Protéger la scène",
            "Photographier",
            "Numéroter les indices",
            "Prélever avec des gants",
            "Placer sous scellés",
            "Rédiger le rapport"
        ],
        radio: [
            "« PTS demandée, scène préservée. »"
        ],
        exercises: [
            "Mise en situation simple en binôme",
            "Mise en situation avec imprévu",
            "Compte rendu oral puis écrit"
        ],
        fatalErrors: [
            "Manipuler sans gants",
            "Sortir du cadre légal",
            "Se mettre en danger inutilement"
        ],
        equipment: [
            ["Gants", "Vérifié avant le service"],
            ["Appareil photo", "Vérifié avant le service"],
            ["Sachets", "Vérifié avant le service"]
        ],
        roles: [
            ["Chef", "Décide et coordonne"],
            ["Équipier", "Exécute et protège"],
            ["Formateur", "Observe et évalue"]
        ],
        cases: [
            { situation: "Pluie sur une trace", good: "Protéger et prioriser", bad: "Attendre" }
        ],
        quiz: [
            { question: "Que faire avant de prélever ?", answer: "Photographier", distractors: ["Tout déplacer", "Nettoyer la zone", "Attendre la pluie"], correct: 1 },
            { question: "Quelle est l’erreur éliminatoire principale ?", answer: "Manipuler sans gants", distractors: ["Numéroter les indices", "Placer sous scellés", "Rédiger le rapport"], correct: 2 },
            { question: "À qui rendre compte ?", answer: "Au chef ou à la hiérarchie", distractors: ["À la presse", "Au maire", "À personne"], correct: 3 }
        ]
    },
    {
        id: 22,
        ref: "FORM-2026-0022",
        title: "Accueil et prise de plainte",
        shortTitle: "Accueil & plainte",
        summary: "Accueillir une victime avec respect, prendre sa plainte sans la refuser et l’orienter.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-22-accueil-et-prise-de-plainte.pdf",
        corrigePdf: "assets/formation/corrige-22-accueil-et-prise-de-plainte.pdf",
        previewPages: 2,
        objectives: [
            "Connaître la mission et ses limites",
            "Appliquer le déroulé en sécurité",
            "Rendre compte clairement"
        ],
        theory: [
            "La plainte ne peut être refusée",
            "Respect et confidentialité",
            "Orienter la victime"
        ],
        procedure: [
            "Accueillir",
            "Mettre en confiance",
            "Écouter les faits",
            "Rédiger clairement",
            "Faire relire et signer",
            "Remettre le récépissé"
        ],
        radio: [
            "« Victime à l’accueil, besoin d’un officier. »"
        ],
        exercises: [
            "Mise en situation simple en binôme",
            "Mise en situation avec imprévu",
            "Compte rendu oral puis écrit"
        ],
        fatalErrors: [
            "Refuser de prendre la plainte",
            "Sortir du cadre légal",
            "Se mettre en danger inutilement"
        ],
        equipment: [
            ["Ordinateur", "Vérifié avant le service"],
            ["Formulaires", "Vérifié avant le service"],
            ["Bureau isolé", "Vérifié avant le service"]
        ],
        roles: [
            ["Chef", "Décide et coordonne"],
            ["Équipier", "Exécute et protège"],
            ["Formateur", "Observe et évalue"]
        ],
        cases: [
            { situation: "Victime en pleurs", good: "Laisser du temps", bad: "La presser" }
        ],
        quiz: [
            { question: "Peut-on refuser une plainte ?", answer: "Non", distractors: ["Oui, si on est seul", "Oui, le soir", "Oui, si la victime pleure"], correct: 2 },
            { question: "Quelle est l’erreur éliminatoire principale ?", answer: "Refuser de prendre la plainte", distractors: ["Écouter la victime", "Faire relire et signer", "Remettre le récépissé"], correct: 3 },
            { question: "À qui rendre compte ?", answer: "Au chef ou à la hiérarchie", distractors: ["À la presse", "Au maire", "À personne"], correct: 0 }
        ]
    },
    {
        id: 23,
        ref: "FORM-2026-0023",
        title: "Violences intrafamiliales",
        shortTitle: "Violences familiales",
        summary: "Protéger la victime, séparer les personnes, recueillir les faits et informer l’OPJ.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-23-violences-intrafamiliales.pdf",
        corrigePdf: "assets/formation/corrige-23-violences-intrafamiliales.pdf",
        previewPages: 2,
        objectives: [
            "Connaître la mission et ses limites",
            "Appliquer le déroulé en sécurité",
            "Rendre compte clairement"
        ],
        theory: [
            "La sécurité de la victime d’abord",
            "Entendre séparément",
            "Ne pas minimiser"
        ],
        procedure: [
            "Arriver à deux",
            "Mettre à l’abri",
            "Séparer les personnes",
            "Demander les secours",
            "Constater et recueillir",
            "Informer l’OPJ"
        ],
        radio: [
            "« Victime protégée, mis en cause séparé, avis OPJ. »"
        ],
        exercises: [
            "Mise en situation simple en binôme",
            "Mise en situation avec imprévu",
            "Compte rendu oral puis écrit"
        ],
        fatalErrors: [
            "Repartir sans vérifier la sécurité",
            "Sortir du cadre légal",
            "Se mettre en danger inutilement"
        ],
        equipment: [
            ["Radio", "Vérifié avant le service"],
            ["Trousse", "Vérifié avant le service"],
            ["Carnet", "Vérifié avant le service"]
        ],
        roles: [
            ["Chef", "Décide et coordonne"],
            ["Équipier", "Exécute et protège"],
            ["Formateur", "Observe et évalue"]
        ],
        cases: [
            { situation: "La victime dit que tout va bien", good: "Lui parler seule", bad: "Partir" }
        ],
        quiz: [
            { question: "Comment les entendre ?", answer: "Séparément", distractors: ["Ensemble", "Seulement la victime", "Uniquement le mis en cause"], correct: 3 },
            { question: "Quelle est l’erreur éliminatoire principale ?", answer: "Repartir sans vérifier la sécurité", distractors: ["Mettre la victime à l’abri", "Informer l’OPJ", "Demander les secours"], correct: 0 },
            { question: "À qui rendre compte ?", answer: "Au chef ou à la hiérarchie", distractors: ["À la presse", "Au maire", "À personne"], correct: 1 }
        ]
    },
    {
        id: 24,
        ref: "FORM-2026-0024",
        title: "Stupéfiants",
        shortTitle: "Stupéfiants",
        summary: "Agir dans le cadre légal, ne jamais goûter un produit et tracer chaque saisie sous scellés.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-24-stupefiants.pdf",
        corrigePdf: "assets/formation/corrige-24-stupefiants.pdf",
        previewPages: 2,
        objectives: [
            "Connaître la mission et ses limites",
            "Appliquer le déroulé en sécurité",
            "Rendre compte clairement"
        ],
        theory: [
            "Agir dans le cadre légal",
            "Ne jamais goûter ni sentir un produit",
            "Tracer chaque saisie"
        ],
        procedure: [
            "Recueillir l’information",
            "Préparer l’équipe",
            "Contrôler",
            "Sécuriser le produit avec des gants",
            "Placer sous scellés",
            "Rédiger"
        ],
        radio: [
            "« Découverte de produit, demande OPJ. »"
        ],
        exercises: [
            "Mise en situation simple en binôme",
            "Mise en situation avec imprévu",
            "Compte rendu oral puis écrit"
        ],
        fatalErrors: [
            "Manipuler sans gants",
            "Sortir du cadre légal",
            "Se mettre en danger inutilement"
        ],
        equipment: [
            ["Gants", "Vérifié avant le service"],
            ["Scellés", "Vérifié avant le service"],
            ["Balance homologuée", "Vérifié avant le service"]
        ],
        roles: [
            ["Chef", "Décide et coordonne"],
            ["Équipier", "Exécute et protège"],
            ["Formateur", "Observe et évalue"]
        ],
        cases: [
            { situation: "Sachet trouvé", good: "Isoler et sceller", bad: "Le garder en poche" }
        ],
        quiz: [
            { question: "Peut-on goûter un produit ?", answer: "Jamais", distractors: ["Oui, pour identifier", "Oui, sur ordre du chef", "Seulement en petite quantité"], correct: 0 },
            { question: "Quelle est l’erreur éliminatoire principale ?", answer: "Manipuler sans gants", distractors: ["Placer sous scellés", "Tracer la saisie", "Rédiger le rapport"], correct: 1 },
            { question: "À qui rendre compte ?", answer: "Au chef ou à la hiérarchie", distractors: ["À la presse", "Au maire", "À personne"], correct: 2 }
        ]
    },
    {
        id: 25,
        ref: "FORM-2026-0025",
        title: "Accident de la route",
        shortTitle: "Accident routier",
        summary: "Protéger la zone, alerter les secours, porter assistance et dépister alcool et stupéfiants.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-25-accident-de-la-route.pdf",
        corrigePdf: "assets/formation/corrige-25-accident-de-la-route.pdf",
        previewPages: 2,
        objectives: [
            "Connaître la mission et ses limites",
            "Appliquer le déroulé en sécurité",
            "Rendre compte clairement"
        ],
        theory: [
            "Protéger, alerter, secourir",
            "Éviter le sur-accident",
            "Dépister alcool et stupéfiants"
        ],
        procedure: [
            "Baliser",
            "Alerter les secours",
            "Porter assistance",
            "Dépister les conducteurs",
            "Relever les traces",
            "Rétablir la circulation"
        ],
        radio: [
            "« Accident avec blessé, demande SAMU et pompiers. »"
        ],
        exercises: [
            "Mise en situation simple en binôme",
            "Mise en situation avec imprévu",
            "Compte rendu oral puis écrit"
        ],
        fatalErrors: [
            "Oublier de baliser",
            "Sortir du cadre légal",
            "Se mettre en danger inutilement"
        ],
        equipment: [
            ["Cônes", "Vérifié avant le service"],
            ["Gilets", "Vérifié avant le service"],
            ["Éthylotest", "Vérifié avant le service"]
        ],
        roles: [
            ["Chef", "Décide et coordonne"],
            ["Équipier", "Exécute et protège"],
            ["Formateur", "Observe et évalue"]
        ],
        cases: [
            { situation: "Blessé conscient", good: "Rassurer sans le déplacer", bad: "Le sortir sans danger immédiat" }
        ],
        quiz: [
            { question: "Première action ?", answer: "Protéger", distractors: ["Circuler tout de suite", "Rentrer au poste", "Déplacer les blessés"], correct: 1 },
            { question: "Quelle est l’erreur éliminatoire principale ?", answer: "Oublier de baliser", distractors: ["Alerter les secours", "Porter assistance", "Relever les traces"], correct: 2 },
            { question: "À qui rendre compte ?", answer: "Au chef ou à la hiérarchie", distractors: ["À la presse", "Au maire", "À personne"], correct: 3 }
        ]
    },
    {
        id: 26,
        ref: "FORM-2026-0026",
        title: "Premiers secours",
        shortTitle: "Premiers secours",
        summary: "Sécuriser, vérifier conscience et respiration, alerter et appliquer les gestes appris.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-26-premiers-secours.pdf",
        corrigePdf: "assets/formation/corrige-26-premiers-secours.pdf",
        previewPages: 2,
        objectives: [
            "Connaître la mission et ses limites",
            "Appliquer le déroulé en sécurité",
            "Rendre compte clairement"
        ],
        theory: [
            "Appeler le 15, 18 ou 112",
            "Ne pas se mettre en danger",
            "Pratiquer selon sa formation certifiée"
        ],
        procedure: [
            "Sécuriser",
            "Vérifier la conscience",
            "Vérifier la respiration",
            "Alerter",
            "Appliquer les gestes appris",
            "Surveiller jusqu’aux secours"
        ],
        radio: [
            "« Victime inconsciente, secours demandés. »"
        ],
        exercises: [
            "Mise en situation simple en binôme",
            "Mise en situation avec imprévu",
            "Compte rendu oral puis écrit"
        ],
        fatalErrors: [
            "Laisser la victime seule",
            "Sortir du cadre légal",
            "Se mettre en danger inutilement"
        ],
        equipment: [
            ["Trousse", "Vérifié avant le service"],
            ["Défibrillateur", "Vérifié avant le service"],
            ["Gants", "Vérifié avant le service"]
        ],
        roles: [
            ["Chef", "Décide et coordonne"],
            ["Équipier", "Exécute et protège"],
            ["Formateur", "Observe et évalue"]
        ],
        cases: [
            { situation: "Inconscient qui respire", good: "Position latérale de sécurité", bad: "Donner à boire" }
        ],
        quiz: [
            { question: "Numéro européen ?", answer: "112", distractors: ["911", "15 uniquement", "17 uniquement"], correct: 2 },
            { question: "Quelle est l’erreur éliminatoire principale ?", answer: "Laisser la victime seule", distractors: ["Appeler le 112", "Vérifier la respiration", "Surveiller la victime"], correct: 3 },
            { question: "À qui rendre compte ?", answer: "Au chef ou à la hiérarchie", distractors: ["À la presse", "Au maire", "À personne"], correct: 0 }
        ]
    },
    {
        id: 27,
        ref: "FORM-2026-0027",
        title: "Communication radio",
        shortTitle: "Communication radio",
        summary: "Transmettre des messages courts et clairs, avec indicatif, lieu et situation, et libérer la fréquence.",
        steps: 6,
        minNote: "10 / 20",
        pdf: "assets/formation/fiche-27-communication-radio.pdf",
        corrigePdf: "assets/formation/corrige-27-communication-radio.pdf",
        previewPages: 2,
        objectives: [
            "Connaître la mission et ses limites",
            "Appliquer le déroulé en sécurité",
            "Rendre compte clairement"
        ],
        theory: [
            "Messages courts et clairs",
            "Donner indicatif, lieu, situation",
            "Priorité aux urgences"
        ],
        procedure: [
            "Vérifier la radio",
            "Écouter avant de parler",
            "Donner son indicatif",
            "Transmettre le message",
            "Attendre l’accusé",
            "Clore"
        ],
        radio: [
            "« Ici [indicatif], à [lieu], demande renfort. »"
        ],
        exercises: [
            "Mise en situation simple en binôme",
            "Mise en situation avec imprévu",
            "Compte rendu oral puis écrit"
        ],
        fatalErrors: [
            "Monopoliser la fréquence",
            "Sortir du cadre légal",
            "Se mettre en danger inutilement"
        ],
        equipment: [
            ["Radio", "Vérifié avant le service"],
            ["Batterie de rechange", "Vérifié avant le service"],
            ["Oreillette", "Vérifié avant le service"]
        ],
        roles: [
            ["Chef", "Décide et coordonne"],
            ["Équipier", "Exécute et protège"],
            ["Formateur", "Observe et évalue"]
        ],
        cases: [
            { situation: "Urgence pendant un message", good: "Libérer la fréquence", bad: "Continuer" }
        ],
        quiz: [
            { question: "Que dire d’abord ?", answer: "Son indicatif", distractors: ["Son avis personnel", "Le nom du maire", "Le numéro du PV"], correct: 3 },
            { question: "Quelle est l’erreur éliminatoire principale ?", answer: "Monopoliser la fréquence", distractors: ["Écouter avant de parler", "Attendre l’accusé", "Faire des messages courts"], correct: 0 },
            { question: "À qui rendre compte ?", answer: "Au chef ou à la hiérarchie", distractors: ["À la presse", "Au maire", "À personne"], correct: 1 }
        ]
    }
];
const QUIZ_TOTAL_QUESTIONS = FORMATION_FICHES.reduce((total, fiche) => total + fiche.quiz.length, 0);

const homeTabs = $<HTMLElement>("homeTabs");
const homeAccueilBtn = $<HTMLButtonElement>("homeAccueilBtn");
const formationSection = $<HTMLElement>("formationSection");
const revisionSection = $<HTMLElement>("revisionSection");
const dutySection = $<HTMLElement>("dutySection");
type HomeView = "pv" | "formation" | "revision" | "duty";
let activeHomeView: HomeView = "pv";
let activeFicheId: number | null = null;
let revisionFicheFilter: number | "all" = "all";
const revisionAnswers: Record<string, number> = {};

function quizKey(ficheId: number, questionIndex: number): string {
    return ficheId + ":" + questionIndex;
}
function getQuizOptions(q: FormationQuizQuestion): string[] {
    const options = [...q.distractors];
    options.splice(Math.max(0, Math.min(options.length, q.correct)), 0, q.answer);
    return options;
}
function setActiveHomeTab(view: HomeView): void {
    homeTabs.querySelectorAll<HTMLButtonElement>(".home-tab").forEach(btn => {
        const active = btn.dataset.homeTab === view;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
    });
}
function setHomeView(view: HomeView): void {
    activeHomeView = view;
    document.body.dataset.view = view;
    setActiveHomeTab(view);
    const isPv = view === "pv";
    catalogContainer.hidden = !isPv;
    filterBar.hidden = !isPv;
    formationSection.hidden = view !== "formation";
    revisionSection.hidden = view !== "revision";
    dutySection.hidden = view !== "duty";
    if (!isPv && dossierPanel.classList.contains("open"))
        setDossierOpen(false);
    else if (isPv)
        syncDossierMode();
    if (view === "formation")
        renderFormation();
    else if (view === "revision")
        renderRevision();
    else if (view === "duty")
        renderDutyView();
}
/* --- Formation --- */
const FORMATION_ASSET_VERSION = "3";
const FORMATION_SESSION_BUST = Date.now().toString(36);
function loadPreviewImageWithRetry(img: HTMLImageElement, baseSrc: string, attempt = 0): void {
    const sep = baseSrc.includes("?") ? "&" : "?";
    const url = baseSrc + sep + "v=" + FORMATION_ASSET_VERSION + "&t=" + FORMATION_SESSION_BUST + (attempt ? "&r=" + attempt : "");
    img.onerror = () => {
        if (attempt >= 3) {
            img.onerror = null;
            return;
        }
        window.setTimeout(() => loadPreviewImageWithRetry(img, baseSrc, attempt + 1), 700 * (attempt + 1));
    };
    img.onload = () => { img.onerror = null; };
    img.src = url;
}
function versionFormationAsset(href: string): string {
    if (!href.startsWith("assets/formation/") || href.includes("?"))
        return href;
    return href + "?v=" + FORMATION_ASSET_VERSION;
}
function buildDocLink(href: string, label: string, className = "training-link"): HTMLAnchorElement {
    const link = el("a", className, label);
    link.href = versionFormationAsset(href);
    link.target = "_blank";
    link.rel = "noopener";
    return link;
}
function buildCorrigeLink(fiche: FormationFiche, label = "Corrigé PDF"): HTMLElement {
    if (canAccessPNCorriges())
        return buildDocLink(fiche.corrigePdf, label, "training-link is-formateur");
    const locked = el("button", "training-link is-locked", label);
    locked.type = "button";
    locked.title = "Réservé au rôle Formateur";
    locked.addEventListener("click", () => showToast("Corrigé réservé au rôle Formateur. Modifie les rôles dans « Gestion des codes → Grades & rôles ».", true));
    return locked;
}
function buildTrainingButton(label: string, primary: boolean, onClick: () => void): HTMLButtonElement {
    const button = el("button", "training-btn" + (primary ? " is-primary" : ""), label);
    button.type = "button";
    button.addEventListener("click", onClick);
    return button;
}
/* --- Aperçus images des PDF (vignettes + visionneuse plein écran) --- */
interface PdfPreviewPage {
    src: string;
    label: string;
}
let pdfLightbox: HTMLDialogElement | null = null;
let pdfLightboxImg: HTMLImageElement | null = null;
let pdfLightboxTitle: HTMLElement | null = null;
let pdfLightboxCounter: HTMLElement | null = null;
let pdfLightboxPrev: HTMLButtonElement | null = null;
let pdfLightboxNext: HTMLButtonElement | null = null;
let pdfLightboxPages: readonly PdfPreviewPage[] = [];
let pdfLightboxIndex = 0;
function getPdfPreviewPages(pdfPath: string, count: number, labelPrefix = "Page"): PdfPreviewPage[] {
    const file = (pdfPath.split("/").pop() || "").replace(/\.pdf$/i, "");
    const pages: PdfPreviewPage[] = [];
    for (let page = 1; page <= count; page++) {
        pages.push({
            src: "assets/formation/previews/" + file + "-p" + page + ".webp",
            label: labelPrefix + " " + page + " / " + count
        });
    }
    return pages;
}
function getFichePreviewPages(fiche: FormationFiche): PdfPreviewPage[] {
    return getPdfPreviewPages(fiche.pdf, fiche.previewPages || 3);
}
function getCorrigePreviewPages(fiche: FormationFiche): PdfPreviewPage[] {
    const file = (fiche.corrigePdf.split("/").pop() || "").replace(/\.pdf$/i, "");
    return [{ src: "assets/formation/previews/" + file + "-p1.webp", label: "Corrigé · 1 page" }];
}
function ensurePdfLightbox(): HTMLDialogElement {
    if (pdfLightbox)
        return pdfLightbox;
    const dialog = el("dialog", "pdf-lightbox");
    dialog.setAttribute("aria-labelledby", "pdfLightboxTitle");
    const panel = el("div", "pdf-lightbox-panel");
    const bar = el("div", "pdf-lightbox-bar");
    const heading = el("div", "pdf-lightbox-heading");
    heading.append(el("span", "pdf-lightbox-kicker", "Aperçu PDF"));
    const title = el("h3", "pdf-lightbox-title");
    title.id = "pdfLightboxTitle";
    heading.appendChild(title);
    const close = el("button", "pdf-lightbox-close", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Fermer l’aperçu");
    close.addEventListener("click", () => dialog.close());
    bar.append(heading, close);
    const stage = el("div", "pdf-lightbox-stage");
    const prev = el("button", "pdf-lightbox-nav is-prev", "‹");
    prev.type = "button";
    prev.setAttribute("aria-label", "Page précédente");
    prev.addEventListener("click", () => stepPdfLightbox(-1));
    const img = el("img", "pdf-lightbox-img");
    img.alt = "";
    img.decoding = "async";
    const next = el("button", "pdf-lightbox-nav is-next", "›");
    next.type = "button";
    next.setAttribute("aria-label", "Page suivante");
    next.addEventListener("click", () => stepPdfLightbox(1));
    stage.append(prev, img, next);
    const foot = el("div", "pdf-lightbox-foot");
    const counter = el("span", "pdf-lightbox-counter");
    foot.append(counter, el("span", "pdf-lightbox-source", "Image extraite du PDF d’origine"));
    panel.append(bar, stage, foot);
    dialog.appendChild(panel);
    dialog.addEventListener("click", event => {
        if (event.target === dialog)
            dialog.close();
    });
    dialog.addEventListener("close", () => {
        document.body.classList.remove("pdf-lightbox-open");
        pdfLightboxPages = [];
    });
    dialog.addEventListener("keydown", event => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            stepPdfLightbox(-1);
        }
        else if (event.key === "ArrowRight") {
            event.preventDefault();
            stepPdfLightbox(1);
        }
    });
    document.body.appendChild(dialog);
    pdfLightbox = dialog;
    pdfLightboxImg = img;
    pdfLightboxTitle = title;
    pdfLightboxCounter = counter;
    pdfLightboxPrev = prev;
    pdfLightboxNext = next;
    return dialog;
}
function renderPdfLightbox(): void {
    const page = pdfLightboxPages[pdfLightboxIndex];
    if (!page || !pdfLightboxImg || !pdfLightboxCounter)
        return;
    const title = pdfLightboxTitle?.textContent || "Aperçu PDF";
    loadPreviewImageWithRetry(pdfLightboxImg, page.src);
    pdfLightboxImg.alt = title + " — " + page.label;
    const multiple = pdfLightboxPages.length > 1;
    pdfLightboxCounter.textContent = page.label + (multiple ? " · " + (pdfLightboxIndex + 1) + " / " + pdfLightboxPages.length : "");
    if (pdfLightboxPrev && pdfLightboxNext) {
        pdfLightboxPrev.hidden = !multiple;
        pdfLightboxNext.hidden = !multiple;
        pdfLightboxPrev.disabled = pdfLightboxIndex <= 0;
        pdfLightboxNext.disabled = pdfLightboxIndex >= pdfLightboxPages.length - 1;
    }
}
function stepPdfLightbox(delta: number): void {
    if (pdfLightboxPages.length <= 1)
        return;
    const count = pdfLightboxPages.length;
    pdfLightboxIndex = (pdfLightboxIndex + delta + count) % count;
    renderPdfLightbox();
}
function openPdfLightbox(title: string, pages: readonly PdfPreviewPage[], index = 0): void {
    if (!pages.length)
        return;
    const dialog = ensurePdfLightbox();
    pdfLightboxPages = pages;
    pdfLightboxIndex = Math.max(0, Math.min(index, pages.length - 1));
    if (pdfLightboxTitle)
        pdfLightboxTitle.textContent = title;
    renderPdfLightbox();
    if (!dialog.open) {
        document.body.classList.add("pdf-lightbox-open");
        dialog.showModal();
    }
}
function buildPdfThumbButton(alt: string, title: string, pages: readonly PdfPreviewPage[], index: number, className: string, lazy = true): HTMLButtonElement {
    const page = pages[index];
    const button = el("button", "pdf-thumb " + className);
    button.type = "button";
    button.setAttribute("aria-label", "Agrandir l’aperçu : " + title + (page ? " — " + page.label : ""));
    if (page) {
        const img = el("img", "pdf-thumb-img");
        loadPreviewImageWithRetry(img, page.src);
        img.alt = alt;
        img.loading = lazy ? "lazy" : "eager";
        img.decoding = "async";
        img.width = 595;
        img.height = 842;
        button.appendChild(img);
    }
    button.addEventListener("click", () => openPdfLightbox(title, pages, index));
    return button;
}
function buildFichePdfGallery(fiche: FormationFiche): HTMLElement {
    const pages = getFichePreviewPages(fiche);
    const wrap = el("div", "fiche-pdf-wrap");
    wrap.appendChild(el("p", "fiche-pdf-note", "Images des " + pages.length + " pages du PDF d’origine — clique sur une page pour l’agrandir."));
    const gallery = el("div", "fiche-pdf-gallery");
    pages.forEach((page, index) => {
        const item = el("figure", "fiche-pdf-page");
        item.append(
            buildPdfThumbButton("Fiche " + fiche.id + " — " + page.label, fiche.title, pages, index, "pdf-page-thumb", false),
            el("figcaption", "pdf-page-caption", page.label)
        );
        gallery.appendChild(item);
    });
    wrap.appendChild(gallery);
    return wrap;
}
function buildFicheList(items: readonly string[], ordered = false): HTMLElement {
    const list = el(ordered ? "ol" : "ul", "fiche-list");
    items.forEach(text => list.appendChild(el("li", null, text)));
    return list;
}
function buildFicheTable(headers: readonly string[], rows: readonly (readonly string[])[]): HTMLElement {
    const table = el("table", "fiche-table");
    const thead = el("thead");
    const headRow = el("tr");
    headers.forEach(header => headRow.appendChild(el("th", null, header)));
    thead.appendChild(headRow);
    const tbody = el("tbody");
    rows.forEach(cells => {
        const row = el("tr");
        cells.forEach(cell => row.appendChild(el("td", null, cell)));
        tbody.appendChild(row);
    });
    table.append(thead, tbody);
    return table;
}
function buildFicheBlock(roman: string, title: string, content: HTMLElement, extraClass = ""): HTMLElement {
    const block = el("section", "fiche-block" + (extraClass ? " " + extraClass : ""));
    const head = el("h3", "fiche-block-title");
    head.append(el("span", "fiche-roman", roman), document.createTextNode(title));
    block.append(head, content);
    return block;
}
function buildFicheCard(fiche: FormationFiche, index: number): HTMLElement {
    const card = el("article", "fiche-card");
    const top = el("div", "fiche-card-top");
    top.append(el("span", "fiche-num", "Fiche N°" + fiche.id), el("span", "fiche-ref", fiche.ref));
    const previewPages = getFichePreviewPages(fiche);
    const cover = el("div", "fiche-card-cover-wrap");
    cover.append(
        buildPdfThumbButton("Aperçu de la fiche " + fiche.id + " — " + fiche.title, fiche.title, previewPages, 0, "fiche-card-cover", false),
        el("span", "fiche-card-cover-tag", "Aperçu PDF · " + previewPages.length + " pages")
    );
    const title = el("h3", "fiche-card-title", fiche.title);
    const summary = el("p", "fiche-card-summary", fiche.summary);
    const meta = el("div", "fiche-card-meta");
    meta.append(
        el("span", "training-stat", fiche.steps + " étapes"),
        el("span", "training-stat", "Note min. " + fiche.minNote),
        el("span", "training-stat", fiche.quiz.length + " questions")
    );
    const actions = el("div", "fiche-card-actions");
    const openButton = buildTrainingButton("Lire la fiche", true, () => {
        activeFicheId = fiche.id;
        renderFormation();
        window.scrollTo({ top: 0, behavior: "auto" });
    });
    actions.append(openButton, buildDocLink(fiche.pdf, "PDF"), buildCorrigeLink(fiche));
    card.style.setProperty("--fiche-delay", (index * 45) + "ms");
    card.append(top, cover, title, summary, meta, actions);
    return card;
}
function buildFicheReader(fiche: FormationFiche): HTMLElement {
    const wrap = el("article", "fiche-reader");
    const position = FORMATION_FICHES.findIndex(item => item.id === fiche.id);
    const previous = FORMATION_FICHES[position - 1];
    const next = FORMATION_FICHES[position + 1];
    const top = el("div", "fiche-reader-top");
    top.appendChild(buildTrainingButton("← Toutes les fiches", false, () => {
        activeFicheId = null;
        renderFormation();
    }));
    const nav = el("div", "fiche-reader-nav");
    if (previous) nav.appendChild(buildTrainingButton("‹ N°" + previous.id + " · " + previous.shortTitle, false, () => {
        activeFicheId = previous.id;
        renderFormation();
        window.scrollTo({ top: 0, behavior: "auto" });
    }));
    if (next) nav.appendChild(buildTrainingButton("N°" + next.id + " · " + next.shortTitle + " ›", false, () => {
        activeFicheId = next.id;
        renderFormation();
        window.scrollTo({ top: 0, behavior: "auto" });
    }));
    top.appendChild(nav);

    const hero = el("header", "fiche-reader-hero");
    hero.appendChild(el("span", "training-kicker", "FICHE DE FORMATION N°" + fiche.id + " · " + fiche.ref));
    hero.appendChild(el("h2", "training-title", fiche.title));
    hero.appendChild(el("p", "training-lead", fiche.summary));
    const meta = el("div", "fiche-card-meta");
    meta.append(
        el("span", "training-stat", fiche.steps + " étapes"),
        el("span", "training-stat", "Note minimale " + fiche.minNote),
        el("span", "training-stat", "Service : Police nationale · Imperivm")
    );
    hero.appendChild(meta);
    const actions = el("div", "fiche-reader-actions");
    actions.append(
        buildDocLink(fiche.pdf, "Ouvrir la fiche PDF", "training-btn is-primary"),
        buildCorrigeLink(fiche, "Corrigé PDF (Formateur)"),
        buildTrainingButton("Réviser cette fiche", false, () => {
            revisionFicheFilter = fiche.id;
            setHomeView("revision");
            window.scrollTo({ top: 0, behavior: "auto" });
        })
    );
    hero.appendChild(actions);

    const body = el("div", "fiche-reader-body");
    body.append(
        buildFicheBlock("I", "Objectifs", buildFicheList(fiche.objectives)),
        buildFicheBlock("II", fiche.theoryTitle || "Partie théorique", buildFicheList(fiche.theory)),
        buildFicheBlock("III", fiche.procedureTitle || "Déroulé de l’intervention", buildFicheList(fiche.procedure, true)),
        buildFicheBlock("IV", "Annonces radio types", buildFicheList(fiche.radio), "is-radio"),
        buildFicheBlock("V", "Exercices pratiques", buildFicheList(fiche.exercises, true)),
        buildFicheBlock("VI", "Erreurs éliminatoires", buildFicheList(fiche.fatalErrors), "is-danger"),
        buildFicheBlock("VII", "Matériel", buildFicheTable(["Équipement", "Usage"], fiche.equipment)),
        buildFicheBlock("VIII", "Rôles", buildFicheTable(["Rôle", "Mission"], fiche.roles))
    );
    const cases = el("div", "fiche-cases");
    fiche.cases.forEach(item => {
        const card = el("div", "fiche-case");
        card.appendChild(el("p", "fiche-case-situation", item.situation));
        const good = el("p", "fiche-case-line is-good");
        good.append(el("strong", null, "Bonne réaction : "), document.createTextNode(item.good));
        const bad = el("p", "fiche-case-line is-bad");
        bad.append(el("strong", null, "Faute : "), document.createTextNode(item.bad));
        card.append(good, bad);
        cases.appendChild(card);
    });
    body.appendChild(buildFicheBlock("IX", "Cas pratiques", cases));
    const pagesBlock = buildFicheBlock("PDF", "Aperçu du PDF d’origine", buildFichePdfGallery(fiche), "is-pdf");
    wrap.append(top, hero, pagesBlock, body);
    return wrap;
}
function renderFormation(): void {
    formationSection.replaceChildren();
    const fiche = activeFicheId === null ? null : FORMATION_FICHES.find(item => item.id === activeFicheId) || null;
    if (fiche) {
        formationSection.appendChild(buildFicheReader(fiche));
        return;
    }
    const hero = el("header", "training-hero");
    hero.append(
        el("span", "training-kicker", "POLICE NATIONALE · IMPERIVM — FORMATION"),
        el("h2", "training-title", "Fiches de formation"),
        el("p", "training-lead", FORMATION_FICHES.length + " fiches pédagogiques (note minimale 10/20 ou 12/20) : théorie, déroulé de l’intervention, annonces radio, exercices, erreurs éliminatoires, matériel, rôles et cas pratiques. Les corrigés sont réservés au rôle Formateur.")
    );
    const stats = el("div", "training-stats");
    stats.append(
        el("span", "training-stat", FORMATION_FICHES.length + " fiches"),
        el("span", "training-stat", QUIZ_TOTAL_QUESTIONS + " questions en révision"),
        el("span", "training-stat", "PDF d’origine joints")
    );
    hero.appendChild(stats);
    const grid = el("div", "fiche-grid");
    FORMATION_FICHES.forEach((item, index) => grid.appendChild(buildFicheCard(item, index)));
    formationSection.append(hero, grid);
}
/* --- Révision --- */
interface QuizEntry {
    fiche: FormationFiche;
    index: number;
    question: FormationQuizQuestion;
}
function getQuizEntries(filter: number | "all"): QuizEntry[] {
    const entries: QuizEntry[] = [];
    FORMATION_FICHES.forEach(fiche => {
        if (filter !== "all" && fiche.id !== filter)
            return;
        fiche.quiz.forEach((question, index) => entries.push({ fiche, index, question }));
    });
    return entries;
}
function buildQuizCard(entry: QuizEntry): HTMLElement {
    const { fiche, index, question } = entry;
    const key = quizKey(fiche.id, index);
    const selected = revisionAnswers[key];
    const answered = selected !== undefined;
    const card = el("article", "quiz-card" + (answered ? (selected === question.correct ? " is-correct" : " is-wrong") : ""));
    const head = el("div", "quiz-head");
    head.append(
        el("span", "quiz-fiche", "Fiche " + fiche.id + " · " + fiche.shortTitle),
        el("span", "quiz-index", "Question " + (index + 1) + " / " + fiche.quiz.length)
    );
    const title = el("h3", "quiz-question", question.question);
    const options = el("div", "quiz-options");
    const letters = ["A", "B", "C", "D"];
    getQuizOptions(question).forEach((text, optionIndex) => {
        const button = el("button", "quiz-option");
        button.type = "button";
        button.append(el("span", "quiz-letter", letters[optionIndex] || String(optionIndex + 1)), el("span", "quiz-option-text", text));
        if (answered) {
            button.disabled = true;
            if (optionIndex === question.correct) button.classList.add("is-correct");
            else if (optionIndex === selected) button.classList.add("is-wrong");
            else button.classList.add("is-dim");
            button.setAttribute("aria-pressed", String(optionIndex === selected));
        }
        button.addEventListener("click", () => {
            if (revisionAnswers[key] !== undefined)
                return;
            revisionAnswers[key] = optionIndex;
            renderRevision();
        });
        options.appendChild(button);
    });
    card.append(head, title, options);
    if (answered) {
        const ok = selected === question.correct;
        const feedback = el("p", "quiz-feedback " + (ok ? "is-correct" : "is-wrong"));
        const optionsList = getQuizOptions(question);
        const picked = optionsList[selected] || "";
        feedback.append(
            el("strong", null, ok ? "Bonne réponse !" : "Réponse incorrecte" + (picked ? " (" + picked + ")" : "") + "."),
            document.createTextNode(" Corrigé : " + question.answer)
        );
        card.appendChild(feedback);
    }
    return card;
}
function buildCorrigesPanel(entries: readonly QuizEntry[]): HTMLElement {
    const unlocked = canAccessPNCorriges();
    const panel = el("section", "corriges-panel " + (unlocked ? "is-unlocked" : "is-locked"));
    if (!unlocked) {
        const head = el("div", "corriges-head");
        head.appendChild(el("h3", "corriges-title", "Corrigés formateur — accès réservé"));
        head.appendChild(el("span", "corriges-badge is-locked", "Rôle Formateur requis"));
        const text = el("p", "corriges-text", "Les corrigés officiels (PDF et tableaux complets) sont réservés aux titulaires du rôle Formateur ou à l’administrateur. Demande à ton responsable, ou attribue le rôle Formateur dans « Gestion des codes → Grades & rôles ».");
        panel.append(head, text);
        return panel;
    }
    const head = el("div", "corriges-head");
    head.appendChild(el("h3", "corriges-title", "Corrigés formateur"));
    head.appendChild(el("span", "corriges-badge", "Accès Formateur"));
    panel.appendChild(head);
    panel.appendChild(el("p", "corriges-text", "Tableaux questions / réponses officiels et PDF corrigés, réservés au rôle Formateur."));
    const list = el("div", "corriges-list");
    const ficheIds: number[] = [];
    entries.forEach(entry => { if (!ficheIds.includes(entry.fiche.id)) ficheIds.push(entry.fiche.id); });
    ficheIds.forEach(ficheId => {
        const fiche = FORMATION_FICHES.find(item => item.id === ficheId);
        if (!fiche) return;
        const details = el("details", "corrige-details");
        const summary = el("summary", null, "Fiche N°" + fiche.id + " — " + fiche.title + " · " + fiche.quiz.length + " réponses");
        const table = buildFicheTable(["Question", "Réponse"], fiche.quiz.map(item => [item.question, item.answer] as const));
        const previewPages = getCorrigePreviewPages(fiche);
        const previewRow = el("div", "corrige-pdf-preview");
        previewRow.appendChild(buildPdfThumbButton(
            "Aperçu du corrigé PDF — Fiche N°" + fiche.id + " · " + fiche.title,
            "Corrigé PDF — Fiche N°" + fiche.id + " · " + fiche.title,
            previewPages,
            0,
            "corrige-pdf-thumb"
        ));
        const previewMeta = el("div", "corrige-pdf-meta");
        previewMeta.append(
            el("p", "corrige-pdf-hint", "Aperçu image du corrigé PDF officiel (1 page). Clique sur la vignette pour l’agrandir."),
            buildDocLink(fiche.corrigePdf, "Télécharger le corrigé PDF", "training-link is-formateur")
        );
        previewRow.appendChild(previewMeta);
        details.append(summary, previewRow, table);
        list.appendChild(details);
    });
    panel.appendChild(list);
    return panel;
}
function renderRevision(): void {
    revisionSection.replaceChildren();
    const filter = revisionFicheFilter;
    const entries = getQuizEntries(filter);
    let answered = 0;
    let correct = 0;
    entries.forEach(entry => {
        const selected = revisionAnswers[quizKey(entry.fiche.id, entry.index)];
        if (selected === undefined) return;
        answered++;
        if (selected === entry.question.correct) correct++;
    });
    recordRevisionCompletion(filter, entries.length, answered, correct);

    const hero = el("header", "training-hero");
    hero.append(
        el("span", "training-kicker", "RÉVISION · QUESTIONNAIRES DES FICHES"),
        el("h2", "training-title", "Révision"),
        el("p", "training-lead", QUIZ_TOTAL_QUESTIONS + " questions à choix multiples issues des corrigés officiels (" + FORMATION_FICHES.length + " fiches). Choisis une réponse pour voir immédiatement la correction ; le score se met à jour à chaque question.")
    );
    revisionSection.appendChild(hero);

    const toolbar = el("div", "revision-toolbar");
    const filters = el("div", "revision-filters");
    const allChip = el("button", "revision-chip" + (filter === "all" ? " is-active" : ""), "Toutes les fiches (" + QUIZ_TOTAL_QUESTIONS + ")");
    allChip.type = "button";
    allChip.setAttribute("aria-pressed", String(filter === "all"));
    allChip.addEventListener("click", () => { revisionFicheFilter = "all"; renderRevision(); });
    filters.appendChild(allChip);
    FORMATION_FICHES.forEach(fiche => {
        const chip = el("button", "revision-chip" + (filter === fiche.id ? " is-active" : ""), "Fiche " + fiche.id + " · " + fiche.shortTitle + " (" + fiche.quiz.length + ")");
        chip.type = "button";
        chip.setAttribute("aria-pressed", String(filter === fiche.id));
        chip.addEventListener("click", () => { revisionFicheFilter = fiche.id; renderRevision(); });
        filters.appendChild(chip);
    });
    toolbar.appendChild(filters);

    const scoreBox = el("div", "revision-score");
    scoreBox.append(
        el("small", null, "Score"),
        el("strong", "revision-score-value", correct + " / " + answered),
        el("span", "revision-score-sub", answered + " / " + entries.length + " " + plural(entries.length, "question", "questions") + (answered > 1 ? " répondues" : ""))
    );
    toolbar.appendChild(scoreBox);
    toolbar.appendChild(buildTrainingButton("Recommencer", false, () => {
        entries.forEach(entry => { delete revisionAnswers[quizKey(entry.fiche.id, entry.index)]; });
        lastQuizRecordSignature = "";
        renderRevision();
        showToast("Révision réinitialisée.", false);
    }));
    revisionSection.appendChild(toolbar);

    if (entries.length && answered === entries.length) {
        const ratio = correct / entries.length;
        const message = ratio >= 0.8 ? "Excellent niveau !" : ratio >= 0.5 ? "Bon travail, continue la révision." : "À revoir : relis les fiches concernées.";
        const result = el("div", "quiz-result " + (ratio >= 0.8 ? "is-gold" : ratio >= 0.5 ? "is-ok" : "is-low"));
        result.appendChild(el("strong", null, "Révision terminée — " + correct + " / " + entries.length));
        result.appendChild(el("span", null, message));
        revisionSection.appendChild(result);
    }

    const list = el("div", "quiz-list");
    entries.forEach(entry => list.appendChild(buildQuizCard(entry)));
    revisionSection.appendChild(list);
    revisionSection.appendChild(buildCorrigesPanel(entries));
}
function initializeHomeViews(): void {
    homeAccueilBtn.addEventListener("click", () => {
        activeFicheId = null;
        if (activeHomeView !== "pv")
            setHomeView("pv");
        else if (dossierPanel.classList.contains("open"))
            setDossierOpen(false);
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });
    homeTabs.addEventListener("click", event => {
        const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>(".home-tab") : null;
        if (!button) return;
        const tab = button.dataset.homeTab;
        if (tab !== "pv" && tab !== "formation" && tab !== "revision" && tab !== "duty") return;
        if (activeHomeView === tab) {
            if (tab === "formation" && activeFicheId !== null) {
                activeFicheId = null;
                renderFormation();
                window.scrollTo({ top: 0, behavior: "auto" });
            }
            return;
        }
        if (tab === "formation") activeFicheId = null;
        setHomeView(tab);
        addAuditEvent("navigation", "Vue « " + (button.textContent || tab).trim() + " » ouverte");
        window.scrollTo({ top: 0, behavior: "auto" });
    });
    setHomeView("pv");
}

/* =========================================================================
   QUART — DONNÉES PARTAGÉES, ACTIVITÉ, FAVORIS, MODÈLES & CLOUD
   ========================================================================= */
const PN_DUTY_KEY = "imperivm-pn-duty-v1";
const PN_CONSIGNES_KEY = "imperivm-pn-consignes-v1";
const PN_TEAM_TEMPLATES_KEY = "imperivm-pn-team-templates-v1";
const PN_PERSONAL_TEMPLATES_KEY = "imperivm-pn-personal-templates-v1";
const PN_NOTES_KEY = "imperivm-pn-notes-v1";
const PN_AUDIT_KEY = "imperivm-pn-audit-v1";
const PN_FAVORITES_KEY = "imperivm-pn-favorites-v1";
const PN_VISITS_KEY = "imperivm-pn-visits-v1";
const PN_QUIZ_STATS_KEY = "imperivm-pn-quiz-stats-v1";
const PN_CLOUD_META_KEY = "imperivm-pn-cloud-meta-v1";
const PN_DUTY_LIMIT = 400;
const PN_CONSIGNE_LIMIT = 60;
const PN_TEMPLATE_LIMIT = 80;
const PN_NOTE_LIMIT = 80;
const PN_AUDIT_LIMIT = 1000;

interface DutySession {
    id: string;
    code: string;
    holderName: string;
    grade: string;
    startAt: string;
    endAt: string | null;
}
interface PNConsigne {
    id: string;
    title: string;
    body: string;
    pinned: boolean;
    createdAt: string;
    createdByCode: string;
    createdByGrade: string;
    authorName: string;
}
interface FactTemplate {
    id: string;
    title: string;
    content: string;
    createdAt: string;
    createdByCode: string;
    createdByGrade: string;
}
interface PersonalNote {
    id: string;
    title: string;
    body: string;
    createdAt: string;
    updatedAt: string;
}
interface AuditEvent {
    id: string;
    at: string;
    code: string;
    actor: string;
    grade: string;
    action: string;
    detail: string;
}
interface AgentVisitStat {
    visits: number;
    firstSeenAt: string;
    lastSeenAt: string;
}
interface QuizStat {
    attempts: number;
    bestCorrect: number;
    bestTotal: number;
    lastCorrect: number;
    lastTotal: number;
    lastAt: string;
    perfect?: boolean;
}

function cleanDutyLine(value: unknown, maxLength: number): string {
    if (typeof value !== "string") return "";
    return value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength).trim();
}
function cleanDutyBlock(value: unknown, maxLength: number): string {
    if (typeof value !== "string") return "";
    return value
        .replace(/\r\n?/g, "\n")
        .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, " ")
        .trim()
        .slice(0, maxLength)
        .trim();
}
function makeLocalId(prefix: string): string {
    return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
}
function storeLocalJson(key: string, value: unknown): boolean {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        return false;
    }
}
function readLocalJson(key: string, fallback: unknown): unknown {
    try {
        return JSON.parse(localStorage.getItem(key) || "null") ?? fallback;
    } catch (error) {
        return fallback;
    }
}
function isValidIsoDate(value: unknown): value is string {
    return typeof value === "string" && Number.isFinite(Date.parse(value));
}

function parseDutySession(item: unknown): DutySession | null {
    if (!isRecord(item)) return null;
    const id = typeof item.id === "string" ? item.id : "";
    const code = typeof item.code === "string" ? item.code.toUpperCase() : "";
    if (!id || !code || !isValidIsoDate(item.startAt)) return null;
    return {
        id,
        code,
        holderName: cleanDutyLine(item.holderName, 60),
        grade: cleanDutyLine(item.grade, 60),
        startAt: item.startAt,
        endAt: isValidIsoDate(item.endAt) ? item.endAt : null
    };
}
function parseConsigne(item: unknown): PNConsigne | null {
    if (!isRecord(item)) return null;
    const id = typeof item.id === "string" ? item.id : "";
    const title = cleanDutyLine(item.title, 120);
    const body = cleanDutyBlock(item.body, 1500);
    if (!id || !title || !body) return null;
    return {
        id,
        title,
        body,
        pinned: item.pinned === true,
        createdAt: isValidIsoDate(item.createdAt) ? item.createdAt : new Date().toISOString(),
        createdByCode: typeof item.createdByCode === "string" ? item.createdByCode : "",
        createdByGrade: cleanDutyLine(item.createdByGrade, 60),
        authorName: cleanDutyLine(item.authorName, 60)
    };
}
function parseTemplate(item: unknown): FactTemplate | null {
    if (!isRecord(item)) return null;
    const id = typeof item.id === "string" ? item.id : "";
    const title = cleanDutyLine(item.title, 100);
    const content = cleanDutyBlock(item.content, 6000);
    if (!id || !title || !content) return null;
    return {
        id,
        title,
        content,
        createdAt: isValidIsoDate(item.createdAt) ? item.createdAt : new Date().toISOString(),
        createdByCode: typeof item.createdByCode === "string" ? item.createdByCode : "",
        createdByGrade: cleanDutyLine(item.createdByGrade, 60)
    };
}
function parseNote(item: unknown): PersonalNote | null {
    if (!isRecord(item)) return null;
    const id = typeof item.id === "string" ? item.id : "";
    const body = cleanDutyBlock(item.body, 4000);
    const title = cleanDutyLine(item.title, 100) || cleanDutyLine(body, 48) || "";
    if (!id || (!title && !body)) return null;
    const createdAt = isValidIsoDate(item.createdAt) ? item.createdAt : new Date().toISOString();
    return {
        id,
        title,
        body,
        createdAt,
        updatedAt: isValidIsoDate(item.updatedAt) ? item.updatedAt : createdAt
    };
}
function parseAuditEvent(item: unknown): AuditEvent | null {
    if (!isRecord(item)) return null;
    const id = typeof item.id === "string" ? item.id : "";
    const action = cleanDutyLine(item.action, 40);
    if (!id || !action || !isValidIsoDate(item.at)) return null;
    return {
        id,
        at: item.at,
        code: typeof item.code === "string" ? item.code : "",
        actor: cleanDutyLine(item.actor, 80),
        grade: cleanDutyLine(item.grade, 80),
        action,
        detail: cleanDutyLine(item.detail, 260)
    };
}
function parseDutyList(value: unknown): DutySession[] | null {
    if (!Array.isArray(value)) return null;
    return value.map(parseDutySession).filter((item): item is DutySession => item !== null).slice(-PN_DUTY_LIMIT);
}
function parseConsigneList(value: unknown): PNConsigne[] | null {
    if (!Array.isArray(value)) return null;
    return value.map(parseConsigne).filter((item): item is PNConsigne => item !== null).slice(-PN_CONSIGNE_LIMIT);
}
function parseTemplateList(value: unknown): FactTemplate[] | null {
    if (!Array.isArray(value)) return null;
    return value.map(parseTemplate).filter((item): item is FactTemplate => item !== null).slice(-PN_TEMPLATE_LIMIT);
}
function parseAuditList(value: unknown): AuditEvent[] | null {
    if (!Array.isArray(value)) return null;
    return value
        .map(parseAuditEvent)
        .filter((item): item is AuditEvent => item !== null)
        .sort((a, b) => Date.parse(a.at) - Date.parse(b.at))
        .slice(-PN_AUDIT_LIMIT);
}
function parseReport(item: unknown): PNReport | null {
    if (!isRecord(item) || !isPNReport(item)) return null;
    const report: PNReport = { id: item.id as string, text: item.text as string, createdAt: item.createdAt as string };
    if (typeof item.createdByCode === "string" && item.createdByCode) report.createdByCode = item.createdByCode;
    if (typeof item.createdByGrade === "string" && item.createdByGrade) report.createdByGrade = item.createdByGrade;
    if (typeof item.fine === "number" && Number.isFinite(item.fine)) report.fine = Math.max(0, Math.round(item.fine));
    if (typeof item.prison === "number" && Number.isFinite(item.prison)) report.prison = Math.max(0, Math.round(item.prison));
    if (typeof item.gav === "number" && Number.isFinite(item.gav)) report.gav = Math.max(0, Math.round(item.gav));
    if (typeof item.suspect === "string") report.suspect = cleanDutyLine(item.suspect, 120);
    if (typeof item.pvNumber === "string") report.pvNumber = cleanDutyLine(item.pvNumber, 60);
    return report;
}
function parseReportList(value: unknown): PNReport[] | null {
    if (!Array.isArray(value)) return null;
    return value.map(parseReport).filter((item): item is PNReport => item !== null);
}
function parseCodeList(value: unknown): PNCodeEntry[] | null {
    if (!Array.isArray(value)) return null;
    const codes: PNCodeEntry[] = [];
    const seen = new Set<string>();
    value.forEach(entry => {
        if (!isRecord(entry) || !isPNCodeEntry(entry)) return;
        const code = entry.code as string;
        if (seen.has(code)) return;
        seen.add(code);
        const item: PNCodeEntry = {
            code,
            grade: entry.grade as string,
            corps: entry.corps as string,
            holderName: normalizeHolderName(entry.holderName),
            gradeId: typeof entry.gradeId === "string" ? entry.gradeId : undefined,
            roles: sanitizePNRoles(entry.roles)
        };
        if (typeof entry.createdByCode === "string") item.createdByCode = entry.createdByCode;
        if (typeof entry.createdByGrade === "string") item.createdByGrade = entry.createdByGrade;
        if (typeof entry.createdAt === "string") item.createdAt = entry.createdAt;
        codes.push(item);
    });
    return codes;
}
function parseStoredGrades(value: unknown): PNGradeDef[] | null {
    if (!isRecord(value) || !Array.isArray(value.grades)) return null;
    const defaults = PN_DEFAULT_GRADES.map(def => ({ ...def, roles: [...def.roles] }));
    const savedBuiltins = new Map<string, PNGradeDef>();
    const savedCustom: PNGradeDef[] = [];
    const seenIds = new Set<string>();
    const defaultIds = new Set(defaults.map(def => def.id));
    value.grades.forEach((item: unknown) => {
        if (!isRecord(item)) return;
        const grade = normalizeGradeText(item.grade);
        const corps = normalizeGradeText(item.corps, PN_CORPS_TEXT_MAX);
        if (!grade || !corps) return;
        const builtin = item.builtin === true;
        if (builtin) {
            const code = typeof item.code === "string" ? item.code.toUpperCase() : "";
            if (!defaultIds.has(code) || savedBuiltins.has(code)) return;
            savedBuiltins.set(code, { id: code, code, grade, corps, roles: sanitizePNRoles(item.roles), manager: item.manager === true, builtin: true, features: sanitizePNFeatures(item.features) });
            return;
        }
        if (typeof item.id !== "string" || !/^custom-[a-z0-9-]{3,34}$/i.test(item.id) || seenIds.has(item.id)) return;
        seenIds.add(item.id);
        savedCustom.push({ id: item.id, code: null, grade, corps, roles: sanitizePNRoles(item.roles), manager: item.manager === true, builtin: false, features: sanitizePNFeatures(item.features) });
    });
    return [...defaults.map(def => savedBuiltins.get(def.id) || def), ...savedCustom];
}

function loadDutySessions(): DutySession[] { return parseDutyList(readLocalJson(PN_DUTY_KEY, [])) || []; }
function loadConsignes(): PNConsigne[] { return parseConsigneList(readLocalJson(PN_CONSIGNES_KEY, [])) || []; }
function loadTeamTemplates(): FactTemplate[] { return parseTemplateList(readLocalJson(PN_TEAM_TEMPLATES_KEY, [])) || []; }
function loadAuditEvents(): AuditEvent[] { return parseAuditList(readLocalJson(PN_AUDIT_KEY, [])) || []; }
function loadFavorites(): Record<string, string[]> {
    const raw = readLocalJson(PN_FAVORITES_KEY, {});
    const result: Record<string, string[]> = {};
    if (!isRecord(raw)) return result;
    Object.keys(raw).forEach(code => {
        const list = raw[code];
        if (!Array.isArray(list)) return;
        const ids = list.filter((id): id is string => typeof id === "string" && DATA_BY_ID.has(id));
        if (ids.length) result[code] = [...new Set(ids)];
    });
    return result;
}
function loadPersonalTemplates(): Record<string, FactTemplate[]> {
    const raw = readLocalJson(PN_PERSONAL_TEMPLATES_KEY, {});
    const result: Record<string, FactTemplate[]> = {};
    if (!isRecord(raw)) return result;
    Object.keys(raw).forEach(code => {
        const items = parseTemplateList(raw[code]);
        if (items && items.length) result[code] = items;
    });
    return result;
}
function loadNotes(): Record<string, PersonalNote[]> {
    const raw = readLocalJson(PN_NOTES_KEY, {});
    const result: Record<string, PersonalNote[]> = {};
    if (!isRecord(raw)) return result;
    Object.keys(raw).forEach(code => {
        const list = raw[code];
        if (!Array.isArray(list)) return;
        const notes = list.map(parseNote).filter((item): item is PersonalNote => item !== null).slice(-PN_NOTE_LIMIT);
        if (notes.length) result[code] = notes;
    });
    return result;
}
function loadVisits(): Record<string, AgentVisitStat> {
    const raw = readLocalJson(PN_VISITS_KEY, {});
    const result: Record<string, AgentVisitStat> = {};
    if (!isRecord(raw)) return result;
    Object.keys(raw).forEach(code => {
        const item = raw[code];
        if (!isRecord(item)) return;
        const visits = typeof item.visits === "number" && Number.isFinite(item.visits) ? Math.max(0, Math.round(item.visits)) : 0;
        result[code] = {
            visits,
            firstSeenAt: isValidIsoDate(item.firstSeenAt) ? item.firstSeenAt : "",
            lastSeenAt: isValidIsoDate(item.lastSeenAt) ? item.lastSeenAt : ""
        };
    });
    return result;
}
function loadQuizStats(): Record<string, QuizStat> {
    const raw = readLocalJson(PN_QUIZ_STATS_KEY, {});
    const result: Record<string, QuizStat> = {};
    if (!isRecord(raw)) return result;
    Object.keys(raw).forEach(code => {
        const item = raw[code];
        if (!isRecord(item)) return;
        const num = (value: unknown): number => typeof value === "number" && Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0;
        result[code] = {
            attempts: num(item.attempts),
            bestCorrect: num(item.bestCorrect),
            bestTotal: num(item.bestTotal),
            lastCorrect: num(item.lastCorrect),
            lastTotal: num(item.lastTotal),
            lastAt: isValidIsoDate(item.lastAt) ? item.lastAt : "",
            perfect: item.perfect === true
        };
    });
    return result;
}

let PN_DUTY_SESSIONS: DutySession[] = loadDutySessions();
let PN_CONSIGNES: PNConsigne[] = loadConsignes();
let PN_TEAM_TEMPLATES: FactTemplate[] = loadTeamTemplates();
let PN_PERSONAL_TEMPLATES: Record<string, FactTemplate[]> = loadPersonalTemplates();
let PN_NOTES: Record<string, PersonalNote[]> = loadNotes();
let PN_AUDIT: AuditEvent[] = loadAuditEvents();
let PN_FAVORITES: Record<string, string[]> = loadFavorites();
let PN_VISITS: Record<string, AgentVisitStat> = loadVisits();
let PN_QUIZ_STATS: Record<string, QuizStat> = loadQuizStats();
let lastQuizRecordSignature = "";
let noteEditingId: string | null = null;
let noteDraftTitle = "";
let noteDraftBody = "";
let dutyAuditQuery = "";
let dutyDirectoryQuery = "";
let staffOverviewQuery = "";
let dutyProfileCode = "";

function saveDutySessions(): void {
    if (PN_DUTY_SESSIONS.length > PN_DUTY_LIMIT)
        PN_DUTY_SESSIONS = PN_DUTY_SESSIONS.slice(-PN_DUTY_LIMIT);
    storeLocalJson(PN_DUTY_KEY, PN_DUTY_SESSIONS);
    scheduleCloudPush("duty_sessions");
}
function saveConsignes(): void {
    storeLocalJson(PN_CONSIGNES_KEY, PN_CONSIGNES);
    scheduleCloudPush("consignes");
}
function saveTeamTemplates(): void {
    storeLocalJson(PN_TEAM_TEMPLATES_KEY, PN_TEAM_TEMPLATES);
    scheduleCloudPush("templates_team");
}
function savePersonalTemplates(): void {
    storeLocalJson(PN_PERSONAL_TEMPLATES_KEY, PN_PERSONAL_TEMPLATES);
}
function saveNotes(): void {
    storeLocalJson(PN_NOTES_KEY, PN_NOTES);
}

/* --- Métriques extraites des PV archivés (totaux, mis en cause, n° de PV) --- */
interface ReportMetrics {
    fine: number;
    prison: number;
    gav: number;
    suspect: string;
    pvNumber: string;
}
function extractReportMetrics(text: string): ReportMetrics {
    const fineMatch = text.match(/TOTAL AMENDE\s*:\s*([^\n]+)/i);
    const prisonMatch = text.match(/PEINE DE PRISON[^\n:]*:\s*(\d+)/i);
    const gavMatch = text.match(/GARDE À VUE[^\n:]*:\s*(\d+)/i);
    const suspectMatch = text.match(/Nom et prénom\s*:\s*([^\n]+)/i);
    const numberMatch = text.match(/N° Procédure\s*:\s*([^\n]+)/i);
    const digits = (raw: string | undefined): number => {
        if (!raw) return 0;
        const found = raw.replace(/[^\d]/g, "");
        return found ? Math.min(999999999999, parseInt(found.slice(0, 12), 10)) : 0;
    };
    const cleanField = (raw: string | undefined): string => {
        const value = cleanDutyLine(raw, 120);
        return /^non renseign/i.test(value) ? "" : value;
    };
    return {
        fine: digits(fineMatch?.[1]),
        prison: digits(prisonMatch?.[1]),
        gav: digits(gavMatch?.[1]),
        suspect: cleanField(suspectMatch?.[1]),
        pvNumber: cleanField(numberMatch?.[1])
    };
}
function getReportMetrics(report: PNReport): ReportMetrics {
    if (typeof report.fine === "number" && typeof report.prison === "number" && typeof report.gav === "number") {
        return {
            fine: Math.max(0, report.fine),
            prison: Math.max(0, report.prison),
            gav: Math.max(0, report.gav),
            suspect: report.suspect || "",
            pvNumber: report.pvNumber || ""
        };
    }
    const parsed = extractReportMetrics(report.text);
    return {
        fine: typeof report.fine === "number" ? Math.max(0, report.fine) : parsed.fine,
        prison: typeof report.prison === "number" ? Math.max(0, report.prison) : parsed.prison,
        gav: typeof report.gav === "number" ? Math.max(0, report.gav) : parsed.gav,
        suspect: report.suspect || parsed.suspect,
        pvNumber: report.pvNumber || parsed.pvNumber
    };
}
function getAgentReportStats(code: string): { count: number; fine: number; gav: number; prison: number } {
    let count = 0, fine = 0, gav = 0, prison = 0;
    PN_REPORTS.forEach(report => {
        if (report.createdByCode !== code) return;
        count++;
        const metrics = getReportMetrics(report);
        fine += metrics.fine;
        gav += metrics.gav;
        prison += metrics.prison;
    });
    return { count, fine, gav, prison };
}
function afterPNReportArchived(entry: PNReport): void {
    const metrics = getReportMetrics(entry);
    addAuditEvent("pv_archive", "PV archivé" + (metrics.suspect ? " — " + metrics.suspect : "") + " · " + formatCurrency(metrics.fine));
    refreshDutyIfActive();
}

/* --- Favoris d'infractions (par code agent) --- */
function getFavoriteIds(code: string | undefined = currentPNProfile?.code): Set<string> {
    if (!code) return new Set<string>();
    return new Set<string>((PN_FAVORITES[code] || []).filter(id => DATA_BY_ID.has(id)));
}
function updateFavoriteCount(): void {
    countFavoriteEl.textContent = String(getFavoriteIds().size);
}
function toggleFavoriteInfraction(id: string): void {
    const profile = currentPNProfile;
    if (!profile) return;
    const item = DATA_BY_ID.get(id);
    if (!item) return;
    const current = new Set<string>(PN_FAVORITES[profile.code] || []);
    const wasFavorite = current.has(id);
    if (wasFavorite) current.delete(id);
    else current.add(id);
    if (current.size) PN_FAVORITES[profile.code] = [...current];
    else delete PN_FAVORITES[profile.code];
    storeLocalJson(PN_FAVORITES_KEY, PN_FAVORITES);
    addAuditEvent(wasFavorite ? "favori_retire" : "favori_ajoute", item.num + " – " + item.title);
    updateFavoriteCount();
    catalogContainer.querySelectorAll<HTMLButtonElement>(".fav-btn").forEach(button => {
        if (button.dataset.favoriteId !== id) return;
        button.textContent = wasFavorite ? "☆" : "★";
        button.classList.toggle("is-active", !wasFavorite);
        button.setAttribute("aria-pressed", String(!wasFavorite));
        button.setAttribute("aria-label", (wasFavorite ? "Ajouter aux favoris : " : "Retirer des favoris : ") + item.title);
        button.title = wasFavorite ? "Ajouter aux favoris" : "Retirer des favoris";
    });
    if (wasFavorite && state.filter === "favorite")
        renderCatalog();
    refreshDutyIfActive();
    showToast(wasFavorite ? "Retiré des favoris." : "Ajouté aux favoris : " + item.title, false);
}

/* --- Visites & statistiques de révision --- */
function recordAgentVisit(profile: PNProfile): void {
    const previous = PN_VISITS[profile.code];
    const now = new Date().toISOString();
    PN_VISITS[profile.code] = {
        visits: Math.min(999999, (previous?.visits || 0) + 1),
        firstSeenAt: previous?.firstSeenAt || now,
        lastSeenAt: now
    };
    storeLocalJson(PN_VISITS_KEY, PN_VISITS);
    if (activeHomeView === "duty")
        refreshDutyIfActive();
}
function recordRevisionCompletion(filter: number | "all", total: number, answered: number, correct: number): void {
    const profile = currentPNProfile;
    if (!profile || total <= 0 || answered < total) return;
    const signature = profile.code + "|" + filter + "|" + total + "|" + correct;
    if (signature === lastQuizRecordSignature) return;
    lastQuizRecordSignature = signature;
    const previous: QuizStat = PN_QUIZ_STATS[profile.code] || {
        attempts: 0, bestCorrect: 0, bestTotal: 0, lastCorrect: 0, lastTotal: 0, lastAt: ""
    };
    const ratio = correct / total;
    const previousRatio = previous.bestTotal > 0 ? previous.bestCorrect / previous.bestTotal : -1;
    previous.attempts = Math.min(9999, (previous.attempts || 0) + 1);
    if (ratio > previousRatio) {
        previous.bestCorrect = correct;
        previous.bestTotal = total;
    }
    if (total >= 5 && ratio >= 0.8) previous.perfect = true;
    previous.lastCorrect = correct;
    previous.lastTotal = total;
    previous.lastAt = new Date().toISOString();
    PN_QUIZ_STATS[profile.code] = previous;
    storeLocalJson(PN_QUIZ_STATS_KEY, PN_QUIZ_STATS);
    addAuditEvent("revision_terminee", "Révision terminée : " + correct + "/" + total + (filter === "all" ? "" : " (fiche " + filter + ")"));
}

/* --- Journal d'audit --- */
const AUDIT_LABELS: Record<string, string> = {
    connexion: "Connexion",
    reconnexion: "Reconnexion auto",
    deconnexion: "Déconnexion",
    pv_archive: "PV archivé",
    code_cree: "Code créé",
    code_revoque: "Code révoqué",
    grade_ajoute: "Grade ajouté",
    grade_supprime: "Grade supprimé",
    grade_restaure: "Grade rétabli",
    grades: "Grades modifiés",
    grades_reset: "Grades rétablis",
    consigne_publiee: "Consigne publiée",
    consigne_supprimee: "Consigne supprimée",
    modele_ajoute: "Modèle ajouté",
    modele_supprime: "Modèle supprimé",
    prise_service: "Prise de service",
    fin_service: "Fin de service",
    sauvegarde_importee: "Import sauvegarde",
    config_exportee: "Export sauvegarde",
    sync_manuelle: "Synchro manuelle",
    clic: "Action interface",
    navigation: "Navigation",
    recherche: "Recherche",
    dossier_modifie: "Dossier modifié",
    dossier_reinitialise: "Dossier réinitialisé",
    infraction_cochee: "Infraction cochée",
    infraction_decochee: "Infraction décochée",
    case_cochee: "Case modifiée",
    champ_modifie: "Champ modifié",
    signature: "Signature",
    pv_copie: "PV copié",
    pv_exporte: "PV exporté",
    favori_ajoute: "Favori ajouté",
    favori_retire: "Favori retiré",
    revision_terminee: "Révision terminée",
    historique_archive: "Historique archivé",
    json_exporte: "JSON exporté",
    json_importe: "JSON importé",
    connexion_echouee: "Connexion refusée",
    note_ajoutee: "Note ajoutée",
    note_modifiee: "Note modifiée",
    note_supprimee: "Note supprimée",
    modele_perso_ajoute: "Modèle perso ajouté",
    modele_perso_supprime: "Modèle perso supprimé"
};
function auditTone(action: string): string {
    if (/echou|refus|supprime|deconnexion|reset/.test(action)) return "danger";
    if (/pv_archive|prise_service|connexion|reconnexion|exporte|copie/.test(action)) return "success";
    if (/code|grade|infraction|favori/.test(action)) return "blue";
    if (/consigne|modele|sauvegarde|config|sync|note|json|historique/.test(action)) return "gold";
    return "neutral";
}
function addAuditEvent(action: string, detail: string, inPlace = false): void {
    if (cloudApplyingRemote) return;
    const profile = currentPNProfile;
    const event: AuditEvent = {
        id: makeLocalId("aud"),
        at: new Date().toISOString(),
        code: profile?.code || "systeme",
        actor: profile ? (getPNHolderName(profile) || profile.grade || "Agent") : "Système",
        grade: profile?.grade || "",
        action,
        detail: cleanDutyLine(detail, 260)
    };
    PN_AUDIT.push(event);
    if (PN_AUDIT.length > PN_AUDIT_LIMIT)
        PN_AUDIT = PN_AUDIT.slice(-PN_AUDIT_LIMIT);
    storeLocalJson(PN_AUDIT_KEY, PN_AUDIT);
    scheduleCloudPush("audit_log");
    if (inPlace) refreshAuditInPlace();
    else refreshDutyIfActive();
}
function refreshAuditInPlace(): void {
    if (activeHomeView !== "duty") return;
    document.querySelectorAll<HTMLElement>("#dutySection .duty-audit").forEach(list => renderAuditInto(list));
}

/* --- Prise de service --- */
function getActiveDutySession(code: string): DutySession | null {
    for (let i = PN_DUTY_SESSIONS.length - 1; i >= 0; i--) {
        const session = PN_DUTY_SESSIONS[i];
        if (session.code === code && !session.endAt) return session;
    }
    return null;
}
function getActiveDutySessions(): DutySession[] {
    const map = new Map<string, DutySession>();
    PN_DUTY_SESSIONS.forEach(session => {
        if (!session.endAt) map.set(session.code, session);
    });
    return [...map.values()].sort((a, b) => Date.parse(a.startAt) - Date.parse(b.startAt));
}
function getDutyDurationMs(session: DutySession, now = Date.now()): number {
    const start = Date.parse(session.startAt);
    const end = session.endAt ? Date.parse(session.endAt) : now;
    if (!Number.isFinite(start) || !Number.isFinite(end)) return 0;
    return Math.max(0, end - start);
}
function getTotalDutyMs(code: string): number {
    return PN_DUTY_SESSIONS.filter(session => session.code === code).reduce((total, session) => total + getDutyDurationMs(session), 0);
}
function formatChrono(ms: number): string {
    const total = Math.max(0, Math.floor(ms / 1000));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    return pad2(hours) + ":" + pad2(minutes) + ":" + pad2(seconds);
}
function formatDurationLong(ms: number): string {
    const totalMinutes = Math.max(0, Math.floor(ms / 60000));
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    if (hours > 0) return hours + " h " + pad2(minutes) + " min";
    if (minutes > 0) return minutes + " min";
    const seconds = Math.max(0, Math.floor(ms / 1000));
    return seconds + " s";
}
function startDutySession(): void {
    const profile = currentPNProfile;
    if (!profile) return;
    if (getActiveDutySession(profile.code)) {
        showToast("Vous êtes déjà en service.", false);
        return;
    }
    const session: DutySession = {
        id: makeLocalId("duty"),
        code: profile.code,
        holderName: getPNHolderName(profile) || profile.grade,
        grade: profile.grade,
        startAt: new Date().toISOString(),
        endAt: null
    };
    PN_DUTY_SESSIONS.push(session);
    saveDutySessions();
    showToast("Prise de service enregistrée. Bon quart !", false);
    addAuditEvent("prise_service", "Prise de service" + (session.holderName ? " — " + session.holderName : ""));
    refreshDutyIfActive();
}
function endDutySession(): void {
    const profile = currentPNProfile;
    if (!profile) return;
    const session = getActiveDutySession(profile.code);
    if (!session) {
        showToast("Vous n’êtes pas en service.", false);
        return;
    }
    session.endAt = new Date().toISOString();
    const duration = formatDurationLong(getDutyDurationMs(session));
    saveDutySessions();
    showToast("Fin de service enregistrée (" + duration + ").", false);
    addAuditEvent("fin_service", "Fin de service — durée " + duration);
    refreshDutyIfActive();
}

/* --- Consignes de service (staff) --- */
function addConsigne(titleRaw: string, bodyRaw: string, pinned: boolean): boolean {
    if (!canUsePNFeature("consignes")) {
        showToast("Publication réservée aux grades dotés de la fonctionnalité « Consignes ».", true);
        return false;
    }
    const profile = currentPNProfile;
    const title = cleanDutyLine(titleRaw, 120);
    const body = cleanDutyBlock(bodyRaw, 1500);
    if (!profile || !title || !body) {
        showToast("Renseigne un titre et un texte pour la consigne.", true);
        return false;
    }
    const consigne: PNConsigne = {
        id: makeLocalId("cons"),
        title,
        body,
        pinned,
        createdAt: new Date().toISOString(),
        createdByCode: profile.code,
        createdByGrade: profile.grade,
        authorName: getPNHolderName(profile) || profile.grade
    };
    PN_CONSIGNES.push(consigne);
    if (PN_CONSIGNES.length > PN_CONSIGNE_LIMIT)
        PN_CONSIGNES = PN_CONSIGNES.slice(-PN_CONSIGNE_LIMIT);
    saveConsignes();
    addAuditEvent("consigne_publiee", "Consigne publiée : " + title + (pinned ? " (épinglée)" : ""));
    return true;
}
function deleteConsigne(id: string): void {
    if (!canUsePNFeature("consignes")) return;
    const consigne = PN_CONSIGNES.find(item => item.id === id);
    if (!consigne) return;
    PN_CONSIGNES = PN_CONSIGNES.filter(item => item.id !== id);
    saveConsignes();
    addAuditEvent("consigne_supprimee", "Consigne supprimée : " + consigne.title);
    showToast("Consigne supprimée.", false);
}

/* --- Modèles de faits (équipe + personnels) --- */
function getPersonalTemplates(code: string | undefined = currentPNProfile?.code): FactTemplate[] {
    return code ? (PN_PERSONAL_TEMPLATES[code] || []) : [];
}
function addFactTemplate(scope: "team" | "personal", titleRaw: string, contentRaw: string): boolean {
    const profile = currentPNProfile;
    const title = cleanDutyLine(titleRaw, 100);
    const content = cleanDutyBlock(contentRaw, 6000);
    if (!profile || !title || !content) {
        showToast("Renseigne un titre et un contenu pour le modèle.", true);
        return false;
    }
    if (scope === "team" && !canUsePNFeature("modeles_equipe")) {
        showToast("Les modèles d’équipe sont réservés aux grades habilités.", true);
        return false;
    }
    const template: FactTemplate = {
        id: makeLocalId("tpl"),
        title,
        content,
        createdAt: new Date().toISOString(),
        createdByCode: profile.code,
        createdByGrade: profile.grade
    };
    if (scope === "team") {
        PN_TEAM_TEMPLATES.push(template);
        if (PN_TEAM_TEMPLATES.length > PN_TEMPLATE_LIMIT)
            PN_TEAM_TEMPLATES = PN_TEAM_TEMPLATES.slice(-PN_TEMPLATE_LIMIT);
        saveTeamTemplates();
        addAuditEvent("modele_ajoute", "Modèle d’équipe ajouté : " + title);
    } else {
        const list = PN_PERSONAL_TEMPLATES[profile.code] || [];
        list.push(template);
        PN_PERSONAL_TEMPLATES[profile.code] = list.slice(-PN_TEMPLATE_LIMIT);
        savePersonalTemplates();
    }
    renderFactsTemplates();
    refreshDutyIfActive();
    addAuditEvent(scope === "team" ? "modele_ajoute" : "modele_perso_ajoute", (scope === "team" ? "Modèle d’équipe ajouté : " : "Modèle personnel ajouté : ") + title);
    showToast(scope === "team" ? "Modèle d’équipe ajouté." : "Modèle personnel ajouté.", false);
    return true;
}
function deleteFactTemplate(scope: "team" | "personal", id: string): void {
    const profile = currentPNProfile;
    if (!profile) return;
    if (scope === "team") {
        if (!canUsePNFeature("modeles_equipe")) return;
        const template = PN_TEAM_TEMPLATES.find(item => item.id === id);
        if (!template) return;
        PN_TEAM_TEMPLATES = PN_TEAM_TEMPLATES.filter(item => item.id !== id);
        saveTeamTemplates();
        addAuditEvent("modele_supprime", "Modèle d’équipe supprimé : " + template.title);
    } else {
        const list = PN_PERSONAL_TEMPLATES[profile.code] || [];
        const template = list.find(item => item.id === id);
        if (!template) return;
        const next = list.filter(item => item.id !== id);
        if (next.length) PN_PERSONAL_TEMPLATES[profile.code] = next;
        else delete PN_PERSONAL_TEMPLATES[profile.code];
        savePersonalTemplates();
        addAuditEvent("modele_perso_supprime", "Modèle personnel supprimé : " + template.title);
    }
    renderFactsTemplates();
    refreshDutyIfActive();
    showToast("Modèle supprimé.", false);
}

/* --- Carnet de notes personnel --- */
function getNotes(code: string | undefined = currentPNProfile?.code): PersonalNote[] {
    return code ? (PN_NOTES[code] || []) : [];
}
function saveNote(id: string | null, titleRaw: string, bodyRaw: string): boolean {
    const profile = currentPNProfile;
    if (!profile) return false;
    const body = cleanDutyBlock(bodyRaw, 4000);
    const title = cleanDutyLine(titleRaw, 100) || cleanDutyLine(body, 48);
    if (!title) {
        showToast("Renseigne un titre ou un texte pour la note.", true);
        return false;
    }
    const now = new Date().toISOString();
    const list = [...(PN_NOTES[profile.code] || [])];
    if (id) {
        const index = list.findIndex(note => note.id === id);
        if (index >= 0) {
            list[index] = { ...list[index], title, body, updatedAt: now };
        } else {
            list.push({ id: makeLocalId("note"), title, body, createdAt: now, updatedAt: now });
        }
    } else {
        list.push({ id: makeLocalId("note"), title, body, createdAt: now, updatedAt: now });
    }
    PN_NOTES[profile.code] = list.slice(-PN_NOTE_LIMIT);
    saveNotes();
    addAuditEvent(id ? "note_modifiee" : "note_ajoutee", "Note personnelle : " + title);
    showToast(id ? "Note mise à jour." : "Note enregistrée.", false);
    refreshDutyIfActive();
    return true;
}
function deleteNote(id: string): void {
    const profile = currentPNProfile;
    if (!profile) return;
    const list = PN_NOTES[profile.code] || [];
    const next = list.filter(note => note.id !== id);
    if (next.length) PN_NOTES[profile.code] = next;
    else delete PN_NOTES[profile.code];
    if (noteEditingId === id) {
        noteEditingId = null;
        noteDraftTitle = "";
        noteDraftBody = "";
    }
    saveNotes();
    addAuditEvent("note_supprimee", "Note personnelle supprimée");
    showToast("Note supprimée.", false);
    refreshDutyIfActive();
}

/* --- Chronomètre GAV en direct --- */
const gavLiveRow = $<HTMLElement>("gavLiveRow");
const gavLiveRemaining = $<HTMLElement>("gavLiveRemaining");
const gavLiveFill = $<HTMLElement>("gavLiveFill");
function formatGavRemaining(ms: number): string {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    if (hours > 0) return hours + " h " + pad2(minutes) + " min";
    return minutes + " min " + pad2(seconds) + " s";
}
function refreshGavCountdown(): void {
    const start = parseLocalDateTime($<HTMLInputElement>("gavStartAt").value);
    const hours = getSelectedGavDuration(getSelectedItems());
    if (!start || hours <= 0) {
        gavLiveRow.hidden = true;
        updateDutyGavCard();
        return;
    }
    const totalMs = hours * 3600000;
    const remaining = start.getTime() + totalMs - Date.now();
    const over = remaining < 0;
    const absolute = Math.abs(remaining);
    gavLiveRow.hidden = false;
    gavLiveRow.classList.toggle("is-over", over);
    gavLiveRow.classList.toggle("is-soon", !over && remaining <= 30 * 60000);
    gavLiveRemaining.textContent = over ? "Dépassée de " + formatGavRemaining(absolute) : "Reste " + formatGavRemaining(absolute);
    const elapsed = Math.min(totalMs, Math.max(0, totalMs - remaining));
    gavLiveFill.style.width = ((elapsed / totalMs) * 100).toFixed(1) + "%";
    updateDutyGavCard();
}

/* --- Barre de modèles dans la description des faits --- */
const factsTemplatesEl = $<HTMLElement>("factsTemplates");
function renderFactsTemplates(): void {
    const profile = currentPNProfile;
    const templates = profile ? [...PN_TEAM_TEMPLATES, ...getPersonalTemplates(profile.code)] : [];
    factsTemplatesEl.replaceChildren();
    if (!templates.length) {
        factsTemplatesEl.hidden = true;
        return;
    }
    factsTemplatesEl.hidden = false;
    factsTemplatesEl.appendChild(el("span", "facts-templates-label", "Modèles de faits"));
    const list = el("div", "facts-templates-list");
    templates.forEach(template => {
        const chip = el("button", "facts-template-chip", template.title);
        chip.type = "button";
        chip.title = "Insérer dans les faits : " + template.content.slice(0, 160) + (template.content.length > 160 ? "…" : "");
        chip.addEventListener("click", () => insertFactContent(template.content, activeHomeView === "pv"));
        list.appendChild(chip);
    });
    const manage = el("button", "facts-templates-manage", "Gérer");
    manage.type = "button";
    manage.title = "Gérer les modèles de faits dans l’onglet Quart";
    manage.addEventListener("click", () => {
        setHomeView("duty");
        window.scrollTo({ top: 0, behavior: "auto" });
    });
    factsTemplatesEl.append(list, manage);
}
function insertFactContent(content: string, stayInDossier = false): void {
    const current = factsDescriptionInput.value.trimEnd();
    factsDescriptionInput.value = current ? current + "\n\n" + content : content;
    updateFactsCount();
    refreshSectionBadges();
    schedulePvPreview();
    saveState();
    if (!stayInDossier) {
        if (activeHomeView !== "pv")
            setHomeView("pv");
        if (window.matchMedia("(max-width: 1100px)").matches)
            setDossierOpen(true);
        window.requestAnimationFrame(() => scrollToPvSection("sectionFacts"));
    }
    showToast("Modèle inséré dans la description des faits.", false);
}

/* =========================================================================
   SYNCHRONISATION SUPABASE (table public.pn_store)
   ========================================================================= */
const PN_CLOUD_URL = "https://rwwjfwhqfqzyjydjatod.supabase.co";
const PN_CLOUD_KEY = "sb_publishable_RFJ609WuJU3taL59o3hQLg_rJ-RSqGz";
const PN_CLOUD_TABLE = "pn_store";
type CloudKey = "grades" | "generated_codes" | "pv_reports" | "consignes" | "templates_team" | "audit_log" | "duty_sessions";
const PN_CLOUD_KEYS: readonly CloudKey[] = ["grades", "generated_codes", "pv_reports", "consignes", "templates_team", "audit_log", "duty_sessions"];
type CloudStatus = "idle" | "syncing" | "online" | "offline";
let cloudStatus: CloudStatus = "idle";
let cloudLastSyncAt = "";
let cloudLastError = "";
let cloudApplyingRemote = false;
let cloudInitialSyncSettled = false;
let cloudAppliedAny = false;
let cloudSyncPromise: Promise<boolean> | null = null;
let lastFocusCloudSyncAt = 0;
const cloudPushTimers = new Map<CloudKey, number>();
let PN_CLOUD_META: Record<string, string> = loadCloudMeta();

function loadCloudMeta(): Record<string, string> {
    const raw = readLocalJson(PN_CLOUD_META_KEY, {});
    const meta: Record<string, string> = {};
    if (!isRecord(raw)) return meta;
    Object.keys(raw).forEach(key => {
        const value = raw[key];
        if (typeof value === "string") meta[key] = value;
    });
    return meta;
}
function saveCloudMeta(): void {
    storeLocalJson(PN_CLOUD_META_KEY, PN_CLOUD_META);
}
function cloudHeaders(): Record<string, string> {
    return {
        apikey: PN_CLOUD_KEY,
        Authorization: "Bearer " + PN_CLOUD_KEY,
        "Content-Type": "application/json"
    };
}
function cloudPayload(key: CloudKey): unknown {
    if (key === "grades") return { version: 1, grades: PN_GRADES };
    if (key === "generated_codes") return PN_DYNAMIC_CODES;
    if (key === "pv_reports") return PN_REPORTS;
    if (key === "consignes") return PN_CONSIGNES;
    if (key === "templates_team") return PN_TEAM_TEMPLATES;
    if (key === "audit_log") return PN_AUDIT;
    return PN_DUTY_SESSIONS;
}
async function cloudRequest(url: string, init: RequestInit): Promise<Response> {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 9000);
    try {
        return await fetch(url, { ...init, signal: controller.signal });
    } finally {
        window.clearTimeout(timer);
    }
}
function cloudStatusLabel(): string {
    if (cloudStatus === "syncing") return "Synchronisation en cours…";
    if (cloudStatus === "online") return "Cloud connecté (Supabase)";
    if (cloudStatus === "offline") return "Hors ligne — sauvegarde locale active";
    return "En attente de synchronisation";
}
function refreshCloudStatusUi(): void {
    const label = cloudStatusLabel();
    const lastLabel = cloudLastSyncAt ? "Dernière synchro : " + new Date(cloudLastSyncAt).toLocaleString("fr-FR") : "Aucune synchro pour l’instant";
    const errorLabel = cloudLastError ? "Dernière erreur : " + cloudLastError : "";
    document.querySelectorAll<HTMLElement>(".cloud-dot").forEach(dot => {
        dot.className = "cloud-dot is-" + cloudStatus;
    });
    document.querySelectorAll<HTMLElement>(".duty-cloud-text").forEach(node => { node.textContent = label; });
    document.querySelectorAll<HTMLElement>(".duty-cloud-last-sync").forEach(node => { node.textContent = lastLabel; });
    document.querySelectorAll<HTMLElement>(".duty-cloud-error").forEach(node => {
        node.hidden = !cloudLastError;
        node.textContent = errorLabel;
    });
    document.querySelectorAll<HTMLButtonElement>(".duty-sync-btn").forEach(button => {
        button.disabled = cloudStatus === "syncing";
        button.textContent = cloudStatus === "syncing" ? "Synchronisation…" : "Synchroniser maintenant";
    });
}
function cloudNoteError(error: unknown): void {
    cloudStatus = "offline";
    cloudLastError = error instanceof Error ? error.message : String(error);
    refreshCloudStatusUi();
}
async function cloudPushValue(key: CloudKey, value: unknown): Promise<void> {
    const body = JSON.stringify({ key, value, updated_by: currentPNProfile?.code || null });
    const response = await cloudRequest(PN_CLOUD_URL + "/rest/v1/" + PN_CLOUD_TABLE + "?on_conflict=key", {
        method: "POST",
        headers: { ...cloudHeaders(), Prefer: "resolution=merge-duplicates,return=representation" },
        body,
        keepalive: body.length < 60000
    });
    if (!response.ok) throw new Error("Supabase HTTP " + response.status);
    let updatedAt = "";
    try {
        const rows: unknown = await response.json();
        if (Array.isArray(rows) && isRecord(rows[0]) && typeof rows[0].updated_at === "string")
            updatedAt = rows[0].updated_at;
    } catch (error) { /* réponse sans JSON : on garde l'horodatage local */ }
    PN_CLOUD_META[key] = updatedAt || new Date().toISOString();
    saveCloudMeta();
    cloudStatus = "online";
    cloudLastError = "";
    cloudLastSyncAt = new Date().toISOString();
    refreshCloudStatusUi();
}
function scheduleCloudPush(key: CloudKey): void {
    if (cloudApplyingRemote) return;
    PN_CLOUD_META[key] = new Date().toISOString();
    saveCloudMeta();
    const pending = cloudPushTimers.get(key);
    if (pending !== undefined)
        window.clearTimeout(pending);
    cloudPushTimers.set(key, window.setTimeout(() => {
        cloudPushTimers.delete(key);
        void cloudPushValue(key, cloudPayload(key)).catch(cloudNoteError);
    }, 350));
}
async function flushPendingCloudPushes(): Promise<void> {
    const keys = [...cloudPushTimers.keys()];
    keys.forEach(key => {
        const timer = cloudPushTimers.get(key);
        if (timer !== undefined) window.clearTimeout(timer);
        cloudPushTimers.delete(key);
    });
    await Promise.all(keys.map(key => cloudPushValue(key, cloudPayload(key)).catch(() => undefined)));
}
function sanitizeCloudKey(key: CloudKey, value: unknown): unknown | null {
    if (key === "grades") return parseStoredGrades(value);
    if (key === "generated_codes") return parseCodeList(value);
    if (key === "pv_reports") return parseReportList(value);
    if (key === "consignes") return parseConsigneList(value);
    if (key === "templates_team") return parseTemplateList(value);
    if (key === "audit_log") return parseAuditList(value);
    return parseDutyList(value);
}
function applyCloudValue(key: CloudKey, value: unknown): boolean {
    const sanitized = sanitizeCloudKey(key, value);
    if (sanitized === null) return false;
    cloudApplyingRemote = true;
    try {
        if (key === "grades") {
            PN_GRADES = sanitized as PNGradeDef[];
            try { localStorage.setItem(PN_GRADES_KEY, JSON.stringify({ version: 1, grades: PN_GRADES })); } catch (error) {}
        } else if (key === "generated_codes") {
            PN_DYNAMIC_CODES = sanitized as PNCodeEntry[];
            try { localStorage.setItem(PN_DYNAMIC_CODES_KEY, JSON.stringify(PN_DYNAMIC_CODES)); } catch (error) {}
        } else if (key === "pv_reports") {
            PN_REPORTS = sanitized as PNReport[];
            try { localStorage.setItem(PN_REPORTS_KEY, JSON.stringify(PN_REPORTS)); } catch (error) {}
        } else if (key === "consignes") {
            PN_CONSIGNES = sanitized as PNConsigne[];
            try { localStorage.setItem(PN_CONSIGNES_KEY, JSON.stringify(PN_CONSIGNES)); } catch (error) {}
        } else if (key === "templates_team") {
            PN_TEAM_TEMPLATES = sanitized as FactTemplate[];
            try { localStorage.setItem(PN_TEAM_TEMPLATES_KEY, JSON.stringify(PN_TEAM_TEMPLATES)); } catch (error) {}
        } else if (key === "audit_log") {
            PN_AUDIT = sanitized as AuditEvent[];
            try { localStorage.setItem(PN_AUDIT_KEY, JSON.stringify(PN_AUDIT)); } catch (error) {}
        } else {
            PN_DUTY_SESSIONS = sanitized as DutySession[];
            try { localStorage.setItem(PN_DUTY_KEY, JSON.stringify(PN_DUTY_SESSIONS)); } catch (error) {}
        }
        cloudAppliedAny = true;
        return true;
    } finally {
        cloudApplyingRemote = false;
    }
}
function mergeCloudUnion(key: CloudKey, remote: unknown[], local: unknown[]): unknown[] {
    if (key === "pv_reports") {
        const map = new Map<string, PNReport>();
        (remote as PNReport[]).forEach(item => map.set(item.id, item));
        (local as PNReport[]).forEach(item => { if (!map.has(item.id)) map.set(item.id, item); });
        return [...map.values()].sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));
    }
    if (key === "audit_log") {
        const map = new Map<string, AuditEvent>();
        (remote as AuditEvent[]).forEach(item => map.set(item.id, item));
        (local as AuditEvent[]).forEach(item => { if (!map.has(item.id)) map.set(item.id, item); });
        return [...map.values()].sort((a, b) => Date.parse(a.at) - Date.parse(b.at)).slice(-PN_AUDIT_LIMIT);
    }
    const map = new Map<string, DutySession>();
    (remote as DutySession[]).forEach(item => map.set(item.id, item));
    (local as DutySession[]).forEach(item => {
        const current = map.get(item.id);
        if (!current || (!current.endAt && item.endAt)) map.set(item.id, item);
    });
    return [...map.values()].sort((a, b) => Date.parse(a.startAt) - Date.parse(b.startAt)).slice(-PN_DUTY_LIMIT);
}
async function cloudPullAndMerge(): Promise<void> {
    const response = await cloudRequest(PN_CLOUD_URL + "/rest/v1/" + PN_CLOUD_TABLE + "?select=key,value,updated_at", {
        headers: cloudHeaders()
    });
    if (!response.ok) throw new Error("Supabase HTTP " + response.status);
    const rows: unknown = await response.json();
    if (!Array.isArray(rows)) throw new Error("Réponse Supabase invalide");
    const remoteRows = new Map<CloudKey, { value: unknown; updatedAt: string }>();
    rows.forEach((row: unknown) => {
        if (!isRecord(row) || typeof row.key !== "string") return;
        if (!(PN_CLOUD_KEYS as readonly string[]).includes(row.key)) return;
        const key = row.key as CloudKey;
        remoteRows.set(key, { value: row.value, updatedAt: typeof row.updated_at === "string" ? row.updated_at : "" });
    });
    for (const key of PN_CLOUD_KEYS) {
        const localValue = cloudPayload(key);
        const localAt = Date.parse(PN_CLOUD_META[key] || "") || 0;
        const remoteRow = remoteRows.get(key);
        if (!remoteRow) {
            await cloudPushValue(key, localValue).catch(() => undefined);
            continue;
        }
        const remoteAt = Date.parse(remoteRow.updatedAt) || 0;
        if (key === "pv_reports" || key === "audit_log" || key === "duty_sessions") {
            const remoteList = sanitizeCloudKey(key, remoteRow.value);
            const localList = sanitizeCloudKey(key, localValue);
            if (remoteList === null || !Array.isArray(remoteList)) {
                await cloudPushValue(key, localValue);
                continue;
            }
            const localArray = Array.isArray(localList) ? localList : [];
            const merged = mergeCloudUnion(key, remoteList, localArray);
            const remoteJson = JSON.stringify(remoteList);
            const localJson = JSON.stringify(localArray);
            const mergedJson = JSON.stringify(merged);
            if (mergedJson !== remoteJson) {
                await cloudPushValue(key, merged);
            } else {
                PN_CLOUD_META[key] = remoteRow.updatedAt;
                saveCloudMeta();
            }
            if (mergedJson !== localJson)
                applyCloudValue(key, merged);
            continue;
        }
        const remoteSanitized = sanitizeCloudKey(key, remoteRow.value);
        if (remoteSanitized === null) {
            await cloudPushValue(key, localValue);
            continue;
        }
        if (JSON.stringify(remoteSanitized) === JSON.stringify(localValue)) {
            if (remoteRow.updatedAt) PN_CLOUD_META[key] = remoteRow.updatedAt;
            saveCloudMeta();
            continue;
        }
        if (remoteAt >= localAt) {
            applyCloudValue(key, remoteSanitized);
            PN_CLOUD_META[key] = remoteRow.updatedAt;
            saveCloudMeta();
        } else {
            await cloudPushValue(key, localValue);
        }
    }
}
function handleCloudSyncFinished(): void {
    if (cloudAppliedAny) {
        cloudAppliedAny = false;
        refreshPNRoleViews();
    } else if (activeHomeView === "duty") {
        refreshDutyIfActive();
    }
    if (pendingCloudRestoreCode && !currentPNProfile) {
        const code = pendingCloudRestoreCode;
        pendingCloudRestoreCode = "";
        const profile = getPNProfileFromCode(code);
        if (profile) {
            applyPNProfile(profile, true, false);
            showToast("Connexion automatique — " + (getPNHolderName(profile) || profile.grade), false);
            addAuditEvent("reconnexion", "Reconnaissance automatique 24/7 (code synchronisé)");
            void logPNAccessStart(profile, "remember");
            if (dossierReady) renderPvFromState(true);
            else ensureDossierReady();
        } else {
            try { localStorage.removeItem(PN_REMEMBER_KEY); } catch (error) {}
            try { sessionStorage.removeItem("imperivm-pn-session"); } catch (error) {}
        }
    }
    refreshCloudStatusUi();
}
function cloudSyncNow(_reason: "startup" | "login" | "manual" | "focus"): Promise<boolean> {
    if (cloudSyncPromise) return cloudSyncPromise;
    cloudStatus = "syncing";
    cloudLastError = "";
    refreshCloudStatusUi();
    cloudSyncPromise = (async (): Promise<boolean> => {
        try {
            await flushPendingCloudPushes();
            await cloudPullAndMerge();
            cloudStatus = "online";
            cloudLastSyncAt = new Date().toISOString();
            cloudLastError = "";
            return true;
        } catch (error) {
            cloudNoteError(error);
            return false;
        } finally {
            cloudInitialSyncSettled = true;
            cloudSyncPromise = null;
            handleCloudSyncFinished();
        }
    })();
    return cloudSyncPromise;
}
function initializeCloudSync(): void {
    window.addEventListener("online", () => { void cloudSyncNow("focus"); });
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) return;
        const now = Date.now();
        if (now - lastFocusCloudSyncAt < 15000) return;
        lastFocusCloudSyncAt = now;
        void cloudSyncNow("focus");
    });
    void cloudSyncNow("startup");
}

/* --- Sauvegarde / restauration de la configuration (staff) --- */
function canAccessStaffTools(profile: PNProfile | null = currentPNProfile): boolean {
    return canManagePNCodes(profile) || PN_STAFF_FEATURE_IDS.some(id => canUsePNFeature(id, profile));
}
function buildStaffBackup(): Record<string, unknown> {
    return {
        app: "imperivm-pn-staff-backup",
        version: 1,
        exportedAt: new Date().toISOString(),
        exportedBy: currentPNProfile?.code || "",
        grades: { version: 1, grades: PN_GRADES },
        codes: PN_DYNAMIC_CODES,
        reports: PN_REPORTS,
        consignes: PN_CONSIGNES,
        templates: PN_TEAM_TEMPLATES,
        duty: PN_DUTY_SESSIONS,
        audit: PN_AUDIT
    };
}
function exportStaffBackup(): void {
    if (!canUsePNFeature("sauvegarde")) {
        showToast("Sauvegarde réservée aux grades habilités.", true);
        return;
    }
    const now = new Date();
    const filename = "imperivm-sauvegarde-equipe-" + now.getFullYear() + pad2(now.getMonth() + 1) + pad2(now.getDate()) + "-" + pad2(now.getHours()) + pad2(now.getMinutes()) + ".json";
    downloadBlob(new Blob([JSON.stringify(buildStaffBackup(), null, 2)], { type: "application/json" }), filename);
    addAuditEvent("config_exportee", "Sauvegarde de l’équipe exportée");
    showToast("Sauvegarde de l’équipe exportée.", false);
}
function importStaffBackup(rawText: string): boolean {
    if (!canUsePNFeature("sauvegarde")) {
        showToast("Restauration réservée aux grades habilités.", true);
        return false;
    }
    let data: unknown;
    try { data = JSON.parse(rawText); }
    catch (error) {
        showToast("Fichier de sauvegarde illisible.", true);
        return false;
    }
    if (!isRecord(data) || data.app !== "imperivm-pn-staff-backup") {
        showToast("Format de sauvegarde non reconnu.", true);
        return false;
    }
    if (!window.confirm("Remplacer les données d’équipe (grades, codes, PV, consignes, modèles, services, audit) par cette sauvegarde ?")) return false;
    const grades = parseStoredGrades(data.grades);
    const codes = parseCodeList(data.codes);
    const reports = parseReportList(data.reports);
    const consignes = parseConsigneList(data.consignes);
    const templates = parseTemplateList(data.templates);
    const duty = parseDutyList(data.duty);
    const audit = parseAuditList(data.audit);
    if (grades === null && codes === null && reports === null && consignes === null && templates === null && duty === null && audit === null) {
        showToast("Aucune donnée exploitable dans cette sauvegarde.", true);
        return false;
    }
    cloudApplyingRemote = true;
    try {
        if (grades) { PN_GRADES = grades; try { localStorage.setItem(PN_GRADES_KEY, JSON.stringify({ version: 1, grades: PN_GRADES })); } catch (error) {} }
        if (codes) { PN_DYNAMIC_CODES = codes; try { localStorage.setItem(PN_DYNAMIC_CODES_KEY, JSON.stringify(PN_DYNAMIC_CODES)); } catch (error) {} }
        if (reports) { PN_REPORTS = reports; try { localStorage.setItem(PN_REPORTS_KEY, JSON.stringify(PN_REPORTS)); } catch (error) {} }
        if (consignes) { PN_CONSIGNES = consignes; try { localStorage.setItem(PN_CONSIGNES_KEY, JSON.stringify(PN_CONSIGNES)); } catch (error) {} }
        if (templates) { PN_TEAM_TEMPLATES = templates; try { localStorage.setItem(PN_TEAM_TEMPLATES_KEY, JSON.stringify(PN_TEAM_TEMPLATES)); } catch (error) {} }
        if (duty) { PN_DUTY_SESSIONS = duty; try { localStorage.setItem(PN_DUTY_KEY, JSON.stringify(PN_DUTY_SESSIONS)); } catch (error) {} }
        if (audit) { PN_AUDIT = audit; try { localStorage.setItem(PN_AUDIT_KEY, JSON.stringify(PN_AUDIT)); } catch (error) {} }
    } finally {
        cloudApplyingRemote = false;
    }
    PN_CLOUD_KEYS.forEach(key => scheduleCloudPush(key));
    addAuditEvent("sauvegarde_importee", "Sauvegarde d’équipe restaurée");
    refreshPNRoleViews();
    renderFactsTemplates();
    refreshDutyIfActive();
    showToast("Sauvegarde restaurée et synchronisée.", false);
    return true;
}
/* Effacement total : stockage local de l'application + table Supabase pn_store. */
async function clearAllData(): Promise<void> {
    if (!canUsePNFeature("sauvegarde") && !canManagePNCodes()) {
        showToast("Effacement réservé aux grades habilités.", true);
        return;
    }
    if (!window.confirm("Effacer TOUTES les données ? Cela supprime les grades, codes, PV, consignes, modèles, services, audit, notes, favoris et réglages, en local ET dans Supabase pour toute l’équipe."))
        return;
    if (!window.confirm("Dernière confirmation : cette action est irréversible. Effacer définitivement toutes les données ?"))
        return;
    let cloudCleared = false;
    try {
        const response = await cloudRequest(PN_CLOUD_URL + "/rest/v1/" + PN_CLOUD_TABLE + "?key=not.is.null", {
            method: "DELETE",
            headers: { ...cloudHeaders(), Prefer: "return=minimal" }
        });
        cloudCleared = response.ok;
    } catch (error) {
        cloudCleared = false;
    }
    try {
        Object.keys(localStorage)
            .filter(key => key.startsWith("imperivm") || key === "storm-hue")
            .forEach(key => localStorage.removeItem(key));
        sessionStorage.clear();
    } catch (error) { /* stockage bloqué : le rechargement suffit */ }
    showToast(cloudCleared ? "Toutes les données ont été effacées." : "Données locales effacées (cloud injoignable, conservé).", !cloudCleared);
    window.setTimeout(() => window.location.reload(), 900);
}

/* =========================================================================
   QUART — RENDU JOUEUR & STAFF, BADGES, ANNUAIRE, MINUTEURS
   ========================================================================= */
let pendingCloudRestoreCode = "";
let dutyTicker: number | null = null;

function formatStampFr(value: string | null | undefined): string {
    const ms = Date.parse(value || "");
    if (!Number.isFinite(ms)) return "—";
    try {
        return new Date(ms).toLocaleString("fr-FR", {
            day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit"
        });
    } catch (error) {
        return new Date(ms).toISOString();
    }
}
function dutyCard(kicker: string, title: string, extraClass = ""): { card: HTMLElement; head: HTMLElement; body: HTMLElement } {
    const card = el("article", "duty-card" + (extraClass ? " " + extraClass : ""));
    const head = el("header", "duty-card-head");
    const titles = el("div", "duty-card-titles");
    if (kicker) titles.appendChild(el("span", "duty-card-kicker", kicker));
    titles.appendChild(el("h3", "duty-card-title", title));
    head.appendChild(titles);
    const body = el("div", "duty-card-body");
    card.append(head, body);
    return { card, head, body };
}
function dutyButton(label: string, primary: boolean, onClick: () => void, extraClass = ""): HTMLButtonElement {
    const button = el("button", "duty-btn" + (primary ? " is-primary" : "") + (extraClass ? " " + extraClass : ""), label);
    button.type = "button";
    button.addEventListener("click", onClick);
    return button;
}
function dutyInput(placeholder: string, maxLength: number, value = ""): HTMLInputElement {
    const input = el("input", "duty-input");
    input.type = "text";
    input.placeholder = placeholder;
    input.maxLength = maxLength;
    input.value = value;
    input.autocomplete = "off";
    return input;
}
function dutyTextarea(placeholder: string, maxLength: number, value = "", rows = 3): HTMLTextAreaElement {
    const textarea = el("textarea", "duty-textarea");
    textarea.placeholder = placeholder;
    textarea.maxLength = maxLength;
    textarea.rows = rows;
    textarea.value = value;
    return textarea;
}
function dutyEmpty(container: HTMLElement, text: string): void {
    container.appendChild(el("p", "duty-empty", text));
}
function getPNTeamProfiles(): PNProfile[] {
    const list: PNProfile[] = [];
    const seen = new Set<string>();
    PN_GRADES.forEach(def => {
        if (!def.builtin || !def.code) return;
        const code = def.code.toUpperCase();
        if (seen.has(code)) return;
        seen.add(code);
        list.push(buildPNProfileFromGrade(code, def));
    });
    PN_DYNAMIC_CODES.forEach(entry => {
        const code = entry.code.toUpperCase();
        if (seen.has(code)) return;
        const profile = getPNProfileFromCode(code);
        if (!profile) return;
        seen.add(code);
        list.push(profile);
    });
    const admin = getPNProfileFromCode(PN_ADMIN_CODE);
    if (admin) list.push(admin);
    return list;
}
function getAgentDisplayLabel(profile: PNProfile): string {
    const holder = getPNHolderName(profile);
    if (holder) return holder;
    if (profile.isAdmin) return "Administration IMPERIVM";
    return profile.grade;
}
function applyCatalogFilter(filter: Filter): void {
    state.filter = filter;
    filterBar.querySelectorAll<HTMLButtonElement>(".tab-btn").forEach(button => {
        const active = button.dataset.filter === filter;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
    });
    runCatalogRender();
}
function refreshDutyForProfile(): void {
    if (activeHomeView === "duty")
        renderDutyView();
}
function refreshDutyIfActive(): void {
    if (activeHomeView === "duty")
        renderDutyView();
}

/* --- Chronomètre GAV dans le Quart --- */
function updateDutyGavCard(): void {
    const remainingEl = document.getElementById("dutyGavRemaining");
    const fillEl = document.getElementById("dutyGavFill");
    const card = document.getElementById("dutyGavCard");
    if (!remainingEl || !fillEl) return;
    const startInput = document.getElementById("gavStartAt") as HTMLInputElement | null;
    const start = startInput ? parseLocalDateTime(startInput.value) : null;
    const hours = getSelectedGavDuration(getSelectedItems());
    if (card) {
        card.classList.remove("is-over", "is-soon");
        card.classList.remove("is-idle");
    }
    if (!start || hours <= 0) {
        remainingEl.textContent = "Aucune GAV active dans le PV en cours";
        fillEl.style.width = "0%";
        if (card) card.classList.add("is-idle");
        return;
    }
    const totalMs = hours * 3600000;
    const remaining = start.getTime() + totalMs - Date.now();
    const over = remaining < 0;
    const absolute = Math.abs(remaining);
    remainingEl.textContent = (over ? "Dépassée de " : "Reste ") + formatGavRemaining(absolute);
    if (card) {
        card.classList.toggle("is-over", over);
        card.classList.toggle("is-soon", !over && remaining <= 30 * 60000);
    }
    const elapsed = Math.min(totalMs, Math.max(0, totalMs - remaining));
    fillEl.style.width = ((elapsed / totalMs) * 100).toFixed(1) + "%";
}

/* --- Badges de progression --- */
interface AgentBadge {
    id: string;
    icon: string;
    label: string;
    desc: string;
    unlocked: boolean;
    progress: number;
}
function getAgentBadges(profile: PNProfile): AgentBadge[] {
    const code = profile.code;
    const reports = getAgentReportStats(code);
    const sessions = PN_DUTY_SESSIONS.filter(session => session.code === code);
    const dutyMs = getTotalDutyMs(code);
    const quiz = PN_QUIZ_STATS[code];
    const attempts = quiz?.attempts || 0;
    const notesCount = getNotes(code).length;
    const favoritesCount = getFavoriteIds(code).size;
    const templatesCount = getPersonalTemplates(code).length;
    const make = (id: string, icon: string, label: string, desc: string, value: number, target: number): AgentBadge => ({
        id, icon, label, desc,
        unlocked: value >= target,
        progress: target > 0 ? Math.min(1, Math.max(0, value / target)) : 0
    });
    return [
        make("first_pv", "PV", "Premier PV", "Archiver 1 PV", reports.count, 1),
        make("five_pv", "PV+", "Agent actif", "Archiver 5 PV", reports.count, 5),
        make("fifteen_pv", "XP", "Plume prolifique", "Archiver 15 PV", reports.count, 15),
        make("fine_10k", "€", "Amende salée", "10 000 € de totaux d’amendes", reports.fine, 10000),
        make("fine_50k", "€€", "Trésor public", "50 000 € de totaux d’amendes", reports.fine, 50000),
        make("gav_24h", "GAV", "GAV maîtrisée", "24 h de GAV cumulées dans les PV", reports.gav, 24),
        make("first_quiz", "Q", "Premier quiz", "Terminer 1 révision", attempts, 1),
        make("perfect_quiz", "✓", "Sans faute", "Obtenir au moins 80 % à une révision", quiz?.perfect ? 1 : 0, 1),
        make("quiz_3", "Q3", "Assidu", "Terminer 3 révisions", attempts, 3),
        make("first_duty", "S", "Premier quart", "Prendre le service 1 fois", sessions.length, 1),
        make("duty_1h", "1H", "Heure de service", "Cumuler 1 h de service", dutyMs, 3600000),
        make("fav_3", "★", "Étoile montante", "Ajouter 3 infractions aux favoris", favoritesCount, 3),
        make("notes_1", "N", "Mémoire vive", "Rédiger 1 note personnelle", notesCount, 1),
        make("tpl_1", "M", "Bibliothèque", "Créer 1 modèle de faits personnel", templatesCount, 1)
    ];
}

/* --- Listes réutilisables (consignes, annuaire, audit, statistiques) --- */
function buildConsignesList(allowDelete: boolean): HTMLElement {
    const wrap = el("div", "duty-consignes");
    const sorted = [...PN_CONSIGNES].sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return Date.parse(b.createdAt) - Date.parse(a.createdAt);
    });
    if (!sorted.length) {
        dutyEmpty(wrap, allowDelete ? "Aucune consigne publiée pour le moment." : "Aucune consigne de service pour le moment.");
        return wrap;
    }
    sorted.forEach(consigne => {
        const item = el("article", "duty-consigne" + (consigne.pinned ? " is-pinned" : ""));
        const head = el("header", "duty-consigne-head");
        const titles = el("div", "duty-consigne-titles");
        if (consigne.pinned) titles.appendChild(el("span", "duty-pin", "★ Épinglée"));
        titles.appendChild(el("strong", null, consigne.title));
        head.appendChild(titles);
        if (allowDelete) {
            const remove = dutyButton("Supprimer", false, () => {
                deleteConsigne(consigne.id);
                refreshDutyIfActive();
            }, "is-danger is-small");
            remove.setAttribute("aria-label", "Supprimer la consigne : " + consigne.title);
            head.appendChild(remove);
        }
        item.appendChild(head);
        const meta = [consigne.authorName || consigne.createdByGrade || "Commandement", consigne.createdByGrade, formatStampFr(consigne.createdAt)].filter(Boolean).join(" · ");
        item.appendChild(el("small", "duty-meta", meta));
        item.appendChild(el("p", "duty-consigne-body", consigne.body));
        wrap.appendChild(item);
    });
    return wrap;
}

function renderDirectoryInto(container: HTMLElement): void {
    container.replaceChildren();
    const query = normalizeText(dutyDirectoryQuery).trim();
    const members = getPNTeamProfiles().filter(member => {
        if (!query) return true;
        const haystack = normalizeText([
            getPNHolderName(member), member.grade, member.corps,
            getPNProfileRoleLabels(member).join(" "),
            member.isAdmin ? "administration admin" : ""
        ].join(" "));
        return haystack.includes(query);
    });
    if (!members.length) {
        dutyEmpty(container, "Aucun agent ne correspond à cette recherche.");
        return;
    }
    const currentCode = currentPNProfile?.code || "";
    members.forEach(member => {
        const active = getActiveDutySession(member.code);
        const row = el("div", "duty-directory-row");
        const identity = el("div", "duty-directory-id");
        const isSelf = member.code === currentCode;
        const nameLine = el("strong", null, getAgentDisplayLabel(member) + (isSelf ? " (vous)" : ""));
        identity.appendChild(nameLine);
        identity.appendChild(el("small", "duty-meta", member.grade + " · " + member.corps));
        const roles = el("div", "duty-chips");
        getPNProfileRoleLabels(member).forEach(label => roles.appendChild(el("span", "duty-chip", label)));
        if (member.isAdmin) roles.appendChild(el("span", "duty-chip is-admin", "Administration"));
        identity.appendChild(roles);
        row.appendChild(identity);
        const status = el("span", "duty-agent-status " + (active ? "is-on" : "is-off"), active ? "En service" : "Hors service");
        if (active) status.title = "En service depuis le " + formatStampFr(active.startAt);
        row.appendChild(status);
        container.appendChild(row);
    });
}

function renderAuditInto(container: HTMLElement): void {
    container.replaceChildren();
    const query = normalizeText(dutyAuditQuery).trim();
    const events = [...PN_AUDIT].reverse().filter(event => {
        if (!query) return true;
        const label = AUDIT_LABELS[event.action] || event.action;
        return normalizeText([label, event.detail, event.actor, event.grade, event.action].join(" ")).includes(query);
    }).slice(0, 80);
    if (!events.length) {
        dutyEmpty(container, query ? "Aucun événement ne correspond à cette recherche." : "Aucun événement enregistré pour le moment.");
        return;
    }
    events.forEach(event => {
        const row = el("div", "duty-audit-row is-" + auditTone(event.action));
        const dot = el("span", "duty-audit-dot");
        const content = el("div", "duty-audit-content");
        const top = el("div", "duty-audit-top");
        top.appendChild(el("strong", null, AUDIT_LABELS[event.action] || event.action));
        top.appendChild(el("time", null, formatStampFr(event.at)));
        content.appendChild(top);
        content.appendChild(el("p", "duty-audit-detail", event.detail || "—"));
        const who = [event.actor || "Système", event.grade].filter(Boolean).join(" · ");
        content.appendChild(el("small", "duty-meta", who));
        row.append(dot, content);
        container.appendChild(row);
    });
}

function buildTeamStatsTable(): HTMLElement {
    const profiles = getPNTeamProfiles();
    const rows = profiles.map(profile => {
        const stats = getAgentReportStats(profile.code);
        const quiz = PN_QUIZ_STATS[profile.code];
        return {
            profile,
            count: stats.count,
            fine: stats.fine,
            gav: stats.gav,
            dutyMs: getTotalDutyMs(profile.code),
            visits: PN_VISITS[profile.code]?.visits || 0,
            quizAttempts: quiz?.attempts || 0,
            quizBest: quiz && quiz.bestTotal > 0 ? quiz.bestCorrect + "/" + quiz.bestTotal : "—"
        };
    }).sort((a, b) => b.count - a.count || b.fine - a.fine || b.dutyMs - a.dutyMs);
    const wrap = el("div", "duty-table-wrap");
    const table = el("table", "duty-table");
    const thead = el("thead");
    const headRow = el("tr");
    ["Agent", "Grade", "PV", "Amendes", "GAV", "Service", "Visites", "Révision"].forEach(label => headRow.appendChild(el("th", null, label)));
    thead.appendChild(headRow);
    const tbody = el("tbody");
    rows.forEach(row => {
        const tr = el("tr");
        tr.appendChild(el("td", "duty-td-agent", getAgentDisplayLabel(row.profile)));
        tr.appendChild(el("td", null, row.profile.grade));
        tr.appendChild(el("td", "duty-td-num", String(row.count)));
        tr.appendChild(el("td", "duty-td-num", formatCurrency(row.fine)));
        tr.appendChild(el("td", "duty-td-num", row.gav + " h"));
        tr.appendChild(el("td", "duty-td-num", formatDurationLong(row.dutyMs)));
        tr.appendChild(el("td", "duty-td-num", String(row.visits)));
        tr.appendChild(el("td", "duty-td-num", row.quizAttempts ? row.quizAttempts + " · " + row.quizBest : "—"));
        tbody.appendChild(tr);
    });
    table.append(thead, tbody);
    wrap.appendChild(table);
    return wrap;
}

/* --- Tableau général de l'équipe : tout voir en un seul tableau --- */
interface StaffOverviewRow {
    profile: PNProfile;
    active: DutySession | null;
    pv: number;
    fine: number;
    gav: number;
    prison: number;
    dutyMs: number;
    visits: number;
    lastSeenAt: string;
    quizAttempts: number;
    quizBest: string;
    favorites: number;
    notes: number;
    lastAction: string;
}
function collectStaffOverviewRows(): StaffOverviewRow[] {
    const lastEvents = new Map<string, AuditEvent>();
    PN_AUDIT.forEach(event => {
        const previous = lastEvents.get(event.code);
        if (!previous || Date.parse(event.at) > Date.parse(previous.at)) lastEvents.set(event.code, event);
    });
    return getPNTeamProfiles().map(profile => {
        const stats = getAgentReportStats(profile.code);
        const quiz = PN_QUIZ_STATS[profile.code];
        const visit = PN_VISITS[profile.code];
        const event = lastEvents.get(profile.code);
        return {
            profile,
            active: getActiveDutySession(profile.code),
            pv: stats.count,
            fine: stats.fine,
            gav: stats.gav,
            prison: stats.prison,
            dutyMs: getTotalDutyMs(profile.code),
            visits: visit?.visits || 0,
            lastSeenAt: visit?.lastSeenAt || (event ? event.at : ""),
            quizAttempts: quiz?.attempts || 0,
            quizBest: quiz && quiz.bestTotal > 0 ? quiz.bestCorrect + "/" + quiz.bestTotal : "—",
            favorites: (PN_FAVORITES[profile.code] || []).length,
            notes: (PN_NOTES[profile.code] || []).length,
            lastAction: event ? (AUDIT_LABELS[event.action] || event.action) : ""
        };
    }).sort((a, b) =>
        Number(!!b.active) - Number(!!a.active)
        || b.pv - a.pv
        || b.fine - a.fine
        || b.dutyMs - a.dutyMs
        || getAgentDisplayLabel(a.profile).localeCompare(getAgentDisplayLabel(b.profile), "fr"));
}
function renderStaffOverviewInto(container: HTMLElement): void {
    container.replaceChildren();
    const query = normalizeText(staffOverviewQuery).trim();
    const allRows = collectStaffOverviewRows();
    const rows = allRows.filter(row => {
        if (!query) return true;
        const haystack = normalizeText([
            getAgentDisplayLabel(row.profile), row.profile.code, row.profile.grade, row.profile.corps,
            getPNProfileRoleLabels(row.profile).join(" "), row.active ? "en service" : "hors service",
            row.lastAction, row.profile.isAdmin ? "administration admin" : ""
        ].join(" "));
        return haystack.includes(query);
    });
    const wrap = el("div", "duty-table-wrap is-tall");
    const table = el("table", "duty-table duty-table--overview");
    const thead = el("thead");
    const headRow = el("tr");
    ["Agent", "Code", "Grade", "Rôles", "Statut", "PV", "Amendes", "GAV", "Prison", "Service", "Visites", "Révision", "★", "Notes", "Dernière activité"]
        .forEach(label => headRow.appendChild(el("th", null, label)));
    thead.appendChild(headRow);
    const tbody = el("tbody");
    if (!rows.length) {
        const tr = el("tr");
        const td = el("td", "duty-table-empty", "Aucun agent ne correspond à cette recherche.");
        td.colSpan = 15;
        tr.appendChild(td);
        tbody.appendChild(tr);
    }
    rows.forEach(row => {
        const tr = el("tr", row.active ? "is-on-duty" : null);
        const agent = el("td", "duty-td-agent");
        agent.appendChild(el("strong", null, getAgentDisplayLabel(row.profile)));
        if (row.profile.isAdmin) agent.appendChild(el("span", "duty-chip is-admin", "Admin"));
        tr.appendChild(agent);
        tr.appendChild(el("td", "duty-td-num", row.profile.code));
        tr.appendChild(el("td", null, row.profile.grade));
        const roleLabels = getPNProfileRoleLabels(row.profile);
        tr.appendChild(el("td", "duty-td-roles", roleLabels.length ? roleLabels.join(" · ") : "—"));
        const status = el("td");
        status.appendChild(el("span", "duty-agent-status " + (row.active ? "is-on" : "is-off"), row.active ? "En service" : "Hors service"));
        tr.appendChild(status);
        tr.appendChild(el("td", "duty-td-num", String(row.pv)));
        tr.appendChild(el("td", "duty-td-num", formatCurrency(row.fine)));
        tr.appendChild(el("td", "duty-td-num", row.gav + " h"));
        tr.appendChild(el("td", "duty-td-num", row.prison + " j"));
        tr.appendChild(el("td", "duty-td-num", formatDurationLong(row.dutyMs)));
        tr.appendChild(el("td", "duty-td-num", String(row.visits)));
        tr.appendChild(el("td", "duty-td-num", row.quizAttempts ? row.quizAttempts + " · " + row.quizBest : "—"));
        tr.appendChild(el("td", "duty-td-num", String(row.favorites)));
        tr.appendChild(el("td", "duty-td-num", String(row.notes)));
        tr.appendChild(el("td", "duty-td-date", (row.lastSeenAt ? formatStampFr(row.lastSeenAt) : "—") + (row.lastAction ? " · " + row.lastAction : "")));
        tbody.appendChild(tr);
    });
    const tfoot = el("tfoot");
    const footRow = el("tr");
    const sum = (pick: (row: StaffOverviewRow) => number): number => allRows.reduce((total, row) => total + pick(row), 0);
    footRow.appendChild(el("td", "duty-td-agent", allRows.length + " agents"));
    footRow.appendChild(el("td", "duty-td-num", allRows.filter(row => row.active).length + " en service"));
    footRow.appendChild(el("td", null, "Totaux"));
    footRow.appendChild(el("td", null, "—"));
    footRow.appendChild(el("td", null, "—"));
    footRow.appendChild(el("td", "duty-td-num", String(sum(row => row.pv))));
    footRow.appendChild(el("td", "duty-td-num", formatCurrency(sum(row => row.fine))));
    footRow.appendChild(el("td", "duty-td-num", sum(row => row.gav) + " h"));
    footRow.appendChild(el("td", "duty-td-num", sum(row => row.prison) + " j"));
    footRow.appendChild(el("td", "duty-td-num", formatDurationLong(sum(row => row.dutyMs))));
    footRow.appendChild(el("td", "duty-td-num", String(sum(row => row.visits))));
    footRow.appendChild(el("td", "duty-td-num", "—"));
    footRow.appendChild(el("td", "duty-td-num", String(sum(row => row.favorites))));
    footRow.appendChild(el("td", "duty-td-num", String(sum(row => row.notes))));
    footRow.appendChild(el("td", null, "—"));
    tfoot.appendChild(footRow);
    table.append(thead, tbody, tfoot);
    wrap.appendChild(table);
    container.appendChild(wrap);
}

/* --- Rendu principal du Quart --- */
function renderDutyView(): void {
    const profile = currentPNProfile;
    dutySection.replaceChildren();
    if (!profile) {
        const empty = el("div", "duty-shell");
        dutyEmpty(empty, "Connectez-vous pour accéder à votre quart.");
        dutySection.appendChild(empty);
        return;
    }
    const isStaff = canAccessStaffTools(profile);
    const holder = getPNHolderName(profile);
    const activeSession = getActiveDutySession(profile.code);
    const reportStats = getAgentReportStats(profile.code);
    const totalDutyMs = getTotalDutyMs(profile.code);
    const mySessions = PN_DUTY_SESSIONS.filter(session => session.code === profile.code);
    const visits = PN_VISITS[profile.code]?.visits || 0;
    const quiz = PN_QUIZ_STATS[profile.code] || null;
    const favoriteIds = [...getFavoriteIds(profile.code)];
    const notes = [...getNotes(profile.code)].reverse();
    const personalTemplates = [...getPersonalTemplates(profile.code)].reverse();
    const teamTemplates = [...PN_TEAM_TEMPLATES].reverse();
    const badges = getAgentBadges(profile);
    const unlockedBadges = badges.filter(badge => badge.unlocked).length;

    const shell = el("div", "duty-shell");
    dutySection.appendChild(shell);

    /* En-tête du quart + état de synchronisation */
    const hero = el("header", "duty-hero");
    const heroMain = el("div", "duty-hero-main");
    heroMain.appendChild(el("p", "duty-kicker", "Poste de quart · Imperivm PV"));
    heroMain.appendChild(el("h2", "duty-title", "Quart"));
    heroMain.appendChild(el("p", "duty-sub",
        (holder ? holder + " · " : "") + profile.grade + " · " + profile.corps));
    heroMain.appendChild(el("span", "duty-status-pill " + (activeSession ? "is-on" : "is-off"), activeSession ? "En service" : "Hors service"));
    hero.appendChild(heroMain);

    const cloudBox = el("div", "duty-cloud");
    const cloudHead = el("div", "duty-cloud-head");
    const cloudDot = el("span", "cloud-dot is-" + cloudStatus);
    cloudDot.id = "dutyCloudStatusDot";
    cloudHead.appendChild(cloudDot);
    const cloudTexts = el("div", "duty-cloud-texts");
    const cloudText = el("strong", "duty-cloud-text", cloudStatusLabel());
    cloudText.id = "dutyCloudStatusText";
    const cloudLast = el("span", "duty-cloud-last-sync", cloudLastSyncAt ? "Dernière synchro : " + new Date(cloudLastSyncAt).toLocaleString("fr-FR") : "Aucune synchro pour l’instant");
    cloudLast.id = "dutyCloudLastSync";
    cloudTexts.append(cloudText, cloudLast);
    cloudHead.appendChild(cloudTexts);
    cloudBox.appendChild(cloudHead);
    const cloudError = el("small", "duty-cloud-error", cloudLastError ? "Dernière erreur : " + cloudLastError : "");
    cloudError.id = "dutyCloudError";
    cloudError.hidden = !cloudLastError;
    cloudBox.appendChild(cloudError);
    cloudBox.appendChild(dutyButton("Synchroniser maintenant", false, () => { void manualCloudSync(); }, "duty-sync-btn is-small"));
    hero.appendChild(cloudBox);
    shell.appendChild(hero);

    const grid = el("div", "duty-grid");
    shell.appendChild(grid);

    /* 1. Prise / fin de service avec minuteur live */
    {
        const { card, body } = dutyCard("Service", "Prise de service");
        grid.appendChild(card);
        if (activeSession) {
            const live = el("div", "duty-service-live");
            live.appendChild(el("span", "duty-live-label", "Temps de service en cours"));
            const chrono = el("strong", "duty-live-chrono", formatChrono(getDutyDurationMs(activeSession)));
            chrono.dataset.dutyStart = activeSession.startAt;
            live.appendChild(chrono);
            live.appendChild(el("small", "duty-meta", "Depuis le " + formatStampFr(activeSession.startAt)));
            body.appendChild(live);
            body.appendChild(dutyButton("Terminer le service", true, () => endDutySession(), "is-danger"));
        } else {
            body.appendChild(el("p", "duty-muted", "Vous êtes hors service. Prenez votre quart pour suivre votre temps en direct."));
            body.appendChild(dutyButton("Prendre le service", true, () => startDutySession()));
        }
        const mini = el("div", "duty-mini-stats");
        const addMini = (label: string, value: string): void => {
            const item = el("div", "duty-mini");
            item.append(el("span", null, label), el("strong", null, value));
            mini.appendChild(item);
        };
        addMini("Cumul service", formatDurationLong(totalDutyMs));
        addMini("Quarts pris", String(mySessions.length));
        body.appendChild(mini);
        const recent = mySessions.slice(-4).reverse();
        if (recent.length) {
            body.appendChild(el("h4", "duty-subhead", "Derniers services"));
            const list = el("div", "duty-sessions");
            recent.forEach(session => {
                const row = el("div", "duty-session-row");
                row.appendChild(el("span", null, formatStampFr(session.startAt)));
                const duration = session.endAt ? formatDurationLong(getDutyDurationMs(session)) : "En cours";
                row.appendChild(el("strong", session.endAt ? "duty-session-duration" : "duty-session-duration is-on", session.endAt ? duration : "En service"));
                list.appendChild(row);
            });
            body.appendChild(list);
        }
    }

    /* 2. Tableau de bord personnel */
    {
        const { card, body } = dutyCard("Mon activité", "Tableau de bord personnel");
        grid.appendChild(card);
        const stats = el("div", "duty-stats");
        const addStat = (label: string, value: string, hint: string, tone = ""): void => {
            const item = el("div", "duty-stat" + (tone ? " is-" + tone : ""));
            item.append(el("span", "duty-stat-label", label), el("strong", "duty-stat-value", value), el("small", "duty-stat-hint", hint));
            stats.appendChild(item);
        };
        addStat("PV archivés", String(reportStats.count), "Rapports de PV enregistrés", "blue");
        addStat("Total amendes", formatCurrency(reportStats.fine), "Cumul de vos PV", "gold");
        addStat("GAV cumulée", reportStats.gav + " h", "Garde à vue dans les PV", "red");
        addStat("Peine cumulée", reportStats.prison + " j", "Peine de prison dans les PV");
        addStat("Temps de service", formatDurationLong(totalDutyMs), mySessions.length + " " + plural(mySessions.length, "quart", "quarts"), "green");
        addStat("Révisions", quiz ? String(quiz.attempts) : "0", quiz && quiz.bestTotal > 0 ? "Meilleur score : " + quiz.bestCorrect + "/" + quiz.bestTotal : "Aucune révision terminée");
        addStat("Visites", String(visits), "Connexions enregistrées");
        addStat("Favoris", String(favoriteIds.length), "Infractions suivies", "gold");
        body.appendChild(stats);
    }

    /* 3. Chronomètre GAV live du PV en cours */
    {
        const { card, body } = dutyCard("Chronomètre", "Garde à vue en cours");
        grid.appendChild(card);
        const gavWrap = el("div", "duty-gav");
        gavWrap.id = "dutyGavCard";
        const remaining = el("strong", "duty-gav-remaining", "—");
        remaining.id = "dutyGavRemaining";
        const track = el("span", "gav-live-track duty-gav-track");
        const fill = el("i");
        fill.id = "dutyGavFill";
        track.appendChild(fill);
        gavWrap.append(remaining, track, el("small", "duty-gav-hint", "Temps restant calculé depuis le PV en cours : début GAV + chef le plus long."));
        body.appendChild(gavWrap);
        body.appendChild(el("p", "duty-gav-actions"));
        const goPv = dutyButton("Ouvrir le PV + GAV", false, () => {
            setHomeView("pv");
            if (window.matchMedia("(max-width: 1100px)").matches) setDossierOpen(true);
            window.requestAnimationFrame(() => scrollToPvSection("sectionChrono"));
        }, "is-small");
        body.lastElementChild?.appendChild(goPv);
    }

    /* 4. Badges de progression */
    {
        const { card, head, body } = dutyCard("Progression", "Badges d’agent");
        grid.appendChild(card);
        head.appendChild(el("span", "duty-card-count", unlockedBadges + " / " + badges.length + " débloqués"));
        const badgeGrid = el("div", "duty-badges");
        badges.forEach(badge => {
            const item = el("div", "duty-badge" + (badge.unlocked ? " is-unlocked" : ""));
            item.appendChild(el("span", "duty-badge-icon", badge.icon));
            const info = el("div", "duty-badge-info");
            info.appendChild(el("strong", null, badge.label));
            info.appendChild(el("span", null, badge.desc));
            if (badge.unlocked) {
                info.appendChild(el("small", "duty-badge-unlocked", "Débloqué"));
            } else {
                const track = el("span", "duty-badge-track");
                const fill = el("i");
                fill.style.width = Math.round(badge.progress * 100) + "%";
                track.appendChild(fill);
                info.appendChild(track);
            }
            item.appendChild(info);
            badgeGrid.appendChild(item);
        });
        body.appendChild(badgeGrid);
    }

    /* 5. Consignes de service (visibles par tous) */
    {
        const { card, head, body } = dutyCard("Commandement", "Consignes de service");
        grid.appendChild(card);
        head.appendChild(el("span", "duty-card-count", PN_CONSIGNES.length + " " + plural(PN_CONSIGNES.length, "consigne", "consignes")));
        body.appendChild(buildConsignesList(false));
    }

    /* 6. Carnet de notes personnel */
    {
        const { card, head, body } = dutyCard("Personnel", "Carnet de notes");
        grid.appendChild(card);
        head.appendChild(el("span", "duty-card-count", notes.length + " " + plural(notes.length, "note", "notes") + " · privé"));
        const form = el("div", "duty-form");
        const titleInput = dutyInput("Titre de la note", 100, noteDraftTitle);
        titleInput.setAttribute("aria-label", "Titre de la note");
        titleInput.addEventListener("input", () => { noteDraftTitle = titleInput.value; });
        const bodyInput = dutyTextarea("Votre note personnelle : rappel, méthode, point à vérifier…", 4000, noteDraftBody, 3);
        bodyInput.setAttribute("aria-label", "Contenu de la note");
        bodyInput.addEventListener("input", () => { noteDraftBody = bodyInput.value; });
        const actions = el("div", "duty-form-actions");
        actions.appendChild(dutyButton(noteEditingId ? "Enregistrer la note" : "Ajouter la note", true, () => {
            if (saveNote(noteEditingId, titleInput.value, bodyInput.value)) {
                noteEditingId = null;
                noteDraftTitle = "";
                noteDraftBody = "";
                refreshDutyIfActive();
            }
        }));
        if (noteEditingId) {
            actions.appendChild(dutyButton("Annuler", false, () => {
                noteEditingId = null;
                noteDraftTitle = "";
                noteDraftBody = "";
                refreshDutyIfActive();
            }, "is-small"));
        }
        form.append(titleInput, bodyInput, actions);
        if (noteEditingId) form.appendChild(el("small", "duty-meta", "Modification d’une note existante."));
        body.appendChild(form);
        const list = el("div", "duty-notes");
        if (!notes.length) {
            dutyEmpty(list, "Aucune note personnelle pour le moment.");
        } else {
            notes.forEach(note => {
                const item = el("article", "duty-note");
                const top = el("header", "duty-note-head");
                top.appendChild(el("strong", null, note.title));
                top.appendChild(el("small", "duty-meta", formatStampFr(note.updatedAt || note.createdAt)));
                item.appendChild(top);
                if (note.body) item.appendChild(el("p", "duty-note-body", note.body));
                const noteActions = el("div", "duty-row-actions");
                noteActions.appendChild(dutyButton("Modifier", false, () => {
                    noteEditingId = note.id;
                    noteDraftTitle = note.title;
                    noteDraftBody = note.body;
                    refreshDutyIfActive();
                }, "is-small"));
                noteActions.appendChild(dutyButton("Supprimer", false, () => deleteNote(note.id), "is-small is-danger"));
                item.appendChild(noteActions);
                list.appendChild(item);
            });
        }
        body.appendChild(list);
    }

    /* 7. Modèles de faits (équipe + personnels) */
    {
        const { card, head, body } = dutyCard("Rédaction", "Modèles de faits");
        grid.appendChild(card);
        head.appendChild(el("span", "duty-card-count", (teamTemplates.length + personalTemplates.length) + " " + plural(teamTemplates.length + personalTemplates.length, "modèle", "modèles")));
        body.appendChild(el("p", "duty-muted", "Insérez un modèle dans la description des faits du PV en cours, ou créez vos propres modèles."));
        const form = el("div", "duty-form");
        const tplTitle = dutyInput("Titre du modèle personnel", 100);
        tplTitle.setAttribute("aria-label", "Titre du modèle personnel");
        const tplContent = dutyTextarea("Texte du modèle à insérer dans les faits…", 6000, "", 3);
        tplContent.setAttribute("aria-label", "Contenu du modèle personnel");
        const actions = el("div", "duty-form-actions");
        actions.appendChild(dutyButton("Ajouter le modèle personnel", true, () => {
            addFactTemplate("personal", tplTitle.value, tplContent.value);
        }, "is-small"));
        form.append(tplTitle, tplContent, actions);
        body.appendChild(el("h4", "duty-subhead", "Modèles d’équipe"));
        const teamList = el("div", "duty-templates");
        if (!teamTemplates.length) {
            dutyEmpty(teamList, "Aucun modèle d’équipe publié.");
        } else {
            teamTemplates.forEach(template => {
                const item = el("article", "duty-template");
                item.appendChild(el("strong", null, template.title));
                item.appendChild(el("p", "duty-template-preview", template.content.slice(0, 180) + (template.content.length > 180 ? "…" : "")));
                item.appendChild(dutyButton("Insérer dans les faits", false, () => insertFactContent(template.content), "is-small"));
                teamList.appendChild(item);
            });
        }
        body.appendChild(teamList);
        body.appendChild(el("h4", "duty-subhead", "Mes modèles personnels"));
        const personalList = el("div", "duty-templates");
        if (!personalTemplates.length) {
            dutyEmpty(personalList, "Aucun modèle personnel : créez-en un ci-dessus.");
        } else {
            personalTemplates.forEach(template => {
                const item = el("article", "duty-template");
                item.appendChild(el("strong", null, template.title));
                item.appendChild(el("p", "duty-template-preview", template.content.slice(0, 180) + (template.content.length > 180 ? "…" : "")));
                const row = el("div", "duty-row-actions");
                row.appendChild(dutyButton("Insérer dans les faits", false, () => insertFactContent(template.content), "is-small"));
                row.appendChild(dutyButton("Supprimer", false, () => deleteFactTemplate("personal", template.id), "is-small is-danger"));
                item.appendChild(row);
                personalList.appendChild(item);
            });
        }
        body.appendChild(personalList);
        body.appendChild(el("h4", "duty-subhead", "Nouveau modèle personnel"));
        body.appendChild(form);
    }

    /* 8. Favoris d'infractions */
    {
        const { card, head, body } = dutyCard("Catalogue", "Mes favoris");
        grid.appendChild(card);
        head.appendChild(el("span", "duty-card-count", favoriteIds.length + " " + plural(favoriteIds.length, "favori", "favoris")));
        if (!favoriteIds.length) {
            dutyEmpty(body, "Aucun favori. Dans PV + GAV, touchez l’étoile d’une infraction pour la retrouver ici.");
        } else {
            const list = el("div", "duty-favorites");
            favoriteIds.forEach(id => {
                const item = DATA_BY_ID.get(id);
                if (!item) return;
                const row = el("div", "duty-favorite-row");
                const labels: Record<string, string> = { contravention: "I. Contraventions", delit: "II. Délits", crime: "III. Crimes" };
                const info = el("div", "duty-favorite-info");
                info.appendChild(el("strong", null, item.title));
                info.appendChild(el("small", "duty-meta", labels[item.category] || item.category));
                row.appendChild(info);
                row.appendChild(dutyButton("Retirer", false, () => {
                    toggleFavoriteInfraction(id);
                    refreshDutyIfActive();
                }, "is-small"));
                list.appendChild(row);
            });
            body.appendChild(list);
            body.appendChild(dutyButton("Voir les favoris dans PV + GAV", true, () => {
                setHomeView("pv");
                applyCatalogFilter("favorite");
                window.scrollTo({ top: 0, behavior: "auto" });
            }, "is-small"));
        }
    }

    /* 9. Annuaire de l'équipe (sans codes) */
    {
        const { card, head, body } = dutyCard("Équipe", "Annuaire de l’équipe");
        grid.appendChild(card);
        head.appendChild(el("span", "duty-card-count", getPNTeamProfiles().length + " agents"));
        const directoryQuery = dutyInput("Rechercher un agent, un grade, un rôle…", 80, dutyDirectoryQuery);
        directoryQuery.setAttribute("aria-label", "Rechercher dans l’annuaire de l’équipe");
        const directoryList = el("div", "duty-directory");
        directoryQuery.addEventListener("input", () => {
            dutyDirectoryQuery = directoryQuery.value;
            renderDirectoryInto(directoryList);
        });
        body.append(directoryQuery, directoryList);
        renderDirectoryInto(directoryList);
    }

    if (!isStaff) {
        const locked = el("div", "duty-staff-locked");
        locked.textContent = "Zone commandement réservée aux grades habilités « Gestion des codes » (consignes, agents en service, statistiques, audit, sauvegarde et synchronisation manuelle).";
        shell.appendChild(locked);
    }

    /* --- Zone staff --- */
    if (isStaff) {
        const staff = el("section", "staff-zone");
        const staffHead = el("div", "staff-zone-head");
        staffHead.appendChild(el("p", "duty-kicker", "Commandement"));
        staffHead.appendChild(el("h3", "staff-zone-title", "Pilotage d’équipe"));
        staffHead.appendChild(el("p", "duty-muted", "Outils réservés aux grades habilités : chaque carte dépend des fonctionnalités attribuées au grade (consignes, tableau, statistiques, audit, modèles, sauvegarde, cloud)."));
        staff.appendChild(staffHead);
        const staffGrid = el("div", "staff-grid");
        staff.appendChild(staffGrid);
        shell.appendChild(staff);

        /* 9bis. Publier / gérer les consignes */
        if (canUsePNFeature("consignes")) {
            const { card, head, body } = dutyCard("Consignes", "Publier une consigne de service");
            staffGrid.appendChild(card);
            head.appendChild(el("span", "duty-card-count", PN_CONSIGNES.length + " " + plural(PN_CONSIGNES.length, "consigne", "consignes")));
            const form = el("div", "duty-form");
            const cTitle = dutyInput("Titre de la consigne", 120);
            cTitle.setAttribute("aria-label", "Titre de la consigne");
            const cBody = dutyTextarea("Texte de la consigne : procédure, rappel, priorité du quart…", 1500, "", 3);
            cBody.setAttribute("aria-label", "Contenu de la consigne");
            const cOpts = el("label", "duty-check");
            const cPin = el("input");
            cPin.type = "checkbox";
            cOpts.append(cPin, document.createTextNode(" Épingler en tête des consignes"));
            const actions = el("div", "duty-form-actions");
            actions.appendChild(dutyButton("Publier la consigne", true, () => {
                addConsigne(cTitle.value, cBody.value, cPin.checked);
            }, "is-small"));
            form.append(cTitle, cBody, cOpts, actions);
            body.appendChild(form);
            body.appendChild(el("h4", "duty-subhead", "Consignes publiées"));
            body.appendChild(buildConsignesList(true));
        }

        /* 10. Agents en service (vue live) */
        {
            const activeSessions = getActiveDutySessions();
            const { card, head, body } = dutyCard("Présence", "Agents en service");
            staffGrid.appendChild(card);
            head.appendChild(el("span", "duty-card-count", activeSessions.length + " en service"));
            if (!activeSessions.length) {
                dutyEmpty(body, "Aucun agent en service pour le moment.");
            } else {
                const list = el("div", "duty-on-duty-list");
                activeSessions.forEach(session => {
                    const row = el("div", "staff-duty-row");
                    const info = el("div", "staff-duty-info");
                    info.appendChild(el("strong", null, session.holderName || session.grade));
                    info.appendChild(el("small", "duty-meta", session.grade + " · depuis " + formatStampFr(session.startAt)));
                    row.appendChild(info);
                    const elapsed = el("strong", "staff-duty-elapsed", formatChrono(getDutyDurationMs(session)));
                    elapsed.dataset.dutyStart = session.startAt;
                    row.appendChild(elapsed);
                    list.appendChild(row);
                });
                body.appendChild(list);
            }
        }

        /* 10 bis. Tableau général de l'équipe */
        if (canUsePNFeature("tableau_equipe")) {
            const { card, head, body } = dutyCard("Vue d’ensemble", "Tableau général de l’équipe", "is-wide");
            staffGrid.appendChild(card);
            head.appendChild(el("span", "duty-card-count", getPNTeamProfiles().length + " agents"));
            body.appendChild(el("p", "duty-muted", "Tout l’effectif en un tableau : code, grade, rôles, présence, PV, amendes, GAV, prison, service, visites, révision, favoris, notes et dernière activité."));
            const query = dutyInput("Filtrer par nom, code, grade, rôle…", 80, staffOverviewQuery);
            query.setAttribute("aria-label", "Filtrer le tableau général de l’équipe");
            const holder = el("div", "duty-overview");
            query.addEventListener("input", () => {
                staffOverviewQuery = query.value;
                renderStaffOverviewInto(holder);
            });
            body.append(query, holder);
            renderStaffOverviewInto(holder);
        }

        /* 11. Statistiques équipe */
        if (canUsePNFeature("stats_equipe")) {
            const totalFine = PN_REPORTS.reduce((sum, report) => sum + getReportMetrics(report).fine, 0);
            const totalGav = PN_REPORTS.reduce((sum, report) => sum + getReportMetrics(report).gav, 0);
            const gradeCounts = new Map<string, number>();
            getPNTeamProfiles().forEach(member => {
                gradeCounts.set(member.grade, (gradeCounts.get(member.grade) || 0) + 1);
            });
            const activeCount = getActiveDutySessions().length;
            const { card, body } = dutyCard("Statistiques", "Statistiques d’équipe", "is-wide");
            staffGrid.appendChild(card);
            const totals = el("div", "duty-stats staff-totals");
            const addTotal = (label: string, value: string, hint: string): void => {
                const item = el("div", "duty-stat");
                item.append(el("span", "duty-stat-label", label), el("strong", "duty-stat-value", value), el("small", "duty-stat-hint", hint));
                totals.appendChild(item);
            };
            addTotal("PV archivés", String(PN_REPORTS.length), "Tous agents confondus");
            addTotal("Amendes cumulées", formatCurrency(totalFine), "Totaux des PV archivés");
            addTotal("GAV cumulée", totalGav + " h", "Somme des GAV des PV");
            addTotal("Agents", String(getPNTeamProfiles().length), "Codes et grades actifs");
            addTotal("En service", String(activeCount), "Agents actuellement en quart");
            addTotal("Événements audit", String(PN_AUDIT.length), "Journal d’audit conservé");
            body.appendChild(totals);
            body.appendChild(el("h4", "duty-subhead", "Effectif par grade"));
            const chips = el("div", "duty-chips");
            [...gradeCounts.entries()].forEach(([grade, count]) => {
                chips.appendChild(el("span", "duty-chip", grade + " : " + count));
            });
            body.appendChild(chips);
            body.appendChild(el("h4", "duty-subhead", "Activité par agent"));
            body.appendChild(buildTeamStatsTable());
        }

        /* 12. Journal d'audit */
        if (canUsePNFeature("audit")) {
            const { card, head, body } = dutyCard("Traçabilité", "Journal d’audit");
            staffGrid.appendChild(card);
            head.appendChild(el("span", "duty-card-count", PN_AUDIT.length + " " + plural(PN_AUDIT.length, "événement", "événements")));
            const auditQuery = dutyInput("Filtrer : connexion, PV, code, grade, consigne…", 80, dutyAuditQuery);
            auditQuery.setAttribute("aria-label", "Filtrer le journal d’audit");
            const auditList = el("div", "duty-audit");
            auditQuery.addEventListener("input", () => {
                dutyAuditQuery = auditQuery.value;
                renderAuditInto(auditList);
            });
            body.append(auditQuery, auditList);
            renderAuditInto(auditList);
        }

        /* 13. Modèles d'équipe (CRUD staff) */
        if (canUsePNFeature("modeles_equipe")) {
            const { card, head, body } = dutyCard("Rédaction", "Modèles d’équipe");
            staffGrid.appendChild(card);
            head.appendChild(el("span", "duty-card-count", PN_TEAM_TEMPLATES.length + " " + plural(PN_TEAM_TEMPLATES.length, "modèle", "modèles")));
            const form = el("div", "duty-form");
            const tTitle = dutyInput("Titre du modèle d’équipe", 100);
            tTitle.setAttribute("aria-label", "Titre du modèle d’équipe");
            const tContent = dutyTextarea("Texte du modèle partagé à tous les agents…", 6000, "", 3);
            tContent.setAttribute("aria-label", "Contenu du modèle d’équipe");
            const actions = el("div", "duty-form-actions");
            actions.appendChild(dutyButton("Ajouter le modèle d’équipe", true, () => {
                addFactTemplate("team", tTitle.value, tContent.value);
            }, "is-small"));
            form.append(tTitle, tContent, actions);
            body.appendChild(form);
            body.appendChild(el("h4", "duty-subhead", "Modèles partagés"));
            const list = el("div", "duty-templates");
            if (!teamTemplates.length) {
                dutyEmpty(list, "Aucun modèle d’équipe pour le moment.");
            } else {
                teamTemplates.forEach(template => {
                    const item = el("article", "duty-template");
                    const top = el("div", "duty-template-head");
                    top.appendChild(el("strong", null, template.title));
                    top.appendChild(dutyButton("Supprimer", false, () => deleteFactTemplate("team", template.id), "is-small is-danger"));
                    item.appendChild(top);
                    item.appendChild(el("p", "duty-template-preview", template.content.slice(0, 200) + (template.content.length > 200 ? "…" : "")));
                    item.appendChild(el("small", "duty-meta", formatStampFr(template.createdAt)));
                    list.appendChild(item);
                });
            }
            body.appendChild(list);
        }

        /* 14. Sauvegarde / restauration JSON */
        if (canUsePNFeature("sauvegarde")) {
            const { card, body } = dutyCard("Continuité", "Sauvegarde & restauration");
            staffGrid.appendChild(card);
            body.appendChild(el("p", "duty-muted", "Exportez ou restaurez la configuration de l’équipe : grades, codes, PV archivés, consignes, modèles, services et journal d’audit."));
            const actions = el("div", "duty-form-actions");
            actions.appendChild(dutyButton("Exporter la sauvegarde JSON", true, () => exportStaffBackup(), "is-small"));
            const fileInput = el("input");
            fileInput.type = "file";
            fileInput.accept = ".json,application/json";
            fileInput.hidden = true;
            fileInput.addEventListener("change", () => {
                const file = fileInput.files && fileInput.files[0];
                if (!file) return;
                void file.text().then(text => {
                    importStaffBackup(text);
                    fileInput.value = "";
                }).catch(() => showToast("Lecture du fichier impossible.", true));
            });
            actions.appendChild(dutyButton("Restaurer une sauvegarde", false, () => fileInput.click(), "is-small"));
            actions.appendChild(fileInput);
            actions.appendChild(dutyButton("Effacer toutes les données", false, () => { void clearAllData(); }, "is-small is-danger"));
            body.appendChild(actions);
            body.appendChild(el("small", "duty-meta", "La restauration remplace les données d’équipe après confirmation, puis les renvoie vers Supabase. L’effacement total vide le stockage local et la table Supabase après double confirmation."));
        }

        /* 15. Synchronisation Supabase */
        if (canUsePNFeature("sync")) {
            const { card, body } = dutyCard("Cloud", "Synchronisation Supabase");
            staffGrid.appendChild(card);
            body.appendChild(el("p", "duty-cloud-text", cloudStatusLabel()));
            body.appendChild(el("p", "duty-cloud-last-sync duty-meta", cloudLastSyncAt ? "Dernière synchro : " + new Date(cloudLastSyncAt).toLocaleString("fr-FR") : "Aucune synchro pour l’instant"));
            const error = el("small", "duty-cloud-error", cloudLastError ? "Dernière erreur : " + cloudLastError : "");
            error.hidden = !cloudLastError;
            body.appendChild(error);
            const actions = el("div", "duty-form-actions");
            actions.appendChild(dutyButton("Synchroniser maintenant", true, () => { void manualCloudSync(); }, "duty-sync-btn is-small"));
            body.appendChild(actions);
            body.appendChild(el("small", "duty-meta", "Données partagées : grades, codes générés, PV, consignes, modèles d’équipe, audit et services. Notes, favoris et brouillons restent locaux."));
        }

        const openCodes = dutyButton("Ouvrir « Gestion des codes »", false, () => {
            if (!pnOpenCodeManagerBtn.hidden) pnOpenCodeManagerBtn.click();
        }, "is-small");
        shell.appendChild(openCodes);
    }

    refreshCloudStatusUi();
    updateDutyGavCard();
}

async function manualCloudSync(): Promise<void> {
    if (cloudStatus === "syncing") return;
    const ok = await cloudSyncNow("manual");
    if (ok) {
        addAuditEvent("sync_manuelle", "Synchronisation Supabase manuelle réussie");
        showToast("Synchronisation Supabase terminée.", false);
    } else {
        showToast("Synchronisation impossible : sauvegarde locale conservée.", true);
    }
    refreshDutyIfActive();
}

function tickDutyLive(): void {
    const now = Date.now();
    document.querySelectorAll<HTMLElement>(".duty-live-chrono, .staff-duty-elapsed").forEach(node => {
        const start = Date.parse(node.dataset.dutyStart || "");
        if (!Number.isFinite(start)) return;
        node.textContent = formatChrono(now - start);
    });
    if (activeHomeView === "duty")
        updateDutyGavCard();
    if (!gavLiveRow.hidden)
        refreshGavCountdown();
}
function startDutyTicker(): void {
    if (dutyTicker !== null) return;
    dutyTicker = window.setInterval(tickDutyLive, 1000);
}

/* =========================================================================
   JOURNALISATION ÉTENDUE : chaque action de l'interface est tracée
   ========================================================================= */
let actionSearchTimer: number | null = null;
let actionFieldTimer: number | null = null;
let actionFieldLabel = "";
let actionSignatureTimer: number | null = null;
function logAuditAction(action: string, detail: string): void {
    addAuditEvent(action, detail, true);
}
function describeActionTarget(target: HTMLElement): string {
    const raw = target.getAttribute("aria-label") || target.getAttribute("title") || target.textContent || "";
    return raw.replace(/\s+/g, " ").trim().slice(0, 100) || target.tagName.toLowerCase();
}
function initializeActionLogging(): void {
    document.addEventListener("click", event => {
        if (!(event.target instanceof Element)) return;
        const target = event.target.closest<HTMLElement>("button, [role='tab'], summary");
        if (!target) return;
        if (target.closest("#pnAuthGate")) return;
        if (target.closest(".duty-audit")) return;
        if (target.matches("[data-home-tab], .fav-btn")) return;
        if (target.id === "paint" || target.id === "close") return;
        logAuditAction("clic", "« " + describeActionTarget(target) + " »" + (activeHomeView ? " · vue " + activeHomeView : ""));
    });
    document.addEventListener("change", event => {
        const input = event.target;
        if (!(input instanceof HTMLInputElement || input instanceof HTMLSelectElement || input instanceof HTMLTextAreaElement)) return;
        if (input.id === "pnAccessCode") return;
        if (input instanceof HTMLInputElement && input.classList.contains("infraction-checkbox")) {
            const item = DATA_BY_ID.get(input.dataset.id || "");
            logAuditAction(input.checked ? "infraction_cochee" : "infraction_decochee", item ? item.num + " – " + item.title : "Infraction");
            return;
        }
        if (input instanceof HTMLInputElement && input.type === "file") return;
        const label = (input.getAttribute("aria-label") || input.closest("label")?.textContent || input.id || input.tagName).replace(/\s+/g, " ").trim().slice(0, 90);
        if (input instanceof HTMLInputElement && (input.type === "checkbox" || input.type === "radio"))
            logAuditAction("case_cochee", "« " + label + " » : " + (input.checked ? "activé" : "désactivé"));
        else
            logAuditAction("champ_modifie", "« " + label + " »" + (input instanceof HTMLSelectElement ? " → " + input.value : ""));
    });
    document.addEventListener("input", event => {
        const input = event.target;
        if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement)) return;
        if (input === searchInput) {
            if (actionSearchTimer !== null) window.clearTimeout(actionSearchTimer);
            actionSearchTimer = window.setTimeout(() => {
                actionSearchTimer = null;
                const query = state.search.trim();
                if (query) logAuditAction("recherche", "Recherche « " + query.slice(0, 80) + " » · " + getFilteredItems().length + " résultat(s)");
            }, 1200);
            return;
        }
        if (!(IDENTITY_FIELDS as readonly string[]).includes(input.id)) return;
        actionFieldLabel = PV_FIELD_LABELS[input.id as IdentityFieldId] || input.id;
        if (actionFieldTimer !== null) window.clearTimeout(actionFieldTimer);
        actionFieldTimer = window.setTimeout(() => {
            actionFieldTimer = null;
            logAuditAction("dossier_modifie", "Champ « " + actionFieldLabel + " » mis à jour");
        }, 1600);
    });
    signaturePad.addEventListener("pointerup", () => {
        if (actionSignatureTimer !== null) window.clearTimeout(actionSignatureTimer);
        actionSignatureTimer = window.setTimeout(() => {
            actionSignatureTimer = null;
            if (hasSignature()) logAuditAction("signature", "Signature de l’agent mise à jour");
        }, 1200);
    });
}

/* =========================================================================
   INITIALISATION
   ========================================================================= */
initializePvWorkflow();
initializePNAuth();
initializeHomeViews();
startDutyTicker();
initializeActionLogging();
initializeCloudSync();
countAllEl.textContent = String(DATA.length);
countContraEl.textContent = String(CONTRAVENTIONS.length);
countDelitEl.textContent = String(DELITS.length);
countCrimeEl.textContent = String(CRIMES.length);
if (!document.body.classList.contains("pn-auth-locked"))
    ensureDossierReady();
