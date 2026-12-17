
// 1. DARK / LIGHT MODE

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }

});


// 2. MOBILE HAMBURGER MENU

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }

});


// Close mobile menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";

    });

});


// 3. PROJECT DETAILS POPUP

const projectButtons = document.querySelectorAll(".project-btn");

const projectModal = document.getElementById("project-modal");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");


// Project information

const projects = {

    hostel: {

        title: "Hostel Management System",

        image: "hostel/dashboard.JPG",

        description:
            "A web-based hostel management application designed to simplify hostel administration, student records and room allocation.",

        features: [
            "Admin Dashboard",
            "Student Management",
            "Room Allocation",
            "Room Availability Management"
        ],

        technologies: [
            "Laravel",
            "PHP",
            "MySQL",
            "Bootstrap"
        ]

    },


    brainhunt: {

        title: "BrainHunt",

        image: "brainhunt/dashboard.png",

        description:
            "An interactive puzzle-solving platform where users can explore challenges, submit answers and earn points through their problem-solving skills.",

        features: [
            "User Authentication",
            "Interactive Puzzles",
            "Answer Submission",
            "Points System",
            "Leaderboard"
        ],

        technologies: [
            "Laravel",
            "PHP",
            "MySQL",
            "JavaScript"
        ]

    },


    "task-manager": {

        title: "Task Manager",

        image: "taskmanager/dashboard.png",

        description:
            "A student productivity application designed to organize academic tasks, manage deadlines and track task completion.",

        features: [
            "Add and Manage Tasks",
            "Deadline Management",
            "Task Completion Status",
            "Progress Tracking"
        ],

         technologies: [
            "Laravel",
            "PHP",
            "MySQL",
            "JavaScript"
        ]

    }

};


// Open project popup

projectButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const projectId = button.getAttribute("data-project");

        const project = projects[projectId];

        if (!project) return;


        modalBody.innerHTML = `

            <div class="project-modal-details">

                <img src="${project.image}"
                     alt="${project.title}"
                     class="modal-project-image">

                <h2>${project.title}</h2>

                <p class="modal-description">
                    ${project.description}
                </p>

                <h3>Key Features</h3>

                <ul class="modal-features">

                    ${project.features.map(function (feature) {
                        return `<li>${feature}</li>`;
                    }).join("")}

                </ul>

               

                

            </div>

        `;


        projectModal.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


// Close popup using close button

modalClose.addEventListener("click", closeProjectModal);


// Close popup by clicking outside

projectModal.addEventListener("click", function (event) {

    if (event.target === projectModal) {
        closeProjectModal();
    }

});


// Close popup using Escape key

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeProjectModal();
    }

});


function closeProjectModal() {

    projectModal.classList.remove("active");

    document.body.style.overflow = "";

}


// 4. ABOUT SECTION SCROLL ANIMATION

const aboutSection = document.querySelector("#about");

const aboutObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            aboutSection.classList.add("show-about");

        }

    });

}, {
    threshold: 0.3
});

aboutObserver.observe(aboutSection);
