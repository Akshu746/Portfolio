// Typing animation
// Fake form submission feedback
document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    const msg = document.getElementById("form-message");

    if (contactForm && msg) {
        msg.style.opacity = "0"; // ensure clean start
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            msg.textContent = "✅ Message Sent Successfully!";
            msg.classList.add("show");
            setTimeout(() => {
                msg.classList.remove("show");
            }, 2000);
            e.target.reset();
        });
    }
});


// Scroll Reveal Animation
window.addEventListener("scroll", () => {
    const reveals = document.querySelectorAll(".reveal");
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const revealTop = reveals[i].getBoundingClientRect().top;
        const revealPoint = 100;
        if (revealTop < windowHeight - revealPoint) {
            reveals[i].classList.add("active");
        }
    }
});

// Fake form submission feedback
window.addEventListener("load", () => {
    const contactForm = document.getElementById("contactForm");
    const msg = document.getElementById("form-message");

    if (contactForm && msg) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            msg.textContent = "✅ Message Sent Successfully!";
            msg.classList.add("show");
            setTimeout(() => {
                msg.classList.remove("show");
            }, 2000);
            e.target.reset();
        });
    }
});