import { useState, useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Menu, X } from "lucide-react";
import Privacy from "./Privacy.jsx";
import WalnutBlasting from "./WalnutBlasting.jsx";
import { PAGES, pageFromPath } from "./pages.js";

const SLIDES = [
  {
    photo: "achtergrond-1",
    title: { nl: "APK & Onderhoud", en: "APK & Maintenance" },
    text: { nl: "Betrouwbare service voor elke auto", en: "Reliable service for every car" },
  },
  {
    photo: "achtergrond-2",
    title: { nl: "Reparaties & Diagnose", en: "Repairs & Diagnostics" },
    text: { nl: "Snel, eerlijk en vakkundig", en: "Fast, honest and professional" },
  },
  {
    photo: "achtergrond-3",
    title: { nl: "Plan direct een afspraak", en: "Schedule an appointment" },
    text: { nl: "Persoonlijke service zonder gedoe", en: "Personal service without hassle" },
  },
];

const SERVICES = [
  {
    title: { nl: "Reparatie & onderhoud", en: "Repairs & maintenance" },
    onHome: true,
    text: { nl: "Van een kleine beurt tot een grotere reparatie.", en: "From a minor service to a larger repair." },
  },
  {
    title: { nl: "Motor- en transmissiereparaties", en: "Engine & transmission repairs" },
    text: { nl: "Voor problemen met de motor, koppeling of versnellingsbak.", en: "For problems with the engine, clutch or gearbox." },
  },
  {
    title: { nl: "Diagnose & storingen", en: "Diagnostics & faults" },
    text: { nl: "Uitzoeken waarom er een lampje brandt of de auto niet goed loopt.", en: "Finding out why a warning light is on or the car runs poorly." },
  },
  {
    title: { nl: "Velgen & banden", en: "Rims & tires" },
    text: { nl: "Voor nieuwe banden, een bandenwissel of andere velgen.", en: "For new tires, a tire change or different rims." },
  },
  {
    title: { nl: "Airco service", en: "Air conditioning service" },
    text: { nl: "Controleren en bijvullen, zodat de airco weer goed koelt.", en: "Checking and refilling, so the air conditioning cools properly again." },
  },
  {
    title: { nl: "Walnut blasting", en: "Walnut blasting" },
    page: "walnut",
    onHome: true,
    text: { nl: "Koolaanslag in de inlaat verwijderen met fijne walnootschalen.", en: "Removing carbon build-up from the intake with finely ground walnut shells." },
  },
  {
    title: { nl: "APK", en: "APK" },
    onHome: true,
    text: { nl: "De verplichte periodieke keuring van uw auto.", en: "The mandatory periodic inspection of your car." },
  },
];

const photoUrl = (photo, shape) => `/fotos/${photo}-${shape}.webp`;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Haalt de foto alvast op, zodat hij er helemaal is voordat de overgang begint
function loadPhoto({ photo }) {
  const portrait = window.matchMedia("(orientation: portrait)").matches;
  const image = new Image();
  image.src = photoUrl(photo, portrait ? "staand" : "breed");
  return image.decode();
}

// Laat de oude pagina in de nieuwe overvloeien. Oudere browsers wisselen direct.
function changeSmoothly(change) {
  if (!document.startViewTransition) {
    change();
    return;
  }
  const transition = document.startViewTransition(change);
  // Een snelle tweede klik breekt de overgang af; de pagina wisselt dan wel gewoon
  transition.ready.catch(() => {});
}

