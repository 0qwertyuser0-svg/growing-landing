const developer = {
    name: "Ярослав",
    position: "Frontend Developer",
    age: 18,
    projectCount: 8,
    monthsLearning: 2,
    isAvailable: true,
    contacts: {
        email: "har_ya@example.com",
        phone: "+996 555 000 000",
        city: "Бишкек"
    }
};
console.log("Имя:", developer.name);
console.log("Профессия:", developer.position);
console.log("Проектов:", developer.projectCount);
console.log("Месяцев обучения:", developer.monthsLearning);
console.log("Возраст:", developer.age);
console.log("Доступен:", developer.isAvailable);
 
// а true и false — значения типа boolean.
console.log("Тип name:", typeof developer.name);
console.log("Тип age:", typeof developer.age);
console.log("Тип projectCount:", typeof developer.projectCount);
console.log("Тип isAvailable:", typeof developer.isAvailable);
 
console.log("Email:", developer.contacts.email);
console.log("Телефон:", developer.contacts.phone);
console.log("Город:", developer.contacts.city);
 
// 5. "name" — буквальное имя ключа. В developer[name] ключ берётся
// из значения переменной name.
console.log("Имя через скобки:", developer["name"]);
console.log("Город через скобки:", developer["contacts"]["city"]);
 
// 6. Меняем свойства того же объекта.
console.log("Профессия до изменения:", developer.position);
developer.position = "JavaScript Developer";
developer.projectCount += 1;
developer["monthsLearning"] += 2;
 
console.log("Профессия после изменения:", developer.position);
console.log("Проектов после изменения:", developer.projectCount);
console.log("Месяцев после изменения:", developer.monthsLearning);
 
// 7. Добавляем свойства на двух уровнях.
developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";
 
console.log("Статус:", developer.status);
console.log("Telegram:", developer.contacts.telegram);
 
// 8. in проверяет ключ в указанном объекте. Email находится внутри contacts.
console.log("Есть name:", "name" in developer);
console.log("Есть portfolioUrl:", "portfolioUrl" in developer);
console.log("Есть contacts:", "contacts" in developer);
console.log("Есть email в contacts:", "email" in developer.contacts);
 
// 9. Ключи остаются на месте даже со значениями undefined и null.
developer.middleName;
developer.contacts.telegram = null;
 
console.log("Есть middleName:", "middleName" in developer);
console.log("middleName === undefined:", developer.middleName === undefined);
console.log("Есть telegram:", "telegram" in developer.contacts);
console.log("telegram === null:", developer.contacts.telegram === null);
 
// 10. delete убирает свойство. Присваивание null оставляет ключ.
developer.tempNote = "Временная запись";
delete developer.tempNote;
 
console.log("Есть tempNote после удаления:", "tempNote" in developer);
console.log("Значение tempNote:", developer.tempNote);
 
// 11–13. Заполняем приветствие, профессию и контакты.
document.querySelector("#developer-name").textContent = "Привет! Я " + developer.name + " 👋";
document.querySelector("#developer-position").textContent = developer.position;
document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;
 
// 14. В объекте эти значения — числа. textContent выводит их как текст.
document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;
 
// 15. Оба блока показывают один статус, вычисленный из boolean.
let availabilityMessage;
 
if (developer.isAvailable === true) {
    availabilityMessage = "Открыт к новым проектам";
} else {
    availabilityMessage = "Сейчас не принимаю проекты";
}
 
