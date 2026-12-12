export {};

const GA_MEASUREMENT_ID = "G-D10WLRXQW0";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

window.dataLayer = window.dataLayer || [];
window.gtag =
  window.gtag ||
  function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  };

let analyticsLoaded = false;

const loadAnalytics = () => {
  if (analyticsLoaded || navigator.doNotTrack === "1") return;
  analyticsLoaded = true;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID);
};

const scheduleAnalytics = () => {
  window.setTimeout(loadAnalytics, 12000);
  (["pointerdown", "keydown", "touchstart", "scroll"] as const).forEach((eventName) => {
    window.addEventListener(eventName, loadAnalytics, { once: true, passive: true });
  });
};

if (document.readyState === "complete") {
  scheduleAnalytics();
} else {
  window.addEventListener("load", scheduleAnalytics, { once: true });
}

const getContactClickEvent = (href: string) => {
  const lower = href.toLowerCase();
  if (lower.startsWith("tel:")) return { name: "click_phone", method: "phone" };
  if (lower.startsWith("mailto:")) return { name: "click_email", method: "email" };

  try {
    const url = new URL(href, window.location.href);
    const hostname = url.hostname.replace(/^www\./, "");
    if (hostname === "wa.me" || hostname === "api.whatsapp.com") {
      return { name: "click_whatsapp", method: "whatsapp" };
    }
    if (hostname === "instagram.com") {
      return { name: "click_instagram", method: "instagram" };
    }
  } catch {
    return null;
  }
  return null;
};

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  const link = target ? target.closest("a[href]") : null;
  if (!link || typeof window.gtag !== "function") return;

  const contactEvent = getContactClickEvent(link.getAttribute("href") || "");
  if (!contactEvent) return;

  loadAnalytics();
  window.gtag("event", contactEvent.name, {
    contact_method: contactEvent.method,
    link_type: "contact",
    transport_type: "beacon"
  });
});

// Mobile menu toggle
const siteHeader = document.querySelector<HTMLElement>(".site-header");
const navToggle = document.querySelector<HTMLButtonElement>(".nav-toggle");

if (navToggle && siteHeader) {
  const labelOpen = navToggle.dataset.labelOpen || "Abrir menu";
  const labelClose = navToggle.dataset.labelClose || "Fechar menu";

  const closeMenu = () => {
    siteHeader.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", labelOpen);
  };

  navToggle.addEventListener("click", () => {
    const isOpen = siteHeader.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? labelClose : labelOpen);
  });

  siteHeader.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteHeader.classList.contains("nav-open")) {
      closeMenu();
      navToggle.focus();
    }
  });
}

// Smooth offset anchor scroll
const normalizePath = (p: string) => p.replace(/\/index\.html$/, "/");

const getAnchorOffset = () => {
  if (!siteHeader) return 24;
  const bounds = siteHeader.getBoundingClientRect();
  return Math.ceil(Math.max(bounds.top, 0) + bounds.height + 16);
};

document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || href === "#") return;

    let url: URL;
    try {
      url = new URL(href, window.location.href);
    } catch {
      return;
    }

    const isSamePage =
      url.origin === window.location.origin &&
      normalizePath(url.pathname) === normalizePath(window.location.pathname) &&
      url.search === window.location.search;

    if (!isSamePage || !url.hash) return;

    const id = decodeURIComponent(url.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (!target) return;

    event.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - getAnchorOffset();
    window.scrollTo({
      top: Math.max(top, 0),
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
    window.history.pushState(null, "", url.hash);
  });
});

// Calm reveal animation
const animatedElements = document.querySelectorAll<HTMLElement>("[data-animate]");
if (!prefersReducedMotion && "IntersectionObserver" in window && animatedElements.length > 0) {
  document.documentElement.classList.add("js-animate");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px 12% 0px", threshold: 0.01 }
  );

  animatedElements.forEach((el) => observer.observe(el));

  window.setTimeout(() => {
    animatedElements.forEach((el) => {
      el.classList.add("is-visible");
      observer.unobserve(el);
    });
  }, 1600);
} else {
  animatedElements.forEach((el) => el.classList.add("is-visible"));
}

// Clickable blog cards
document.querySelectorAll<HTMLElement>(".blog-card").forEach((card) => {
  const link = card.querySelector<HTMLAnchorElement>("h2 a[href], h3 a[href]");
  if (!link) return;
  card.classList.add("is-clickable");
  card.addEventListener("click", (event) => {
    if (event.defaultPrevented) return;
    if (event.target instanceof Element && event.target.closest("a, button")) return;
    const selection = window.getSelection ? window.getSelection()?.toString() : "";
    if (selection) return;
    link.click();
  });
});

// Hide floating WhatsApp CTA when footer enters viewport
const waFloat = document.querySelector<HTMLElement>(".whatsapp-float");
const footer = document.querySelector<HTMLElement>(".site-footer");
if (waFloat) {
  window.requestAnimationFrame(() => {
    waFloat.classList.remove("is-hidden");
  });

  if (footer && "IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          waFloat.classList.toggle("is-hidden", entry.isIntersecting);
        });
      },
      { threshold: 0.02 }
    );
    footerObserver.observe(footer);
  }
}
