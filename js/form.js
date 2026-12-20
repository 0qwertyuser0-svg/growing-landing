import { DRAFT_KEY } from "./storage.js";

export function initForm() {
    const contactForm = document.getElementById("contact-form");
    if (!contactForm) return;

    const contactNameInput = document.getElementById("contact-name");
    const contactEmailInput = document.getElementById("contact-email");
    const contactPhoneInput = document.getElementById("contact-phone");
    const contactServiceSelect = document.getElementById("contact-service");
    const contactMessageInput = document.getElementById("contact-message");
    const contactAgreementInput = document.getElementById("contact-agreement");

    const nameErrorEl = document.getElementById("name-error");
    const emailErrorEl = document.getElementById("email-error");
    const phoneErrorEl = document.getElementById("phone-error");
    const serviceErrorEl = document.getElementById("service-error");
    const messageErrorEl = document.getElementById("message-error");
    const agreementErrorEl = document.getElementById("agreement-error");

    const messageCounterEl = document.getElementById("message-counter");
    const formFeedbackEl = document.getElementById("form-feedback");

    const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRe = /^\+996\d{9}$/;

    function showResult(input, errorEl, message) {
        errorEl.textContent = message;
        const isInvalid = message !== "";
        input.classList.toggle("invalid", isInvalid);
        input.classList.toggle("valid", !isInvalid);
        input.setAttribute("aria-invalid", String(isInvalid));
        return !isInvalid;
    }

    function clearFieldVisual(input, errorEl) {
        errorEl.textContent = "";
        input.classList.remove("invalid", "valid");
        input.removeAttribute("aria-invalid");
    }

    function validateName() {
        const val = contactNameInput.value.trim();
        if (val.length < 2 || val.length > 50 || !nameRe.test(val)) {
            return showResult(
                contactNameInput,
                nameErrorEl,
                "Введите имя от 2 до 50 символов (буквы, пробел или дефис)."
            );
        }
        return showResult(contactNameInput, nameErrorEl, "");
    }

    function validateEmail() {
        const val = contactEmailInput.value.trim();
        const ok = emailRe.test(val);
        return showResult(
            contactEmailInput,
            emailErrorEl,
            ok ? "" : "Введите корректный email (например, student@example.com)."
        );
    }

    function validatePhone() {
        const cleaned = contactPhoneInput.value.trim().replace(/[\s()-]/g, "");
        const ok = phoneRe.test(cleaned);
        return showResult(
            contactPhoneInput,
            phoneErrorEl,
            ok ? "" : "Введите номер в формате +996 (700) 123-456."
        );
    }

    function validateService() {
        const ok = contactServiceSelect.value.trim() !== "";
        return showResult(
            contactServiceSelect,
            serviceErrorEl,
            ok ? "" : "Выберите услугу из списка."
        );
    }

    function validateMessage() {
        const len = contactMessageInput.value.trim().length;
        const ok = len >= 10 && len <= 500;
        return showResult(
            contactMessageInput,
            messageErrorEl,
            ok ? "" : "Сообщение должно содержать от 10 до 500 символов."
        );
    }

    function validateAgreement() {
        const ok = contactAgreementInput.checked;
        return showResult(
            contactAgreementInput,
            agreementErrorEl,
            ok ? "" : "Необходимо поставить галочку согласия."
        );
    }

    function formatKgPhoneDigits(digits) {
        let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
        if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
        if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
        return result;
    }

    contactPhoneInput.addEventListener("input", () => {
        const raw = contactPhoneInput.value.trim();
        if (!raw) {
            contactPhoneInput.value = "";
            return;
        }

        let digits = raw.replace(/\D/g, "");

        if (raw.startsWith("+") && "996".startsWith(digits)) {
            contactPhoneInput.value = "+" + digits;
            return;
        }

        if (digits.startsWith("996") && (raw.startsWith("+996") || raw.startsWith("996") || digits.length > 9)) {
            digits = digits.slice(3);
        }
        digits = digits.slice(0, 9);
        contactPhoneInput.value = formatKgPhoneDigits(digits);
    });

    function updateMessageCounter() {
        messageCounterEl.textContent = String(contactMessageInput.value.length);
    }

    contactMessageInput.addEventListener("input", updateMessageCounter);

    function resetValidationUI() {
        clearFieldVisual(contactNameInput, nameErrorEl);
        clearFieldVisual(contactEmailInput, emailErrorEl);
        clearFieldVisual(contactPhoneInput, phoneErrorEl);
        clearFieldVisual(contactServiceSelect, serviceErrorEl);
        clearFieldVisual(contactMessageInput, messageErrorEl);
        clearFieldVisual(contactAgreementInput, agreementErrorEl);
        messageCounterEl.textContent = "0";
    }

    contactMessageInput.value = localStorage.getItem(DRAFT_KEY) ?? "";
    updateMessageCounter();

    contactMessageInput.addEventListener("input", () => {
        localStorage.setItem(DRAFT_KEY, contactMessageInput.value);
    });

    const formStatusEl = document.querySelector("#form-status");
    const formSpinnerEl = document.querySelector("#form-spinner");
    const formStatusTextEl = document.querySelector("#form-status-text");
    const sendBtnEl = contactForm.querySelector('button[type="submit"]');

    function setFormState(type, message = "") {
        if (!formStatusEl || !formStatusTextEl || !sendBtnEl) return;
        formStatusEl.classList.remove("loading", "success", "error");
        formStatusEl.classList.add(type);
        formStatusEl.hidden = false;
        if (formSpinnerEl) {
            formSpinnerEl.hidden = type !== "loading";
        }
        formStatusTextEl.textContent = message;
        sendBtnEl.disabled = type === "loading";
    }

    function sendForm(success = true) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (success) {
                    resolve("Заявка успешно отправлена!");
                } else {
                    reject(new Error("Ошибка отправки. Попробуйте ещё раз."));
                }
            }, 1500);
        });
    }

    let isSendingForm = false;

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (isSendingForm) return;

        const checks = [
            validateName(),
            validateEmail(),
            validatePhone(),
            validateService(),
            validateMessage(),
            validateAgreement()
        ];

        if (!checks.every(Boolean)) {
            formFeedbackEl.textContent = "Исправьте ошибки в выделенных полях.";
            formFeedbackEl.className = "form-feedback is-error";
            return;
        }

        const formData = Object.fromEntries(new FormData(contactForm));
        console.log("[ЛР14] Данные формы:", formData);

        isSendingForm = true;
        setFormState("loading", "Отправляем заявку...");

        try {
            const shouldSucceed = Math.random() > 0.3;
            const resultMessage = await sendForm(shouldSucceed);

            contactForm.reset();
            resetValidationUI();
            updateMessageCounter();
            localStorage.removeItem(DRAFT_KEY);
            formFeedbackEl.textContent = "";
            setFormState("success", resultMessage);
        } catch (err) {
            setFormState("error", err.message);
        } finally {
            isSendingForm = false;
            if (sendBtnEl) sendBtnEl.disabled = false;
        }
    });
}