document.querySelector("#developer-availability").textContent = availabilityMessage;
document.querySelector("#hero-availability").textContent = availabilityMessage;
 
 
//////////////////////////////////////
//
//1 задание: найти id="services-list" и сатитстику
//
 
 
/*<div class="cards" id="services-list">
    <article class="service-card"><span class="service-icon">◈</span><span class="card-number">01</span>
        <h3>Лендинги</h3>
        <p>Современные одностраничные сайты с понятной структурой.</p><span class="card-arrow">↗</span>
    </article>
    <article class="service-card"><span class="service-icon">▦</span><span class="card-number">02</span>
        <h3>Адаптивная вёрстка</h3>
        <p>Аккуратные интерфейсы для телефона, планшета и компьютера.</p><span class="card-arrow">↗</span>
    </article>
    <article class="service-card"><span class="service-icon">⌘</span><span class="card-number">03</span>
        <h3>Интерактивность</h3>
        <p>Кнопки, формы и динамические элементы — скоро на JavaScript.</p><span class="card-arrow">↗</span>
    </article>
</div>
 
весь id="services-list" выходит только с помощью html.
 
,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,
 
 <div class="stats-grid">
    <div class="stat-card"><strong id="stat-projects">—</strong><span>Проектов</span></div>
    <div class="stat-card"><strong id="stat-experience">—</strong><span>Месяцев обучения</span></div>
    <div class="stat-card"><strong id="stat-skills">—</strong><span>Навыков</span></div>
</div>
 
console.log("Профессия до изменения:", developer.position);
developer.position = "JavaScript Developer";
developer.projectCount += 1;
developer["monthsLearning"] += 2;
 
console.log("Профессия после изменения:", developer.position);
console.log("Проектов после изменения:", developer.projectCount);
console.log("Месяцев после изменения:", developer.monthsLearning);
 
статитстика выводится через html, но динамически изменяетя в JS. */
 
 
 
//    
//2 задание: cоздаю массив skills
//
 
 
developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"
]
 
 
//
//3 задание: получаю эл-ты по позиции(индекс)
//
 
console.log("ОТСТУП ДЛЯ 3тьего ЗАДАНИЯ");
console.log(developer.skills[0]);
console.log(developer.skills[2]);
console.log(developer.skills[4]);
console.log(developer.skills[-1]);
 
 
//
//4 задание: сохраняю старое значение и заменяю значение в массиве 
//
 
const qwerty = developer.skills[2];
console.log(developer.skills[2]);
developer.skills[2] = "TypeScript";
console.log(developer.skills[2]);
console.log(qwerty);
 
 
//
//5 задание: вывести колво умений
// 
 
document.querySelector("#skills-count").textContent = (developer.skills.length);
document.querySelector("#stat-skills").textContent = (developer.skills.length);
 
 
//
//6 задание: использую push() и проверяю новую длинну  
//
 
developer.skills.push("React");
console.log(developer.skills.length);// length=6
console.log(developer.skills[5]);
 
 
//
//7 задание: использовать pop(), удаленное умение перевести в переменную removedSkill
//
 
const removedSkill = developer.skills.pop();
console.log(removedSkill);
document.querySelector("#skills-count2").textContent = (developer.skills.length + "(-1)"); //length снова 5
 
 
//
//8 задание: цикл for
//
 
for (let i = 0; i < developer.skills.length; i++) {
    console.log(i + " " + developer.skills[i])
}
 
 
//
//9 задание: отличия цикла for и while
//
 
for (const skill of developer.skills) {
    console.log(skill);
}
let i = 0;
while (i < developer.skills.length) {
    console.log(developer.skills[i]);
    i++;
}
 
 
//
//10 задание: создавать HTML-элементы циклом
//
 
 
/*const container = document.querySelector(".skills-list");
 
for (const li of developer.skills) {
    const serv = document.createElement("span");
    serv.textContent = li;
    container.appendChild(serv);
}*/
 
 
//
//11 задание: создать заготовки для карточек
//
 
 
developer.services = [
    {
        icon: "◈",
        title: "Лендинги",
        description: "Современные одностраничные сайты с понятной структурой."
    },
    {
        icon: "▦",
        title: "Адаптивная вёрстка",
        description: "Аккуратные интерфейсы для телефона, планшета и компьютера."
    },
    {
        icon: "⌘",
        title: "Интерактивность",
        description: "Кнопки, формы и динамические элементы — скоро на JavaScript."
    }
];
console.log(developer.services[0].title);
console.log(developer.services.length);
 
 
//
//12 задание: удалить article div с class="cards" и id="services-list" 
//
 
/*<div class="cards" id="services-list">
    (*пусто*)       
</div>*/
 
 
 
