
// Mobile navigation
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close menu after clicking a link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Lucide icons
if (typeof lucide !== 'undefined') {
  lucide.createIcons();
}

// Reveal animations when scrolling
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.section, .project-card, .skill-card, .timeline-item, .achievement-card')
  .forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(25px)';
    element.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    observer.observe(element);
  });

// Automatic year
document.getElementById('year').textContent = new Date().getFullYear();
// ===== SCRAPBOOK STAR CURSOR TRAIL =====

document.addEventListener("mousemove", function (e) {
    const star = document.createElement("span");

    star.className = "cursor-star";
    star.innerHTML = "✦";

    star.style.left = e.clientX + "px";
    star.style.top = e.clientY + "px";

    document.body.appendChild(star);

    star.addEventListener("animationend", () => {
        star.remove();
    });
});
// ===== BACK TO TOP BUTTON =====

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
// ===== PROJECT DETAILS POPUP =====
const projectModal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTags = document.getElementById("modalTags");
const closeModal = document.getElementById("closeModal");

document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", function (e) {

        // Do not open popup when GitHub button is clicked
        if (e.target.closest("a")) return;

        modalTitle.textContent = card.querySelector("h3").textContent;
        modalDescription.textContent = card.querySelector("p").textContent;

        modalTags.innerHTML = "";

        card.querySelectorAll(".project-tags span").forEach(tag => {
            const newTag = document.createElement("span");
            newTag.textContent = tag.textContent;
            modalTags.appendChild(newTag);
        });

        projectModal.classList.add("active");
    });
});

// Close popup with close button
closeModal.addEventListener("click", function () {
    projectModal.classList.remove("active");
});

// Close when clicking outside the popup
projectModal.addEventListener("click", function (e) {
    if (e.target === projectModal) {
        projectModal.classList.remove("active");
    }
});

// Close with Escape key
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        projectModal.classList.remove("active");
    }
});

/* ===== MINI GUESTBOOK FUNCTIONALITY ===== */
const guestbookForm = document.getElementById("guestbookForm");
const guestbookMessages = document.getElementById("guestbookMessages");

if (guestbookForm && guestbookMessages) {
    const savedNotes = JSON.parse(localStorage.getItem("portfolioGuestbook") || "[]");

    function displayGuestbookNotes(notes) {
        guestbookMessages.innerHTML = "";

        notes.forEach(note => {
            const card = document.createElement("div");
            card.className = "guestbook-note";

            const heading = document.createElement("h4");
            heading.textContent = note.name;

            const paragraph = document.createElement("p");
            paragraph.textContent = note.message;

            card.appendChild(heading);
            card.appendChild(paragraph);
            guestbookMessages.appendChild(card);
        });
    }

    displayGuestbookNotes(savedNotes);

    guestbookForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("guestName").value.trim();
        const message = document.getElementById("guestMessage").value.trim();

        if (!name || !message) return;

        const notes = JSON.parse(localStorage.getItem("portfolioGuestbook") || "[]");

        notes.unshift({ name, message });
        const limitedNotes = notes.slice(0, 30);

        localStorage.setItem("portfolioGuestbook", JSON.stringify(limitedNotes));

        displayGuestbookNotes(limitedNotes);
        guestbookForm.reset();
    });
}
/* ===== LOADING SCREEN ===== */
window.addEventListener("load", function () {
    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(function () {
            loader.classList.add("loader-hidden");
        }, 1200);
    }
});

/* ===== 3D SKILLS DOOR INTERACTION ===== */
const skillsDoorFrame = document.getElementById("skillsDoorFrame");
const skillsDoor = document.getElementById("skillsDoor");

if (skillsDoorFrame && skillsDoor) {
    skillsDoor.addEventListener("click", function () {
        skillsDoorFrame.classList.toggle("open");

        const isOpen = skillsDoorFrame.classList.contains("open");
        skillsDoor.setAttribute("aria-expanded", isOpen);
        skillsDoor.setAttribute(
            "aria-label",
            isOpen ? "Close skills door" : "Open skills door"
        );
    });
}

const aboutFlipCard = document.getElementById("aboutFlipCard");

if (aboutFlipCard) {
    aboutFlipCard.addEventListener("click", function () {
        aboutFlipCard.classList.toggle("flipped");
    });
}
/* ===== INTERACTIVE BOOKSHELF ===== */

const interestBooks = document.querySelectorAll(".interest-book");

interestBooks.forEach((book) => {
    const button = book.querySelector(".bookshelf-book");

    if (button) {
        button.addEventListener("click", () => {
            const isAlreadyOpen = book.classList.contains("open");

            // Close all books first
            interestBooks.forEach((otherBook) => {
                otherBook.classList.remove("open");
            });

            // Open the selected book if it was previously closed
            if (!isAlreadyOpen) {
                book.classList.add("open");
            }
        });
    }
});
/* ===== ACHIEVEMENT POPUP INTERACTION ===== */

const achievementPopup = document.getElementById("achievementPopup");
const achievementPopupTitle = document.getElementById("achievementPopupTitle");
const achievementPopupText = document.getElementById("achievementPopupText");
const achievementPopupClose = document.getElementById("achievementPopupClose");

const achievementItems = document.querySelectorAll(
    ".certificate-note, .event-ticket"
);

function closeAchievementPopup() {
    if (achievementPopup) {
        achievementPopup.classList.remove("show");
    }
}

achievementItems.forEach((item) => {
    item.addEventListener("click", () => {
        const title = item.querySelector("h4");
        const description = item.querySelector("p");

        if (!title || !description || !achievementPopup) return;

        achievementPopupTitle.textContent = title.textContent;
        achievementPopupText.textContent = description.textContent;

        achievementPopup.classList.add("show");
    });
});

if (achievementPopupClose) {
    achievementPopupClose.addEventListener("click", closeAchievementPopup);
}

if (achievementPopup) {
    achievementPopup.addEventListener("click", (event) => {
        if (event.target === achievementPopup) {
            closeAchievementPopup();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeAchievementPopup();
    }
});