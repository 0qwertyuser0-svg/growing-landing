import { loadJSON } from "./api.js";
import { setProjects } from "./projects.js";
import { setServices } from "./services.js";
import { setReviews } from "./reviews.js";

let loading = false;
let retryBound = false;

function showState(type, message = "") {
    const status = document.querySelector("#content-status");
    const retry = document.querySelector("#content-retry");
    const projectsList = document.querySelector("#projects-list");
    const servicesList = document.querySelector("#services-list");

    if (!status || !retry) return;

    if (type === "loading") {
        status.hidden = false;
        status.textContent = "Загрузка данных...";
        retry.hidden = true;
        if (projectsList) projectsList.hidden = true;
        if (servicesList) servicesList.hidden = true;
    } else if (type === "error") {
        status.hidden = false;
        status.textContent = `Ошибка загрузки: ${message}`;
        retry.hidden = false;
        if (projectsList) projectsList.hidden = true;
        if (servicesList) servicesList.hidden = true;
    } else if (type === "empty") {
        status.hidden = false;
        status.textContent = "Данные отсутствуют.";
        retry.hidden = true;
        if (projectsList) projectsList.hidden = false;
        if (servicesList) servicesList.hidden = false;
    } else {
        status.hidden = true;
        status.textContent = "";
        retry.hidden = true;
        if (projectsList) projectsList.hidden = false;
        if (servicesList) servicesList.hidden = false;
    }
}

export async function reload() {
    if (loading) return;
    loading = true;

    const retry = document.querySelector("#content-retry");
    if (retry && !retryBound) {
        retryBound = true;
        retry.addEventListener("click", reload);
    }
    if (retry) retry.disabled = true;

    try {
        showState("loading");
        const [projects, services, reviews] = await Promise.all([
            loadJSON("projects.json"),
            loadJSON("services.json"),
            loadJSON("reviews.json")
        ]);

        setProjects(projects);
        setServices(services);
        setReviews(reviews);

        if (!projects.length && !services.length && !reviews.length) {
            showState("empty");
        } else {
            showState("success");
        }
    } catch (err) {
        showState("error", err.message);
    } finally {
        loading = false;
        if (retry) retry.disabled = false;
    }
}