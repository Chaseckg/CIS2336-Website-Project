// ===================== NAVIGATION MENU (every page) =====================

let navToggle = document.querySelector(".nav-toggle");
let mainNav = document.getElementById("main-nav");

// 1. Highlight the link for the page we're on.
//    location.pathname is like "/faq.html" - we keep just the file name.
let currentPage = window.location.pathname.split("/").pop();
if (currentPage === "") {
    currentPage = "index.html"; // "localhost:8080/" is the home page
}

let navLinks = document.querySelectorAll(".mainNav a");
for (let i = 0; i < navLinks.length; i++) {
    if (navLinks[i].getAttribute("href") === currentPage) {
        navLinks[i].classList.add("active");
    } else {
        navLinks[i].classList.remove("active");
    }
}

// 2. Open / close the menu with the menu button (shown on small screens)
function setMenuOpen(isOpen) {
    let icon = navToggle.querySelector("span");

    if (isOpen) {
        mainNav.classList.add("open");
        icon.textContent = "close"; // shows an X icon
        navToggle.setAttribute("aria-label", "Close menu");
    } else {
        mainNav.classList.remove("open");
        icon.textContent = "menu"; // shows the three-line icon
        navToggle.setAttribute("aria-label", "Open menu");
    }
    navToggle.setAttribute("aria-expanded", isOpen);
}

if (navToggle !== null && mainNav !== null) {
    navToggle.addEventListener("click", function () {
        let isOpen = mainNav.classList.contains("open");
        setMenuOpen(!isOpen);
    });

    // Close the menu when the Escape key is pressed
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            setMenuOpen(false);
        }
    });
}

// FAQ page functionality

const questions = document.querySelectorAll(".faq-question");

questions.forEach((question) => {
    question.addEventListener("click", () => {
        const answer = document.getElementById(question.getAttribute("aria-controls"));

        const isOpen = question.getAttribute("aria-expanded") === "true";

        question.setAttribute("aria-expanded", !isOpen);
        answer.hidden = isOpen;
    });
});

// room booking checks
// (Already-booked rooms are stored and checked on the server - see backend/app.js)

let daysInMonth = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

let bookingForm = document.getElementById("booking-form");
let nameInput = document.getElementById("student-name");
let attendeesInput = document.getElementById("attendees");
let startInput = document.getElementById("start-time");
let endInput = document.getElementById("end-time");
let roomSelect = document.getElementById("room");
let monthSelect = document.getElementById("month");
let daySelect = document.getElementById("day");
let formMessage = document.getElementById("form-message");

if (bookingForm !== null) {
    monthSelect.addEventListener("change", fillDayOptions);
    bookingForm.addEventListener("submit", handleBookingSubmit);
}

function fillDayOptions() {
    let month = monthSelect.value;

    daySelect.innerHTML = '<option value="">Day</option>';

    if (month === "") {
        daySelect.disabled = true;
        return;
    }

    let numberOfDays = daysInMonth[month - 1];

    for (let i = 1; i <= numberOfDays; i++) {
        let option = document.createElement("option");
        option.value = i;
        option.textContent = i;
        daySelect.appendChild(option);
    }

    daySelect.disabled = false;
}

function showMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = "form-message " + type;
}

function handleBookingSubmit(event) {
    event.preventDefault();

    let name = nameInput.value.trim();
    let room = roomSelect.value;
    let attendees = Number(attendeesInput.value);
    let month = Number(monthSelect.value);
    let day = Number(daySelect.value);
    let startTime = startInput.value; 
    let endTime = endInput.value;

    if (name === "") {
        showMessage("Error: Please enter your name.", "error");
        return;
    }

    if (room === "") {
        showMessage("Error: Please select a room.", "error");
        return;
    }

    if (attendeesInput.value === "" || attendees < 1 || !Number.isInteger(attendees)) {
        showMessage("Error: Please enter a number of attendees (1 or more).", "error");
        return;
    }

    let chosenOption = roomSelect.options[roomSelect.selectedIndex];
    let capacity = Number(chosenOption.getAttribute("data-capacity"));

    if (attendees > capacity) {
        showMessage("Error: This room only holds " + capacity + " people.", "error");
        return;
    }

    if (month === 0 || day === 0) {
        showMessage("Error: Please select a month and day.", "error");
        return;
    }

    if (startTime === "" || endTime === "") {
        showMessage("Error: Please enter a start time and an end time.", "error");
        return;
    }

    if (startTime < "08:00" || endTime > "21:00") {
        showMessage("Error: Rooms can only be booked between 8:00 AM and 9:00 PM.", "error");
        return;
    }

    if (endTime <= startTime) {
        showMessage("Error: End time must be after the start time.", "error");
        return;
    }

    // Send the booking to the server, which checks if the room is free
    let bookingData = {
        studentName: name,
        room: room,
        attendees: attendees,
        month: month,
        day: day,
        startTime: startTime,
        endTime: endTime
    };

    fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData)
    })
        .then(function (response) {
            return response.json();
        })
        .then(function (result) {
            if (result.success) {
                showMessage(result.message, "success");
                bookingForm.reset();
                fillDayOptions();
            } else {
                showMessage(result.message, "error");
            }
        })
        .catch(function () {
            showMessage("Error: Could not reach the server. Is it running?", "error");
        });
}
