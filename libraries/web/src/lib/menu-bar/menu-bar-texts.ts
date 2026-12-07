/**
 * What MenuBar says — its menus, entries, tooltips, dialogs and messages — in each language it speaks. A text that
 * names the program or a value is a function of it. A language it does not speak gets English (menuBarTexts).
 */
export interface MenuBarTexts {
  file: string;
  fileHint: string;
  quit: (name: string) => string;
  quitHint: (name: string) => string;
  quitConfirm: (name: string) => string;
  cannotQuit: (reason: string) => string;

  settings: string;
  darkTheme: string;
  darkThemeHint: string;
  autoStop: string;
  autoStopHint: (name: string) => string;
  autoStopOn: string;
  autoStopOff: (name: string) => string;
  serverPort: string;
  serverPortHint: string;
  language: string;
  browserLanguage: string;
  browserLanguageHint: string;

  logs: string;
  openLog: string;
  openLogHint: (name: string) => string;
  logFile: (file: string) => string;
  noLogFile: string;
  logOpened: (file: string) => string;

  help: string;
  runtime: string;
  runtimeTitle: string;
  runtimeHint: string;
  about: (name: string) => string;

  clearMessage: string;
  /** A call that reached no server (apiErrorMessage). */
  unreachable: string;
  close: string;
  version: (version: string) => string;
  aboutLogFile: (file: string) => string;

  runtimeBundled: (major: string) => string;
  runtimeJarAlone: (major: string) => string;
  runtimeLicence: (name: string) => string;
  runtimeNotices: string;
  temurinReleases: string;
  openJdkSource: string;
  runsOn: (javaVersion: string) => string;

  portTitle: string;
  portWhat: string;
  portNextStart: (name: string) => string;
  port: string;
  portDefault: (defaultPort: number | string) => string;
  cancel: string;
  save: string;
  portOutOfRange: (min: number, max: number) => string;
  portSet: (port: number, name: string) => string;
  portReset: (defaultPort: number, name: string) => string;
}

/** « 25 » → « 25 », nothing → nothing: a Java major version inside a sentence. */
const spaced = (major: string): string => (major ? ' ' + major : '');

const ENGLISH: MenuBarTexts = {
  file: 'File',
  fileHint: 'The program itself',
  quit: (name) => `Quit ${name}`,
  quitHint: (name) => `Stop the ${name} server and close this page`,
  quitConfirm: (name) => `Stop the ${name} server and close this page?`,
  cannotQuit: (reason) => `Cannot stop the server: ${reason}`,

  settings: 'Settings',
  darkTheme: 'Dark theme',
  darkThemeHint:
    'On: the dark palette; off: the light one. Until you choose, the page follows the browser’s preference; the choice is kept in this browser.',
  autoStop: 'Automatic stop',
  autoStopHint: (name) =>
    'Stops the server by itself once its last page is closed.\n• On: it stops 15 seconds after the last page showing it has been closed (a reload, or a restart of the browser, is not a closed page).\n• Off: it keeps running, as --keep-alive and --no-browser make it, until File ▸ Quit ' +
    name +
    ' or Ctrl+C.\nThe choice is kept for the next runs.',
  autoStopOn: 'The server will stop by itself once the last page has been closed',
  autoStopOff: (name) =>
    `The server keeps running when the last page is closed: stop it with File ▸ Quit ${name}`,
  serverPort: 'Server port…',
  serverPortHint: 'Choose the port the server listens on, kept for the next start',
  language: 'Language',
  browserLanguage: 'The browser’s',
  browserLanguageHint:
    'The language your browser prefers, when the program speaks it; the choice is kept for the next runs',

  logs: 'Logs',
  openLog: 'Open the log',
  openLogHint: (name) => `Opens the log file in your computer's text viewer: what ${name} did`,
  logFile: (file) => `File: ${file}`,
  noLogFile: 'This run keeps no log file.',
  logOpened: (file) => `Opened in your text viewer: ${file}`,

  help: 'Help',
  runtime: 'Embedded Java runtime…',
  runtimeTitle: 'Embedded Java runtime',
  runtimeHint:
    'What the distributions bundle to run without a Java of your own: its licence, its source',
  about: (name) => `About ${name}…`,

  clearMessage: 'Clear this message',
  unreachable: 'The server cannot be reached.',
  close: 'Close',
  version: (version) => `Version ${version}`,
  aboutLogFile: (file) => `Log file: ${file}`,

  runtimeBundled: (major) =>
    `The distributions (the Linux, macOS and Windows archives) bundle an OpenJDK runtime, Eclipse Temurin${spaced(major)}, so they need no Java installed.`,
  runtimeJarAlone: (major) =>
    `The program's jar alone bundles no runtime and needs a Java${spaced(major)} of your own.`,
  runtimeLicence: (name) =>
    `That runtime is licensed under the GNU General Public License, version 2, with the Classpath Exception. The Classpath Exception is what lets ${name} be distributed alongside the runtime without affecting ${name}'s own terms.`,
  runtimeNotices:
    "The runtime's own licence and notices travel with it, in the jre/legal/ directory of each archive; the exact build is in jre/release. Its source code is available from:",
  temurinReleases: 'Eclipse Temurin releases',
  openJdkSource: 'OpenJDK source',
  runsOn: (javaVersion) => `This server runs on Java ${javaVersion}.`,

  portTitle: 'Server port',
  portWhat: 'The port the server listens on.',
  portNextStart: (name) => `A change takes effect the next time ${name} starts.`,
  port: 'Port',
  portDefault: (defaultPort) => `Leave it empty to use the default (${defaultPort}).`,
  cancel: 'Cancel',
  save: 'Save',
  portOutOfRange: (min, max) => `The port must be a whole number between ${min} and ${max}.`,
  portSet: (port, name) => `Port set to ${port}. Restart ${name} to use it.`,
  portReset: (defaultPort, name) =>
    `Port reset to the default (${defaultPort}). Restart ${name} to use it.`,
};

