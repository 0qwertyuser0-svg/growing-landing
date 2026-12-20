import { THEME_KEY } from "./storage.js";

export function initTheme() {
    const themeBtn = document.querySelector(".theme-toggle");

    function applyTheme(isDark) {
        document.body.classList.toggle("dark", isDark);
        if (themeBtn) {
            themeBtn.textContent = isDark ? "☀️" : "🌒";
            themeBtn.setAttribute("aria-pressed", String(isDark));
            themeBtn.setAttribute(
                "aria-label",
                isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
            );
        }
    }

    applyTheme(localStorage.getItem(THEME_KEY) === "dark");

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const nextDark = !document.body.classList.contains("dark");
            applyTheme(nextDark);
            localStorage.setItem(THEME_KEY, nextDark ? "dark" : "light");
        });
    }
}