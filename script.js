document.addEventListener("DOMContentLoaded", () => {
    /* INTRO – fade out */
    const intro = document.querySelector("#intro");
    setTimeout(() => {
        if (intro) intro.classList.add("hidden");
    }, 1500);

    /* ELEMENTLƏR */
    const toggleBtn = document.querySelector(".category-toggle"); // 3 xətt
    const sideMenu = document.querySelector(".side-menu");
    const closeBtn = document.querySelector(".side-menu-close");
    const backdrop = document.querySelector(".side-menu-backdrop");

    const heroSection = document.querySelector("#home");
    const menuSection = document.querySelector("#menu-section");
    const categoryCards = document.querySelectorAll(".menu-card");
    const categoryItems = document.querySelectorAll(".category-list li");

    /* --- SIDEBAR AÇ / BAĞLA --- */
    const openMenu = () => {
        sideMenu.classList.add("open");
        backdrop.classList.add("visible");
    };

    const closeMenuFn = () => {
        sideMenu.classList.remove("open");
        backdrop.classList.remove("visible");
    };

    toggleBtn.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", closeMenuFn);
    backdrop.addEventListener("click", closeMenuFn);

    /* --- ANA SƏHİFƏ – hero görünür, menyu gizlənir --- */
    function showHome() {
        heroSection.classList.remove("hidden");
        menuSection.classList.add("hidden");
        closeMenuFn();
    }

    /* --- KATEQORİYA SEÇİMİ --- */
    categoryItems.forEach(item => {
        item.addEventListener("click", () => {
            const category = item.dataset.category;
            const isHome = item.dataset.action === "home";

            // aktiv olan class
            categoryItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");

            if (isHome) {
                showHome();
                return;
            }

            // Hero gizlə, menyu aç
            heroSection.classList.add("hidden");
            menuSection.classList.remove("hidden");

            // Kartları filtrlə
            categoryCards.forEach(card => {
                if (card.dataset.category === category) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });

            closeMenuFn();
        });
    });

    /* --- EMOJI CLOUD --- */
    initEmojiCloud();
});


/* === EMOJI FONU FUNKSİYASI === */
function initEmojiCloud() {
    const container = document.querySelector(".emoji-cloud");
    if (!container) return;

    container.innerHTML = "";

    const emojis = [
        "🍕","🍝","🍷","🫒","🧀","🍅","🍋","🍇","🍤","🥐",
        "🥖","🍸","🍊","🍨","🥗","🫐","🍑","🍾","🍰","🥓"
    ];

    const COUNT = 35; // yazıya girməsin deyə azaldılmış

    for (let i = 0; i < COUNT; i++) {
        const el = document.createElement("div");
        el.className = "emoji-item";
        el.textContent = emojis[i % emojis.length];

        // Yuxarı və aşağı zolaq boşluğu
        const zone = Math.random() < 0.5
            ? 6 + Math.random() * 30   // 6–36%
            : 68 + Math.random() * 27; // 68–95%

        el.style.top = zone + "%";
        el.style.left = 4 + Math.random() * 92 + "%";
        el.style.fontSize = (22 + Math.random() * 10) + "px";
        el.style.transform = `rotate(${Math.random()*40 - 20}deg)`;

        container.appendChild(el);
    }
}
