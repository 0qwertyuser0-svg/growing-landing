import { FAVORITES_KEY, FILTERS_KEY, readJSON, writeJSON } from "./storage.js";

let projects = [];
let favorites = readJSON(FAVORITES_KEY, []);
let onlyFavorites = false;
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
let query = "";
let initialized = false;

function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

function saveFilters() {
    writeJSON(FILTERS_KEY, { category, technology, sortBy });
}

function updateFavoritesCounter() {
    const el = document.querySelector("#favorites-count");
    if (el) el.textContent = String(favorites.length);
}

function toggleFavorite(projectId) {
    favorites = favorites.includes(projectId)
        ? favorites.filter((id) => id !== projectId)
        : [...favorites, projectId];
    writeJSON(FAVORITES_KEY, favorites);
    updateFavoritesCounter();
    updateProjects();
}

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const img = document.createElement("img");
    img.classList.add("project-card_image");
    img.src = project.image;
    img.alt = project.title;

    const body = document.createElement("div");
    body.classList.add("project-card_body");

    const headerRow = document.createElement("div");
    headerRow.classList.add("project-card_header");

    const title = document.createElement("h3");
    title.classList.add("project-card_title");
    title.textContent = project.title;

    const isFav = favorites.includes(project.id);
    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.classList.add("fav-btn");
    if (isFav) favBtn.classList.add("active");
    favBtn.textContent = isFav ? "♥" : "♡";
    favBtn.setAttribute("aria-pressed", String(isFav));
    favBtn.setAttribute("aria-label", "Добавить в избранное");
    favBtn.addEventListener("click", () => toggleFavorite(project.id));

    headerRow.append(title, favBtn);

    const desc = document.createElement("p");
    desc.classList.add("project-card_desc");
    desc.textContent = project.description;

    const techList = document.createElement("div");
    techList.classList.add("project-card_techs");
    project.technologies.forEach((tech) => {
        const tag = document.createElement("span");
        tag.classList.add("tech-tag");
        tag.textContent = tech;
        techList.appendChild(tag);
    });

    const meta = document.createElement("div");
    meta.classList.add("project-card_meta");

    const rating = document.createElement("span");
    rating.textContent = `Рейтинг: ${"★".repeat(project.rating)}${"☆".repeat(5 - project.rating)} (${project.rating}/5)`;

    const year = document.createElement("span");
    year.textContent = String(project.year);

    meta.append(rating, year);
    body.append(headerRow, desc, techList, meta);
    card.append(img, body);
    return card;
}

export function updateProjects() {
    const container = document.getElementById("projects-list");
    const countEl = document.getElementById("count");
    const emptyEl = document.getElementById("empty-state");
    const showMoreBtn = document.getElementById("show-more");
    if (!container) return;

    const normalized = query.trim().toLowerCase();
    const filtered = projects
        .filter((p) => {
            if (!normalized) return true;
            return (
                p.title.toLowerCase().includes(normalized) ||
                p.description.toLowerCase().includes(normalized) ||
                p.technologies.some((t) => t.toLowerCase().includes(normalized))
            );
        })
        .filter((p) => category === "all" || p.category === category)
        .filter((p) => technology === "all" || p.technologies.includes(technology))
        .filter((p) => !onlyFavorites || favorites.includes(p.id));

    const sorted = [...filtered].sort((a, b) => {
        if (sortBy === "name-asc") return a.title.localeCompare(b.title, "ru");
        if (sortBy === "name-desc") return b.title.localeCompare(a.title, "ru");
        if (sortBy === "rating-desc") return b.rating - a.rating;
        if (sortBy === "year-desc") return b.year - a.year;
        return 0;
    });

    container.replaceChildren();
    sorted.slice(0, limit).forEach((p) => container.appendChild(createProjectCard(p)));

    if (countEl) {
        const visible = Math.min(sorted.length, limit);
        countEl.textContent = `Найдено: ${sorted.length} из ${projects.length} (показано ${visible})`;
    }
    emptyEl?.classList.toggle("hidden", sorted.length !== 0);
    showMoreBtn?.classList.toggle("hidden", limit >= sorted.length);
}

export function initProjectsControls() {
    if (initialized) return;
    initialized = true;

    const categoryButtons = document.querySelectorAll("#project-filters .category[data-category]");
    const favFilterBtn = document.querySelector("#favorites-filter-btn");
    const techSelect = document.getElementById("tech");
    const sortSelect = document.getElementById("sort");
    const showMoreBtn = document.getElementById("show-more");
    const searchInput = document.querySelector("#project-search");
    const clearSearchBtn = document.querySelector("#clear-search-btn");

    const saved = readJSON(FILTERS_KEY, {});
    if (saved.category) category = saved.category;
    if (saved.technology) technology = saved.technology;
    if (saved.sortBy) sortBy = saved.sortBy;

    categoryButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === category);
        btn.addEventListener("click", () => {
            onlyFavorites = false;
            favFilterBtn?.classList.remove("active");
            favFilterBtn?.setAttribute("aria-pressed", "false");
            categoryButtons.forEach((item) => item.classList.remove("active"));
            btn.classList.add("active");
            category = btn.dataset.category;
            limit = 4;
            saveFilters();
            updateProjects();
        });
    });

    if (techSelect) {
        techSelect.value = technology;
        techSelect.addEventListener("change", () => {
            technology = techSelect.value;
            limit = 4;
            saveFilters();
            updateProjects();
        });
    }

    if (sortSelect) {
        sortSelect.value = sortBy;
        sortSelect.addEventListener("change", () => {
            sortBy = sortSelect.value;
            limit = 4;
            saveFilters();
            updateProjects();
        });
    }

    favFilterBtn?.addEventListener("click", () => {
        onlyFavorites = !onlyFavorites;
        favFilterBtn.classList.toggle("active", onlyFavorites);
        favFilterBtn.setAttribute("aria-pressed", String(onlyFavorites));
        limit = 4;
        updateProjects();
    });

    showMoreBtn?.addEventListener("click", () => {
        limit += 4;
        updateProjects();
    });

    const delayedUpdate = debounce(updateProjects, 300);
    searchInput?.addEventListener("input", () => {
        query = searchInput.value;
        limit = 4;
        delayedUpdate();
    });

    clearSearchBtn?.addEventListener("click", () => {
        if (!searchInput) return;
        searchInput.value = "";
        query = "";
        limit = 4;
        updateProjects();
        searchInput.focus();
    });

    updateFavoritesCounter();
}

export function setProjects(nextProjects) {
    projects = Array.isArray(nextProjects) ? nextProjects : [];
    initProjectsControls();
    updateProjects();
}