//
//13 задание: генерировать оригинальную структуру из объектов (14 задание: новая карточка )
//
 
 
developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
});
 
 
//
//14 задание: расширить услуги без изменения HTML
//
const servicesList = document.querySelector("#services-list");
 
for (let i = 0; i < developer.services.length; i++) {
    const card = document.createElement("article");
    card.classList.add("service-card");
 
    const iconElem = document.createElement("span");
    iconElem.classList.add("service-icon");
    iconElem.textContent = developer.services[i].icon;
 
    const numberElem = document.createElement("span");
    numberElem.classList.add("card-number");
    numberElem.textContent = String(i + 1).padStart(2, "0");
 
    const titleElem = document.createElement("h3");
    titleElem.textContent = developer.services[i].title;
 
    const descElem = document.createElement("p");
    descElem.textContent = developer.services[i].description;
 
    const arrowElem = document.createElement("span");
    arrowElem.classList.add("card-arrow");
 
    card.appendChild(iconElem);
    card.appendChild(numberElem);
    card.appendChild(titleElem);
    card.appendChild(descElem);
    card.appendChild(arrowElem);
 
    servicesList.appendChild(card);
}
 
const cont = [
"HTML5", "CSS3", "RESPONSIVE", "GRID & FLEX", "JAVASCRIPT SOON"
]
 
const containerTickerInner=document.querySelector(".ticker-inner");
 
for(let i=0; i<cont.length; i++){
    const el= document.createElement("span");
    el.textContent=cont[i];
    containerTickerInner.appendChild(el);
    const star = document.createElement("span");
    star.classList.add("ticker-star");
    star.textContent = "*";
    containerTickerInner.appendChild(star);}
 
 
    ///////////////////////////////////////////////////////////////////
    //10лб
    //////////////////////////////////////////////////////////////////
 
 
