// ========================================
// THE GILDED FAMILY
// Website Magic
// ========================================

console.log(
    "Welcome to The Gilded Family! May your stay be magical. ✨"
);


// ========================================
// FOOTER YEAR
// ========================================

const footer = document.querySelector("footer");

if (footer) {

    const year = new Date().getFullYear();

    const copyright = document.createElement("p");

    copyright.className = "copyright";

    copyright.textContent = `© ${year} The Gilded Family`;

    footer.appendChild(copyright);

}


// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================

const revealElements = document.querySelectorAll(
    ".about, .community-card, .events"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


// ========================================
// FLOATING MAGICAL PAGE SPARKLES
// ========================================

function createSparkle() {

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    sparkle.textContent = ["✦", "♡", "✧"][
        Math.floor(Math.random() * 3)
    ];

    sparkle.style.left = Math.random() * 100 + "vw";

    sparkle.style.bottom = "-20px";

    sparkle.style.animationDuration =
        (Math.random() * 4 + 4) + "s";

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 8000);

}


// Create floating sparkles occasionally

setInterval(createSparkle, 1200);


// ========================================
// MAGICAL MOUSE PARTICLE TRAIL
// ========================================

document.addEventListener("mousemove", function (event) {

    const sparkle = document.createElement("span");

    sparkle.className = "cursor-sparkle";

    sparkle.textContent = ["✦", "♡", "✧"][
        Math.floor(Math.random() * 3)
    ];

    sparkle.style.left = event.clientX + "px";

    sparkle.style.top = event.clientY + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 800);

});


// ========================================
// EVENT CALENDAR FILTERS
// ========================================

const filterButtons = document.querySelectorAll(".filter-button");

const eventCards = document.querySelectorAll(".event-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedFilter = button.dataset.filter;


        // Update active button

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");


        // Filter event cards

        eventCards.forEach(card => {

            const category = card.dataset.category;

            if (
                selectedFilter === "all" ||
                category === selectedFilter
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


// ========================================
// END OF THE GILDED FAMILY WEBSITE MAGIC
// ========================================

console.log("The Gilded Family magic is ready! ✨");
