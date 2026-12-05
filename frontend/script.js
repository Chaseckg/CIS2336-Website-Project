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

let existingBookings = [
    { room: "study-a", month: 1, day: 15 },
    { room: "meeting", month: 2, day: 3 },
    { room: "event-hall", month: 3, day: 20 }
];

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

function isRoomBooked(room, month, day) {
    for (let i = 0; i < existingBookings.length; i++) {
        let booking = existingBookings[i];

        if (booking.room === room && booking.month === month && booking.day === day) {
            return true;
        }
    }
    return false;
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
    if (isRoomBooked(room, month, day)) {
        showMessage("Error: Room is already booked.", "error");
        return;
    }
    existingBookings.push({ room: room, month: month, day: day });

    let roomName = chosenOption.text;
    let monthName = monthSelect.options[monthSelect.selectedIndex].text;
    showMessage("Success! " + roomName + " is booked for " + monthName + " " + day + ".", "success");

    bookingForm.reset();
    fillDayOptions(); 
}
