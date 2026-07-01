async function loadComponent(id, file) {

    const element = document.getElementById(id);

    if (!element) return;

    try {

        const response = await fetch(file);

        if (!response.ok) {
            throw new Error(`Cannot load ${file}`);
        }

        element.innerHTML = await response.text();

    } catch (error) {

        console.error(error);

    }

}

document.addEventListener("DOMContentLoaded", async () => {

    await loadComponent("header", "header.html");
    await loadComponent("footer", "footer.html");

    setActiveMenu();

});

function setActiveMenu() {

    const current = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("nav a").forEach(link => {

        const href = link.getAttribute("href");

        if (!href) return;

        if (
            href === current ||
            (current === "index.html" && href === "index.html#about")
        ) {
            link.classList.add("active");
        }

    });

}