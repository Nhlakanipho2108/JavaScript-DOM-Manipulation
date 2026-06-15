// ======================================================
// MobiWash Online Booking System - Login Module
// ======================================================

// Wait for the page to load completely
document.addEventListener("DOMContentLoaded", () => {

    // ==================================================
    // ELEMENT SELECTION
    // ==================================================

    const loginForm = document.getElementById("loginForm") || document.getElementById("login-form");
    const usernameInput = document.getElementById("username") || document.getElementById("uname");
    const passwordInput = document.getElementById("password") || document.getElementById("pwd");

    const errorModal = document.getElementById("errorModal") || document.querySelector(".modal");
    const closeModalBtn = document.getElementById("closeModal") || errorModal?.querySelector("button, .close-button");

    const toggleBtn = document.getElementById("toggleBtn") || document.querySelector(".btn-toggle-nav");
    const sidebar = document.getElementById("sidebar") || document.querySelector(".nav-sidebar");
    const navLinks = document.querySelectorAll(".nav-link, .nav-main ul li a, .nav-sidebar ul li a");

    // ==================================================
    // MODAL MANAGEMENT
    // ==================================================

    // Hide modal when page loads
    if (errorModal) {
        errorModal.style.display = "none";
    }

    /**
     * Show error modal
     */
    function showModal() {
        errorModal.style.display = "flex";
    }

    /**
     * Hide error modal
     */
    function hideModal() {
        errorModal.style.display = "none";
    }

    // Close modal when close button is clicked
    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", hideModal);
    }

    // Close modal when clicking outside modal content
    if (errorModal) {
        errorModal.addEventListener("click", (event) => {
            if (event.target === errorModal) {
                hideModal();
            }
        });
    }

    // ==================================================
    // AUTHENTICATION
    // ==================================================

    // Demo credentials
    const validUsername = "admin";
    const validPassword = "123456";

    /**
     * Handle login form submission
     */
    if (loginForm && usernameInput && passwordInput) {
        loginForm.addEventListener("submit", (event) => {

            // Prevent page refresh
            event.preventDefault();

            const username = usernameInput.value.trim();
            const password = passwordInput.value.trim();

            // Check credentials
            if (
                username === validUsername &&
                password === validPassword
            ) {

                // Successful login
                window.location.href = "index.html";

            } else {

                // Invalid login
                showModal();
            }
        });
    }

    if (!window.validateLogin) {
        window.validateLogin = (event) => {
            if (event && typeof event.preventDefault === "function") {
                event.preventDefault();
            }
            loginForm?.requestSubmit();
        };
    }

    if (!window.dismissModal) {
        window.dismissModal = hideModal;
    }

    if (!window.toggleNav) {
        window.toggleNav = () => {
            if (toggleBtn) {
                toggleBtn.click();
            }
        };
    }

    // ==================================================
    // SIDEBAR TOGGLE FUNCTIONALITY
    // ==================================================

    let sidebarOpen = false;

    if (toggleBtn && sidebar) {

        toggleBtn.addEventListener("click", () => {

            sidebarOpen = !sidebarOpen;

            if (sidebarOpen) {

                // Expand sidebar
                sidebar.style.width = "272px";

                // Rotate toggle button
                toggleBtn.style.transform = "rotate(90deg)";

                // Fade in links
                navLinks.forEach(link => {
                    link.style.opacity = "1";
                    link.style.visibility = "visible";
                });

            } else {

                // Collapse sidebar
                sidebar.style.width = "50px";

                // Reset rotation
                toggleBtn.style.transform = "rotate(0deg)";

                // Fade out links
                navLinks.forEach(link => {
                    link.style.opacity = "0";
                    link.style.visibility = "hidden";
                });
            }
        });
    }
});
