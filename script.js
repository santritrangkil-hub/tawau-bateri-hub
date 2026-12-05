// Tawau Bateri Hub - language switch and order form
(function () {
  "use strict";

  var STRINGS = {
    en: {
      skip: "Skip to main content",
      tagline: "A Life of Journey",
      navServices: "Services",
      navOrder: "Order",
      navFaq: "FAQ",
      navContact: "Contact",
      heroEyebrow: "Tawau, Sabah",
      heroTitle: "Need a New Battery?",
      heroLead: "Battery replacement and roadside help, wherever you are in Tawau.",
      heroCta: "Order Now",
      orderTitle: "Order in 3 steps",
      plateLabel: "Vehicle Registration Number",
      plateHelp: "Example: SAB1234",
      phoneLabel: "Phone Number",
      orderBtn: "Request Service",
      servicesTitle: "Our Services",
      svc1Title: "Battery Replacement",
      svc1Text: "New battery fitted at your location, with a quick check of your charging system.",
      svc2Title: "Jump Start",
      svc2Text: "Get your car started again quickly when the battery is flat.",
      svc3Title: "Towing",
      svc3Text: "Safe towing to the nearest workshop when your car cannot be repaired on the spot.",
      svc4Title: "Tyre Repair",
      svc4Text: "Puncture repair and tyre replacement.",
      svc5Title: "Car Locksmith",
      svc5Text: "Help when you are locked out of your car.",
      svc6Title: "Fuel Top-up",
      svc6Text: "Fuel delivered when you run out on the road.",
      priceNote: "Prices are confirmed by phone before any work starts.",
      trustTitle: "Why Choose Us",
      trust1: "Clear prices, stated before work starts",
      trust2: "Service on the road, at your location",
      trust3: "Local team that knows Tawau and nearby towns",
      contactTitle: "Contact Us",
      contactText: "Call or WhatsApp us any time.",
      phoneWord: "Phone",
      faqTitle: "Questions",
      faq1q: "How quickly can you come?",
      faq1a: "We aim to reach you quickly. Arrival times depend on your location and availability.",
      faq2q: "How do I order?",
      faq2a: "Enter your vehicle registration number and phone number above, then press the button.",
      faq3q: "Can I see the price first?",
      faq3a: "Yes. We confirm the price by phone before any work starts.",
      footerRights: "All rights reserved.",
      footerTerms: "Service area and conditions apply.",
      errPlate: "Please enter your vehicle registration number.",
      errPhone: "Please enter a valid phone number.",
      okMsg: "Thank you. We will call you shortly to confirm your service."
    },
    ms: {
      skip: "Langkau ke kandungan utama",
      tagline: "Satu Perjalanan Hidup",
      navServices: "Perkhidmatan",
      navOrder: "Tempah",
      navFaq: "Soalan",
      navContact: "Hubungi",
      heroEyebrow: "Tawau, Sabah",
      heroTitle: "Perlukan Bateri Baharu?",
      heroLead: "Penggantian bateri dan bantuan jalan raya di mana sahaja di Tawau.",
      heroCta: "Tempah Sekarang",
      orderTitle: "Tempah dalam 3 langkah",
      plateLabel: "Nombor Pendaftaran Kenderaan",
      plateHelp: "Contoh: SAB1234",
      phoneLabel: "Nombor Telefon",
      orderBtn: "Mohon Perkhidmatan",
      servicesTitle: "Perkhidmatan Kami",
      svc1Title: "Penggantian Bateri",
      svc1Text: "Bateri baharu dipasang di lokasi anda, dengan semakan cepat sistem pengecas.",
      svc2Title: "Bantuan Hidupkan Enjin",
      svc2Text: "Hidupkan semula kereta anda dengan cepat apabila bateri habis.",
      svc3Title: "Tunda Kereta",
      svc3Text: "Tunda dengan selamat ke bengkel terdekat jika kereta tidak boleh dibaiki di tempat.",
      svc4Title: "Pembaikan Tayar",
      svc4Text: "Pembaikan pancit dan penggantian tayar.",
      svc5Title: "Bantuan Kunci Kereta",
      svc5Text: "Bantuan apabila anda tertutup di luar kereta.",
      svc6Title: "Isi Minyak",
      svc6Text: "Minyak dihantar apabila kehabisan minyak di jalan.",
      priceNote: "Harga disahkan melalui telefon sebelum sebarang kerja dimulakan.",
      trustTitle: "Mengapa Pilih Kami",
      trust1: "Harga jelas, dinyatakan sebelum kerja bermula",
      trust2: "Perkhidmatan di jalan, di lokasi anda",
      trust3: "Pasukan tempatan yang mengenali Tawau dan pekan sekitar",
      contactTitle: "Hubungi Kami",
      contactText: "Telefon atau WhatsApp kami pada bila-bila masa.",
      phoneWord: "Telefon",
      faqTitle: "Soalan Lazim",
      faq1q: "Sepantas mana anda boleh datang?",
      faq1a: "Kami berusaha sampai dengan cepat. Masa ketibaan bergantung pada lokasi dan ketersediaan anda.",
      faq2q: "Bagaimana saya membuat tempahan?",
      faq2a: "Masukkan nombor pendaftaran kenderaan dan nombor telefon anda di atas, kemudian tekan butang.",
      faq3q: "Bolehkah saya lihat harga dahulu?",
      faq3a: "Boleh. Kami sahkan harga melalui telefon sebelum sebarang kerja dimulakan.",
      footerRights: "Hak cipta terpelihara.",
      footerTerms: "Kawasan perkhidmatan dan syarat terpakai.",
      errPlate: "Sila masukkan nombor pendaftaran kenderaan anda.",
      errPhone: "Sila masukkan nombor telefon yang sah.",
      okMsg: "Terima kasih. Kami akan menghubungi anda sebentar lagi untuk mengesahkan perkhidmatan."
    }
  };

  var currentLang = "en";

  function applyLang(lang) {
    if (!STRINGS[lang]) lang = "en";
    currentLang = lang;
    var dict = STRINGS[lang];

    document.documentElement.setAttribute("lang", lang === "ms" ? "ms" : "en");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (el.dataset.orig === undefined) el.dataset.orig = el.textContent;
      if (lang === "en") el.textContent = el.dataset.orig;
      else if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try { localStorage.setItem("tbh-lang", lang); } catch (e) { /* storage may be blocked */ }
  }

  function setError(input, errorEl, message) {
    if (message) {
      errorEl.textContent = message;
      errorEl.hidden = false;
      input.setAttribute("aria-invalid", "true");
    } else {
      errorEl.textContent = "";
      errorEl.hidden = true;
      input.removeAttribute("aria-invalid");
    }
  }

  function init() {
    // Language buttons
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-lang"));
      });
    });

    // Starting language: saved choice, else browser language
    var saved = null;
    try { saved = localStorage.getItem("tbh-lang"); } catch (e) { /* ignore */ }
    var browser = (navigator.language || "en").slice(0, 2);
    applyLang(saved || (browser === "ms" || browser === "id" ? "ms" : "en"));

    // Footer year
    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    // Order form validation
    var form = document.getElementById("order");
    var plate = document.getElementById("plate");
    var plateError = document.getElementById("plate-error");
    var phone = document.getElementById("phone");
    var status = document.getElementById("order-status");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var dict = STRINGS[currentLang];
      var plateValue = plate.value.trim().toUpperCase().replace(/\s+/g, "");
      var phoneValue = phone.value.replace(/[\s-]/g, "");
      var ok = true;

      if (plateValue.length < 3) {
        setError(plate, plateError, dict.errPlate);
        plate.focus();
        ok = false;
      } else {
        setError(plate, plateError, "");
      }

      if (!/^(\+?60|0)\d{8,10}$/.test(phoneValue)) {
        phone.setAttribute("aria-invalid", "true");
        status.textContent = dict.errPhone;
        if (ok) phone.focus();
        ok = false;
      } else {
        phone.removeAttribute("aria-invalid");
      }

      if (!ok) return;

      var msg = "Booking request\nVehicle: " + plateValue + "\nPhone: " + phoneValue;
      window.open("https://wa.me/60143244214?text=" + encodeURIComponent(msg), "_blank", "noopener");
      status.textContent = dict.okMsg;
      form.reset();
    });

    plate.addEventListener("input", function () {
      if (plate.value.trim().length >= 3) setError(plate, plateError, "");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

// Learning centre: voltage check, symptom quiz, scroll reveal
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var volt = document.getElementById("volt");
  var voltVal = document.getElementById("volt-val");
  var voltStatus = document.getElementById("volt-status");
  if (volt) {
    var updateVolt = function () {
      var v = parseFloat(volt.value);
      voltVal.textContent = v.toFixed(1) + " V";
      var label, cls;
      if (v >= 12.6) { label = "Healthy"; cls = "good"; }
      else if (v >= 12.4) { label = "Normal"; cls = "good"; }
      else if (v >= 12.2) { label = "Weak: get it tested soon"; cls = "ok"; }
      else { label = "Very weak: call us now"; cls = "bad"; }
      voltStatus.textContent = label;
      voltStatus.className = "status-pill " + cls;
    };
    volt.addEventListener("input", updateVolt);
    updateVolt();
  }

  var quizBtn = document.getElementById("quiz-btn");
  var quizResult = document.getElementById("quiz-result");
  if (quizBtn) {
    quizBtn.addEventListener("click", function () {
      var ticked = document.querySelectorAll('input[name="sym"]:checked').length;
      if (ticked === 0) {
        quizResult.textContent = "No signs ticked. Still check your battery every 6 months.";
      } else if (ticked <= 2) {
        quizResult.textContent = "Some signs. Get the battery tested soon.";
      } else {
        quizResult.textContent = "Several signs. Please get it tested now, or WhatsApp us.";
      }
    });
  }

  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }
})();
