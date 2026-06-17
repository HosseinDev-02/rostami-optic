const contactusForm = document.querySelector(".contactus-form");

window.addEventListener("DOMContentLoaded", () => {
    contactusForm.addEventListener("submit", (e) => {
        e.preventDefault();
    });
});
