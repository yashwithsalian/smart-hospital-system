// SmartCare Hospital Website

console.log("SmartCare Hospital Website Loaded");

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});

// Welcome message
function welcomeMessage() {
    alert("Welcome to SmartCare Hospital!");
}