//
//задание 1: объявить и вызвать функцию без параметров
//
 
 
function sayHello(){
    console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();
 
 
//
// задание 2: понять передачу значения внутрь функции
//
 
function greet(name){
    console.log(`привет, ${name}`)
}
greet ("Алина");
greet ("Айбек");
 
function greet2(name){
    console.log('привет,', name);
}
greet2("Алина");
greet2("Айбек");
 
//
// задание 3: использовать return
//
 
function calculateTotal(price, quantity){
    return price*quantity;
}
 
const total = calculateTotal(500, 3);
console.log(total);
 
 
//
// задание 4: продолжаем использовать return
//
 
function calculateDiscount(prise, percent){
    return prise-(prise*(percent/100));
}
 
const finalPrise=calculateDiscount(1000, 15)
console.log(finalPrise);
 
 
//
// задание 5: с return и без него
//
 
function printNumber(){
    console.log(10);
}
const a = printNumber();
console.log(a);
 
function returnNumber(){
    return 10;
}
const b = returnNumber();
console.log(b);
 
 
//
// задание 6: локальные переменные 
//
 
function getDeveloperInfo(){
    const info = developer.name;
    return info;
}
console.log(getDeveloperInfo());
//console.log(info);
 
 
//
// задание 7: функтион экспрессион
//
 
const getProjectCount = function() {
   return developer.projectCount;
}
console.log(getProjectCount());
 
 
//
// задание 8: арроу функтион
//
 
const getExperience = () => developer.monthsLearning;
console.log(getExperience());
 
 
//
// задание 9: сравнение 3рех способов
//
 
function first(){
    const first = "JavaScript";
    return first;
}
console.log(first());
 
const second = function(){
    return "JavaScript";
}
console.log(second());
 
const third = () => "JavaScript";
console.log(third());
 
 
//
// задание 10: цикл фор и аргументы через объект 
//
console.log(developer.skills)//находит
 
function showSkills(skills){
    for(let i = 0; i < skills.length; i++){
    console.log(skills[i]);}
}
showSkills(developer.skills);
 
 
//
// задание 11: крч это видимо простая заглушка
//
 
function createSkillTag(skill){
    const span = document.createElement("span");
    span.textContent = skill;
    span.classList.add("skills-list");
    return span;
}
 
 
//
// задание 12: заполняю умения массивом
//
 
function renderSkills(skills){
    const cont = document.querySelector(".skills-list");
    cont.replaceChildren();
 
    for(let i=0; i<skills.length; i++){
        const span = createSkillTag(skills[i]);
        cont.appendChild(span);
    }
}
 
 
//
// задание 13: создание функции для навыков 
//
 
function createServiceCard(service, index){
    const art = document.createElement("article");
    art.classList.add("service-card");
 
    const icon = document.createElement("span");
    icon.classList.add("service-icon")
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
 
    art.appendChild(icon);
    art.appendChild(num);
    art.appendChild(title);
    art.appendChild(desc);
    art.appendChild(arrow);
 
 
    ///задание 
    const serviceKeys = ["landing", "adaptive", "interactive", "webapp"];
    const orderBtn = document.createElement("button");
    orderBtn.type = "button";
    orderBtn.classList.add("button", "button-outline", "order-btn");
    orderBtn.dataset.service = serviceKeys[index] || "landing";
    orderBtn.textContent = "Заказать";
    art.appendChild(orderBtn);
 
 
 
    return art;
}
 
 
//
// задание 14: создание функции для карточек
//
 
function renderServices(services){
 
const contGl = document.querySelector("#services-list");
 contGl.replaceChildren();
 
for(let i=0; i<services.length; i++){
    const card = createServiceCard(services[i], i);
    contGl.appendChild(card);
}
}
 
 
//
// задание 15: подстановка параметров в функции  
//
 
renderSkills(developer.skills);
renderServices(developer.services);
 
 
 
 
 
////////////////////////////////////////////////////
// Лабораторная работа №11
////////////////////////////////////////////////////
 
// Задание 01. Проверка исходной страницы
// Сайт открывается, JS подключён с defer, ошибок в консоли нет.
 
 
// ==========================================
// [ЛР14 - Задание 03] Сохранение темы в localStorage
// ==========================================
const themeBtn = document.querySelector(".theme-toggle");
const THEME_STORAGE_KEY = "growing_theme";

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

applyTheme(localStorage.getItem(THEME_STORAGE_KEY) === "dark");

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        const nextDark = !document.body.classList.contains("dark");
        applyTheme(nextDark);
        localStorage.setItem(THEME_STORAGE_KEY, nextDark ? "dark" : "light");
    });
}
 
 
// Задание 06. Исследуем FAQ
const questions = document.querySelectorAll(".faq-question");
console.log(questions.length);
 
for (const question of questions) {
    console.log(question.textContent);
}
 
 
// Задание 07. HTML FAQ и доступность
// Сделано в index.html: button внутри .faq-item, id="ans1..ans3", aria-controls и aria-expanded="false".
 
 
// Задание 08. Открываем и закрываем ответ
// Задание 09. Только один открытый вопрос
// Задание 10. Значки и aria-expanded
 
for (const btn of questions) {
    btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.contains("active");
 
        // Сначала закрываем все вопросы
        for (const otherBtn of questions) {
            const otherItem = otherBtn.closest(".faq-item");
            otherItem.classList.remove("active");
            otherBtn.setAttribute("aria-expanded", "false");
            otherBtn.querySelector(".icon").textContent = "+";
        }
 
        // Если текущий был закрыт — открываем его
        if (!isOpen) {
            item.classList.add("active");
            btn.setAttribute("aria-expanded", "true");
            btn.querySelector(".icon").textContent = "−";
        }
    });
}
 
 
// Задание 11. Массив отзывов
const reviews = [
    {
        text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»",
        author: "Алина М.",
        rating: 5
    },
    {
        text: "«Понятная структура и живая практика на каждом шаге. Отлично помогает закрепить HTML, CSS и JS.»",
        author: "Данияр К.",
        rating: 5
    },
    {
        text: "«Удобно следить за прогрессом проекта от простой вёрстки до интерактивных блоков.»",
        author: "Мария С.",
        rating: 4
    }
];
 
