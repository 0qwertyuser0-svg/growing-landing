let services = [];

function createServiceCard(service, index) {
    const art = document.createElement("article");
    art.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const num = document.createElement("span");
    num.classList.add("card-number");
    num.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const desc = document.createElement("p");
    desc.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    const orderBtn = document.createElement("button");
    orderBtn.type = "button";
    orderBtn.classList.add("button", "button-outline", "order-btn");
    orderBtn.dataset.service = service.key || "landing";
    orderBtn.textContent = "Заказать";

    orderBtn.addEventListener("click", () => {
        const contactServiceSelect = document.getElementById("contact-service");
        const contactMessageInput = document.getElementById("contact-message");
        const contactForm = document.getElementById("contact-form");
        const contactNameInput = document.getElementById("contact-name");

        if (contactServiceSelect) contactServiceSelect.value = orderBtn.dataset.service;
        const chosenOption = contactServiceSelect?.options[contactServiceSelect.selectedIndex];
        const chosenText = chosenOption?.value ? chosenOption.textContent.trim() : "услугу";

        if (contactMessageInput) {
            contactMessageInput.value = `Здравствуйте! Хочу заказать: ${chosenText}.`;
            contactMessageInput.dispatchEvent(new Event("input"));
        }
        contactForm?.scrollIntoView({ behavior: "smooth", block: "start" });
        contactNameInput?.focus();
    });

    art.append(icon, num, title, desc, arrow, orderBtn);
    return art;
}

export function renderServices() {
    const container = document.querySelector("#services-list");
    if (!container) return;
    container.replaceChildren();
    services.forEach((service, i) => container.appendChild(createServiceCard(service, i)));
}

export function setServices(nextServices) {
    services = Array.isArray(nextServices) ? nextServices : [];
    renderServices();
}