const FRENCH: MenuBarTexts = {
  file: 'Fichier',
  fileHint: 'Le programme lui-même',
  quit: (name) => `Quitter ${name}`,
  quitHint: (name) => `Arrêter le serveur de ${name} et fermer cette page`,
  quitConfirm: (name) => `Arrêter le serveur de ${name} et fermer cette page ?`,
  cannotQuit: (reason) => `Impossible d'arrêter le serveur : ${reason}`,

  settings: 'Réglages',
  darkTheme: 'Thème sombre',
  darkThemeHint:
    'Coché : les couleurs sombres ; décoché : les claires. Tant que vous n’avez pas choisi, la page suit la préférence du navigateur ; le choix est gardé dans ce navigateur.',
  autoStop: 'Arrêt automatique',
  autoStopHint: (name) =>
    'Arrête le serveur de lui-même une fois sa dernière page fermée.\n• Coché : il s’arrête 15 secondes après la fermeture de la dernière page qui l’affiche (recharger la page ou relancer le navigateur ne la ferme pas).\n• Décoché : il continue de tourner, comme avec --keep-alive et --no-browser, jusqu’à Fichier ▸ Quitter ' +
    name +
    ' ou Ctrl+C.\nLe choix est gardé pour les prochains lancements.',
  autoStopOn: 'Le serveur s’arrêtera de lui-même une fois la dernière page fermée',
  autoStopOff: (name) =>
    `Le serveur continue de tourner quand la dernière page est fermée : arrêtez-le avec Fichier ▸ Quitter ${name}`,
  serverPort: 'Port du serveur…',
  serverPortHint: 'Choisir le port sur lequel le serveur écoute, gardé pour le prochain lancement',
  language: 'Langue',
  browserLanguage: 'Celle du navigateur',
  browserLanguageHint:
    'La langue que préfère votre navigateur, quand le programme la parle ; le choix est gardé pour les prochains lancements',

  logs: 'Journal',
  openLog: 'Ouvrir le journal',
  openLogHint: (name) =>
    `Ouvre le fichier journal dans l’afficheur de texte de votre ordinateur : ce que ${name} a fait`,
  logFile: (file) => `Fichier : ${file}`,
  noLogFile: 'Ce lancement ne tient pas de fichier journal.',
  logOpened: (file) => `Ouvert dans votre afficheur de texte : ${file}`,

  help: 'Aide',
  runtime: 'Environnement Java embarqué…',
  runtimeTitle: 'Environnement Java embarqué',
  runtimeHint:
    'Ce que les distributions embarquent pour fonctionner sans Java installé : sa licence, ses sources',
  about: (name) => `À propos de ${name}…`,

  clearMessage: 'Effacer ce message',
  unreachable: 'Le serveur est injoignable.',
  close: 'Fermer',
  version: (version) => `Version ${version}`,
  aboutLogFile: (file) => `Fichier journal : ${file}`,

  runtimeBundled: (major) =>
    `Les distributions (les archives pour Linux, macOS et Windows) embarquent un environnement d’exécution OpenJDK, Eclipse Temurin${spaced(major)} : elles n’ont besoin d’aucun Java installé.`,
  runtimeJarAlone: (major) =>
    `Le jar du programme seul n’embarque aucun environnement et demande un Java${spaced(major)} installé.`,
  runtimeLicence: (name) =>
    `Cet environnement est distribué sous la licence publique générale GNU, version 2, avec l’exception Classpath. C’est cette exception qui permet de distribuer ${name} avec l’environnement sans changer les conditions propres à ${name}.`,
  runtimeNotices:
    'La licence et les mentions propres à l’environnement l’accompagnent, dans le dossier jre/legal/ de chaque archive ; sa version exacte est dans jre/release. Son code source est disponible sur :',
  temurinReleases: 'Versions d’Eclipse Temurin',
  openJdkSource: 'Sources d’OpenJDK',
  runsOn: (javaVersion) => `Ce serveur fonctionne sous Java ${javaVersion}.`,

  portTitle: 'Port du serveur',
  portWhat: 'Le port sur lequel le serveur écoute.',
  portNextStart: (name) => `Un changement prend effet au prochain lancement de ${name}.`,
  port: 'Port',
  portDefault: (defaultPort) => `Laissez-le vide pour garder celui par défaut (${defaultPort}).`,
  cancel: 'Annuler',
  save: 'Enregistrer',
  portOutOfRange: (min, max) => `Le port doit être un nombre entier entre ${min} et ${max}.`,
  portSet: (port, name) => `Port réglé sur ${port}. Relancez ${name} pour l’utiliser.`,
  portReset: (defaultPort, name) =>
    `Port remis à celui par défaut (${defaultPort}). Relancez ${name} pour l’utiliser.`,
};

const TEXTS: Record<string, MenuBarTexts> = { en: ENGLISH, fr: FRENCH };

/** The languages MenuBar speaks, as their codes. */
export const MENU_BAR_LANGUAGES = Object.keys(TEXTS);

/** MenuBar's texts in a language — « fr », « fr-FR », « en-GB » —; English for one it does not speak, or none. */
export function menuBarTexts(language?: string | null): MenuBarTexts {
  const code = (language ?? '').toLowerCase().split(/[-_]/)[0];
  return TEXTS[code] ?? ENGLISH;
}
