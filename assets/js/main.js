/**
 * AUBAINE SHOWROOM — Script principal (léger, zéro dépendance)
 * - Hydrate la config, les 6 univers, les 8 coups de cœur et la galerie depuis data/products.js
 * - Génère les liens WhatsApp préremplis avec le nom exact de chaque produit
 * - Gère la ligne rouge de progression, les filtres, le menu mobile, la lightbox et la carte à la demande
 * - Respecte strictement prefers-reduced-motion
 */

(function () {
  "use strict";

  const cfg = window.AUBAINE_CONFIG || {};
  const categories = window.AUBAINE_CATEGORIES || [];
  const products = window.AUBAINE_PRODUCTS || [];
  const gallery = window.AUBAINE_GALLERY || [];

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion) {
    document.documentElement.classList.add("js-ready");
  }

  /* --------------------------------------------------------------------------
     Utilitaires
  -------------------------------------------------------------------------- */
  function isPlaceholderPhone(num) {
    if (!num) return true;
    const digits = String(num).replace(/\D/g, "");
    return digits.length < 8 || /X/i.test(String(num));
  }

  function buildWhatsAppUrl(message) {
    const cleanDigits = String(cfg.whatsappNumero || "").replace(/\D/g, "");
    const encoded = encodeURIComponent(message || cfg.messageAccueilWhatsApp || "");
    if (!isPlaceholderPhone(cfg.whatsappNumero)) {
      return "https://wa.me/" + cleanDigits + "?text=" + encoded;
    }
    // Tant que le numéro réel n'est pas configuré, on utilise l'URL de partage WhatsApp
    // avec le message prérempli et on affiche aussi un rappel discret.
    return "https://api.whatsapp.com/send?text=" + encoded;
  }

  function formatPrice(prix) {
    if (typeof prix === "number" && Number.isFinite(prix)) {
      const formatted = prix
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, "\u202F");
      return {
        text: formatted + " " + (cfg.devise || "FCFA"),
        isPlaceholder: false
      };
    }
    return {
      text: "Prix à renseigner (" + (cfg.devise || "FCFA") + ")",
      isPlaceholder: true
    };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.hidden = true;
    }, 4200);
  }

  /* --------------------------------------------------------------------------
     1. Injection de la configuration globale
  -------------------------------------------------------------------------- */
  function hydrateConfig() {
    document.querySelectorAll("[data-cfg]").forEach(function (el) {
      const key = el.getAttribute("data-cfg");
      if (cfg[key]) {
        el.textContent = cfg[key];
      }
    });

    // Horaires détaillés
    const hoursList = document.getElementById("hours-list");
    if (hoursList && Array.isArray(cfg.horairesDetail)) {
      hoursList.innerHTML = cfg.horairesDetail
        .map(function (row) {
          return (
            '<div class="hours-row"><dt>' +
            escapeHtml(row.jours) +
            "</dt><dd>" +
            escapeHtml(row.heures) +
            "</dd></div>"
          );
        })
        .join("");
    }

    // Liens WhatsApp par défaut
    const defaultWaUrl = buildWhatsAppUrl(cfg.messageAccueilWhatsApp);
    document.querySelectorAll("[data-wa-default]").forEach(function (link) {
      link.setAttribute("href", defaultWaUrl);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
      link.addEventListener("click", function () {
        if (isPlaceholderPhone(cfg.whatsappNumero)) {
          showToast(
            "Astuce propriétaire : renseignez votre numéro WhatsApp dans data/products.js."
          );
        }
      });
    });

    // Liens WhatsApp avec message personnalisé statique
    document.querySelectorAll("[data-wa-custom]").forEach(function (link) {
      const msg = link.getAttribute("data-wa-custom");
      link.setAttribute("href", buildWhatsAppUrl(msg));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });

    // Téléphone
    const telLink = document.getElementById("contact-tel-link");
    if (telLink) {
      if (!isPlaceholderPhone(cfg.telephoneLien)) {
        telLink.setAttribute("href", "tel:" + cfg.telephoneLien);
      } else {
        telLink.setAttribute("href", "#contact");
        telLink.addEventListener("click", function (e) {
          e.preventDefault();
          showToast("Numéro de téléphone à compléter dans data/products.js.");
        });
      }
    }

    // E-mail
    const emailLink = document.getElementById("contact-email-link");
    if (emailLink) {
      if (cfg.email && cfg.email.includes("@")) {
        emailLink.setAttribute("href", "mailto:" + cfg.email);
      } else {
        emailLink.setAttribute("href", "#contact");
        emailLink.addEventListener("click", function (e) {
          e.preventDefault();
          showToast("Adresse e-mail à compléter dans data/products.js.");
        });
      }
    }

    // Réseaux sociaux
    if (cfg.reseaux) {
      const socials = [
        { id: "social-tiktok", url: cfg.reseaux.tiktok, handle: cfg.reseaux.tiktokHandle, name: "TikTok" },
        { id: "social-instagram", url: cfg.reseaux.instagram, handle: cfg.reseaux.instagramHandle, name: "Instagram" },
        { id: "social-facebook", url: cfg.reseaux.facebook, handle: cfg.reseaux.facebookHandle, name: "Facebook" }
      ];
      socials.forEach(function (s) {
        const el = document.getElementById(s.id);
        if (!el) return;
        const strong = el.querySelector("strong");
        if (strong && s.handle) strong.textContent = s.handle;
        if (s.url) {
          el.setAttribute("href", s.url);
          el.setAttribute("target", "_blank");
          el.setAttribute("rel", "noopener noreferrer");
          el.removeAttribute("aria-disabled");
          el.classList.remove("is-pending");
          el.classList.add("is-active-link");
        } else {
          el.addEventListener("click", function (e) {
            e.preventDefault();
            showToast("Lien " + s.name + " à renseigner dans data/products.js.");
          });
        }
      });
    }

    // Itinéraire
    if (cfg.mapsItineraireUrl) {
      ["btn-itineraire", "map-direct-link"].forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.setAttribute("href", cfg.mapsItineraireUrl);
      });
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* --------------------------------------------------------------------------
     2. Rendu des 6 univers
  -------------------------------------------------------------------------- */
  function renderCategories() {
    const grid = document.getElementById("categories-grid");
    if (!grid) return;

    grid.innerHTML = categories
      .map(function (cat) {
        return (
          '<article class="category-card reveal">' +
          '<div class="category-media">' +
          '<img src="' +
          escapeHtml(cat.image) +
          '" alt="' +
          escapeHtml(cat.alt) +
          '" width="720" height="480" loading="lazy" decoding="async">' +
          '<span class="category-num">' +
          escapeHtml(cat.numero) +
          "</span>" +
          "</div>" +
          '<div class="category-body">' +
          "<h3>" +
          escapeHtml(cat.titre) +
          "</h3>" +
          "<p>" +
          escapeHtml(cat.accroche) +
          "</p>" +
          '<button type="button" class="category-action" data-jump-filter="' +
          escapeHtml(cat.filtre) +
          '">Voir les pièces →</button>' +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    grid.querySelectorAll("[data-jump-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const filter = btn.getAttribute("data-jump-filter") || "tous";
        applyFilter(filter);
        const section = document.getElementById("coups-de-coeur");
        if (section) {
          section.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth"
          });
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     3. Rendu et filtrage des 8 pièces coup de cœur
  -------------------------------------------------------------------------- */
  const waSvg =
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42Zm-8.46 18.32h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.73.98 1-3.64-.24-.37a9.87 9.87 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.91 9.88Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/></svg>';

  function renderProducts(activeFilter) {
    const grid = document.getElementById("products-grid");
    if (!grid) return;

    const list =
      !activeFilter || activeFilter === "tous"
        ? products
        : products.filter(function (p) {
            return p.categorie === activeFilter;
          });

    grid.innerHTML = list
      .map(function (prod) {
        const priceObj = formatPrice(prod.prix);
        const waMsg =
          "Bonjour AUBAINE, je souhaite connaître la disponibilité" +
          (priceObj.isPlaceholder ? " et le prix" : "") +
          " du produit : « " +
          prod.nom +
          " » (réf. " +
          prod.id.toUpperCase() +
          ").";
        const waUrl = buildWhatsAppUrl(waMsg);

        return (
          '<article class="product-card">' +
          '<div class="product-media">' +
          '<img src="' +
          escapeHtml(prod.image) +
          '" alt="' +
          escapeHtml(prod.alt) +
          '" width="720" height="540" loading="lazy" decoding="async">' +
          (prod.badge
            ? '<span class="product-badge">' + escapeHtml(prod.badge) + "</span>"
            : "") +
          "</div>" +
          '<div class="product-body">' +
          '<span class="product-cat">' +
          escapeHtml(prod.categorieLabel) +
          "</span>" +
          "<h3>" +
          escapeHtml(prod.nom) +
          "</h3>" +
          '<p class="product-desc">' +
          escapeHtml(prod.description) +
          "</p>" +
          '<div class="product-price-row">' +
          '<span class="product-price' +
          (priceObj.isPlaceholder ? " is-placeholder" : "") +
          '">' +
          escapeHtml(priceObj.text) +
          "</span>" +
          "</div>" +
          '<a href="' +
          escapeHtml(waUrl) +
          '" target="_blank" rel="noopener noreferrer" class="btn btn-card-wa" aria-label="Demander la disponibilité de ' +
          escapeHtml(prod.nom) +
          ' sur WhatsApp">' +
          waSvg +
          "<span>Demander la disponibilité</span>" +
          "</a>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function applyFilter(filterName) {
    document.querySelectorAll(".filter-pill").forEach(function (pill) {
      const match = pill.getAttribute("data-filter") === filterName;
      pill.classList.toggle("is-active", match);
      pill.setAttribute("aria-pressed", match ? "true" : "false");
    });
    renderProducts(filterName);
  }

  function initFilters() {
    document.querySelectorAll(".filter-pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        applyFilter(pill.getAttribute("data-filter") || "tous");
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. Galerie du showroom & Lightbox accessible
  -------------------------------------------------------------------------- */
  let currentGalleryIndex = 0;
  let lastFocusedEl = null;

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    grid.innerHTML = gallery
      .map(function (item, idx) {
        return (
          '<button type="button" class="gallery-tile" data-gallery-index="' +
          idx +
          '" aria-label="Agrandir la photo : ' +
          escapeHtml(item.legende) +
          '">' +
          '<img src="' +
          escapeHtml(item.image) +
          '" alt="' +
          escapeHtml(item.alt) +
          '" width="800" height="450" loading="lazy" decoding="async">' +
          '<span class="gallery-caption">' +
          escapeHtml(item.legende) +
          "</span>" +
          "</button>"
        );
      })
      .join("");

    grid.querySelectorAll("[data-gallery-index]").forEach(function (tile) {
      tile.addEventListener("click", function () {
        openLightbox(Number(tile.getAttribute("data-gallery-index")), tile);
      });
    });
  }

  function updateLightboxView() {
    const item = gallery[currentGalleryIndex];
    if (!item) return;
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    if (img) {
      img.src = item.image;
      img.alt = item.alt;
    }
    if (cap) {
      cap.textContent =
        item.legende +
        " (" +
        (currentGalleryIndex + 1) +
        " / " +
        gallery.length +
        ")";
    }
  }

  function openLightbox(index, triggerEl) {
    const modal = document.getElementById("lightbox-modal");
    if (!modal || !gallery.length) return;
    currentGalleryIndex = index;
    lastFocusedEl = triggerEl || document.activeElement;
    updateLightboxView();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function initModals() {
    const lightbox = document.getElementById("lightbox-modal");
    const legalModal = document.getElementById("legal-modal");
    const openLegalBtn = document.getElementById("open-legal-btn");

    if (openLegalBtn && legalModal) {
      openLegalBtn.addEventListener("click", function () {
        lastFocusedEl = openLegalBtn;
        legalModal.hidden = false;
        document.body.style.overflow = "hidden";
        const closeBtn = legalModal.querySelector(".modal-close");
        if (closeBtn) closeBtn.focus();
      });
    }

    document.querySelectorAll(".modal").forEach(function (modal) {
      modal.querySelectorAll("[data-close-modal]").forEach(function (closer) {
        closer.addEventListener("click", function () {
          closeModal(modal);
        });
      });
    });

    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        currentGalleryIndex =
          (currentGalleryIndex - 1 + gallery.length) % gallery.length;
        updateLightboxView();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        currentGalleryIndex = (currentGalleryIndex + 1) % gallery.length;
        updateLightboxView();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeModal(lightbox);
        closeModal(legalModal);
        closeDrawer();
      } else if (lightbox && !lightbox.hidden) {
        if (e.key === "ArrowLeft") {
          currentGalleryIndex =
            (currentGalleryIndex - 1 + gallery.length) % gallery.length;
          updateLightboxView();
        } else if (e.key === "ArrowRight") {
          currentGalleryIndex = (currentGalleryIndex + 1) % gallery.length;
          updateLightboxView();
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. Menu mobile, copie GPS, carte à la demande & assistant WhatsApp
  -------------------------------------------------------------------------- */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function closeDrawer() {
    if (!menuToggle || !mobileDrawer || mobileDrawer.hidden) return;
    mobileDrawer.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu de navigation");
  }

  function initNavigation() {
    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener("click", function () {
        const isOpen = !mobileDrawer.hidden;
        mobileDrawer.hidden = isOpen;
        menuToggle.setAttribute("aria-expanded", isOpen ? "false" : "true");
        menuToggle.setAttribute(
          "aria-label",
          isOpen ? "Ouvrir le menu de navigation" : "Fermer le menu de navigation"
        );
      });

      mobileDrawer.querySelectorAll("[data-close-drawer]").forEach(function (el) {
        el.addEventListener("click", closeDrawer);
      });
    }

    // Copie Plus Code
    const copyBtn = document.getElementById("copy-pluscode");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        const text =
          (cfg.plusCode || "PG2J+X2M") + " — " + (cfg.adresseLigne1 || "Mermoz VDN");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(text)
            .then(function () {
              copyBtn.textContent = "Copié";
              showToast("Repère GPS copié : " + text);
              window.setTimeout(function () {
                copyBtn.textContent = "Copier";
              }, 2200);
            })
            .catch(function () {
              showToast("Repère GPS : " + text);
            });
        } else {
          showToast("Repère GPS : " + text);
        }
      });
    }

    // Carte interactive à la demande (idéal pour connexions mobiles lentes)
    const loadMapBtn = document.getElementById("load-map-btn");
    const mapPanel = document.getElementById("map-panel");
    if (loadMapBtn && mapPanel) {
      loadMapBtn.addEventListener("click", function () {
        const iframe = document.createElement("iframe");
        iframe.className = "map-iframe";
        iframe.title = "Carte Google Maps du showroom AUBAINE à Mermoz VDN, Dakar";
        iframe.loading = "lazy";
        iframe.referrerPolicy = "no-referrer-when-downgrade";
        iframe.src =
          cfg.mapsEmbedUrl ||
          "https://www.google.com/maps?q=PG2J%2BX2M+Dakar+Senegal&output=embed";
        mapPanel.innerHTML = "";
        mapPanel.appendChild(iframe);
      });
    }

    // Assistant WhatsApp
    const composer = document.getElementById("wa-composer");
    const statusEl = document.getElementById("composer-status");
    if (composer) {
      composer.addEventListener("submit", function (e) {
        e.preventDefault();
        const sujet = document.getElementById("wa-sujet").value;
        const details = document.getElementById("wa-details").value.trim();
        let message = "Bonjour AUBAINE, je vous contacte concernant " + sujet + ".";
        if (details) {
          message += "\nPrécision : " + details;
        }
        const url = buildWhatsAppUrl(message);
        if (statusEl) {
          statusEl.textContent = isPlaceholderPhone(cfg.whatsappNumero)
            ? "Ouverture de WhatsApp avec votre message prêt. (Pensez à ajouter le numéro dans data/products.js.)"
            : "Ouverture de WhatsApp avec votre message prêt...";
        }
        window.open(url, "_blank", "noopener,noreferrer");
      });
    }
  }

  /* --------------------------------------------------------------------------
     6. Progression du fil rouge, header actif & révélations discrètes
  -------------------------------------------------------------------------- */
  function initScrollEffects() {
    const header = document.getElementById("site-header");
    const progressBar = document.getElementById("red-carpet-progress");
    const navLinks = Array.from(document.querySelectorAll(".desktop-nav a"));
    const sections = navLinks
      .map(function (a) {
        return document.querySelector(a.getAttribute("href"));
      })
      .filter(Boolean);

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        const scrollY = window.scrollY || window.pageYOffset;
        if (header) {
          header.classList.toggle("is-scrolled", scrollY > 36);
        }
        if (progressBar) {
          const maxScroll =
            document.documentElement.scrollHeight - window.innerHeight;
          const pct =
            maxScroll > 0 ? Math.min(100, Math.max(0, (scrollY / maxScroll) * 100)) : 0;
          progressBar.style.height = pct.toFixed(1) + "%";
        }
        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Lien actif dans le menu fixe
    if ("IntersectionObserver" in window && sections.length) {
      const navObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const id = "#" + entry.target.id;
              navLinks.forEach(function (a) {
                a.setAttribute(
                  "aria-current",
                  a.getAttribute("href") === id ? "true" : "false"
                );
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach(function (sec) {
        navObserver.observe(sec);
      });
    }

    // Révélations discrètes (désactivées si prefers-reduced-motion)
    const reveals = document.querySelectorAll(".reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     Initialisation
  -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    hydrateConfig();
    renderCategories();
    renderProducts("tous");
    renderGallery();
    initFilters();
    initModals();
    initNavigation();
    initScrollEffects();
  });
})();
