document.addEventListener("DOMContentLoaded", async () => {

    const container = document.getElementById("bihs-header-container");

    if (!container) return;

    try {

        const response = await fetch("header-new.html");

        if (!response.ok) {
            throw new Error("Unable to load header");
        }

        container.innerHTML = await response.text();

        const menuButton = document.getElementById("menu-button");
        const menuPanel = document.getElementById("menu-panel");

        function closeMenu() {
            menuPanel.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open menu");
        }

        menuButton.addEventListener("click", () => {
            const isOpen = menuPanel.classList.toggle("open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close menu" : "Open menu"
            );
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeMenu();
        });

        document.addEventListener("click", (e) => {
            if (!e.target.closest(".header")) closeMenu();
        });

    } catch (error) {
        console.error("BIHS header:", error);
    }

});