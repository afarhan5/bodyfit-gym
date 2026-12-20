/* ==========================================================================
   BodyFit Gym Patna — Interactive UI, Smooth Section Scroll, Carousel & Forms
   ========================================================================== */

(function () {
  "use strict";

  const WHATSAPP_NUMBER = "916200458577";

  function sanitizeIndianPhone(raw) {
    const digits = String(raw || "").replace(/\D/g, "");
    if (digits.length === 10 && /^[6-9]/.test(digits)) return digits;
    if (digits.length === 11 && digits.startsWith("0") && /^[6-9]/.test(digits.slice(1))) {
      return digits.slice(1);
    }
    if (digits.length === 12 && digits.startsWith("91") && /^[6-9]/.test(digits.slice(2))) {
      return digits.slice(2);
    }
    return null;
  }

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function scrollToElement(el, extraOffset = 0) {
    if (!el) return;
    const header = document.getElementById("site-header");
    const headerHeight = header ? header.offsetHeight : 74;
    const top = el.getBoundingClientRect().top + window.scrollY - headerHeight - extraOffset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: "smooth",
    });
  }

  // 1. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
  }

  // 2. Program Category Filter + Auto Scroll to Respective Services
  const filterTabs = document.querySelectorAll(".filter-tab");
  const programCards = document.querySelectorAll(".program-card");
  const programsGrid = document.getElementById("programs-grid");

  function applyProgramFilter(category, shouldScroll, fromFooter = false) {
    filterTabs.forEach((btn) => {
      const active = btn.dataset.filter === category;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    let firstVisible = null;
    programCards.forEach((card) => {
      const cats = (card.dataset.category || "").split(/\s+/);
      const visible = category === "all" || cats.includes(category);
      card.classList.toggle("is-hidden", !visible);
      card.classList.toggle("is-highlighted", visible && category !== "all");
      if (visible && !firstVisible) firstVisible = card;
    });

    if (shouldScroll) {
      if (fromFooter) {
        scrollToElement(document.getElementById("programs"), 0);
      } else {
        const scrollTarget = firstVisible || programsGrid || document.getElementById("programs");
        scrollToElement(scrollTarget, 14);
      }
    }
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const category = tab.dataset.filter || "all";
      applyProgramFilter(category, true, false);
    });
  });

  // Footer Popular Services links filter + scroll smoothly up to matching category
  document.querySelectorAll("[data-filter-jump]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const cat = link.getAttribute("data-filter-jump") || "all";
      applyProgramFilter(cat, true, true);
    });
  });

  // 3. Smooth Scroll for All Nav, Footer & Anchor Links (zero gap under sticky header)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    if (anchor.hasAttribute("data-filter-jump")) return;
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();

      if (mobileDrawer && mobileDrawer.classList.contains("is-open")) {
        mobileDrawer.classList.remove("is-open");
        if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
      }

      scrollToElement(target, 0);
    });
  });

  // Pre-select program in trial form from program cards
  document.querySelectorAll("[data-book-program]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const program = btn.getAttribute("data-book-program") || "";
      const select = document.getElementById("trial-program");
      if (select && program) {
        for (const opt of select.options) {
          if (opt.value === program) {
            select.value = program;
            break;
          }
        }
      }
      const bookingSection = document.getElementById("book-trial");
      scrollToElement(bookingSection, 0);
    });
  });

  // 4. Interactive Goal & Membership Track Finder
  const finderState = {
    goal: "fat-loss",
    shift: "morning",
    support: "group",
  };

  const TRACK_COPY = {
    "fat-loss": {
      title: "All-Access 24/7 + HIIT, Zumba & Cardio Burn Track",
      highlights: [
        "Unlimited 24/7 Cardio, Strength & Athletic Floor Access",
        "Monthly package includes Zumba, HIIT, Aerobics, Yoga & MMA variations",
        "Beginner-friendly floor coaching so workouts never feel boring",
      ],
    },
    muscle: {
      title: "24/7 Strength, Free Weights & Hypertrophy Track",
      highlights: [
        "Full squat racks, dumbbells, cable stations & athletic strength machines",
        "Zero-wait late-night or early-morning training flexibility (Open 24 Hours)",
        "Form check & split programming with experienced trainers like Kartik",
      ],
    },
    women: {
      title: "Women's Safe Zone + Dedicated Lady Trainer Track",
      highlights: [
        "Separate space for ladies in a respectful, safe environment",
        "Guidance from our dedicated Lady Trainer plus Yoga, Zumba & Aerobics",
        "Flexible daytime, evening, or comfortable batch timings",
      ],
    },
    stamina: {
      title: "CrossFit, MMA Conditioning & Functional Athletics Track",
      highlights: [
        "High-energy CrossFit, HIIT, Yoga recovery & MMA conditioning mix",
        "Spotless sanitized mats, locker rooms & constantly wiped-down equipment",
        "Structured progression for beginners through intermediate athletes",
      ],
    },
  };

  const SHIFT_LABELS = {
    morning: "Early Morning (5 AM – 9 AM)",
    daytime: "Daytime / Ladies Comfortable Hours (10 AM – 4 PM)",
    evening: "Evening Peak Energy (5 PM – 9 PM)",
    night: "Late Night / 24/7 Shift (9 PM – 5 AM)",
  };

  const SUPPORT_LABELS = {
    group: "All-Inclusive Group Classes (Zumba + Yoga + HIIT + MMA)",
    pt: "1-on-1 Personal Training / Private Lessons",
    nutrition: "Personal Training + Custom Nutrition Consulting",
  };

  function renderFinderResult() {
    const titleEl = document.getElementById("finder-track-title");
    const listEl = document.getElementById("finder-track-list");
    const metaEl = document.getElementById("finder-track-meta");
    const waBtn = document.getElementById("finder-wa-btn");
    if (!titleEl || !listEl || !metaEl || !waBtn) return;

    const base = TRACK_COPY[finderState.goal] || TRACK_COPY["fat-loss"];
    titleEl.textContent = base.title;
    metaEl.textContent = `Shift: ${SHIFT_LABELS[finderState.shift]} · Coaching: ${SUPPORT_LABELS[finderState.support]}`;

    const items = [...base.highlights];
    if (finderState.support === "pt") {
      items.push("Upgrade: Dedicated 1-on-1 Personal Trainer & form accountability");
    } else if (finderState.support === "nutrition") {
      items.push("Upgrade: 1-on-1 Personal Training + Customized Indian Diet & Nutrition Plan");
    }

    listEl.innerHTML = items.map((txt) => `<li>${txt}</li>`).join("");

    const waText =
      `Hi BodyFit Gym Patna! I checked the website and want membership details + a Free Trial for:\n` +
      `• Recommended Track: ${base.title}\n` +
      `• Preferred Timing: ${SHIFT_LABELS[finderState.shift]}\n` +
      `• Coaching Option: ${SUPPORT_LABELS[finderState.support]}\n` +
      `Please share monthly package fees and available trial slots.`;
    waBtn.href = buildWhatsAppUrl(waText);
  }

  document.querySelectorAll(".choice-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const group = pill.dataset.group;
      const value = pill.dataset.value;
      if (!group || !value) return;
      finderState[group] = value;
      document.querySelectorAll(`.choice-pill[data-group="${group}"]`).forEach((btn) => {
        btn.classList.toggle("is-selected", btn === pill);
      });
      renderFinderResult();
    });
  });
  renderFinderResult();

  // 5. Motion Scroll Review Carousel
  const carouselRoot = document.getElementById("review-carousel");
  const track = document.getElementById("carousel-track");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const dotsWrap = document.getElementById("carousel-dots");

  if (carouselRoot && track) {
    const slides = Array.from(track.querySelectorAll(".review-slide"));
    let currentIndex = 0;
    let autoTimer = null;
    let touchStartX = 0;

    function getSlidesPerView() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 640) return 2;
      return 1;
    }

    function getMaxIndex() {
      return Math.max(0, slides.length - getSlidesPerView());
    }

    function buildDots() {
      if (!dotsWrap) return;
      const maxIndex = getMaxIndex();
      dotsWrap.innerHTML = "";
      for (let i = 0; i <= maxIndex; i += 1) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = `carousel-dot${i === currentIndex ? " is-active" : ""}`;
        dot.setAttribute("aria-label", `Go to review group ${i + 1}`);
        dot.addEventListener("click", () => {
          goToSlide(i);
          restartAuto();
        });
        dotsWrap.appendChild(dot);
      }
    }

    function updateCarousel() {
      const maxIndex = getMaxIndex();
      if (currentIndex > maxIndex) currentIndex = 0;
      if (currentIndex < 0) currentIndex = maxIndex;

      const firstSlide = slides[0];
      const slideWidth = firstSlide ? firstSlide.getBoundingClientRect().width : 0;
      const computedStyle = window.getComputedStyle(track);
      const gap = parseFloat(computedStyle.columnGap || computedStyle.gap) || 14;
      const offsetPx = currentIndex * (slideWidth + gap);
      track.style.transform = `translate3d(-${offsetPx}px, 0, 0)`;

      if (dotsWrap) {
        const dots = dotsWrap.querySelectorAll(".carousel-dot");
        dots.forEach((dot, idx) => dot.classList.toggle("is-active", idx === currentIndex));
      }
    }

    function goToSlide(index) {
      const maxIndex = getMaxIndex();
      if (index > maxIndex) {
        currentIndex = 0;
      } else if (index < 0) {
        currentIndex = maxIndex;
      } else {
        currentIndex = index;
      }
      updateCarousel();
    }

    function startAuto() {
      stopAuto();
      autoTimer = window.setInterval(() => {
        goToSlide(currentIndex + 1);
      }, 3600);
    }

    function stopAuto() {
      if (autoTimer) {
        window.clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function restartAuto() {
      startAuto();
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        goToSlide(currentIndex - 1);
        restartAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        goToSlide(currentIndex + 1);
        restartAuto();
      });
    }

    carouselRoot.addEventListener("mouseenter", stopAuto);
    carouselRoot.addEventListener("mouseleave", startAuto);
    carouselRoot.addEventListener("focusin", stopAuto);
    carouselRoot.addEventListener("focusout", startAuto);

    track.addEventListener("touchstart", (e) => {
      stopAuto();
      touchStartX = e.touches[0]?.clientX || 0;
    }, { passive: true });

    track.addEventListener("touchend", (e) => {
      const endX = e.changedTouches[0]?.clientX || 0;
      const delta = endX - touchStartX;
      if (Math.abs(delta) > 40) {
        goToSlide(delta < 0 ? currentIndex + 1 : currentIndex - 1);
      }
      startAuto();
    }, { passive: true });

    window.addEventListener("resize", () => {
      buildDots();
      updateCarousel();
    });

    buildDots();
    updateCarousel();
    startAuto();
  }

  // 6. Webhook Helper
  async function postLeadWebhook(payload) {
    const endpoint = window.BODYFIT_WEBHOOK_URL;
    if (!endpoint) return { delivered: false, reason: "no-endpoint" };
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      return { delivered: res.ok };
    } catch (_) {
      return { delivered: false };
    }
  }

  // 7. Hero Quick Callback Form
  const heroForm = document.getElementById("hero-callback-form");
  const heroStatus = document.getElementById("hero-form-status");
  if (heroForm && heroStatus) {
    heroForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = (document.getElementById("hero-name")?.value || "").trim();
      const phoneRaw = (document.getElementById("hero-phone")?.value || "").trim();
      const goal = document.getElementById("hero-goal")?.value || "Free Trial & Gym Tour";
      const validPhone = sanitizeIndianPhone(phoneRaw);

      if (!name || !validPhone) {
        heroStatus.className = "form-status is-visible error";
        heroStatus.textContent = "Please enter your name and a valid 10-digit Indian mobile number.";
        return;
      }

      await postLeadWebhook({
        source: "hero-callback",
        name,
        phone: `91${validPhone}`,
        goal,
        timestamp: new Date().toISOString(),
      });

      const waLink = buildWhatsAppUrl(
        `Hi BodyFit Gym! My name is ${name} (${validPhone}). I'd like to enquire about ${goal} & book a Free Trial at Bailey Road.`
      );
      heroStatus.className = "form-status is-visible success";
      heroStatus.innerHTML = `Thanks <strong>${name}</strong>! Your callback request is logged. <a href="${waLink}" target="_blank" rel="noopener" style="text-decoration:underline;color:#c8f135;">Tap here to confirm instantly on WhatsApp →</a>`;
      heroForm.reset();
    });
  }

  // 8. Full 60-Second Free Trial & Gym Tour Booking Form
  const trialForm = document.getElementById("trial-booking-form");
  const trialStatus = document.getElementById("trial-form-status");
  if (trialForm && trialStatus) {
    const dateInput = document.getElementById("trial-date");
    if (dateInput && !dateInput.value) {
      const today = new Date();
      dateInput.min = today.toISOString().split("T")[0];
      dateInput.value = today.toISOString().split("T")[0];
    }

    trialForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = (document.getElementById("trial-name")?.value || "").trim();
      const phoneRaw = (document.getElementById("trial-phone")?.value || "").trim();
      const program = document.getElementById("trial-program")?.value || "24/7 Gym + Group Classes";
      const slot = document.getElementById("trial-slot")?.value || "Early Morning (5 AM - 9 AM)";
      const date = document.getElementById("trial-date")?.value || "Today";
      const notes = (document.getElementById("trial-notes")?.value || "").trim();
      const validPhone = sanitizeIndianPhone(phoneRaw);

      if (!name || !validPhone) {
        trialStatus.className = "form-status booking-status-light is-visible error";
        trialStatus.textContent = "Please provide your full name and a valid 10-digit WhatsApp/mobile number.";
        return;
      }

      await postLeadWebhook({
        source: "free-trial-scheduler",
        name,
        phone: `91${validPhone}`,
        program,
        slot,
        date,
        notes,
        timestamp: new Date().toISOString(),
      });

      const waUrl = buildWhatsAppUrl(
        `Hi BodyFit Gym (Bailey Rd, Patna)! I'd like to confirm my Free Trial Pass:\n` +
          `• Name: ${name}\n` +
          `• Mobile: ${validPhone}\n` +
          `• Program: ${program}\n` +
          `• Date & Slot: ${date} (${slot})\n` +
          (notes ? `• Goal/Note: ${notes}` : "")
      );

      trialStatus.className = "form-status booking-status-light is-visible success";
      trialStatus.innerHTML =
        `Free Trial Pass reserved for <strong>${name}</strong> on <strong>${date}</strong> (${slot}). ` +
        `<a href="${waUrl}" target="_blank" rel="noopener" style="font-weight:700;text-decoration:underline;color:#065f46;">Send Pass Confirmation on WhatsApp →</a>`;
      trialForm.reset();
    });
  }

  // 9. FAQ Accordion (All closed initially)
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(isOpen));
      const icon = trigger.querySelector(".faq-icon");
      if (icon) icon.textContent = isOpen ? "−" : "+";
    });
  });
})();
