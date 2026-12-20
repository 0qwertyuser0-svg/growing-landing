export function initFAQ() {
    const questions = document.querySelectorAll(".faq-question");

    for (const btn of questions) {
        btn.addEventListener("click", () => {
            const item = btn.closest(".faq-item");
            const isOpen = item.classList.contains("active");

            for (const otherBtn of questions) {
                const otherItem = otherBtn.closest(".faq-item");
                otherItem.classList.remove("active");
                otherBtn.setAttribute("aria-expanded", "false");
                otherBtn.querySelector(".icon").textContent = "＋";
            }

            if (!isOpen) {
                item.classList.add("active");
                btn.setAttribute("aria-expanded", "true");
                btn.querySelector(".icon").textContent = "−";
            }
        });
    }
}