let currentIndex = 0;
console.log(reviews[currentIndex]);
 
 
// Задание 12. Функция renderSlide()
const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewStars = document.querySelector(".review-stars");
const reviewCounter = document.querySelector("#review-counter");
 
function renderSlide() {
    const review = reviews[currentIndex];
 
    reviewText.textContent = review.text;
    reviewAuthor.textContent = review.author;
    reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
 
    const current = String(currentIndex + 1).padStart(2, "0");
    const total = String(reviews.length).padStart(2, "0");
    reviewCounter.textContent = `${current} / ${total}`;
}
 
 
// Задание 13. Функция nextSlide()
function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}
 
 
// Задание 14. Функция prevSlide()
function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}
 
 
// Задание 15. Подключение и финальное тестирование
const prevBtn = document.querySelector("#prev-review");
const nextBtn = document.querySelector("#next-review");
 
 
prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener("click", nextSlide);
 
renderSlide();

// ==========================================
// [ЛР14 - Задания 09–10] Автослайдер отзывов (5000 мс) + пауза при наведении
// ==========================================
const reviewsSection = document.querySelector("#reviews");
let reviewIntervalId = null;

function startSlider() {
    if (reviewIntervalId !== null) return;
    reviewIntervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(reviewIntervalId);
    reviewIntervalId = null;
}

if (reviewsSection) {
    reviewsSection.addEventListener("mouseenter", stopSlider);
    reviewsSection.addEventListener("mouseleave", startSlider);
}

startSlider();
 
 
 
////////////////////
/////лабораторная 12
////////////////////
 
 
const projects = [
 
    {
        id: 1,
        title: "Coffee House Landing",
        description: "Одностраничный сайт кофейни с меню, акциями и адресами точек.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 5,
        year: 2025,
        image: "images/coffee-landing.jpg"
    },
    {
        id: 2,
        title: "Issyk-Kul Travel",
        description: "Промо-лендинг маршрутов вокруг Иссык-Куля с интерактивными блоками.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/travel-landing.jpg"
    },
    {
        id: 3,
        title: "FitClub Start",
        description: "Лендинг фитнес-клуба с расписанием тренировок и тарифами.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2024,
        image: "images/fitclub-landing.jpg"
    },
    {
        id: 4,
        title: "Bishkek Code Camp",
        description: "Посадочная страница учебного курса по веб-разработке и верстке.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/camp-landing.jpg"
    },
 
    // --- Магазины (shop) — 4 проекта ---
    {
        id: 5,
        title: "Sneaker Vault",
        description: "Витрина магазина кроссовок с карточками товаров и выбором размера.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/sneaker-shop.jpg"
    },
    {
        id: 6,
        title: "BookShelf Store",
        description: "Каталог книжного магазина с подборками новинок и описаниями.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2024,
        image: "images/books-shop.jpg"
    },
    {
        id: 7,
        title: "TechGear Market",
        description: "Магазин аксессуаров и периферии с фильтрацией и быстрым просмотром.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "images/techgear-shop.jpg"
    },
    {
        id: 8,
        title: "GreenLeaf Tea",
        description: "Интернет-витрина сортов чая и посуды с адаптивной сеткой.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2023,
        image: "images/tea-shop.jpg"
    },
 
    // --- Приложения (app) — 4 проекта ---
    {
        id: 9,
        title: "TaskFlow Board",
        description: "Веб-приложение для задач со статусами, приоритетами и сохранением.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "images/taskflow-app.jpg"
    },
    {
        id: 10,
        title: "BudgetPulse",
        description: "Трекер личных расходов и бюджета с подсчётом категорий.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/budget-app.jpg"
    },
    {
        id: 11,
        title: "HabitTracker UI",
        description: "Интерфейс трекера привычек с прогрессом за неделю и месяц.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 4,
        year: 2025,
        image: "images/habit-app.jpg"
    },
    {
        id: 12,
        title: "FocusTimer",
        description: "Таймер фокусировки с короткими перерывами и звуковым сигналом.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2024,
        image: "images/timer-app.jpg"
    }
];
 
 
 
