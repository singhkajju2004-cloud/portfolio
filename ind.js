// ==========================
// Loader Animation
// ==========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);

    }, 1500);

});


// ==========================
// Typing Animation
// ==========================

const words = [
    "Frontend Developer",
    "Web Designer",
    "JavaScript Developer",
    "UI/UX Enthusiast",
    "B.Tech CSE Student"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 120);
}

typeEffect();


// ==========================
// Navbar Background Effect
// ==========================

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {

        nav.style.background =
            "rgba(5,8,22,0.95)";

        nav.style.boxShadow =
            "0 10px 30px rgba(0,245,255,0.1)";

    } else {

        nav.style.background =
            "rgba(255,255,255,0.05)";

        nav.style.boxShadow = "none";
    }

});


// ==========================
// Scroll Reveal Animation
// ==========================

const revealElements = document.querySelectorAll(
    ".about-box, .timeline-box, .skill-card, .project-card, .stat-box"
);

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const elementTop =
            element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (elementTop < windowHeight - revealPoint) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(60px)";
    element.style.transition = "all 0.8s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// ==========================
// Active Navbar Link
// ==========================

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {
            link.classList.add("active");
        }

    });

});


// ==========================
// Counter Animation
// ==========================

const counters =
    document.querySelectorAll(".stat-box h2");

let counterStarted = false;

function startCounters() {

    if (counterStarted) return;

    const statsSection =
        document.querySelector(".stats");

    const sectionTop =
        statsSection.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight - 100) {

        counterStarted = true;

        counters.forEach(counter => {

            const target =
                parseInt(counter.innerText);

            let count = 0;

            const updateCounter = () => {

                count += Math.ceil(target / 40);

                if (count > target) {
                    count = target;
                }

                if (
                    counter.innerText.includes("+")
                ) {
                    counter.innerText =
                        count + "+";
                }
                else if (
                    counter.innerText.includes("%")
                ) {
                    counter.innerText =
                        count + "%";
                }

                if (count < target) {
                    requestAnimationFrame(
                        updateCounter
                    );
                }

            };

            updateCounter();

        });

    }

}

window.addEventListener(
    "scroll",
    startCounters
);


// ==========================
// Project Card 3D Effect
// ==========================

const cards =
    document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mousemove",
        (e) => {

            const rect =
                card.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;

            const rotateX =
                (y - rect.height / 2) / 10;

            const rotateY =
                (rect.width / 2 - x) / 10;

            card.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 scale(1.05)`;

        });

    card.addEventListener("mouseleave",
        () => {

            card.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

        });

});


// ==========================
// Smooth Scroll
// ==========================

document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener(
        "click",
        function (e) {

            e.preventDefault();

            const target =
                document.querySelector(
                    this.getAttribute("href")
                );

            target.scrollIntoView({
                behavior: "smooth"
            });

        });

});


// ==========================
// Contact Form
// ==========================

const form =
    document.querySelector("form");

form.addEventListener(
    "submit",
    function (e) {

        e.preventDefault();

        alert(
            "Thank You! Your message has been sent."
        );

        form.reset();

    });

});