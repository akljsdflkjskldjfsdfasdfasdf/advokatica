"use client";

import { useRef } from "react";
import { useReveal } from "./reveal";
import { ADDRESS, HOURS_FULL, MAPS_URL, PHONE_DISPLAY, PHONE_HREF } from "./site";

// Samo činjenice (bez obećanja ishoda) — advokatski kodeks zabranjuje samohvalu.
const OBLASTI = "krivično, porodično, privredno, radno, nasledno, prekršajno i upravno pravo, nekretnine i naknada štete";

const PITANJA = [
  {
    q: "Kako da zakažem konsultaciju?",
    a: (
      <>
        Pozovite na <a href={PHONE_HREF}>{PHONE_DISPLAY}</a> ili popunite formu na dnu strane — javiću se da zajedno dogovorimo
        termin koji Vam odgovara.
      </>
    ),
    tekst: `Pozovite na ${PHONE_DISPLAY} ili popunite formu na dnu strane — javiću se da zajedno dogovorimo termin koji Vam odgovara.`,
  },
  {
    q: "Gde se nalazi kancelarija?",
    a: (
      <>
        {ADDRESS}.{" "}
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
          Pogledajte na mapi
        </a>
        .
      </>
    ),
    tekst: `${ADDRESS}.`,
  },
  {
    q: "Kada radite?",
    a: <>{HOURS_FULL}.</>,
    tekst: `${HOURS_FULL}.`,
  },
  {
    q: "Šta da ponesem na prvi sastanak?",
    a: <>Ličnu kartu i sva dokumenta koja imate u vezi sa predmetom — ugovore, rešenja, dopise, prepisku. Što je dokumentacija potpunija, to je procena tačnija.</>,
    tekst: "Ličnu kartu i sva dokumenta koja imate u vezi sa predmetom — ugovore, rešenja, dopise, prepisku. Što je dokumentacija potpunija, to je procena tačnija.",
  },
  {
    q: "Da li je razgovor poverljiv?",
    a: <>Da. Sve što poverite advokatu zaštićeno je advokatskom tajnom, koju propisuje Zakon o advokaturi.</>,
    tekst: "Da. Sve što poverite advokatu zaštićeno je advokatskom tajnom, koju propisuje Zakon o advokaturi.",
  },
  {
    q: "Za koje oblasti mogu da Vam se obratim?",
    a: <>Za {OBLASTI}. Ako niste sigurni gde Vaš slučaj spada, pozovite — zajedno ćemo videti.</>,
    tekst: `Za ${OBLASTI}. Ako niste sigurni gde Vaš slučaj spada, pozovite — zajedno ćemo videti.`,
  },
];

export default function Faq() {
  const sectionRef = useRef(null);
  useReveal(sectionRef);
  return (
    <section ref={sectionRef} id="pitanja" className="sec-paper relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <p className="eyebrow fade-up mb-6">Česta pitanja</p>
          <h2 className="h-section fade-up">
            Pre nego što
            <br />
            <span className="accent">pozovete</span>
          </h2>
        </div>
        <div className="faq-lista stagger-group">
          {PITANJA.map((p) => (
            <details key={p.q} className="faq-stavka stagger-child">
              <summary>
                <span>{p.q}</span>
                <span className="faq-znak" aria-hidden="true" />
              </summary>
              <p className="faq-odgovor">{p.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: PITANJA.map((p) => ({ "@type": "Question", name: p.q, acceptedAnswer: { "@type": "Answer", text: p.tekst } })),
          }),
        }}
      />
    </section>
  );
}
