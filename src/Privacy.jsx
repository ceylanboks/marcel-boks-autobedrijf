const EMAIL = "marcelboksautobedrijf@gmail.com";

function CompanyDetails({ phoneLabel, emailLabel, kvkLabel }) {
  return (
    <p>
      Marcel Boks Autobedrijf<br />
      Nieuw Amsterdamseweg 74b<br />
      7761 PC Schoonebeek<br />
      {phoneLabel}: 06-25472971<br />
      {emailLabel}: {EMAIL}<br />
      {kvkLabel}: 01144612
    </p>
  );
}

function PrivacyNl() {
  return (
    <>
      <h2>Privacyverklaring</h2>
      <p>Laatst bijgewerkt: 29 december 2026</p>
      <p>
        Marcel Boks Autobedrijf gaat zorgvuldig met uw persoonsgegevens om. Hieronder leest u
        welke gegevens wij via deze website krijgen, waarvoor wij die gebruiken en wat uw rechten
        zijn.
      </p>

      <h3>Wie zijn wij?</h3>
      <CompanyDetails phoneLabel="Telefoon" emailLabel="E-mail" kvkLabel="KvK-nummer" />

      <h3>Welke gegevens gebruiken wij?</h3>
      <p>Als u via het formulier een afspraak aanvraagt, ontvangen wij:</p>
      <ul>
        <li>uw naam</li>
        <li>uw telefoonnummer</li>
        <li>uw e-mailadres</li>
        <li>uw kenteken, als u dat invult</li>
        <li>uw omschrijving van de werkzaamheden</li>
      </ul>
      <p>
        Als u ons belt, mailt of een WhatsApp-bericht stuurt, gebruiken wij de gegevens die u ons
        daarbij geeft.
      </p>

      <h3>Waarvoor gebruiken wij uw gegevens?</h3>
      <p>
        Wij gebruiken uw gegevens om contact met u op te nemen, uw afspraak te plannen en de
        werkzaamheden voor te bereiden. Dit is nodig om op uw verzoek een afspraak of overeenkomst
        met u voor te bereiden en uit te voeren.
      </p>
      <p>Wij verkopen uw gegevens niet en gebruiken ze niet voor reclame.</p>

      <h3>Welke diensten gebruiken wij?</h3>
      <ul>
        <li>Formspree verwerkt het afspraakformulier en stuurt uw aanvraag naar ons door.</li>
        <li>In Google Gmail ontvangen wij uw aanvraag en e-mails.</li>
        <li>
          Bij Netlify staat onze website. Netlify verwerkt technische gegevens, zoals uw IP-adres.
        </li>
        <li>
          Google Maps toont de kaart op de pagina’s Over ons en Contact. Als u die pagina’s opent,
          krijgt Google uw IP-adres en kan Google cookies plaatsen.
        </li>
        <li>Unsplash levert de achtergrondfoto’s en krijgt daarbij uw IP-adres.</li>
        <li>WhatsApp gebruiken wij alleen als u zelf op de WhatsApp-knop drukt.</li>
      </ul>
      <p>
        Deze bedrijven kunnen gegevens buiten de Europese Unie verwerken, onder andere in de
        Verenigde Staten.
      </p>

      <h3>Hoe lang bewaren wij uw gegevens?</h3>
      <p>
        Aanvragen die niet tot een afspraak leiden, verwijderen wij binnen 30 dagen. Wordt u klant,
        dan bewaren wij gegevens die bij onze administratie horen zo lang als de wet dat
        voorschrijft. Voor de belastingadministratie is dat meestal zeven jaar.
      </p>

      <h3>Uw rechten</h3>
      <p>
        U mag ons vragen om uw gegevens in te zien, te verbeteren, te verwijderen of over te
        dragen. Ook kunt u bezwaar maken tegen het gebruik ervan of vragen dit te beperken. Stuur
        daarvoor een e-mail naar {EMAIL}. Wij reageren binnen een maand.
      </p>
      <p>
        Bent u niet tevreden over hoe wij met uw gegevens omgaan? Laat het ons weten. U kunt ook
        een klacht indienen bij de{" "}
        <a
          className="text-link"
          href="https://www.autoriteitpersoonsgegevens.nl"
          target="_blank"
          rel="noopener noreferrer"
        >
          Autoriteit Persoonsgegevens
        </a>
        .
      </p>

      <h3>Wijzigingen</h3>
      <p>
        Wij kunnen deze verklaring aanpassen. Op deze pagina staat altijd de nieuwste versie.
      </p>
    </>
  );
}

function PrivacyEn() {
  return (
    <>
      <h2>Privacy statement</h2>
      <p>Last updated: 29 December 2026</p>
      <p>
        Marcel Boks Autobedrijf handles your personal data with care. Below you can read which data
        we receive through this website, what we use it for and what your rights are.
      </p>

      <h3>Who are we?</h3>
      <CompanyDetails
        phoneLabel="Phone"
        emailLabel="Email"
        kvkLabel="Chamber of Commerce (KvK) number"
      />

      <h3>Which data do we use?</h3>
      <p>When you request an appointment through the form, we receive:</p>
      <ul>
        <li>your name</li>
        <li>your phone number</li>
        <li>your email address</li>
        <li>your license plate, if you enter it</li>
        <li>your description of the requested work</li>
      </ul>
      <p>
        If you call us, email us or send a WhatsApp message, we use the data you give us.
      </p>

      <h3>What do we use your data for?</h3>
      <p>
        We use your data to contact you, schedule your appointment and prepare the work. We need it
        to prepare and carry out an appointment or agreement at your request.
      </p>
      <p>We do not sell your data and do not use it for advertising.</p>

      <h3>Which services do we use?</h3>
      <ul>
        <li>Formspree processes the appointment form and forwards your request to us.</li>
        <li>We receive your request and emails in Google Gmail.</li>
        <li>
          Netlify hosts our website. Netlify processes technical data, such as your IP address.
        </li>
        <li>
          Google Maps shows the map on the About us and Contact pages. When you open those pages,
          Google receives your IP address and may place cookies.
        </li>
        <li>Unsplash supplies the background photos and receives your IP address.</li>
        <li>We only use WhatsApp if you press the WhatsApp button yourself.</li>
      </ul>
      <p>
        These companies may process data outside the European Union, including in the United States.
      </p>

      <h3>How long do we keep your data?</h3>
      <p>
        We delete requests that do not lead to an appointment within 30 days. If you become a
        customer, we keep the data that belongs to our records for as long as the law requires. For
        tax records this is usually seven years.
      </p>

      <h3>Your rights</h3>
      <p>
        You may ask us to view, correct, delete or transfer your data. You can also object to its
        use or ask us to restrict it. To do so, send an email to {EMAIL}. We respond within one
        month.
      </p>
      <p>
        Not satisfied with how we handle your data? Please let us know. You can also file a
        complaint with the{" "}
        <a
          className="text-link"
          href="https://www.autoriteitpersoonsgegevens.nl/en"
          target="_blank"
          rel="noopener noreferrer"
        >
          Dutch Data Protection Authority
        </a>
        .
      </p>

      <h3>Changes</h3>
      <p>We may change this statement. The latest version is always on this page.</p>
    </>
  );
}

export default function Privacy({ lang }) {
  return lang === "nl" ? <PrivacyNl /> : <PrivacyEn />;
}
