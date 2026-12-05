// UH Sugar Land Student Center - backend server (Node.js + Express)

const express = require("express");
const path = require("path");

const app = express();
const PORT = 8080;

// Lets the server read JSON sent from the booking form
app.use(express.json());

// Serves index.html, booking.html, style.css, etc. from the frontend folder
app.use(express.static(path.join(__dirname, "../frontend")));

// Room info - the keys match the <option value> in booking.html
const rooms = {
    "study-a":    { name: "Study Room A",       capacity: 2 },
    "study-b":    { name: "Study Room B",       capacity: 4 },
    "collab":     { name: "Collaboration Room", capacity: 8 },
    "meeting":    { name: "Meeting Room",       capacity: 15 },
    "event-hall": { name: "Event Hall",         capacity: 40 }
};

// Booked rooms, stored in memory (NOT permanent - resets when the server restarts).
// Each room has a list of bookings. The "Sample" ones are for testing.
const bookings = {
    "study-a":    [{ name: "Sample", month: 1, day: 15 }],
    "study-b":    [],
    "collab":     [],
    "meeting":    [{ name: "Sample", month: 2, day: 3 }],
    "event-hall": [{ name: "Sample", month: 3, day: 20 }]
};

// GET - see every booking (visit http://localhost:8080/api/bookings)
app.get("/api/bookings", function (req, res) {
    res.json(bookings);
});

// POST - try to book a room. Sends back a confirmation or a decline.
app.post("/api/bookings", function (req, res) {
    // If no data was sent, req.body is undefined - use an empty object instead
    let data = req.body || {};

    let name = data.studentName;
    let room = data.room;
    let attendees = Number(data.attendees);
    let month = Number(data.month);
    let day = Number(data.day);
    let startTime = data.startTime;
    let endTime = data.endTime;

    console.log("Booking request:", data); // shows in the terminal

    // The room must exist
    if (rooms[room] === undefined) {
        return res.status(400).json({ success: false, message: "Error: That room does not exist." });
    }

    // Every field must be filled in
    if (!name || !month || !day || !startTime || !endTime) {
        return res.status(400).json({ success: false, message: "Error: Please fill out every field." });
    }

    // Attendees must fit in the room
    if (attendees < 1 || attendees > rooms[room].capacity) {
        return res.status(400).json({ success: false, message: "Error: This room only holds " + rooms[room].capacity + " people." });
    }

    // Decline if the room is already booked that day
    let roomBookings = bookings[room];
    for (let i = 0; i < roomBookings.length; i++) {
        if (roomBookings[i].month === month && roomBookings[i].day === day) {
            return res.status(409).json({ success: false, message: "Error: Room is already booked." });
        }
    }

    // Room is free - save it and confirm
    roomBookings.push({
        name: name,
        month: month,
        day: day,
        attendees: attendees,
        startTime: startTime,
        endTime: endTime
    });

    res.json({ success: true, message: "Confirmed! " + rooms[room].name + " is booked for " + month + "/" + day + "." });
});

app.listen(PORT, function () {
    console.log("Server running at http://localhost:" + PORT);
});
