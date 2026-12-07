// Update this address before publishing. The estimate form opens the visitor's email app.
const BUSINESS_EMAIL = "your-business-email@example.com";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
const isHomePage = window.location.pathname.endsWith("/") || window.location.pathname.endsWith("/index.html");

if (navigation) {
  const servicesHref = isHomePage ? "#services" : "index.html#services";
  navigation.innerHTML = `
    <a href="index.html"${isHomePage ? ' aria-current="page"' : ""}>Home</a>
    <div class="nav-dropdown">
      <a class="nav-dropdown-trigger" href="${servicesHref}">Services <span aria-hidden="true">⌄</span></a>
      <div class="nav-dropdown-menu" aria-label="Service categories">
        <a href="fleet-washing.html">Fleet washing</a>
        <a href="vehicle-detailing.html">Vehicle detailing</a>
        <a href="metal-polishing.html">Metal polishing</a>
      </div>
    </div>
    <a href="about.html">About</a>
    <a href="${isHomePage ? "#estimate" : "index.html#estimate"}">Estimate</a>
    <a class="nav-cta" href="contact.html">Contact us</a>`;
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    }
  });
}

document.querySelectorAll("[data-service-link]").forEach((link) => {
  link.addEventListener("click", () => {
    const service = document.querySelector("#calc-service");
    if (service) service.value = link.dataset.serviceLink;
  });
});

const estimateForm = document.querySelector("#estimate-form");
if (estimateForm) {
  estimateForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(estimateForm);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const service = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();
    const subject = `Estimate request — ${service}`;
    const body = [`Name: ${name}`, `Email: ${email}`, `Service: ${service}`, "", "Request details:", message || "(Not provided)"].join("\n");
    const status = document.querySelector("#form-status");
    if (BUSINESS_EMAIL === "your-business-email@example.com") {
      status.textContent = "Please update BUSINESS_EMAIL in js/main.js before using the estimate form.";
      return;
    }
    status.textContent = "Opening your email application with the estimate request…";
    window.location.href = `mailto:${encodeURIComponent(BUSINESS_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

const emailDisplay = document.querySelector("#business-email-display");
if (emailDisplay && BUSINESS_EMAIL !== "your-business-email@example.com") {
  emailDisplay.textContent = BUSINESS_EMAIL;
  emailDisplay.innerHTML = "";
  const emailLink = document.createElement("a");
  emailLink.href = `mailto:${BUSINESS_EMAIL}`;
  emailLink.textContent = BUSINESS_EMAIL;
  emailDisplay.append(emailLink);
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());
