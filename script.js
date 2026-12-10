
// 1. TYPING EFFECT

const words = [
    "AI & ML solutions",
    "full-stack web apps",
    "clean, scalable software"
];

let w = 0;
let c = 0;
let deleting = false;

const el = document.getElementById("typed");

function type() {
    if (!el) return;

    const word = words[w];

    el.textContent = word.substring(
        0,
        deleting ? c-- : c++
    );

    let speed = deleting ? 40 : 90;

    if (!deleting && c > word.length) {
        deleting = true;
        speed = 1400;
    } else if (deleting && c < 0) {
        deleting = false;
        w = (w + 1) % words.length;
        speed = 400;
    }

    setTimeout(type, speed);
}

type();


// 2. SCROLL REVEAL

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});


// 3. NAVBAR BACKGROUND

const navbar = document.getElementById("nav");

window.addEventListener("scroll", () => {
    if (navbar) {
        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );
    }
});


// 4. MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuBtn.setAttribute("aria-expanded", isOpen);
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });
}


// 5. AUTOMATIC COPYRIGHT YEAR

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}
