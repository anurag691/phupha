(() => {
  "use strict";

  const CONTACT_PHONE = "919716548326";
  const CONTACT_EMAIL = "kridhastropoint@gmail.com";

  // Course curriculum database aligned with Dr. Dev Tiwari's four disciplines
  const COURSE_CATALOG = {
    astrology: {
      eyebrow: "Jyotish Shastra · Live Program",
      title: "Astrology Course (Jyotish)",
      duration: "2 – 5 Months",
      level: "Basic · Advanced · Professional",
      format: "Live Interactive (Practical + Theory)",
      selectValue: "Astrology Course (Jyotish Shastra)",
      summary:
        "A structured journey into Vedic Jyotish designed so you can interpret a Janma Kundali with confidence rather than relying on automated software summaries.",
      modules: [
        "Panchang fundamentals, 12 Rashis (signs), 9 Grahas (planets), and their natural & functional karakas.",
        "The 12 Bhavas (houses), Lagna strength, planetary aspects (Drishti), exaltation, debilitation, and combustion.",
        "27 Nakshatras & padas: decoding personality, emotional patterns, and finer karmic triggers.",
        "Divisional charts (Vargas) with emphasis on Navamsha (D-9) and Dashamsha (D-10) for marriage and career.",
        "Vimshottari Mahadasha, Antardasha, and Gochar (transits) to time real-world events accurately.",
        "Live Kundali practicum, Gun Milan compatibility, and ethical, non-superstitious Vedic remedies."
      ]
    },
    numerology: {
      eyebrow: "Ank Jyotish · Live Program",
      title: "Numerology Course (Ank Jyotish)",
      duration: "2 – 4 Months",
      level: "Basic · Advanced · Professional",
      format: "Live Interactive (Practical + Theory)",
      selectValue: "Numerology Course (Ank Jyotish)",
      summary:
        "Learn how numbers from 1 to 9 carry planetary archetypes and how to convert any date of birth and name into a structured, practical reading.",
      modules: [
        "Planetary rulership of numbers 1–9, Mulank (Driver), Bhagyank (Conductor), and Kua number calculations.",
        "Constructing and interpreting the Lo Shu Grid: mental, emotional, practical, and willpower planes.",
        "Impact of missing and repeating numbers, Raj Yogas in the grid, and remedies through daily habits.",
        "Chaldean & Pythagorean name vibration analysis for personal names, newborns, and business brands.",
        "Evaluating mobile numbers, vehicle registration numbers, and house numbers for harmony.",
        "Personal Year, Month, and Day cycles for timing career shifts, launches, and major commitments."
      ]
    },
    vastu: {
      eyebrow: "Vastu Shastra · Live Program",
      title: "Vastu Course (Spatial Alignment)",
      duration: "2 – 4 Months",
      level: "Basic · Advanced · Professional",
      format: "Live Interactive (Practical + Theory)",
      selectValue: "Vastu Course (Vastu Shastra)",
      summary:
        "Master floor-plan diagnostics zone by zone so you can evaluate apartments, independent homes, offices, and commercial sites without suggesting needless demolition.",
      modules: [
        "Foundations of Pancha Tatva (Earth, Water, Fire, Air, Space) and Vastu Purusha Mandala.",
        "Degree-accurate compass mapping: 8 cardinal/intercardinal directions and the 16 Vastu zones.",
        "Entrance analysis (32 Pada system) and assessing auspicious vs. draining main door placements.",
        "Ideal placement and corrections for kitchen, master bedroom, pooja room, study, toilets, and Brahmasthan.",
        "Commercial, office, clinic, and plot Vastu: cash flow, leadership zone, and staff productivity.",
        "Practical non-structural remedies using elemental balancing, colors, metals, and space decluttering."
      ]
    },
    palmistry: {
      eyebrow: "Hastrekha Vigyan · Live Program",
      title: "Palmistry Course (Hastrekha)",
      duration: "2 – 4 Months",
      level: "Basic · Advanced · Professional",
      format: "Live Interactive (Practical + Theory)",
      selectValue: "Palmistry Course (Hastrekha)",
      summary:
        "Study the human hand as a living map of temperament and timing—learning classical Indian Samudrika Shastra alongside structured observation.",
      modules: [
        "Hand classification (Earth, Air, Fire, Water shapes), palm texture, thumb angles, and finger proportions.",
        "Evaluating the 9 planetary mounts (Jupiter, Saturn, Sun, Mercury, Mars, Moon, Venus, Rahu, Ketu).",
        "Major lines in depth: Life Line, Head Line, Heart Line, Fate Line, Sun Line, and Health/Mercury Line.",
        "Minor lines, marriage/relationship indicators, travel lines, and auspicious marks (Lotus, Fish, Trident, Swastika).",
        "Timing events accurately along major lines and comparing active vs. passive hands.",
        "Cross-verifying palm readings with Kundali and birth-date observations during live case practice."
      ]
    }
  };

  const CONSULTATION_OPTIONS = [
    "Jyotish (Vedic Astrology)",
    "Ank Jyotish (Numerology)",
    "Vastu Shastra",
    "Hastrekha (Palmistry)",
    "Combined Horoscope + Vastu"
  ];

  const COURSE_OPTIONS = [
    "Astrology Course (Jyotish Shastra)",
    "Numerology Course (Ank Jyotish)",
    "Vastu Course (Vastu Shastra)",
    "Palmistry Course (Hastrekha)",
    "Combo / All 4 Vedic Sciences"
  ];

  // Elements
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const filterPills = document.querySelectorAll(".filter-pill");
  const courseCards = document.querySelectorAll(".course-card");

  const modal = document.getElementById("courseModal");
  const modalClose = document.getElementById("modalClose");
  const modalEyebrow = document.getElementById("modalEyebrow");
  const modalTitle = document.getElementById("modalTitle");
  const modalMeta = document.getElementById("modalMeta");
  const modalSummary = document.getElementById("modalSummary");
  const modalModules = document.getElementById("modalModules");
  const modalEnrollBtn = document.getElementById("modalEnrollBtn");
  const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");

  const deskTabs = document.querySelectorAll(".desk-tab");
  const inquiryForm = document.getElementById("inquiryForm");
  const topicLabel = document.getElementById("topicLabel");
  const topicSelect = document.getElementById("topicSelect");
  const notesLabel = document.getElementById("notesLabel");
  const notesInput = document.getElementById("notes");
  const emailBtn = document.getElementById("emailBtn");
  const formFeedback = document.getElementById("formFeedback");

  let activeDeskMode = "consultation";

  // Set current year in footer
  const yearEl = document.getElementById("yearNow");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky header shadow
  window.addEventListener(
    "scroll",
    () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    },
    { passive: true }
  );

  // Mobile navigation
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "Close" : "Menu";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "Menu";
      });
    });
  }

  // Course filter pills
  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const target = pill.getAttribute("data-filter");
      filterPills.forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");

      courseCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = target === "all" || category === target;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // Switch Inquiry Desk mode
  function setDeskMode(mode, preselectValue) {
    activeDeskMode = mode;
    deskTabs.forEach((tab) => {
      tab.classList.toggle("is-active", tab.getAttribute("data-mode") === mode);
    });

    const options = mode === "course" ? COURSE_OPTIONS : CONSULTATION_OPTIONS;
    topicSelect.innerHTML = "";
    options.forEach((opt) => {
      const optionEl = document.createElement("option");
      optionEl.value = opt;
      optionEl.textContent = opt;
      topicSelect.appendChild(optionEl);
    });

    if (mode === "course") {
      topicLabel.textContent = "Course Program";
      notesLabel.textContent = "Background / Preferred Batch Timing (Optional)";
      notesInput.placeholder =
        "Mention if you prefer weekday or weekend live batches, online or Sector 75 Faridabad classes.";
    } else {
      topicLabel.textContent = "Consultation Discipline";
      notesLabel.textContent = "Birth Details / Brief Question (Optional)";
      notesInput.placeholder =
        "Share Date, Time & Place of Birth for Kundali readings, or mention your query.";
    }

    if (preselectValue && options.includes(preselectValue)) {
      topicSelect.value = preselectValue;
    }
  }

  deskTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setDeskMode(tab.getAttribute("data-mode"));
    });
  });

  // Practice card preselection links
  document.querySelectorAll("[data-preselect]").forEach((el) => {
    el.addEventListener("click", () => {
      setDeskMode("consultation", el.getAttribute("data-preselect"));
    });
  });

  // Course card quick enroll links
  document.querySelectorAll("[data-enroll-course]").forEach((el) => {
    el.addEventListener("click", () => {
      setDeskMode("course", el.getAttribute("data-enroll-course"));
    });
  });

  // Course Syllabus Modal
  function openCourseModal(courseKey) {
    const course = COURSE_CATALOG[courseKey];
    if (!course || !modal) return;

    modalEyebrow.textContent = course.eyebrow;
    modalTitle.textContent = course.title;
    modalMeta.innerHTML = `
      <span><strong>Duration:</strong> ${course.duration}</span>
      <span><strong>Level:</strong> ${course.level}</span>
      <span><strong>Format:</strong> ${course.format}</span>
    `;
    modalSummary.textContent = course.summary;

    modalModules.innerHTML = "";
    course.modules.forEach((mod) => {
      const li = document.createElement("li");
      li.textContent = mod;
      modalModules.appendChild(li);
    });

    modalEnrollBtn.setAttribute("data-modal-course", course.selectValue);
    const waText = encodeURIComponent(
      `Namaste Dr. Dev Tiwari, I would like to know the upcoming batch dates and fee details for the ${course.title} at Kridha Astro Point.`
    );
    modalWhatsappBtn.href = `https://wa.me/${CONTACT_PHONE}?text=${waText}`;

    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeCourseModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-course-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCourseModal(btn.getAttribute("data-course-modal"));
    });
  });

  if (modalEnrollBtn) {
    modalEnrollBtn.addEventListener("click", () => {
      const selectedCourse = modalEnrollBtn.getAttribute("data-modal-course");
      closeCourseModal();
      setDeskMode("course", selectedCourse);
    });
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeCourseModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCourseModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
      closeCourseModal();
    }
  });

  // Build formatted inquiry payload
  function buildInquiryMessage() {
    const fullName = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const topic = topicSelect.value;
    const mode = document.getElementById("sessionMode").value;
    const notes = notesInput.value.trim();

    if (!fullName || !phone) {
      formFeedback.textContent = "Please enter your name and phone number so we can respond.";
      formFeedback.style.color = "#8e1919";
      return null;
    }

    const headerLine =
      activeDeskMode === "course"
        ? "Namaste Dr. Dev Tiwari, I would like to enroll / inquire about a course at Kridha Astro Point."
        : "Namaste Dr. Dev Tiwari, I would like to request a consultation at Kridha Astro Point.";

    const lines = [
      headerLine,
      "",
      `Name: ${fullName}`,
      `Phone: ${phone}`,
      `${activeDeskMode === "course" ? "Course" : "Discipline"}: ${topic}`,
      `Preferred Mode: ${mode}`
    ];

    if (notes) {
      lines.push(`Details / Notes: ${notes}`);
    }

    return {
      subject:
        activeDeskMode === "course"
          ? `Course Inquiry: ${topic} — ${fullName}`
          : `Consultation Request: ${topic} — ${fullName}`,
      body: lines.join("\n")
    };
  }

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const payload = buildInquiryMessage();
      if (!payload) return;

      const waUrl = `https://wa.me/${CONTACT_PHONE}?text=${encodeURIComponent(payload.body)}`;
      formFeedback.textContent =
        "Opening WhatsApp with your formatted inquiry for +91 97165 48326...";
      formFeedback.style.color = "#2f5d34";
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  if (emailBtn) {
    emailBtn.addEventListener("click", () => {
      const payload = buildInquiryMessage();
      if (!payload) return;

      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        payload.subject
      )}&body=${encodeURIComponent(payload.body)}`;
      formFeedback.textContent = `Opening your email client addressed to ${CONTACT_EMAIL}...`;
      formFeedback.style.color = "#2f5d34";
      window.location.href = mailtoUrl;
    });
  }
})();

