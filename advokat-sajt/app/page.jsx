"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Services from "./components/Services";
import Process from "./components/Process";
import Quote from "./components/Quote";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Stats from "./components/Stats";
import Footer from "./components/Footer";
import Faq from "./components/Faq";
import CallButton from "./components/CallButton";
import { reduceMotion } from "./components/reveal";

const SECTIONS = ["o-meni", "usluge", "proces", "recenzije", "pitanja", "kontakt"];

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [showMobileCta, setShowMobileCta] = useState(false);
  const [activeSection, setActiveSection] = useState("");


  // Aktivna sekcija u meniju = ona koja prelazi sredinu ekrana (radi i za sekcije više od ekrana)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    // iznad prve sekcije (hero) ništa nije označeno
    const hero = document.querySelector(".hero");
    const heroObserver = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setActiveSection(""),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    if (hero) heroObserver.observe(hero);
    return () => {
      observer.disconnect();
      heroObserver.disconnect();
    };
  }, []);

  // Kada se fontovi učitaju, raspored se malo pomeri — ScrollTrigger ponovo izmeri tačke
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    let alive = true;
    document.fonts?.ready.then(() => alive && ScrollTrigger.refresh());
    return () => {
      alive = false;
    };
  }, []);

  // Skrol: traka napretka, izgled zaglavlja, dugme „Zakaži termin" na telefonu
  useEffect(() => {
    // jednom po kadru; traka napretka se pomera direktno (bez React-a), a stanje se menja samo kad
    // se stvarno promeni — ranije se CELA strana ponovo iscrtavala na svaki pomak skrola
    let raf = 0;
    const cssTraka = typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll()");
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const scrollY = window.scrollY;
        const total = document.documentElement.scrollHeight - window.innerHeight;
        // traka napretka: gde pregledač ume, radi je CSS (scroll timeline) — ovde samo stari pregledači
        const bar = cssTraka ? null : document.querySelector(".scroll-progress");
        if (bar) bar.style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`;
        setScrolled(scrollY > 40);
        setShowMobileCta(scrollY > window.innerHeight * 0.6);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const ctaVisible = showMobileCta && activeSection !== "kontakt";

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />

      <Navbar scrolled={scrolled} activeSection={activeSection} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Stats />
        <Services />
        <Process />
        <Quote />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />

      <CallButton />

      {/* „Zakaži termin" na telefonu: posle prvog ekrana, a sakriva se kod same forme (tamo bi je samo zaklanjao) */}
      <div className={`mobile-cta md:hidden ${ctaVisible ? "" : "hidden-cta"}`}>
        <a href="#kontakt" className="btn btn-gold" tabIndex={ctaVisible ? 0 : -1}>
          Zakaži termin
        </a>
      </div>
    </>
  );
}
