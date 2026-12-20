import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";
import { initSessionVisits } from "./storage.js";
import { reload } from "./content.js";
import { loadBlog } from "./blog.js";

async function init() {
    initTheme();
    initFAQ();
    initForm();
    initSessionVisits();

    await Promise.allSettled([reload(), loadBlog()]);
}

init().catch(console.error);