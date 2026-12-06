/* ============================================================
   PORTFOLIO PROFESSIONNEL — Script principal (js/script.js)
   ------------------------------------------------------------
   Fonctionnalités :
   1. Menu mobile (burger)
   2. Thème clair / sombre (avec sauvegarde localStorage)
   3. Header avec ombre au défilement + bouton "retour en haut"
   4. Lien de navigation actif selon la section visible
   5. Animations d'apparition au défilement (IntersectionObserver)
   6. Compteurs animés (statistiques)
   7. Barres de compétences animées
   8. Filtres de projets
   9. Validation du formulaire de contact
   10. Année automatique dans le pied de page
   ============================================================ */

"use strict";

/* ---------- 1. MENU MOBILE ---------- */
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

burger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  burger.classList.toggle("open", isOpen);
  burger.setAttribute("aria-expanded", String(isOpen));
});

// Fermer le menu après un clic sur un lien
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  });
});

/* ---------- 2. THÈME CLAIR / SOMBRE ---------- */
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

// Au chargement : appliquer le thème sauvegardé (ou sombre par défaut)
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) root.setAttribute("data-theme", savedTheme);

themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);
});

/* ---------- 3. HEADER + BOUTON RETOUR EN HAUT ---------- */
const header = document.getElementById("header");
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", () => {
  const scrolled = window.scrollY > 40;
  header.classList.toggle("scrolled", scrolled);
  toTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- 4. LIEN ACTIF SELON LA SECTION VISIBLE ---------- */
const sections = document.querySelectorAll("main section[id]");
const navLinkItems = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinkItems.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((section) => sectionObserver.observe(section));

/* ---------- 5. ANIMATIONS D'APPARITION AU DÉFILEMENT ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target); // ne rejouer qu'une fois
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- 6. COMPTEURS ANIMÉS ---------- */
function animateCounter(el) {
  const target = Number(el.dataset.count);
  const duration = 1600; // ms
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    // Effet "ease-out" : rapide au début, lent à la fin
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);
document.querySelectorAll(".stat-number").forEach((el) => counterObserver.observe(el));

/* ---------- 7. BARRES DE COMPÉTENCES ANIMÉES ---------- */
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      const level = card.querySelector(".skill-fill").dataset.level;
      card.querySelector(".skill-fill").style.width = level + "%";

      // Compteur du pourcentage
      const percentEl = card.querySelector(".skill-percent");
      const start = performance.now();
      (function tick(now) {
        const p = Math.min((now - start) / 1200, 1);
        percentEl.textContent = Math.round(level * (1 - Math.pow(1 - p, 3))) + "%";
        if (p < 1) requestAnimationFrame(tick);
      })(start);

      skillObserver.unobserve(card);
    });
  },
  { threshold: 0.4 }
);
document.querySelectorAll(".skill-card").forEach((card) => skillObserver.observe(card));

/* ---------- 8. FILTRES DE PROJETS ---------- */
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Bouton actif
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !show);
    });
  });
});

/* ---------- 9. VALIDATION DU FORMULAIRE DE CONTACT ---------- */
const form = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

function setError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errorEl = document.getElementById("error-" + fieldId);
  input.classList.toggle("invalid", Boolean(message));
  errorEl.textContent = message || "";
  return !message;
}

function validateField(fieldId) {
  const input = document.getElementById(fieldId);
  const value = input.value.trim();

  if (fieldId === "name" && value.length < 2) return setError(fieldId, "Veuillez saisir votre nom.");
  if (fieldId === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return setError(fieldId, "Adresse email invalide.");
  if (fieldId === "message" && value.length < 10) return setError(fieldId, "Votre message doit contenir au moins 10 caractères.");
  return setError(fieldId, "");
}

// Validation en temps réel (dès que l'utilisateur quitte le champ)
["name", "email", "message"].forEach((id) => {
  document.getElementById(id).addEventListener("blur", () => validateField(id));
});

form.addEventListener("submit", (event) => {
  event.preventDefault(); // empêcher l'envoi réel de la page

  const isValid =
    validateField("name") & validateField("email") & validateField("message");

  if (!isValid) return;

  // Ici, vous pouvez brancher votre service d'envoi (Formspree, Netlify, etc.)
  formSuccess.hidden = false;
  form.reset();
  setTimeout(() => { formSuccess.hidden = true; }, 6000);
});

/* ---------- 10. ANNÉE AUTOMATIQUE ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
