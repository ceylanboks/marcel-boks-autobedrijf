const TEXT = {
  nl: {
    intro:
      "Bij walnut blasting verwijderen we koolaanslag uit de inlaat van de motor. Dat doen we met fijngemalen walnootschalen.",
    sections: [
      {
        title: "Waarom ontstaat koolaanslag?",
        text: "Vooral bij benzinemotoren met directe inspuiting kan zich aanslag vormen op de inlaatkleppen. De benzine gaat daar rechtstreeks de cilinder in en spoelt de kleppen niet schoon.",
      },
      {
        title: "Waar kunt u het aan merken?",
        list: ["De motor loopt onregelmatig", "De auto trekt minder goed", "Het verbruik gaat omhoog", "Er brandt een motorlampje"],
        text: "Deze klachten kunnen ook een andere oorzaak hebben. Daarom kijken we eerst wat er aan de hand is.",
      },
      {
        title: "Hoe werkt het?",
        text: "We maken de inlaat vrij en stralen de aanslag los met lucht en walnootkorrels. De korrels en het vuil worden daarna weggezogen. Walnootschaal is zachter dan metaal en daarom geschikt om de kleppen schoon te maken.",
      },
      {
        title: "Is het geschikt voor uw auto?",
        text: "Dat hangt af van de motor. Geef uw kenteken door, dan bekijken we wat er mogelijk is en wat het kost.",
      },
    ],
    button: "Afspraak plannen",
    back: "Alle werkzaamheden",
  },
  en: {
    intro:
      "With walnut blasting we remove carbon build-up from the engine's intake, using finely ground walnut shells.",
    sections: [
      {
        title: "What causes carbon build-up?",
        text: "Deposits can form on the intake valves, especially in petrol engines with direct injection. The fuel goes straight into the cylinder and does not rinse the valves clean.",
      },
      {
        title: "What might you notice?",
        list: ["The engine runs unevenly", "The car has less power", "Fuel consumption goes up", "An engine warning light is on"],
        text: "These symptoms can also have another cause. That is why we first look at what is going on.",
      },
      {
        title: "How does it work?",
        text: "We open up the intake and blast the deposits loose with air and walnut granules. The granules and dirt are then vacuumed out. Walnut shell is softer than metal, which makes it suitable for cleaning the valves.",
      },
      {
        title: "Is it suitable for your car?",
        text: "That depends on the engine. Send us your license plate number and we will look at what is possible and what it costs.",
      },
    ],
    button: "Schedule appointment",
    back: "All services",
  },
};

export default function WalnutBlasting({ lang, linkTo }) {
  const text = TEXT[lang];
  return (
    <>
      <h1 className="page-title">Walnut blasting</h1>
      <p>{text.intro}</p>
      {text.sections.map((section) => (
        <section key={section.title}>
          <h2 className="section-title">{section.title}</h2>
          {section.list && (
            <ul>
              {section.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          <p>{section.text}</p>
        </section>
      ))}
      <a className="button-link" {...linkTo("appointment")}>
        {text.button}
      </a>
      <p style={{ textAlign: "center" }}>
        <a className="text-link" {...linkTo("services")}>
          {text.back}
        </a>
      </p>
    </>
  );
}
