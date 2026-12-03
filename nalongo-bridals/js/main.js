/* Nalongo Bridals custom JavaScript. UI inspiration adapted (not copied) from
   https://github.com/edkaydev/claude-frontend-skills and
   https://github.com/edkaydev/material-design-3-ui-skill.
   Google Fonts and Font Awesome 6 Free are linked in the HTML pages.
   Vanilla ES6 only; no external JavaScript libraries are used. AI-assisted
   draft generated using ChatGPT (OpenAI); student review, adaptation and
   disclosure are required. */

/* Add direct, approved public image URLs here. Empty slots use local SVG art. */
const CLIENT_IMAGES = {
  heroBride: "",
  gownBallgown: "",
  gownPlusSize: "",
  gomesiKwanjula: "",
  gomesiKukyala: "",
  muslimBridal: "",
  bridesmaidsSet: "",
  accessoriesSet: ""
};

/* Configure only after the client approves the destination inbox. */
const SITE_CONFIG = {
  web3formsKey: "", // Add the verified Web3Forms access key for email delivery.
  clientEmail: "", // Optional: add only an email supplied by the client.
  whatsappNumber: "256754449839"
};

/* Format numbers as Ugandan shillings. */
function formatUGX(amount) {
  return `UGX ${Math.round(amount).toLocaleString("en-UG")}`;
}

/* Keep the footer year up to date. */
function setCurrentYear() {
  document.querySelectorAll("[data-current-year]").forEach((item) => {
    item.textContent = String(new Date().getFullYear());
  });
}

/* Open and close the mobile navigation with an accessible button state. */
function initialiseMobileNavigation() {
  const button = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-navigation");
  if (!button || !navigation) return;

  button.addEventListener("click", () => {
    const opening = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(opening));
    navigation.classList.toggle("is-open", opening);
  });
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      button.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    });
  });
}

/* Prefer client-approved image URLs, but restore local SVG art on failure. */
function initialiseClientImages() {
  document.querySelectorAll("img[data-image-key]").forEach((image) => {
    const fallback = image.dataset.fallback || image.getAttribute("src");
    const clientUrl = CLIENT_IMAGES[image.dataset.imageKey];
    image.addEventListener("error", () => {
      if (image.getAttribute("src") !== fallback) image.setAttribute("src", fallback);
    });
    image.setAttribute("src", clientUrl && clientUrl.trim() ? clientUrl.trim() : fallback);
  });
}

