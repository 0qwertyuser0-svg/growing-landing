import { requestJSON } from "./api.js";

const BASE_URL = "https://jsonplaceholder.typicode.com";
let posts = [];
let users = [];
let query = "";
let authorId = "all";
let limit = 6;
let loading = false;
let initialized = false;

function showBlogState(type, message = "") {
    const status = document.querySelector("#blog-status");
    const retry = document.querySelector("#blog-retry");
    const list = document.querySelector("#blog-list");
    const more = document.querySelector("#blog-more");
    if (!status || !retry || !list) return;

    if (type === "loading") {
        status.hidden = false;
        status.textContent = "Загрузка публикаций...";
        retry.hidden = true;
        list.hidden = true;
        more?.classList.add("hidden");
    } else if (type === "error") {
        status.hidden = false;
        status.textContent = `Ошибка загрузки Blog: ${message}`;
        retry.hidden = false;
        list.hidden = true;
        more?.classList.add("hidden");
    } else if (type === "empty") {
        status.hidden = false;
        status.textContent = "Публикации не найдены.";
        retry.hidden = true;
        list.hidden = true;
        more?.classList.add("hidden");
    } else {
        status.hidden = true;
        status.textContent = "";
        retry.hidden = true;
        list.hidden = false;
    }
}

function createBlogCard(post, author) {
    const card = document.createElement("article");
    card.className = "blog-card";

    const title = document.createElement("h3");
    title.textContent = post.title;

    const body = document.createElement("p");
    body.textContent = post.body;

    const authorEl = document.createElement("p");
    authorEl.className = "blog-author";
    authorEl.textContent = `Автор: ${author?.name ?? "Неизвестный автор"}`;

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "button button-outline";
    toggleBtn.textContent = "Читать подробнее";

    const commentsWrap = document.createElement("div");
    commentsWrap.className = "blog-comments";
    commentsWrap.hidden = true;

    let commentsLoaded = false;
    let commentsLoading = false;

    toggleBtn.addEventListener("click", async () => {
        if (!commentsWrap.hidden) {
            commentsWrap.hidden = true;
            toggleBtn.textContent = "Читать подробнее";
            return;
        }

        commentsWrap.hidden = false;
        toggleBtn.textContent = "Скрыть комментарии";

        if (commentsLoaded || commentsLoading) return;
        commentsLoading = true;
        commentsWrap.replaceChildren();

        const cStatus = document.createElement("p");
        cStatus.textContent = "Загрузка комментариев...";
        commentsWrap.appendChild(cStatus);

        try {
            const comments = await requestJSON(`${BASE_URL}/posts/${post.id}/comments`);
            commentsWrap.replaceChildren();

            if (!comments.length) {
                const empty = document.createElement("p");
                empty.textContent = "Комментариев пока нет.";
                commentsWrap.appendChild(empty);
            } else {
                comments.forEach((c) => {
                    const item = document.createElement("div");
                    item.className = "comment-item";
                    const name = document.createElement("strong");
                    name.textContent = c.name;
                    const text = document.createElement("p");
                    text.textContent = c.body;
                    item.append(name, text);
                    commentsWrap.appendChild(item);
                });
            }
            commentsLoaded = true;
        } catch (err) {
            commentsWrap.replaceChildren();
            const errEl = document.createElement("p");
            errEl.textContent = `Не удалось загрузить комментарии (${err.message}).`;
            commentsWrap.appendChild(errEl);
        } finally {
            commentsLoading = false;
        }
    });

    card.append(title, body, authorEl, toggleBtn, commentsWrap);
    return card;
}

function renderBlog() {
    const list = document.querySelector("#blog-list");
    const moreBtn = document.querySelector("#blog-more");
    if (!list) return;

    const normalized = query.trim().toLowerCase();
    const filtered = posts.filter(
        (post) =>
            post.title.toLowerCase().includes(normalized) &&
            (authorId === "all" || post.userId === Number(authorId))
    );

    list.replaceChildren();

    if (!filtered.length) {
        showBlogState("empty");
        return;
    }

    showBlogState("success");
    filtered.slice(0, limit).forEach((post) => {
        const author = users.find((u) => u.id === post.userId);
        list.appendChild(createBlogCard(post, author));
    });

    moreBtn?.classList.toggle("hidden", limit >= filtered.length);
}

function populateAuthors() {
    const select = document.querySelector("#blog-author");
    if (!select) return;
    select.replaceChildren();

    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = "Все авторы";
    select.appendChild(allOpt);

    users.forEach((user) => {
        const opt = document.createElement("option");
        opt.value = String(user.id);
        opt.textContent = user.name;
        select.appendChild(opt);
    });
}

function initBlogControls() {
    if (initialized) return;
    initialized = true;

    const searchInput = document.querySelector("#blog-search");
    const authorSelect = document.querySelector("#blog-author");
    const moreBtn = document.querySelector("#blog-more");
    const retryBtn = document.querySelector("#blog-retry");

    searchInput?.addEventListener("input", () => {
        query = searchInput.value;
        limit = 6;
        renderBlog();
    });

    authorSelect?.addEventListener("change", () => {
        authorId = authorSelect.value;
        limit = 6;
        renderBlog();
    });

    moreBtn?.addEventListener("click", () => {
        limit += 6;
        renderBlog();
    });

    retryBtn?.addEventListener("click", loadBlog);
}

export async function loadBlog() {
    initBlogControls();
    if (loading) return;
    loading = true;

    const retryBtn = document.querySelector("#blog-retry");
    if (retryBtn) retryBtn.disabled = true;

    try {
        showBlogState("loading");
        [posts, users] = await Promise.all([
            requestJSON(`${BASE_URL}/posts`),
            requestJSON(`${BASE_URL}/users`)
        ]);
        populateAuthors();
        renderBlog();
    } catch (err) {
        showBlogState("error", err.message);
    } finally {
        loading = false;
        if (retryBtn) retryBtn.disabled = false;
    }
}