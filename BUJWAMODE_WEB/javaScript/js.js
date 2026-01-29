// =============================
//  MAIN SCRIPT
// =============================

document.addEventListener("DOMContentLoaded", () => {

    /* =============================
       1. MOBILE NAVIGATION
    ============================= */
    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.getElementById("mainNav");
    const navList = mainNav ? mainNav.querySelector("ul") : null;
    const navLinks = document.querySelectorAll("#mainNav a");

    if (menuToggle && navList) {

        menuToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            navList.classList.toggle("show");
            menuToggle.classList.toggle("active");
        });

        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navList.classList.remove("show");
                menuToggle.classList.remove("active");
            });
        });

        document.addEventListener("click", (e) => {
            if (!mainNav.contains(e.target) && !menuToggle.contains(e.target)) {
                navList.classList.remove("show");
                menuToggle.classList.remove("active");
            }
        });
    }

    /* =============================
       2. ACTIVE PAGE HIGHLIGHT
    ============================= */
    const currentPage = location.pathname.split("/").pop() || "index.html";

    navLinks.forEach(link => {
        const href = link.getAttribute("href");
        if (href === currentPage) {
            link.classList.add("active");
        }
    });

    /* =============================
       3. PRODUCT CARD CLICK
       
    ============================= */
    const productCards = document.querySelectorAll(".product-card");

    productCards.forEach(card => {
        card.addEventListener("click", (e) => {

            // Allow buttons & links to work
            if (e.target.closest("a, button")) return;

            const title = card.querySelector(".product-title")?.innerText || "Product";
            const price = card.querySelector(".product-price")?.innerText || "";

            alert(`${title}\n${price}`);
        });
    });
/* =============================
   PRODUCT MODAL 
============================= */
const productModal = document.getElementById("productModal");
const modalImg = document.getElementById("modalProductImg");
const modalTitle = document.getElementById("modalProductTitle");
const modalPrice = document.getElementById("modalProductPrice");
const modalDesc = document.getElementById("modalProductDesc");
const modalClose = document.querySelector(".product-modal-close");

document.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", (e) => {

        // Allow buttons / links / WhatsApp
        if (e.target.closest("a, button")) return;

        modalImg.src = card.querySelector("img")?.src || "";
        modalTitle.textContent = card.querySelector(".product-title")?.innerText || "";
        modalPrice.textContent = card.querySelector(".product-price")?.innerText || "";
        modalDesc.textContent = card.querySelector(".product-description")?.innerText || "";

        productModal.style.display = "flex";
    });
});

modalClose.addEventListener("click", () => {
    productModal.style.display = "none";
});

productModal.addEventListener("click", (e) => {
    if (e.target === productModal) {
        productModal.style.display = "none";
    }
});

    /* =============================
       5. STICKY HEADER
    ============================= */
    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header?.classList.add("sticky");
        } else {
            header?.classList.remove("sticky");
        }
    });

    /* =============================
       6. SMOOTH SCROLL
    ============================= */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const target = document.querySelector(this.getAttribute("href"));
            if (!target) return;

            e.preventDefault();
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: "smooth"
            });
        });
    });

    console.log("✅ Clean JS loaded successfully");
});
