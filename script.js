tailwind.config = {
    theme: {
        extend: {
            colors: {
                brand: {
                    wood: "#E9B23E",
                    woodHover: "#D59B27",
                    navy: "#211D18",
                    cream: "#F7F2EB",
                    text: "#2D3748"
                }
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
                serif: ["Playfair Display", "serif"]
            }
        }
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    if (mobileMenuBtn && mobileMenu) {
        const menuIcon = mobileMenuBtn.querySelector("i");
        const closeMobileMenu = () => {
            mobileMenu.classList.add("hidden");
            mobileMenuBtn.setAttribute("aria-expanded", "false");
            if (menuIcon) {
                menuIcon.classList.remove("fa-xmark");
                menuIcon.classList.add("fa-bars");
            }
        };

        mobileMenuBtn.addEventListener("click", () => {
            const isOpening = mobileMenu.classList.contains("hidden");
            mobileMenu.classList.toggle("hidden");
            mobileMenuBtn.setAttribute("aria-expanded", String(isOpening));
            if (menuIcon) {
                menuIcon.classList.toggle("fa-bars", !isOpening);
                menuIcon.classList.toggle("fa-xmark", isOpening);
            }
        });

        mobileMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMobileMenu);
        });
    }

    const navbar = document.getElementById("navbar");
    if (navbar) {
        const updateNavbar = () => {
            navbar.classList.toggle("shadow-md", window.scrollY > 20);
        };
        window.addEventListener("scroll", updateNavbar, { passive: true });
        updateNavbar();
    }

    const revealElements = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

        revealElements.forEach((element) => revealObserver.observe(element));
    } else {
        revealElements.forEach((element) => element.classList.add("active"));
    }

    const body = document.body;
    const langToggleBtn = document.getElementById("langToggleBtn");
    const mobileLangBtn = document.getElementById("mobileLangBtn");
    const langLabel = document.getElementById("langLabel");

    const toggleLanguage = () => {
        const isAmharic = body.classList.toggle("lang-am");
        if (langLabel) {
            langLabel.textContent = isAmharic ? "English" : "አማርኛ";
        }
    };

    [langToggleBtn, mobileLangBtn].forEach((button) => {
        if (button) button.addEventListener("click", toggleLanguage);
    });

    const requestForm = document.getElementById("customRequestForm");
    const formStatus = document.getElementById("formStatus");
    if (requestForm) {
        requestForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const formData = new FormData(requestForm);
            const name = String(formData.get("name") || "").trim();
            const phone = String(formData.get("phone") || "").trim();
            const furniture = String(formData.get("furniture") || "").trim();
            const details = String(formData.get("details") || "").trim();
            const message = [
                "Hello Melaku Furniture, I would like to ask about a custom order.",
                `Name: ${name}`,
                `Phone: ${phone}`,
                `Furniture: ${furniture}`,
                details ? `Details: ${details}` : ""
            ].filter(Boolean).join("\n");
            const whatsappUrl = `https://wa.me/251938266882?text=${encodeURIComponent(message)}`;

            if (formStatus) {
                formStatus.textContent = body.classList.contains("lang-am")
                    ? "የጥያቄዎ መልእክት በዋትስአፕ ይከፈታል። እባክዎ ይመልከቱና ይላኩ።"
                    : "Your message is ready in WhatsApp. Review it there and press Send.";
            }

            window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        });
    }
});