/* Filter product cards and recalculate the displayed illustrative hire/buy price. */
function initialiseCollectionFilters() {
  const cards = Array.from(document.querySelectorAll("[data-product-card]"));
  if (!cards.length) return;
  const categoryButtons = document.querySelectorAll("[data-category-filter]");
  const modeButtons = document.querySelectorAll("[data-mode]");
  const status = document.querySelector("[data-filter-status]");
  const empty = document.querySelector("[data-empty-filter]");
  const reset = document.querySelector("[data-reset-filters]");
  let category = "all";
  let mode = "hire";

  /* Change one card's displayed values when the visitor changes mode. */
  function updateCard(card) {
    const isHire = mode === "hire";
    const price = Number(isHire ? card.dataset.hirePrice : card.dataset.buyPrice);
    const deposit = Number(card.dataset.deposit);
    card.querySelector("[data-price-label]").textContent = isHire ? "Illustrative hire estimate" : "Illustrative purchase estimate";
    card.querySelector("[data-product-price]").textContent = Number.isFinite(price) ? formatUGX(price) : "Enquire for price";
    card.querySelector("[data-product-note]").textContent = isHire ? `Sample deposit: ${formatUGX(deposit)} · confirm terms` : "Sample amount only · confirm current price";
    card.querySelector("[data-availability]").textContent = isHire ? "Ask about hire dates" : "Ask about size & stock";
  }

  /* Apply the category and mode together so both controls remain independent. */
  function applyFilters() {
    let count = 0;
    cards.forEach((card) => {
      const matches = category === "all" || card.dataset.category === category;
      card.hidden = !matches;
      if (matches) { count += 1; updateCard(card); }
    });
    if (status) status.textContent = `Showing ${count} ${category === "all" ? "pieces" : category} · ${mode === "hire" ? "Hire" : "Buy"} estimates`;
    if (empty) empty.hidden = count > 0;
  }

  categoryButtons.forEach((button) => button.addEventListener("click", () => {
    category = button.dataset.categoryFilter;
    categoryButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    applyFilters();
  }));
  modeButtons.forEach((button) => button.addEventListener("click", () => {
    mode = button.dataset.mode;
    modeButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    applyFilters();
  }));
  if (reset) reset.addEventListener("click", () => {
    category = "all";
    categoryButtons.forEach((item) => {
      const active = item.dataset.categoryFilter === "all";
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    applyFilters();
  });
  applyFilters();
}

/* Calculate the sample trousseau receipt and create its WhatsApp quote link. */
function initialiseTrousseauEstimator() {
  const form = document.querySelector("#estimator-form");
  if (!form) return;
  const ceremonyPlans = {
    kukyala: { label: "Kukyala", hire: 420000, buy: 900000, enquiry: "Block U · traditional styling" },
    kwanjula: { label: "Kwanjula", hire: 650000, buy: 1450000, enquiry: "Block U · Gomesi & traditional styling" },
    wedding: { label: "Church / civil wedding", hire: 560000, buy: 1280000, enquiry: "Block S · bridal gown enquiry" },
    combo: { label: "Kwanjula + wedding", hire: 1050000, buy: 2350000, enquiry: "Ask the team to coordinate both collections" }
  };
  const deliveryPlans = {
    pickup: { label: "Kampala shop pickup", fee: 0, timing: "Confirm collection arrangements" },
    central: { label: "Central Region", fee: 10000, timing: "Sample window: 1–2 days" },
    western: { label: "Western Uganda", fee: 18000, timing: "Sample window: 2–4 days" },
    eastern: { label: "Eastern Uganda", fee: 15000, timing: "Sample window: 2–4 days" },
    northern: { label: "Northern Uganda", fee: 22000, timing: "Sample window: 3–5 days" }
  };
  const ceremonyInput = document.querySelector("#ceremony-type");
  const countInput = document.querySelector("#bridesmaid-count");
  const countOutput = document.querySelector("#bridesmaid-count-output");
  const deliveryInput = document.querySelector("#delivery-zone");
  const modeInputs = document.querySelectorAll('input[name="purchase-mode"]');
  const quoteLink = document.querySelector("#quote-whatsapp");

  /* Rebuild the receipt whenever a form input changes. */
  function updateReceipt() {
    const ceremony = ceremonyPlans[ceremonyInput.value] || ceremonyPlans.kwanjula;
    const delivery = deliveryPlans[deliveryInput.value] || deliveryPlans.pickup;
    const mode = Array.from(modeInputs).find((input) => input.checked)?.value || "hire";
    const count = Number(countInput.value);
    const mainAmount = mode === "hire" ? ceremony.hire : ceremony.buy;
    const unitAmount = mode === "hire" ? 75000 : 165000;
    const bridesmaidAmount = count * unitAmount;
    const total = mainAmount + bridesmaidAmount + delivery.fee;
    const blockAdvice = ceremony.enquiry;

    countOutput.textContent = `${count} ${count === 1 ? "person" : "people"}`;
    document.querySelector("#receipt-event").textContent = ceremony.label;
    document.querySelector("#receipt-mode").textContent = mode === "hire" ? "Hire · Zipangisa" : "Buy · Zigula";
    document.querySelector("#receipt-lines").innerHTML = [
      `<div><span>Main occasion outfit plan</span><strong>${formatUGX(mainAmount)}</strong></div>`,
      `<div><span>Bridesmaids · ${count} × ${formatUGX(unitAmount)}</span><strong>${formatUGX(bridesmaidAmount)}</strong></div>`,
      `<div><span>${delivery.label}</span><strong>${formatUGX(delivery.fee)}</strong></div>`
    ].join("");
    document.querySelector("#receipt-total").textContent = formatUGX(total);
    document.querySelector("#receipt-block").textContent = blockAdvice;
    document.querySelector("#receipt-delivery").textContent = `${delivery.label} · ${delivery.timing}`;

    const message = [
      "Hello Nalongo Bridals, please help me confirm this occasion plan.",
      `Ceremony: ${ceremony.label}`,
      `Preference: ${mode === "hire" ? "Hire (Zipangisa)" : "Buy (Zigula)"}`,
      `Bridesmaids: ${count}`,
      `Destination: ${delivery.label}`,
      `Illustrative estimate: ${formatUGX(total)}`,
      `Suggested enquiry: ${blockAdvice}`,
      "Please confirm actual prices, stock, deposits and delivery before I decide."
    ].join("\n");
    quoteLink.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }
  form.addEventListener("input", updateReceipt);
  form.addEventListener("change", updateReceipt);
  form.addEventListener("submit", (event) => { event.preventDefault(); updateReceipt(); });
  updateReceipt();
}

/* Advise customers to contact the shop according to the time to their event. */
function initialiseFittingReadiness() {
  const dateInput = document.querySelector("#event-date");
  const button = document.querySelector("#check-readiness");
  const result = document.querySelector("#readiness-result");
  if (!dateInput || !button || !result) return;
  const today = new Date();
  const todayLocal = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  dateInput.min = new Date(todayLocal.getTime() - todayLocal.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  button.addEventListener("click", () => {
    if (!dateInput.value) {
      result.innerHTML = '<i class="fa-regular fa-calendar" aria-hidden="true"></i><p>Please select your occasion date first.</p>';
      return;
    }
    const selected = new Date(`${dateInput.value}T00:00:00`);
    const days = Math.ceil((selected.getTime() - todayLocal.getTime()) / 86400000);
    let advice;
    if (days < 0) advice = "That date has passed. Contact the team with your updated event date.";
    else if (days <= 28) advice = "Your occasion is close. Contact the shop now and ask what ready-to-wear options and fitting slots are available. Custom tailoring may not fit this timeline.";
    else if (days <= 56) advice = "Your occasion is approaching. Arrange a fitting as soon as possible and confirm sizes, alterations and collection dates.";
    else advice = "You have a useful planning window. Start your enquiry, compare buy and hire terms, and book a fitting early.";
    result.innerHTML = `<i class="fa-regular fa-calendar-check" aria-hidden="true"></i><p><strong>${days < 0 ? "Date check" : `${days} days to go`}</strong><br>${advice}</p>`;
  });
}

/* Make a plain-text message from the contact form fields. */
function buildContactMessage(data) {
  return [
    "Hello Nalongo Bridals, I would like to make an enquiry.",
    `Name: ${String(data.get("name") || "").trim()}`,
    `Phone: ${String(data.get("phone") || "").trim()}`,
    `Email: ${String(data.get("email") || "Not provided").trim()}`,
    `Occasion: ${String(data.get("event") || "Occasion enquiry").trim()}`,
    `Event date: ${String(data.get("event_date") || "Not specified").trim()}`,
    `Message: ${String(data.get("message") || "").trim()}`
  ].join("\n");
}

/* Send email through Web3Forms when configured; otherwise offer WhatsApp.
   WhatsApp requires the visitor to open the draft and press Send. */
function initialiseContactForm() {
  const form = document.querySelector("#contact-form");
  const result = document.querySelector("#form-result");
  const actions = document.querySelector("#form-fallback-actions");
  const whatsapp = document.querySelector("#fallback-whatsapp");
  const email = document.querySelector("#fallback-email");
  const submit = document.querySelector("#contact-submit");
  if (!form || !result || !actions || !whatsapp) return;
  let latestMessage = "";

  /* Show the WhatsApp hand-off without claiming that an email was sent. */
  function showFallback(message, visitorEmail) {
    result.hidden = false;
    result.textContent = message;
    actions.hidden = false;
    whatsapp.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(latestMessage)}`;
    if (email && SITE_CONFIG.clientEmail && visitorEmail) {
      email.href = `mailto:${SITE_CONFIG.clientEmail}?subject=${encodeURIComponent("Nalongo Bridals website enquiry")}&body=${encodeURIComponent(latestMessage)}`;
      email.hidden = false;
    } else if (email) email.hidden = true;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    result.hidden = true;
    actions.hidden = true;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (String(data.get("website") || "").trim()) {
      result.hidden = false;
      result.textContent = "Your message could not be accepted. Please use the direct WhatsApp contact instead.";
      actions.hidden = false;
      return;
    }
    latestMessage = buildContactMessage(data);
    const visitorEmail = String(data.get("email") || "").trim();
    if (!SITE_CONFIG.web3formsKey.trim()) {
      showFallback("The email service is not connected yet. Your message is ready in WhatsApp; review it and press Send to deliver it to Nalongo Bridals.", visitorEmail);
      return;
    }
    const requestData = Object.fromEntries(data.entries());
    requestData.access_key = SITE_CONFIG.web3formsKey;
    requestData.subject = "New Nalongo Bridals website enquiry";
    delete requestData.website;
    submit.disabled = true;
    submit.textContent = "Sending enquiry…";
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(requestData)
      });
      const body = await response.json();
      if (response.ok && body.success) {
        result.hidden = false;
        result.textContent = "Your enquiry was submitted successfully. Thank you. The team can follow up using the contact details you supplied.";
        form.reset();
      } else showFallback("The email service did not confirm delivery. Please use WhatsApp below and press Send.", visitorEmail);
    } catch (error) {
      showFallback("We could not reach the email service. Your message is ready in WhatsApp; review it and press Send.", visitorEmail);
    } finally {
      submit.disabled = false;
      submit.innerHTML = 'Prepare my enquiry <span aria-hidden="true">↗</span>';
    }
  });
}

/* Initialise only the page features that exist on the current page. */
document.addEventListener("DOMContentLoaded", () => {
  setCurrentYear();
  initialiseMobileNavigation();
  initialiseClientImages();
  initialiseCollectionFilters();
  initialiseTrousseauEstimator();
  initialiseFittingReadiness();
  initialiseContactForm();
});
