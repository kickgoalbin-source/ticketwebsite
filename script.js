const body = document.body;

const sun = document.querySelector(".sun");
const stars = document.querySelector(".stars");
const night = document.querySelector(".night-overlay");

const heroLogo = document.querySelector(".hero-logo");

const mountainBack = document.querySelector(".mountain-back");
const mountainFront = document.querySelector(".mountain-front");

const navbar = document.querySelector(".navbar");

const hero = document.querySelector(".hero");

const revealItems = document.querySelectorAll(
    ".waitlist, .idea, .idea-card"
);

const heroHeight = window.innerHeight * 1.5;

function clamp(value, min, max){

    return Math.min(max, Math.max(min, value));

}

function updateScene(){

    const scroll = window.scrollY;

    const progress = clamp(
        scroll / heroHeight,
        0,
        1
    );

    /* --------------------------
       NIGHT FADE
    -------------------------- */

    night.style.opacity = progress;

    stars.style.opacity = progress * 1.15;

    /* --------------------------
       BODY THEME
    -------------------------- */

    if(progress > 0.55){

        body.classList.add("dark");
        navbar.classList.add("nav-dark");

    }

    else{

        body.classList.remove("dark");
        navbar.classList.remove("nav-dark");

    }

    /* --------------------------
       SUN
    -------------------------- */

    const sunScale =
        1 - progress * 0.65;

    const sunY =
        progress * 420;

    const sunOpacity =
        1 - progress * 1.2;

    sun.style.transform =
        `translateY(${sunY}px) scale(${sunScale})`;

    sun.style.opacity =
        Math.max(sunOpacity,0);

    /* --------------------------
       HERO LOGO
    -------------------------- */

    const logoY =
        progress * 180;

    const logoScale =
        1 - progress * .25;

    heroLogo.style.transform =
        `translateY(${logoY}px)
         rotate(7deg)
         scale(${logoScale})`;

    heroLogo.style.opacity =
        1 - progress * 1.3;

    /* --------------------------
       MOUNTAINS
    -------------------------- */

    mountainBack.style.opacity =
        .65 - progress * .65;

    mountainFront.style.opacity =
        .95 - progress * .95;

    mountainBack.style.transform =
        `translateY(${progress*40}px)`;

    mountainFront.style.transform =
        `translateY(${progress*70}px)`;

}

window.addEventListener(
    "scroll",
    updateScene
);

updateScene();

/* ==================================
   REVEAL ANIMATIONS
================================== */

const observer =
new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add(
                "visible"
            );

        }

    });

},

{

    threshold:.15

}

);

revealItems.forEach(item=>{

    item.classList.add("fade-up");

    observer.observe(item);

});

/* ==================================
   WAITLIST
================================== */

const form =
document.getElementById(
    "waitlistForm"
);

const emailInput =
document.getElementById(
    "emailInput"
);

const success =
document.getElementById(
    "successMessage"
);

const STORAGE_KEY =
"ticketbot_waitlist";
/* ==================================
   LOAD EXISTING WAITLIST
================================== */

let waitlist = [];

try {

    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {

        waitlist = JSON.parse(saved);

    }

} catch (err) {

    waitlist = [];

}

/* ==================================
   EMAIL VALIDATION
================================== */

function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}

/* ==================================
   SUCCESS STATE
================================== */

function showSuccess(email) {

    form.style.display = "none";

    success.style.display = "block";

    success.animate(

        [
            {
                opacity: 0,
                transform: "translateY(20px)"
            },

            {
                opacity: 1,
                transform: "translateY(0px)"
            }

        ],

        {
            duration: 700,
            easing: "ease-out",
            fill: "forwards"
        }

    );

    console.log("Joined waitlist:", email);

}

/* ==================================
   SUBMIT
================================== */

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = emailInput.value
        .trim()
        .toLowerCase();

    if (!isValidEmail(email)) {

        alert("Please enter a valid email.");

        return;

    }

    if (!waitlist.includes(email)) {

        waitlist.push(email);

        localStorage.setItem(

            STORAGE_KEY,

            JSON.stringify(waitlist)

        );

    }

    showSuccess(email);

});

/* ==================================
   RESTORE SUCCESS IF ALREADY JOINED
================================== */

const rememberedEmail =
localStorage.getItem("ticketbot_last_email");

if (rememberedEmail) {

    emailInput.value = rememberedEmail;

}

form.addEventListener("submit", () => {

    localStorage.setItem(

        "ticketbot_last_email",

        emailInput.value.trim()

    );

});

/* ==================================
   HERO PARALLAX
================================== */

const heroLogoElement =
document.querySelector(".hero-logo");

hero.addEventListener("mousemove", (e) => {

    if (window.innerWidth < 900) return;

    const rect = hero.getBoundingClientRect();

    const x =
        (e.clientX - rect.left) / rect.width;

    const y =
        (e.clientY - rect.top) / rect.height;

    const rotate =
        (x - 0.5) * 8;

    const moveX =
        (x - 0.5) * 18;

    const moveY =
        (y - 0.5) * 18;

    heroLogoElement.style.transform =

        `translate(${moveX}px, ${moveY}px)
         rotate(${7 + rotate}deg)`;

});

hero.addEventListener("mouseleave", () => {

    heroLogoElement.style.transform =

        "translate(0px,0px) rotate(7deg)";

});

/* ==================================
   RESIZE
================================== */

window.addEventListener("resize", () => {

    updateScene();

});

/* ==================================
   NAV SHADOW
================================== */

window.addEventListener("scroll", () => {

    const y = window.scrollY;

    navbar.style.boxShadow =

        `0 ${10 + y * .02}px ${40 + y * .05}px rgba(0,0,0,.18)`;

});

/* ==================================
   STAR TWINKLE
================================== */

setInterval(() => {

    const opacity =

        0.85 +

        Math.random() * .15;

    stars.style.opacity =

        body.classList.contains("dark")

            ? opacity

            : 0;

}, 2500);

/* ==================================
   INITIALIZE
================================== */

document.addEventListener("DOMContentLoaded", () => {

    updateScene();

    revealItems.forEach(item => {

        const rect = item.getBoundingClientRect();

        if (rect.top < window.innerHeight * .85) {

            item.classList.add("visible");

        }

    });

});