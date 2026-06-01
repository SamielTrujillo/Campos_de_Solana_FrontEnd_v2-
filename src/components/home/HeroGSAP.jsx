import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import logoImg from "../../assets/vinos/Logo/logo_campos_de_solana_color.png";
import mountainsImg from "../../assets/vinos/Logo/fondo_montanias.jpeg";

import "../../styles/home/heroGSAP.css";

gsap.registerPlugin(ScrollTrigger);

// Hero principal animado de la página de inicio.
export default function HeroGSAP({ setPage }) {
  const heroContainer = useRef(null);

  // Al entrar al Home, lleva la vista al inicio de la página.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Animación principal del hero al hacer scroll.
  useGSAP(
    () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: heroContainer.current,
          start: "top top",
          end: "+=250",
          scrub: 0.5,
        },
      });

      timeline.to(
        ".gsap-logo",
        {
          y: -90,
          scale: 1.6,
          opacity: 0,
          ease: "power3.in",
        },
        0
      );

      timeline.to(
        ".gsap-text",
        {
          opacity: 0,
          y: 80,
          scale: 0.8,
          ease: "power2.in",
        },
        0
      );

      timeline.to(
        ".gsap-mountains",
        {
          y: 200,
          opacity: 0,
          ease: "power1.in",
        },
        0
      );

      timeline.to(
        ".gsap-ring",
        {
          scale: 2,
          opacity: 0,
          stagger: 0.05,
          ease: "power2.inOut",
        },
        0
      );
    },
    { scope: heroContainer }
  );

  // Navega al catálogo desde el botón principal.
  const goToCatalog = () => {
    if (typeof setPage === "function") {
      setPage("catalog");
    }
  };

  // Navega al registro desde el botón secundario.
  const goToRegister = () => {
    if (typeof setPage === "function") {
      setPage("register");
    }
  };

  return (
    <section id="hero" ref={heroContainer} className="hero-gsap">
      {/* Aros decorativos del fondo */}
      <div className="gsap-ring hero-gsap__ring hero-gsap__ring--small" />
      <div className="gsap-ring hero-gsap__ring hero-gsap__ring--large" />

      {/* Contenido central del hero */}
      <div className="hero-gsap__content">
        <div className="gsap-text hero-gsap__eyebrow">
          Bodega · Desde 1892
        </div>

        <div className="gsap-logo hero-gsap__logo">
          <img src={logoImg} alt="Campos de Solana" />
        </div>

        <p className="gsap-text hero-gsap__description">
          Vinos de carácter nacidos en la tierra. Cada botella es el reflejo de
          nuestra tradición y pasión por la viticultura de excelencia.
        </p>

        <div className="gsap-text hero-gsap__actions">
          <button
            type="button"
            className="btn-gold hero-gsap__button"
            onClick={goToCatalog}
          >
            Explorar catálogo
          </button>

          <button
            type="button"
            className="btn-secondary hero-gsap__button hero-gsap__button--outline"
            onClick={goToRegister}
          >
            Crear cuenta
          </button>
        </div>
      </div>

      {/* Imagen decorativa de montañas */}
      <div className="gsap-mountains hero-gsap__mountains">
        <img src={mountainsImg} alt="Silueta de montañas" />
      </div>
    </section>
  );
}