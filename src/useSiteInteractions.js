import { useEffect } from "react";
import Swiper from "swiper";
import {
  Navigation,
  Pagination,
  Autoplay,
  Keyboard,
  A11y,
  Thumbs,
  FreeMode,
} from "swiper/modules";
import Lenis from "lenis";
import "bootstrap/js/dist/offcanvas";
import "bootstrap/js/dist/dropdown";
export default function useSiteInteractions(pageKey) {
  useEffect(() => {
    const carousels = [];
    const init = (selector, options) =>
      document.querySelectorAll(selector).forEach((el) =>
        carousels.push(
          new Swiper(el, {
            modules: [Navigation, Pagination, Autoplay, Keyboard, A11y],
            keyboard: { enabled: true, onlyInViewport: true },
            ...options,
          }),
        ),
      );
    const thumbsElement = document.querySelector(
      "#servicios-header .swiper.thumbs",
    );
    if (thumbsElement) {
      const thumbs = new Swiper(thumbsElement, {
        modules: [FreeMode, A11y],
        spaceBetween: 10,
        slidesPerView: 3,
        freeMode: true,
        watchSlidesProgress: true,
        breakpoints: { 1400: { slidesPerView: 4 } },
      });
      const gallery = new Swiper("#servicios-header .swiper.galeria", {
        modules: [Navigation, Thumbs, A11y],
        slidesPerView: 1,
        spaceBetween: 15,
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        thumbs: { swiper: thumbs },
      });
      carousels.push(gallery, thumbs);
    }
    init("#clientes-testimonios .swiper", {
      slidesPerView: 1,
      spaceBetween: 5,
      pagination: { el: ".swiper-pagination", clickable: true },
      breakpoints: { 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } },
    });
    const hashFrame = requestAnimationFrame(() => {
      if (window.location.hash) {
        const target = document.getElementById(
          decodeURIComponent(window.location.hash.slice(1)),
        );
        if (target) {
          if (lenis) lenis.scrollTo(target, { immediate: true, offset: -105 });
          else target.scrollIntoView({ behavior: "instant" });
        }
      }
    });
    init(".galeria .swiper", {
      slidesPerView: 1,
      loop: true,
      spaceBetween: 15,
      pagination: { el: ".swiper-pagination", clickable: true },
      navigation: {
        prevEl: ".swiper-button-prev",
        nextEl: ".swiper-button-next",
      },
      breakpoints: { 576: { slidesPerView: 2 }, 1100: { slidesPerView: 4 } },
    });
    init(".swiper-cuadros:not(.no-swiper) .swiper", {
      slidesPerView: 1,
      pagination: { el: ".swiper-pagination", clickable: true },
      breakpoints: {
        576: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
        1100: { slidesPerView: 5 },
      },
    });
    init(".swiper-clientes .swiper", {
      loop: true,
      slidesPerView: 2,
      speed: 3000,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      breakpoints: { 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } },
    });
    init(".texto-swiper .swiper", {
      slidesPerView: 1,
      spaceBetween: 15,
      pagination: { el: ".swiper-pagination", clickable: true },
      breakpoints: {
        400: { slidesPerView: 2, centeredSlides: true },
        578: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
      },
    });
    const slides = [...document.querySelectorAll("#home-hero .slides img")];
    let current = 0;
    const timer = setInterval(() => {
      if (slides.length < 2) return;
      slides[current].classList.add("hide");
      current = (current + 1) % slides.length;
      slides[current].classList.remove("hide");
    }, 5000);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const lenis = reduced
      ? null
      : new Lenis({
          duration: 1.1,
          autoRaf: true,
          anchors: true,
          allowNestedScroll: true,
        });
    const menu = document.querySelector("#navbar-mobile");
    const toggle = document.querySelector(".navbar-toggler");
    toggle?.setAttribute("aria-label", "Abrir menú");
    const shown = () => toggle?.setAttribute("aria-expanded", "true");
    const hidden = () => toggle?.setAttribute("aria-expanded", "false");
    menu?.addEventListener("shown.bs.offcanvas", shown);
    menu?.addEventListener("hidden.bs.offcanvas", hidden);
    document
      .querySelectorAll(".navbar-nav a")
      .forEach((a) =>
        a.classList.toggle(
          "active",
          a.getAttribute("href") === window.location.pathname,
        ),
      );
    return () => {
      clearInterval(timer);
      cancelAnimationFrame(hashFrame);
      carousels.forEach((s) => s.destroy(true, true));
      lenis?.destroy();
      menu?.removeEventListener("shown.bs.offcanvas", shown);
      menu?.removeEventListener("hidden.bs.offcanvas", hidden);
    };
  }, [pageKey]);
}
