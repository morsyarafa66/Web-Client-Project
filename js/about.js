document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    updateCartCounter();
    setupMobileMenu();
});

function setupMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    }
}