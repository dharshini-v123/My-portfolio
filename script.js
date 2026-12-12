// 1. WELCOME INTRO - 2 SECONDS

window.addEventListener("load", function () {

const welcome = document.getElementById("welcome-screen");

setTimeout(function () {

    welcome.classList.add("hide");

}, 2000);

});

// 2. PROJECT DESCRIPTION TOGGLE

function toggleProject() {

const description = document.getElementById("project-description");

const button = document.getElementById("project-button");

if (description.style.display === "none") {

    description.style.display = "block";

    button.textContent = "Show Less";

} else {

    description.style.display = "none";

    button.textContent = "View Project";

}

}

// 3. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
"#about, #skills, #projects, #education, #contact, #resume, .skill-box, .project-card, .education-box"
);

const observer = new IntersectionObserver(function (entries) {

entries.forEach(function (entry) {

    if (entry.isIntersecting) {

        entry.target.classList.add("show");

    }

});

}, {

threshold: 0.15

});

revealElements.forEach(function (element) {

element.classList.add("reveal");

observer.observe(element);

});

// 4. BACK TO TOP BUTTON

const topButton = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

if (window.scrollY > 300) {

    topButton.style.display = "block";

} else {

    topButton.style.display = "none";

}

});

// 5. SCROLL TO TOP

function scrollToTop() {

window.scrollTo({

    top: 0,

    behavior: "smooth"

});

}

// 6. AUTOMATIC FOOTER YEAR

const year = document.getElementById("year");

if (year) {

year.textContent = new Date().getFullYear();

}
function openResume() {
    document.getElementById("resumePage").style.display = "block";
    document.body.style.overflow = "hidden";
}

function closeResume() {
    document.getElementById("resumePage").style.display = "none";
    document.body.style.overflow = "auto";
}