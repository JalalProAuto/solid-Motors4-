/**
 * Solid Motors — Main Application Logic
 * Vanilla JS powering navigation, inventory rendering & search,
 * vehicle details gallery, monthly payment calculator, and forms.
 */

(function () {
  "use strict";

  const FALLBACK_CAR_SVG =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
        <rect width="800" height="600" fill="#1c2026"/>
        <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#a9b1bd" font-family="sans-serif" font-size="28" font-weight="bold">SOLID MOTORS</text>
        <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#e63946" font-family="sans-serif" font-size="18">Vehicle Photo Unavailable</text>
      </svg>`
    );

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(amount);

  const formatNumber = (num) => new Intl.NumberFormat("en-US").format(num);

  function initCommon() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    if (menuToggle && mainNav) {
      menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        const icon = menuToggle.querySelector("i");
        if (icon) {
          icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
        }
      });
    }
  }

  function createVehicleCard(vehicle) {
    const card = document.createElement("article");
    card.className = "vehicle-card";

    const badgeClass =
      vehicle.badge === "Great Deal"
        ? "badge-deal"
        : vehicle.badge === "Low Miles"
        ? "badge-miles"
        : "";

    const badgeHtml = vehicle.badge
      ? `<span class="vehicle-badge ${badgeClass}">${vehicle.badge}</span>`
      : "";

    const primaryImage = (vehicle.images && vehicle.images[0]) || FALLBACK_CAR_SVG;

    card.innerHTML = `
      <div class="vehicle-card-media">
        <a href="vehicle-details.html?id=${encodeURIComponent(vehicle.id)}" aria-label="View ${vehicle.year} ${vehicle.make} ${vehicle.model}">
          <img src="${primaryImage}" alt="${vehicle.year} ${vehicle.make} ${vehicle.model}" loading="lazy" />
        </a>
        ${badgeHtml}
      </div>
      <div class="vehicle-card-body">
        <h3 class="vehicle-title">${vehicle.year} ${vehicle.make} ${vehicle.model}</h3>
        <p class="vehicle-trim">${vehicle.trim}</p>
        <div class="vehicle-meta-row">
          <span class="vehicle-price">${formatCurrency(vehicle.price)}</span>
          <span class="vehicle-mileage">
            <i class="fa-solid fa-road"></i> ${formatNumber(vehicle.mileage)} mi
          </span>
        </div>
        <a href="vehicle-details.html?id=${encodeURIComponent(vehicle.id)}" class="btn btn-primary btn-block">
          View Details
        </a>
      </div>
    `;

    const img = card.querySelector("img");
    img.addEventListener("error", () => {
      img.src = FALLBACK_CAR_SVG;
    });

    return card;
  }

  function initHeroSlideshow() {
    const slides = document.querySelectorAll("#heroSlideshow .hero-slide");
    if (slides.length <= 1) return;

    let current = 0;
    setInterval(() => {
      slides[current].classList.remove("active");
      current = (current + 1) % slides.length;
      slides[current].classList.add("active");
    }, 4000);
  }

  function initHomePage() {
    initHeroSlideshow();
    const featuredGrid = document.getElementById("featuredGrid");
    if (!featuredGrid || typeof INVENTORY_DATA === "undefined") return;

    const featuredVehicles = INVENTORY_DATA.filter((v) => v.featured).slice(0, 4);
    featuredGrid.innerHTML = "";
    featuredVehicles.forEach((vehicle) => {
      featuredGrid.appendChild(createVehicleCard(vehicle));
    });
  }

  function initInventoryPage() {
    const grid = document.getElementById("inventoryGrid");
    const searchInput = document.getElementById("inventorySearch");
    const countEl = document.getElementById("inventoryCount");
    const emptyState = document.getElementById("emptyState");
    const clearBtn = document.getElementById("clearSearchBtn");

    if (!grid || typeof INVENTORY_DATA === "undefined") return;

    function renderList(query = "") {
      const term = query.trim().toLowerCase();
      const filtered = INVENTORY_DATA.filter((v) => {
        const searchable = `${v.year} ${v.make} ${v.model} ${v.trim}`.toLowerCase();
        return searchable.includes(term);
      });

      grid.innerHTML = "";
      if (countEl) {
        countEl.textContent = `Showing ${filtered.length} vehicle${filtered.length === 1 ? "" : "s"}`;
      }

      if (filtered.length === 0) {
        grid.style.display = "none";
        if (emptyState) emptyState.style.display = "block";
      } else {
        grid.style.display = "grid";
        if (emptyState) emptyState.style.display = "none";
        filtered.forEach((vehicle) => grid.appendChild(createVehicleCard(vehicle)));
      }
    }

    renderList();

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        renderList(e.target.value);
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        renderList("");
        searchInput.focus();
      });
    }
  }

  function initDetailsPage() {
    if (typeof INVENTORY_DATA === "undefined" || INVENTORY_DATA.length === 0) return;

    const params = new URLSearchParams(window.location.search);
    const vehicleId = params.get("id");
    const vehicle =
      INVENTORY_DATA.find((v) => v.id === vehicleId) || INVENTORY_DATA[0];

    const fullTitle = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;
    document.title = `${fullTitle} | Solid Motors 3`;

    const breadcrumbTitle = document.getElementById("breadcrumbTitle");
    const heading = document.getElementById("vehicleHeading");
    const subheading = document.getElementById("vehicleSubheading");
    const description = document.getElementById("vehicleDescription");
    const sidebarPrice = document.getElementById("sidebarPrice");

    if (breadcrumbTitle) breadcrumbTitle.textContent = fullTitle;
    if (heading) heading.textContent = fullTitle;
    if (subheading) {
      subheading.textContent = `${vehicle.trim} • ${formatNumber(vehicle.mileage)} miles • ${vehicle.exteriorColor}`;
    }
    if (description) description.textContent = vehicle.description;
    if (sidebarPrice) sidebarPrice.textContent = formatCurrency(vehicle.price);

    // Gallery
    const mainImg = document.getElementById("mainGalleryImg");
    const thumbsContainer = document.getElementById("galleryThumbs");
    const images = vehicle.images && vehicle.images.length ? vehicle.images : [FALLBACK_CAR_SVG];

    if (mainImg) {
      mainImg.src = images[0];
      mainImg.alt = fullTitle;
      mainImg.addEventListener("error", () => {
        mainImg.src = FALLBACK_CAR_SVG;
      });
    }

    if (thumbsContainer) {
      thumbsContainer.innerHTML = "";
      images.forEach((imgUrl, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `thumb-btn ${index === 0 ? "active" : ""}`;
        btn.setAttribute("aria-label", `View photo ${index + 1}`);
        btn.innerHTML = `<img src="${imgUrl}" alt="${fullTitle} thumbnail ${index + 1}" />`;

        const thumbImg = btn.querySelector("img");
        thumbImg.addEventListener("error", () => {
          thumbImg.src = FALLBACK_CAR_SVG;
        });

        btn.addEventListener("click", () => {
          if (mainImg) mainImg.src = imgUrl;
          thumbsContainer.querySelectorAll(".thumb-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
        });

        thumbsContainer.appendChild(btn);
      });
    }

    // Specs
    const specsGrid = document.getElementById("specsGrid");
    if (specsGrid) {
      const specs = [
        { label: "VIN", value: vehicle.vin },
        { label: "Mileage", value: `${formatNumber(vehicle.mileage)} miles` },
        { label: "Engine", value: vehicle.engine },
        { label: "Transmission", value: vehicle.transmission },
        { label: "Drivetrain", value: vehicle.drivetrain },
        { label: "Exterior Color", value: vehicle.exteriorColor },
        { label: "Interior Color", value: vehicle.interiorColor },
        { label: "Fuel Economy / Range", value: vehicle.mpg }
      ];
      specsGrid.innerHTML = specs
        .map(
          (s) => `
          <div class="spec-item">
            <span class="spec-label">${s.label}</span>
            <span class="spec-value">${s.value}</span>
          </div>
        `
        )
        .join("");
    }

    // Features
    const featuresList = document.getElementById("featuresList");
    if (featuresList && Array.isArray(vehicle.features)) {
      featuresList.innerHTML = vehicle.features
        .map((feat) => `<li><i class="fa-solid fa-circle-check"></i><span>${feat}</span></li>`)
        .join("");
    }

    // Monthly Payment Calculator
    const downInput = document.getElementById("calcDownPayment");
    const termSelect = document.getElementById("calcTerm");
    const rateInput = document.getElementById("calcRate");
    const resultEl = document.getElementById("calcMonthlyResult");
    const summaryEl = document.getElementById("calcSummaryText");

    function updateCalculator() {
      if (!downInput || !termSelect || !rateInput || !resultEl) return;

      const downPayment = Math.max(0, Number(downInput.value) || 0);
      const months = Math.max(1, Number(termSelect.value) || 60);
      const apr = Math.max(0, Number(rateInput.value) || 0);
      const principal = Math.max(0, vehicle.price - downPayment);

      let monthly = 0;
      if (principal > 0) {
        if (apr === 0) {
          monthly = principal / months;
        } else {
          const monthlyRate = apr / 100 / 12;
          const factor = Math.pow(1 + monthlyRate, months);
          monthly = (principal * (monthlyRate * factor)) / (factor - 1);
        }
      }

      resultEl.textContent = `${formatCurrency(Math.round(monthly))} / mo`;
      if (summaryEl) {
        summaryEl.textContent = `Financing ${formatCurrency(principal)} over ${months} months at ${apr.toFixed(2)}% APR. Est. excludes tax, title & registration.`;
      }
    }

    [downInput, termSelect, rateInput].forEach((el) => {
      if (el) el.addEventListener("input", updateCalculator);
    });
    updateCalculator();

    // Schedule Test Drive Form
    const tdForm = document.getElementById("testDriveForm");
    const tdFeedback = document.getElementById("tdFeedback");
    if (tdForm && tdFeedback) {
      tdForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("tdName").value.trim();
        const date = document.getElementById("tdDate").value;
        tdFeedback.textContent = `Thank you, ${name}! Your test drive request for the ${fullTitle} on ${date} has been received. We'll call you shortly to confirm.`;
        tdFeedback.classList.add("visible");
        tdForm.reset();
      });
    }
  }

  function initContactPage() {
    const contactForm = document.getElementById("contactForm");
    const contactFeedback = document.getElementById("contactFeedback");
    if (contactForm && contactFeedback) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("contactName").value.trim();
        contactFeedback.textContent = `Thanks for reaching out, ${name}! A Solid Motors 3 specialist will respond shortly, or call us anytime at 484-655-4000.`;
        contactFeedback.classList.add("visible");
        contactForm.reset();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCommon();
    const page = document.body.dataset.page;
    if (page === "home") initHomePage();
    if (page === "inventory") initInventoryPage();
    if (page === "details") initDetailsPage();
    if (page === "contact") initContactPage();
  });
})();
