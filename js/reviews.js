let reviews = [];
let currentIndex = 0;
let reviewIntervalId = null;
let listenersInitialized = false;

function renderSlide() {
    const reviewText = document.querySelector("#review-text");
    const reviewAuthor = document.querySelector("#review-author");
    const reviewStars = document.querySelector(".review-stars");
    const reviewCounter = document.querySelector("#review-counter");
    if (!reviewText || !reviewAuthor || !reviewStars || !reviewCounter) return;

    if (!reviews.length) {
        reviewText.textContent = "Отзывов пока нет.";
        reviewAuthor.textContent = "";
        reviewStars.textContent = "";
        reviewCounter.textContent = "00 / 00";
        return;
    }

    const review = reviews[currentIndex];
    reviewText.textContent = review.text;
    reviewAuthor.textContent = review.author;
    reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    reviewCounter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(reviews.length).padStart(2, "0")}`;
}

function nextSlide() {
    if (!reviews.length) return;
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    if (!reviews.length) return;
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

function startSlider() {
    stopSlider();
    if (reviews.length < 2) return;
    reviewIntervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    if (reviewIntervalId !== null) {
        clearInterval(reviewIntervalId);
        reviewIntervalId = null;
    }
}

export function initSliderControls() {
    if (listenersInitialized) return;
    listenersInitialized = true;

    const prevBtn = document.querySelector("#prev-review");
    const nextBtn = document.querySelector("#next-review");
    const reviewsSection = document.querySelector("#reviews");

    prevBtn?.addEventListener("click", prevSlide);
    nextBtn?.addEventListener("click", nextSlide);
    reviewsSection?.addEventListener("mouseenter", stopSlider);
    reviewsSection?.addEventListener("mouseleave", startSlider);
}

export function setReviews(nextReviews) {
    reviews = Array.isArray(nextReviews) ? nextReviews : [];
    currentIndex = 0;
    renderSlide();
    initSliderControls();
    startSlider();
}