import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Privacy from "./Privacy.jsx";

// Webadres per pagina, bijvoorbeeld #/contact. Zo werken de terugknop en directe links.
const PAGES = {
  home: { slug: "", title: { nl: "APK en onderhoud in Schoonebeek", en: "Car service in Schoonebeek" } },
  services: { slug: "werkzaamheden", title: { nl: "Werkzaamheden", en: "Services" } },
  about: { slug: "over-ons", title: { nl: "Over ons", en: "About us" } },
  contact: { slug: "contact", title: { nl: "Contact", en: "Contact" } },
  appointment: { slug: "afspraak", title: { nl: "Afspraak plannen", en: "Schedule an appointment" } },
  privacy: { slug: "privacy", title: { nl: "Privacyverklaring", en: "Privacy statement" } },
};

function pageFromHash() {
  const slug = window.location.hash.replace(/^#\/?/, "");
  return Object.keys(PAGES).find((key) => PAGES[key].slug === slug) ?? "home";
}

// Unsplash levert de foto op maat, in plaats van het zware origineel
const photoUrl = (url, size) => `url("${url}?auto=format&fit=crop&q=70&${size}")`;

export default function App() {
  const [page, setPage] = useState(pageFromHash);
  const [slide, setSlide] = useState(0);
  // "idle" | "sending" | "sent" | "error"
  const [formStatus, setFormStatus] = useState("idle");
  const [lang, setLang] = useState("nl");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);


  const slides = [
  {
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    title: {
      nl: "APK & Onderhoud",
      en: "APK & Maintenance",
    },
    text: {
      nl: "Betrouwbare service voor elke auto",
      en: "Reliable service for every car",
    },
  },
  {
    image: "https://images.unsplash.com/photo-1606577924006-27d39b132ae2",
    title: {
      nl: "Reparaties & Diagnose",
      en: "Repairs & Diagnostics",
    },
    text: {
      nl: "Snel, eerlijk en vakkundig",
      en: "Fast, honest and professional",
    },
  },
  {
    image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc",
    title: {
      nl: "Plan direct een afspraak",
      en: "Schedule an appointment",
    },
    text: {
      nl: "Persoonlijke service zonder gedoe",
      en: "Personal service without hassle",
    },
  },
];


  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((s) => (s + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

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
    const onHashChange = () => {
      setPage(pageFromHash());
      setMenuOpen(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${PAGES[page].title[lang]} | Marcel Boks Autobedrijf`;
  }, [page, lang]);

  const goTo = (nextPage) => {
    window.location.hash = `/${PAGES[nextPage].slug}`;
    setMenuOpen(false);
  };

  const containerStyle = {
    minHeight: "100vh",
    color: "white",
    "--photo-landscape": photoUrl(slides[slide].image, "w=1920"),
    "--photo-portrait": photoUrl(slides[slide].image, "w=1000&h=1600"),
  };

  const overlayStyle = {
    minHeight: "100vh",
    backgroundColor: "rgba(0,0,0,0.7)",
    padding: "20px",
  };

  const navButton = {
    background: "none",
    border: "none",
    color: "white",
    cursor: "pointer",
    fontSize: "16px",
  };

  const cardStyle = {
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: "clamp(18px, 4vw, 30px)",
    borderRadius: "12px",
    maxWidth: "800px",
    margin: "0 auto",
  };

  return (
    <div className="page-background" style={containerStyle}>
      <div className="page-overlay" style={overlayStyle}>
        {/* HEADER */}
        <header className="site-header">
          <h2><a href="#/" className="home-link">Marcel Boks Autobedrijf</a></h2>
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
<button style={navButton} onClick={() => goTo("home")}>
  {lang === "nl" ? "Home" : "Home"}
</button>
<button style={navButton} onClick={() => goTo("services")}>
  {lang === "nl" ? "Werkzaamheden" : "Services"}
</button>
<button style={navButton} onClick={() => goTo("about")}>
  {lang === "nl" ? "Over ons" : "About us"}
</button>
<button style={navButton} onClick={() => goTo("contact")}>
  {lang === "nl" ? "Contact" : "Contact"}
</button>
<button style={navButton} onClick={() => goTo("appointment")}>
  {lang === "nl" ? "Afspraak plannen" : "Schedule appointment"}
</button>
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
            <AnimatePresence mode="wait">
              <motion.div
                key={slide}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6 }}
              >
<h1 style={{ fontSize: "clamp(28px, 6vw, 48px)" }}>
  {slides[slide].title[lang]}
</h1>
<p style={{ fontSize: "clamp(16px, 3.5vw, 20px)" }}>
  {slides[slide].text[lang]}
</p>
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
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* CONTENT */}
<main className="site-main">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {page === "services" && (
                <div style={cardStyle}>
<h2>{lang === "nl" ? "Onze werkzaamheden" : "Our services"}</h2>
<ul>
  <li>{lang === "nl" ? "Reparatie & onderhoud" : "Repairs & maintenance"}</li>
  <li>{lang === "nl" ? "Motor- en transmissiereparaties" : "Engine & transmission repairs"}</li>
  <li>{lang === "nl" ? "Diagnose & storingen" : "Diagnostics & faults"}</li>
  <li>{lang === "nl" ? "Remmen & banden" : "Brakes & tires"}</li>
  <li>{lang === "nl" ? "Airco service" : "Air conditioning service"}</li>
    <li>{lang === "nl" ? "APK" : "APK"}</li>

</ul>
                </div>
              )}

              {page === "about" && (
  <div style={cardStyle}>
    <h2>{lang === "nl" ? "Over ons" : "About us"}</h2>

    <p style={{ marginBottom: "20px" }}>
      {lang === "nl"
        ? "Marcel Boks Autobedrijf is een modern autobedrijf waar kwaliteit, vertrouwen en persoonlijke service centraal staan. Wij helpen u graag met onderhoud, reparaties en diagnose van uw auto."
        : "Marcel Boks Car Service is a modern garage where quality, trust and personal service come first. We are happy to help you with maintenance, repairs and diagnostics."}
    </p>

    <hr style={{ borderColor: "rgba(255,255,255,0.2)", margin: "20px 0" }} />

    <h3 style={{ marginBottom: "10px" }}>
      📍 {lang === "nl" ? "Locatie" : "Location"}
    </h3>
    <p>
      Nieuw Amsterdamseweg 74b<br />
      7761 PC Schoonebeek
    </p>
<iframe
  title="Google Maps"
  src="https://www.google.com/maps?q=Nieuw%20Amsterdamseweg%2074b%207761%20PC%20Schoonebeek&output=embed"
  width="100%"
  height="250"
  style={{ border: 0, borderRadius: "10px", marginTop: "15px" }}
  loading="lazy"
/>
<a
  href="https://www.google.com/maps/dir/?api=1&destination=Nieuw%20Amsterdamseweg%2074b%207761%20PC%20Schoonebeek"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    display: "inline-block",
    marginTop: "10px",
    color: "white",
    textDecoration: "underline",
  }}
>
  {lang === "nl" ? "Route plannen" : "Get directions"}
</a>

    <hr style={{ borderColor: "rgba(255,255,255,0.2)", margin: "20px 0" }} />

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
  </div>
)}
              {page === "contact" && (
                <div style={cardStyle}>
<h2>{lang === "nl" ? "Contact" : "Contact"}</h2>
<p>{lang === "nl" ? "Telefoon" : "Phone"}: 06-25472971</p>
<p>Email: marcelboksautobedrijf@gmail.com</p>
<iframe
  title="Google Maps"
  src="https://www.google.com/maps?q=Nieuw%20Amsterdamseweg%2074b%207761%20PC%20Schoonebeek&output=embed"
  width="100%"
  height="250"
  style={{ border: 0, borderRadius: "10px", marginTop: "15px" }}
  loading="lazy"
/>

<a
  href="https://www.google.com/maps/dir/?api=1&destination=Nieuw%20Amsterdamseweg%2074b%207761%20PC%20Schoonebeek"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    display: "inline-block",
    marginTop: "10px",
    color: "white",
    textDecoration: "underline",
  }}
>
  {lang === "nl" ? "Route plannen" : "Get directions"}
</a>

                </div>
              )}
              {page === "privacy" && (
                <div style={cardStyle}>
                  <Privacy lang={lang} />
                </div>
              )}
              {page === "appointment" && (
                <div style={cardStyle}>
<h2>{lang === "nl" ? "Afspraak plannen" : "Schedule an appointment"}</h2>
<form
  onSubmit={async (e) => {
    e.preventDefault();
    setFormStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/mdakjagz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          naam: e.target.naam.value,
          telefoon: e.target.telefoon.value,
          email: e.target.email.value,
          kenteken: e.target.kenteken.value,
          bericht: e.target.bericht.value,
        }),
      });
      setFormStatus(response.ok ? "sent" : "error");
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
<input name="naam" placeholder={lang === "nl" ? "Naam" : "Name"} required />
<input name="telefoon" placeholder={lang === "nl" ? "Telefoon" : "Phone"} required />
<input name="email" type="email" placeholder="Email" required />
<input name="kenteken" placeholder={lang === "nl" ? "Kenteken" : "License plate"} />
<textarea
  name="bericht"
  placeholder={
    lang === "nl"
      ? "Omschrijving werkzaamheden"
      : "Description of the requested work"
  }
/>
<button type="submit" disabled={formStatus === "sending"}>
  {lang === "nl" ? "Versturen" : "Send"}
</button>
<p style={{ margin: 0, fontSize: "14px" }}>
  {lang === "nl" ? "Hoe wij met uw gegevens omgaan, leest u in onze " : "Read how we handle your data in our "}
  <a className="text-link" href="#/privacy">
    {lang === "nl" ? "privacyverklaring" : "privacy statement"}
  </a>.
</p>
</form>                
</div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer style={{ textAlign: "center", marginTop: "40px", fontSize: "14px", opacity: 0.7 }}>
          © {new Date().getFullYear()} Marcel Boks Autobedrijf
        </footer>
      </div>
      <footer className="site-footer">
  {/* LINKS – LOGO / NAAM */}
  <div style={{ minWidth: "200px" }}>
    <h3 style={{ marginBottom: "10px" }}>Marcel Boks Autobedrijf</h3>
    <p style={{ fontSize: "14px", opacity: 0.8 }}>
      {lang === "nl"
        ? "Betrouwbaar, persoonlijk en vakkundig."
        : "Reliable, personal and professional."}
    </p>
  </div>

  {/* MIDDEN – NAVIGATIE */}
  <div style={{ minWidth: "200px" }}>
    <h4 style={{ marginBottom: "10px" }}>
      {lang === "nl" ? "Pagina’s" : "Pages"}
    </h4>
    <ul style={{ listStyle: "none", padding: 0, lineHeight: "1.8" }}>
      <li>
        <button style={navButton} onClick={() => goTo("home")}>
          Home
        </button>
      </li>
      <li>
        <button style={navButton} onClick={() => goTo("services")}>
          {lang === "nl" ? "Werkzaamheden" : "Services"}
        </button>
      </li>
      <li>
        <button style={navButton} onClick={() => goTo("about")}>
          {lang === "nl" ? "Over ons" : "About us"}
        </button>
      </li>
      <li>
        <button style={navButton} onClick={() => goTo("contact")}>
          Contact
        </button>
      </li>
      <li>
        <button style={navButton} onClick={() => goTo("appointment")}>
          {lang === "nl" ? "Afspraak plannen" : "Schedule appointment"}
        </button>
      </li>
      <li>
        <button style={navButton} onClick={() => goTo("privacy")}>
          {lang === "nl" ? "Privacyverklaring" : "Privacy statement"}
        </button>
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
      📞 06-25472971<br />
      ✉️ marcelboksautobedrijf@gmail.com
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
  );
}
