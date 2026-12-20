export const THEME_KEY = "growing_theme";
export const FILTERS_KEY = "growing_filters";
export const FAVORITES_KEY = "growing_favorites";
export const DRAFT_KEY = "growing_contact_draft";
export const VISITS_KEY = "growing_session_visits";

export function readJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

export function writeJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

export function initSessionVisits() {
    const visits = Number(sessionStorage.getItem(VISITS_KEY) ?? 0) + 1;
    sessionStorage.setItem(VISITS_KEY, String(visits));
    const el = document.querySelector("#session-visits");
    if (el) el.textContent = `Визитов во вкладке: ${visits}`;
}