function ServiceList({ services, lang, linkTo }) {
  return (
    <ul className="service-list">
      {services.map((service) => (
        <li key={service.title.en}>
          <h2>{service.title[lang]}</h2>
          <p>{service.text[lang]}</p>
          {service.page && (
            <a className="text-link" {...linkTo(service.page)}>
              {lang === "nl" ? "Lees hoe het werkt" : "Read how it works"}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

const GOOGLE_PROFILE = "https://www.google.com/maps?cid=2800888615600288265";

function ReviewsLink({ lang }) {
  return (
    <a className="text-link" href={GOOGLE_PROFILE} target="_blank" rel="noopener noreferrer">
      {lang === "nl" ? "Bekijk onze reviews op Google" : "See our reviews on Google"}
    </a>
  );
}

const ADDRESS = "Nieuw%20Amsterdamseweg%2074b%207761%20PC%20Schoonebeek";

// De kaart laadt pas na een klik, zodat Google niet ongevraagd gegevens van bezoekers krijgt
function LocationMap({ lang }) {
  const [visible, setVisible] = useState(false);
  return (
    <>
      {visible ? (
        <iframe
          title="Google Maps"
          src={`https://www.google.com/maps?q=${ADDRESS}&output=embed`}
          className="map"
        />
      ) : (
        <div className="map map-placeholder">
          <button type="button" onClick={() => setVisible(true)}>
            {lang === "nl" ? "Kaart tonen" : "Show map"}
          </button>
          <p>
            {lang === "nl"
              ? "De kaart komt van Google Maps. Google krijgt dan uw IP-adres."
              : "The map comes from Google Maps. Google will then receive your IP address."}
          </p>
        </div>
      )}
      <a
        href={`https://www.google.com/maps/dir/?api=1&destination=${ADDRESS}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-link route-link"
      >
        {lang === "nl" ? "Route plannen" : "Get directions"}
      </a>
    </>
  );
}

function OpeningHours({ lang }) {
  return (
    <>
      <h3 style={{ marginBottom: "10px" }}>
        🕒 {lang === "nl" ? "Openingstijden" : "Opening hours"}
      </h3>
      <p>
        {lang === "nl" ? (
          <>
            Maandag t/m vrijdag: 08:00 – 17:00<br />
            Zaterdag: alleen op afspraak<br />
            Zondag: gesloten
          </>
        ) : (
          <>
            Monday to Friday: 08:00 – 17:00<br />
            Saturday: by appointment only<br />
            Sunday: closed
          </>
        )}
      </p>
    </>
  );
}

export default function App({ initialPage }) {
  const [page, setPage] = useState(initialPage);
  const [{ slide, previousSlide }, setSlides] = useState({ slide: 0, previousSlide: null });
  // "idle" | "sending" | "sent" | "error"
  const [formStatus, setFormStatus] = useState("idle");
  const [lang, setLang] = useState("nl");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);


  // Foto en tekst wisselen alleen op de homepage, zodat lezen op de andere pagina's rustig is
  useEffect(() => {
    if (page !== "home") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stopped = false;
    const showNext = async () => {
      const next = (slide + 1) % SLIDES.length;
      await wait(2500);
      if (stopped) return;
      await loadPhoto(SLIDES[next]);
      await wait(4500);
      if (!stopped) setSlides({ slide: next, previousSlide: slide });
    };
    // Lukt het laden niet, dan blijft de huidige foto gewoon staan
    showNext().catch(() => {});
    return () => {
      stopped = true;
    };
  }, [page, slide]);

  // Zijbalk: focus op de sluitknop bij openen, sluiten met Escape
  useEffect(() => {
    if (!menuOpen) return;
    const menuButton = menuButtonRef.current;
    closeButtonRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      menuButton?.focus();
    };
  }, [menuOpen]);

  useEffect(() => {
    const onPopState = (e) => {
      const showPage = () => {
        flushSync(() => {
          setPage(pageFromPath(window.location.pathname));
          setMenuOpen(false);
        });
        window.scrollTo(0, 0);
      };
      // Bij terugvegen laat de telefoon zelf al een overgang zien
      if (e.hasUAVisualTransition) showPage();
      else changeSmoothly(showPage);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${PAGES[page].title[lang]} | Marcel Boks Autobedrijf`;
  }, [page, lang]);

  const goTo = (nextPage) => {
    if (nextPage === page) {
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.history.pushState(null, "", PAGES[nextPage].path);
    changeSmoothly(() => {
      flushSync(() => {
        setPage(nextPage);
        setMenuOpen(false);
      });
      window.scrollTo(0, 0);
    });
  };

  // Echte links, zodat Google de pagina's vindt en openen in een nieuw tabblad werkt
  const linkTo = (nextPage) => ({
    href: PAGES[nextPage].path,
    onClick: (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      goTo(nextPage);
    },
  });

  const containerStyle = {
    minHeight: "100vh",
    color: "white",
  };

  const overlayStyle = {
    minHeight: "100vh",
    backgroundColor: "rgba(0,0,0,0.7)",
    padding: "20px",
  };

  const cardStyle = {
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: "clamp(18px, 4vw, 30px)",
    borderRadius: "12px",
    maxWidth: "800px",
    margin: "0 auto",
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="page-background" style={containerStyle}>
      {/* De nieuwe foto verschijnt geleidelijk bovenop de vorige */}
      <div className="backdrop" aria-hidden="true">
        {[previousSlide, slide]
          .filter((index) => index !== null)
          .map((index) => (
            <div
              key={index}
              className={
                index === slide && previousSlide !== null
                  ? "backdrop-photo is-appearing"
                  : "backdrop-photo"
              }
              style={{
                "--photo-landscape": `url("${photoUrl(SLIDES[index].photo, "breed")}")`,
                "--photo-portrait": `url("${photoUrl(SLIDES[index].photo, "staand")}")`,
              }}
            />
          ))}
      </div>
      <div className="page-overlay" style={overlayStyle}>
        {/* HEADER */}
        <header className="site-header">
          <h2>
            <a {...linkTo("home")} className="home-link">
              <img src="/logo.svg" alt="" width="76" height="40" className="header-logo" />
              <span>Marcel Boks Autobedrijf</span>
            </a>
          </h2>
<button
  ref={menuButtonRef}
  type="button"
  className="menu-button"
  aria-label={lang === "nl" ? "Menu openen" : "Open menu"}
  aria-expanded={menuOpen}
  aria-controls="site-nav"
  onClick={() => setMenuOpen(true)}
>
  <Menu size={26} aria-hidden="true" />
</button>
{menuOpen && (
  <div className="menu-backdrop" onClick={() => setMenuOpen(false)} />
)}
<nav id="site-nav" className={menuOpen ? "site-nav is-open" : "site-nav"}>
<button
  ref={closeButtonRef}
  type="button"
  className="menu-close"
  aria-label={lang === "nl" ? "Menu sluiten" : "Close menu"}
  onClick={() => setMenuOpen(false)}
>
  <X size={26} aria-hidden="true" />
</button>
<a {...linkTo("home")} className="nav-link">
  {lang === "nl" ? "Home" : "Home"}
</a>
<a {...linkTo("services")} className="nav-link">
  {lang === "nl" ? "Werkzaamheden" : "Services"}
</a>
<a {...linkTo("about")} className="nav-link">
  {lang === "nl" ? "Over ons" : "About us"}
</a>
<a {...linkTo("contact")} className="nav-link">
  {lang === "nl" ? "Contact" : "Contact"}
</a>
<a {...linkTo("appointment")} className="nav-link">
  {lang === "nl" ? "Afspraak plannen" : "Schedule appointment"}
</a>
          </nav>
        </header>
<button
  className="lang-button"
  onClick={() => setLang(lang === "nl" ? "en" : "nl")}
  style={{
    background: "none",
    border: "1px solid white",
    color: "white",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  }}
>
  {lang === "nl" ? "EN" : "NL"}
</button>
        {/* HOME SLIDE */}
        {page === "home" && (
          <div style={{ textAlign: "center", marginTop: "clamp(32px, 12vh, 120px)" }}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              >
<h1 style={{ fontSize: "clamp(28px, 6vw, 48px)" }}>
  {SLIDES[slide].title[lang]}
</h1>
<p style={{ fontSize: "clamp(16px, 3.5vw, 20px)" }}>
  {SLIDES[slide].text[lang]}
</p>
              </motion.div>
            </AnimatePresence>
                <button
                  onClick={() => goTo("appointment")}
                  style={{
                    marginTop: "20px",
                    padding: "12px 30px",
                    fontSize: "16px",
                    borderRadius: "8px",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
  {lang === "nl" ? "Afspraak plannen" : "Schedule appointment"}                </button>
          </div>
        )}

        {/* CONTENT */}
<main className="site-main">
              {page === "home" && (
                <div className="services">
                  <ServiceList
                    services={SERVICES.filter((service) => service.onHome)}
                    lang={lang}
                    linkTo={linkTo}
                  />
                  <a className="wide-box" {...linkTo("services")}>
                    {lang === "nl" ? "Bekijk alle werkzaamheden" : "View all services"}
                  </a>
                  <p style={{ textAlign: "center" }}>
                    <ReviewsLink lang={lang} />
                  </p>
                </div>
              )}

              {page === "services" && (
                <div className="services">
<h1 className="page-title">{lang === "nl" ? "Onze werkzaamheden" : "Our services"}</h1>
<p>{lang === "nl" ? "Voor auto's van alle merken." : "For cars of all makes."}</p>
<ServiceList services={SERVICES} lang={lang} linkTo={linkTo} />
<a className="button-link" {...linkTo("appointment")}>
  {lang === "nl" ? "Afspraak plannen" : "Schedule appointment"}
</a>
                </div>
              )}

              {page === "walnut" && (
                <div style={cardStyle}>
                  <WalnutBlasting lang={lang} linkTo={linkTo} />
                </div>
              )}

              {page === "about" && (
  <div style={cardStyle}>
    <h1 className="page-title">{lang === "nl" ? "Over ons" : "About us"}</h1>

    <p style={{ marginBottom: "20px" }}>
      {lang === "nl"
        ? "Marcel Boks Autobedrijf is een modern autobedrijf waar kwaliteit, vertrouwen en persoonlijke service centraal staan. Wij helpen u graag met onderhoud, reparaties en diagnose van uw auto. Dat doen wij sinds 2009, voor alle merken. U kunt bij ons pinnen."
        : "Marcel Boks Car Service is a modern garage where quality, trust and personal service come first. We are happy to help you with maintenance, repairs and diagnostics. We have been doing this since 2009, for all makes. You can pay by card."}
    </p>
    <p><ReviewsLink lang={lang} /></p>

    <hr style={{ borderColor: "rgba(255,255,255,0.2)", margin: "20px 0" }} />

    <h3 style={{ marginBottom: "10px" }}>
      📍 {lang === "nl" ? "Locatie" : "Location"}
    </h3>
    <p>
      Nieuw Amsterdamseweg 74b<br />
      7761 PC Schoonebeek
    </p>
    <LocationMap lang={lang} />

    <hr style={{ borderColor: "rgba(255,255,255,0.2)", margin: "20px 0" }} />

    <OpeningHours lang={lang} />
  </div>
)}
              {page === "contact" && (
                <div style={cardStyle}>
<h1 className="page-title">{lang === "nl" ? "Contact" : "Contact"}</h1>
<p>
  {lang === "nl" ? "Telefoon" : "Phone"}:{" "}
  <a className="text-link" href="tel:+31625472971">06-25472971</a>
</p>
<p>
  {lang === "nl" ? "E-mail" : "Email"}:{" "}
  <a className="text-link" href="mailto:marcelboksautobedrijf@gmail.com">
    marcelboksautobedrijf@gmail.com
  </a>
</p>
<OpeningHours lang={lang} />
<h3 style={{ marginBottom: "10px" }}>📍 {lang === "nl" ? "Locatie" : "Location"}</h3>
<p>
  Nieuw Amsterdamseweg 74b<br />
  7761 PC Schoonebeek
</p>
<LocationMap lang={lang} />
                </div>
              )}
              {page === "notFound" && (
                <div style={cardStyle}>
                  <h1 className="page-title">
                    {lang === "nl" ? "Pagina niet gevonden" : "Page not found"}
                  </h1>
                  <p>
                    <a className="text-link" {...linkTo("home")}>
                      {lang === "nl" ? "Naar de homepage" : "Go to the homepage"}
                    </a>
                  </p>
                </div>
              )}
              {page === "privacy" && (
                <div style={cardStyle}>
                  <Privacy lang={lang} />
                </div>
              )}
              {page === "appointment" && (
                <div style={cardStyle}>
<h1 className="page-title">{lang === "nl" ? "Afspraak plannen" : "Schedule an appointment"}</h1>
<form
  onSubmit={async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setFormStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/mdakjagz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          naam: form.naam.value,
          telefoon: form.telefoon.value,
          email: form.email.value,
          kenteken: form.kenteken.value,
          bericht: form.bericht.value,
          _gotcha: form._gotcha.value,
        }),
      });
      setFormStatus(response.ok ? "sent" : "error");
      if (response.ok) form.reset();
    } catch {
      setFormStatus("error");
    }
  }}
  className="appointment-form"
>
  {formStatus === "sent" && (
  <p role="status" style={{ marginTop: "15px", fontSize: "14px", opacity: 0.9 }}>
    {lang === "nl" ? (
      <>
        ✅ Bedankt voor uw aanvraag.<br />
        Wij nemen zo snel mogelijk contact met u op.
      </>
    ) : (
      <>
        ✅ Thank you for your request.<br />
        We will contact you as soon as possible.
      </>
    )}
  </p>
)}
{formStatus === "error" && (
  <p role="alert" style={{ marginTop: "15px", fontSize: "14px" }}>
    {lang === "nl" ? (
      <>
        ❌ Het versturen is niet gelukt.<br />
        Probeer het opnieuw of bel ons op 06-25472971.
      </>
    ) : (
      <>
        ❌ Your request could not be sent.<br />
        Please try again or call us on 06-25472971.
      </>
    )}
  </p>
)}
<label>
  {lang === "nl" ? "Naam" : "Name"}
  <input name="naam" autoComplete="name" required />
</label>
<label>
  {lang === "nl" ? "Telefoon" : "Phone"}
  <input name="telefoon" type="tel" autoComplete="tel" required />
</label>
<label>
  {lang === "nl" ? "E-mail" : "Email"}
  <input name="email" type="email" autoComplete="email" required />
</label>
<label>
  {lang === "nl" ? "Kenteken (niet verplicht)" : "License plate (optional)"}
  <input name="kenteken" autoComplete="off" />
</label>
<label>
  {lang === "nl"
    ? "Omschrijving werkzaamheden (niet verplicht)"
    : "Description of the requested work (optional)"}
  <textarea name="bericht" rows={4} />
</label>
{/* Onzichtbaar voor bezoekers. Vult een spamrobot dit in, dan negeert Formspree de aanvraag. */}
<div hidden>
  <input name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
</div>
<button type="submit" disabled={formStatus === "sending"}>
  {lang === "nl" ? "Versturen" : "Send"}
</button>
<p style={{ margin: 0, fontSize: "14px" }}>
  {lang === "nl" ? "Hoe wij met uw gegevens omgaan, leest u in onze " : "Read how we handle your data in our "}
  <a className="text-link" {...linkTo("privacy")}>
    {lang === "nl" ? "privacyverklaring" : "privacy statement"}
  </a>.
</p>
</form>                
</div>
              )}
        </main>

        <footer style={{ textAlign: "center", marginTop: "40px", fontSize: "14px", opacity: 0.7 }}>
          © {new Date().getFullYear()} Marcel Boks Autobedrijf
        </footer>
      </div>
      <footer className="site-footer">
  {/* LINKS – LOGO / NAAM */}
  <div className="footer-about">
    <h3 style={{ marginBottom: "10px" }}>Marcel Boks Autobedrijf</h3>
    <p style={{ fontSize: "14px", lineHeight: "1.6", opacity: 0.8 }}>
      {lang === "nl"
        ? "Marcel Boks Autobedrijf in Schoonebeek helpt u met onderhoud, reparaties, diagnose van storingen en APK. Ook kunt u bij ons terecht voor velgen en banden, airco service en walnut blasting. Persoonlijke service, van maandag t/m vrijdag geopend en op zaterdag alleen op afspraak."
        : "Marcel Boks Autobedrijf in Schoonebeek helps you with maintenance, repairs, fault diagnosis and APK inspections. You can also come to us for rims and tires, air conditioning service and walnut blasting. Personal service, open Monday to Friday and on Saturday by appointment only."}
    </p>
  </div>

  {/* MIDDEN – NAVIGATIE */}
  <div style={{ minWidth: "200px" }}>
    <h4 style={{ marginBottom: "10px" }}>
      {lang === "nl" ? "Pagina’s" : "Pages"}
    </h4>
    <ul style={{ listStyle: "none", padding: 0, lineHeight: "1.8" }}>
      <li>
        <a {...linkTo("home")} className="nav-link">
          Home
        </a>
      </li>
      <li>
        <a {...linkTo("services")} className="nav-link">
          {lang === "nl" ? "Werkzaamheden" : "Services"}
        </a>
      </li>
      <li>
        <a {...linkTo("about")} className="nav-link">
          {lang === "nl" ? "Over ons" : "About us"}
        </a>
      </li>
      <li>
        <a {...linkTo("contact")} className="nav-link">
          Contact
        </a>
      </li>
      <li>
        <a {...linkTo("appointment")} className="nav-link">
          {lang === "nl" ? "Afspraak plannen" : "Schedule appointment"}
        </a>
      </li>
      <li>
        <a {...linkTo("privacy")} className="nav-link">
          {lang === "nl" ? "Privacyverklaring" : "Privacy statement"}
        </a>
      </li>
    </ul>
  </div>

  {/* RECHTS – OPENINGSTIJDEN & CONTACT */}
  <div style={{ minWidth: "220px" }}>
    <h4 style={{ marginBottom: "10px" }}>
      {lang === "nl" ? "Contact & tijden" : "Contact & hours"}
    </h4>

    <p style={{ fontSize: "14px", lineHeight: "1.6" }}>
      {lang === "nl" ? (
        <>
          Ma–Vr: 08:00 – 17:00<br />
          Za: op afspraak<br />
          Zo: gesloten
        </>
      ) : (
        <>
          Mon–Fri: 08:00 – 17:00<br />
          Sat: by appointment<br />
          Sun: closed
        </>
      )}
    </p>

    <p style={{ fontSize: "14px", marginTop: "10px" }}>
      📞 <a className="text-link" href="tel:+31625472971">06-25472971</a><br />
      ✉️{" "}
      <a className="text-link" href="mailto:marcelboksautobedrijf@gmail.com">
        marcelboksautobedrijf@gmail.com
      </a>
    </p>

    <p style={{ fontSize: "14px", marginTop: "10px" }}>
      {lang === "nl" ? "Pinnen mogelijk" : "Card payment accepted"}<br />
      {lang === "nl" ? "KvK" : "Chamber of Commerce (KvK)"}: 01144612
    </p>
  </div>
  <div className="contact-buttons">
  {/* BEL KNOP */}
  <a
    href="tel:06-25472971"
    style={{
      backgroundColor: "#ffffff",
      color: "#000000",
      padding: "12px 16px",
      borderRadius: "30px",
      textDecoration: "none",
      fontWeight: "bold",
      textAlign: "center",
      boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
    }}
  >
    📞 {lang === "nl" ? "Bel ons" : "Call us"}
  </a>

  {/* WHATSAPP KNOP */}
  <a
    href="https://wa.me/31625472971"
    target="_blank"
    rel="noopener noreferrer"
    style={{
      backgroundColor: "#25D366",
      color: "#ffffff",
      padding: "12px 16px",
      borderRadius: "30px",
      textDecoration: "none",
      fontWeight: "bold",
      textAlign: "center",
      boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
    }}
  >
    💬 WhatsApp
  </a>
</div>

</footer>
    </div>
    </MotionConfig>
  );
}