// 
//Задания 04–06
// 
 
const projectTitles = projects.map((project) => project.title);
console.log("Названия проектов:", projectTitles);
 
const foundProject = projects.find((project) => project.id === 5);
console.log("Найден проект (id: 5):", foundProject);
 
const missingProject = projects.find((project) => project.id === 999);
console.log("Отсутствующий проект (id: 999):", missingProject);
 
if (missingProject) {
    console.log("Название найденного:", missingProject.title);
} else {
    console.log("Проект с таким ID не найден — обращаться к .title напрямую нельзя, иначе будет TypeError.");
}
 
const hasReactProject = projects.some((project) => project.technologies.includes("React"));
const hasRustProject = projects.some((project) => project.technologies.includes("Rust"));
 
console.log("Есть ли проект с React:", hasReactProject);
console.log("Есть ли проект с Rust:", hasRustProject);
 
 
// ==========================================
// [ЛР14 - Задание 01] Проверка JSON.stringify и JSON.parse для массива projects
// ==========================================
const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);
console.log("[ЛР14] JSON projects:", typeof jsonProjects, "Восстановлено элементов:", restoredProjects.length);

// ==========================================
// [ЛР14 - Задание 06] Счётчик посещений текущей вкладки через sessionStorage
// ==========================================
const visitsCount = Number(sessionStorage.getItem("growing_session_visits") ?? 0) + 1;
sessionStorage.setItem("growing_session_visits", String(visitsCount));
const sessionVisitsEl = document.querySelector("#session-visits");
if (sessionVisitsEl) {
    sessionVisitsEl.textContent = `Визитов во вкладке: ${visitsCount}`;
}

// ==========================================
// [ЛР14 - Задания 07–08] Избранные проекты (храним только ID)
// ==========================================
const FAVORITES_KEY = "growing_favorites";
let favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? "[]");
let onlyFavorites = false;

const favoritesFilterBtn = document.querySelector("#favorites-filter-btn");
const favoritesCountEl = document.querySelector("#favorites-count");

function updateFavoritesCounter() {
    if (favoritesCountEl) {
        favoritesCountEl.textContent = String(favorites.length);
    }
}

function toggleFavorite(projectId) {
    if (favorites.includes(projectId)) {
        favorites = favorites.filter((id) => id !== projectId);
    } else {
        favorites.push(projectId);
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    updateFavoritesCounter();
    updateProjects();
}

function filterFavorites(items) {
    return onlyFavorites ? items.filter((item) => favorites.includes(item.id)) : items;
}

// ==========================================
// Вспомогательные функции фильтрации, сортировки и поиска
// ==========================================
function filterProjects(projectList, currentCategory = "all") {
    if (currentCategory === "all") {
        return projectList;
    }
    return projectList.filter((project) => project.category === currentCategory);
}

function filterByTechnology(projectList, currentTechnology = "all") {
    if (currentTechnology === "all") {
        return projectList;
    }
    return projectList.filter((project) => project.technologies.includes(currentTechnology));
}

function sortProjects(projectList, currentSortBy = "default") {
    const copy = [...projectList];

    switch (currentSortBy) {
        case "name-asc":
            return copy.sort((a, b) => a.title.localeCompare(b.title, "ru"));
        case "name-desc":
            return copy.sort((a, b) => b.title.localeCompare(a.title, "ru"));
        case "rating-desc":
            return copy.sort((a, b) => b.rating - a.rating);
        case "year-desc":
            return copy.sort((a, b) => b.year - a.year);
        case "default":
        default:
            return copy;
    }
}

function searchProjects(projectsList, searchQuery = "") {
    const normalized = searchQuery.trim().toLowerCase();
    if (!normalized) {
        return projectsList.slice();
    }

    return projectsList.filter((project) => {
        const titleMatch = String(project.title || "").toLowerCase().includes(normalized);
        const descMatch = String(project.description || "").toLowerCase().includes(normalized);
        const techMatch = Array.isArray(project.technologies)
            ? project.technologies.some((tech) =>
                String(tech).toLowerCase().includes(normalized)
            )
            : false;

        return titleMatch || descMatch || techMatch;
    });
}

// ==========================================
// [ЛР14 - Задание 07] Карточка проекта с кнопкой добавления в избранное
// ==========================================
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

    headerRow.appendChild(title);
    headerRow.appendChild(favBtn);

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
    rating.textContent = "Рейтинг: " + "★".repeat(project.rating) + "☆".repeat(5 - project.rating) + ` (${project.rating}/5)`;

    const year = document.createElement("span");
    year.textContent = String(project.year);

    meta.appendChild(rating);
    meta.appendChild(year);

    body.appendChild(headerRow);
    body.appendChild(desc);
    body.appendChild(techList);
    body.appendChild(meta);

    card.appendChild(img);
    card.appendChild(body);

    return card;
}

