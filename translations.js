const BASE_TRANSLATION = {
  pageTitle: "Portland Public Schools — Resources",
  headerTitle: "Portland Public Schools — Resources",
  headerSubtitle: "Guardian resources with language-aware document links",
  searchPlaceholder: "Search resource titles",
  searchBtn: "Search",
  searchingBtn: "Searching…",
  stageEyebrow: "PPS Resource Library",
  stageTitle: "Guardian Resources",
  stageCopy: "Browse district resources in one place. Use the language buttons at the top to open the matching document when available, with automatic English fallback.",
  loadingText: "Loading resources…",
  loadError: "Could not load guardian_documents_wide.csv.",
  searchEmpty: "No resources match this search in the current view.",
  sectionAnnual: "Calendar and Annual Resources",
  sectionPortal: "Portal and Access Resources",
  sectionGeneral: "General Resources",
  sectionOther: "Other Resources",
  tableCode: "Code",
  tableResource: "Resource",
  tableLink: "Document",
  openForm: "Open Resource",
  openEnglishFallback: "Open English Resource",
  missingLink: "Link Coming Soon",
  noLinkNote: "No document link is listed for this resource yet.",
  fallbackNote: "This language is not available for this resource yet. Opening English instead.",
  availableLanguagesLabel: "Available languages",
  unavailableLanguageList: "None listed yet",
  needsLinkStatus: "Needs link",
};

const TRANSLATIONS = {
  en: { lang: "English", dir: "ltr", ...BASE_TRANSLATION },
  es: { lang: "Español", dir: "ltr", ...BASE_TRANSLATION },
  pt: { lang: "Português", dir: "ltr", ...BASE_TRANSLATION },
  fr: {
    lang: "Français",
    dir: "ltr",
    ...BASE_TRANSLATION,
    pageTitle: "Écoles Publiques de Portland — Ressources",
    headerTitle: "Écoles Publiques de Portland — Ressources",
    headerSubtitle: "Ressources pour les tuteurs avec liens de documents par langue",
    searchPlaceholder: "Rechercher un titre de ressource",
    searchBtn: "Rechercher",
    searchingBtn: "Recherche…",
    stageEyebrow: "Bibliothèque de Ressources PPS",
    stageTitle: "Ressources pour les Tuteurs",
    stageCopy: "Parcourez les ressources du district en un seul endroit. Utilisez les boutons de langue en haut pour ouvrir le document correspondant lorsqu'il est disponible, avec retour automatique vers l'anglais.",
    loadingText: "Chargement des ressources…",
    loadError: "Impossible de charger guardian_documents_wide.csv.",
    searchEmpty: "Aucune ressource ne correspond a cette recherche.",
    sectionAnnual: "Ressources Calendrier et Annuelles",
    sectionPortal: "Ressources Portail et Acces",
    sectionGeneral: "Ressources Generales",
    sectionOther: "Autres Ressources",
    tableCode: "Code",
    tableResource: "Ressource",
    tableLink: "Document",
    openForm: "Ouvrir la Ressource",
    openEnglishFallback: "Ouvrir la Version Anglaise",
    missingLink: "Lien Bientot Disponible",
    noLinkNote: "Aucun lien de document n'est encore indique pour cette ressource.",
    fallbackNote: "Cette langue n'est pas encore disponible pour cette ressource. Ouverture de la version anglaise.",
    availableLanguagesLabel: "Langues disponibles",
    unavailableLanguageList: "Aucune pour le moment",
    needsLinkStatus: "Lien requis",
  },
  ar: { lang: "العربية", dir: "rtl", ...BASE_TRANSLATION },
  km: { lang: "ខ្មែរ", dir: "ltr", ...BASE_TRANSLATION },
  so: { lang: "Soomaali", dir: "ltr", ...BASE_TRANSLATION },
  vi: { lang: "Tiếng Việt", dir: "ltr", ...BASE_TRANSLATION },
};

let currentLang = "en";

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function applyTranslation(lang) {
  const t = TRANSLATIONS[lang];
  if (!t) return;
  currentLang = lang;

  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;
  document.title = t.pageTitle;

  setText("header-title", t.headerTitle);
  setText("header-subtitle", t.headerSubtitle);

  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.placeholder = t.searchPlaceholder;

  const searchButton = document.getElementById("search-btn");
  if (searchButton) {
    searchButton.textContent = searchButton.disabled ? t.searchingBtn : t.searchBtn;
  }

  setText("stage-eyebrow", t.stageEyebrow);
  setText("stage-title", t.stageTitle);
  setText("stage-copy", t.stageCopy);
  setText("search-empty", t.searchEmpty);
  setText("col-code", t.tableCode);
  setText("col-resource", t.tableResource);
  setText("col-link", t.tableLink);

  document.querySelectorAll(".lang-btn").forEach((element) => {
    element.classList.toggle("active", element.dataset.lang === lang);
  });

  if (typeof window.onAppLanguageChanged === "function") {
    window.onAppLanguageChanged(lang, t);
  }
}

window.TRANSLATIONS = TRANSLATIONS;
window.applyTranslation = applyTranslation;
window.getCurrentLang = () => currentLang;