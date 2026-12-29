export const SITE_URL = "https://www.marcelboksautobedrijf.nl";

// Webadres, titel en omschrijving per pagina. De omschrijving is voor Google.
export const PAGES = {
  home: {
    path: "/",
    title: { nl: "APK en onderhoud in Schoonebeek", en: "Car service in Schoonebeek" },
    description:
      "Autobedrijf in Schoonebeek voor APK, onderhoud, reparaties, diagnose, velgen, banden, airco service en walnut blasting. Plan een afspraak of bel 06-25472971.",
  },
  services: {
    path: "/werkzaamheden",
    title: { nl: "Werkzaamheden", en: "Services" },
    description:
      "APK, onderhoud, motor- en transmissiereparaties, diagnose, velgen, banden, airco service en walnut blasting bij Marcel Boks Autobedrijf in Schoonebeek.",
  },
  walnut: {
    path: "/walnut-blasting",
    title: { nl: "Walnut blasting in Schoonebeek", en: "Walnut blasting in Schoonebeek" },
    description:
      "Walnut blasting bij Marcel Boks Autobedrijf in Schoonebeek: koolaanslag uit de inlaat van uw motor verwijderen. Lees hoe het werkt en vraag een afspraak aan.",
  },
  about: {
    path: "/over-ons",
    title: { nl: "Over ons", en: "About us" },
    description:
      "Lees meer over Marcel Boks Autobedrijf in Schoonebeek, met adres, route en openingstijden.",
  },
  contact: {
    path: "/contact",
    title: { nl: "Contact", en: "Contact" },
    description:
      "Neem contact op met Marcel Boks Autobedrijf, Nieuw Amsterdamseweg 74b in Schoonebeek. Bel 06-25472971 of stuur een e-mail.",
  },
  appointment: {
    path: "/afspraak",
    title: { nl: "Afspraak plannen", en: "Schedule an appointment" },
    description:
      "Vraag online een afspraak aan voor APK, onderhoud of reparatie bij Marcel Boks Autobedrijf in Schoonebeek.",
  },
  privacy: {
    path: "/privacy",
    title: { nl: "Privacyverklaring", en: "Privacy statement" },
    description: "Lees hoe Marcel Boks Autobedrijf met uw persoonsgegevens omgaat.",
  },
  notFound: {
    path: "/404",
    title: { nl: "Pagina niet gevonden", en: "Page not found" },
    description: "Deze pagina bestaat niet.",
  },
};

export function pageFromPath(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return Object.keys(PAGES).find((key) => PAGES[key].path === path) ?? "notFound";
}