function renderProjects(projectList, currentLimit = limit) {
    const container = document.getElementById("projects-list");
    container.textContent = "";

    const visibleProjects = projectList.slice(0, currentLimit);
    visibleProjects.forEach((project) => {
        const card = createProjectCard(project);
        container.appendChild(card);
    });
}

// ==========================================
// [ЛР14 - Задание 04] Сохранение и восстановление фильтров и сортировки
// ==========================================
const FILTERS_STORAGE_KEY = "growing_filters";

let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
let query = "";

const categoryButtons = document.querySelectorAll("#project-filters .category[data-category]");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const countElement = document.getElementById("count");
const emptyStateElement = document.getElementById("empty-state");
const showMoreButton = document.getElementById("show-more");
const searchInput = document.querySelector("#project-search");
const clearSearchBtn = document.querySelector("#clear-search-btn");

function saveFilters() {
    localStorage.setItem(FILTERS_STORAGE_KEY, JSON.stringify({
        category,
        technology,
        sortBy
    }));
}

function restoreFiltersUI() {
    const saved = JSON.parse(localStorage.getItem(FILTERS_STORAGE_KEY) ?? "{}");
    if (saved.category) category = saved.category;
    if (saved.technology) technology = saved.technology;
    if (saved.sortBy) sortBy = saved.sortBy;

    categoryButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === category);
    });
    if (techSelect) techSelect.value = technology;
    if (sortSelect) sortSelect.value = sortBy;
}

function updateCounter(count) {
    const visibleCount = Math.min(count, limit);
    countElement.textContent = `Найдено: ${count} из ${projects.length} (показано ${visibleCount})`;
}

function showMore() {
    limit += 4;
    updateProjects();
}

function updateEmptyState(filteredList) {
    const isEmpty = filteredList.length === 0;
    emptyStateElement.classList.toggle("hidden", !isEmpty);
    showMoreButton.classList.toggle("hidden", limit >= filteredList.length);
}

// [ЛР14 - Задание 08] В updateProjects() добавлен filterFavorites() до подсчёта и рендера
function updateProjects() {
    console.log("[debounce] перерисовка с запросом:", JSON.stringify(query), "в", Math.round(performance.now()), "мс");
    const bySearch = searchProjects(projects, query);
    const byCategory = filterProjects(bySearch, category);
    const byTech = filterByTechnology(byCategory, technology);
    const byFav = filterFavorites(byTech);
    const sorted = sortProjects(byFav, sortBy);

    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
}

categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        onlyFavorites = false;
        if (favoritesFilterBtn) {
            favoritesFilterBtn.classList.remove("active");
            favoritesFilterBtn.setAttribute("aria-pressed", "false");
        }
        categoryButtons.forEach((item) => item.classList.remove("active"));
        btn.classList.add("active");

        category = btn.dataset.category;
        limit = 4;
        saveFilters();
        updateProjects();
    });
});

if (favoritesFilterBtn) {
    favoritesFilterBtn.addEventListener("click", () => {
        onlyFavorites = !onlyFavorites;
        favoritesFilterBtn.classList.toggle("active", onlyFavorites);
        favoritesFilterBtn.setAttribute("aria-pressed", String(onlyFavorites));
        limit = 4;
        updateProjects();
    });
}

techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    saveFilters();
    updateProjects();
});

sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    saveFilters();
    updateProjects();
});

showMoreButton.addEventListener("click", showMore);

// ==========================================
// [ЛР14 - Задание 11] Debounce (300 мс) для поиска
// ==========================================
function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

const delayedUpdateProjects = debounce(updateProjects, 300);

if (searchInput) {
    searchInput.addEventListener("input", () => {
        query = searchInput.value;
        limit = 4;
        delayedUpdateProjects();
    });
}

if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        query = "";
        limit = 4;
        updateProjects();
        searchInput.focus();
    });
}

restoreFiltersUI();
updateFavoritesCounter();
updateProjects();
 
 
const contactForm = document.getElementById("contact-form");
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
 
// Задание 08: имя (длина 2–50 после trim и nameRe)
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
 
// Задание 09: email
function validateEmail() {
    const val = contactEmailInput.value.trim();
    const ok = emailRe.test(val);
    return showResult(
        contactEmailInput,
        emailErrorEl,
        ok ? "" : "Введите корректный email (например, student@example.com)."
    );
}
 
// Задание 10: телефон (+996 и 9 цифр)
function validatePhone() {
    const cleaned = contactPhoneInput.value.trim().replace(/[\s()-]/g, "");
    const ok = phoneRe.test(cleaned);
    return showResult(
        contactPhoneInput,
        phoneErrorEl,
        ok ? "" : "Введите номер в формате +996 (700) 123-456."
    );
}
 
// Задание 12: услуга, сообщение (10–500 после trim) и согласие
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
 
// Задание 11: маска телефона +996 (XXX) XXX-XXX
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
 
// Счётчик символов сообщения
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
 
// ==========================================
// [ЛР14 - Задание 05] Черновик сообщения в localStorage
// ==========================================
const DRAFT_STORAGE_KEY = "growing_contact_draft";

contactMessageInput.value = localStorage.getItem(DRAFT_STORAGE_KEY) ?? "";
updateMessageCounter();

contactMessageInput.addEventListener("input", () => {
    localStorage.setItem(DRAFT_STORAGE_KEY, contactMessageInput.value);
});

// ==========================================
// [ЛР14 - Задание 14] Состояния формы: loading / success / error
// ==========================================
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

// ==========================================
// [ЛР14 - Задание 12] Имитация отправки через Promise
// ==========================================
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

// Проверка сценариев then / catch / finally (Задание 12)
// sendForm(true).then(console.log).catch((err) => console.error(err.message)).finally(() => console.log("[ЛР14] Promise (true) завершён"));
// sendForm(false).then(console.log).catch((err) => console.error(err.message)).finally(() => console.log("[ЛР14] Promise (false) завершён"));

// ==========================================
// [ЛР14 - Задание 13] Асинхронный submit с защитой от повторной отправки
// ==========================================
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
        localStorage.removeItem(DRAFT_STORAGE_KEY);
        formFeedbackEl.textContent = "";
        setFormState("success", resultMessage);
    } catch (err) {
        setFormState("error", err.message);
    } finally {
        isSendingForm = false;
        if (sendBtnEl) sendBtnEl.disabled = false;
    }
});
// ==========================================
// Лабораторная работа №13 — Связь услуг с формой (Задание 14)
// ==========================================
document.querySelectorAll(".order-btn").forEach((button) => {
    button.addEventListener("click", () => {
        const serviceValue = button.dataset.service || "";
        contactServiceSelect.value = serviceValue;
 
        const chosenOption = contactServiceSelect.options[contactServiceSelect.selectedIndex];
        const chosenText = chosenOption && chosenOption.value
            ? chosenOption.textContent.trim()
            : "услугу";
 
        contactMessageInput.value = `Здравствуйте! Хочу заказать: ${chosenText}.`;
        updateMessageCounter();

        contactForm.scrollIntoView({ behavior: "smooth", block: "start" });
        contactNameInput.focus();
    });
});