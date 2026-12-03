const express = require("express");
const path = require("path");

const app = express();
const PORT = 8080;

// Lets Express read the form data sent by the booking form
app.use(express.urlencoded({ extended: false }));

// Serve the front-end files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, "..", "frontend")));

const ROOMS = ["Room 101", "Room 102", "Room 103", "Room 104", "Room 105"];

// In-memory storage, cleared when the server restarts.
// Key: "Room 101|2026-12-10"  Value: who booked it
const bookings = {};

// Prevents user input from being run as HTML
function escapeHtml(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// Today's date as YYYY-MM-DD in local time
function todayString() {
    const now = new Date();
    return now.getFullYear() + "-" +
        String(now.getMonth() + 1).padStart(2, "0") + "-" +
        String(now.getDate()).padStart(2, "0");
}

// Builds the confirmation/decline page
function resultPage(heading, message) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${heading}</title>
    <link rel="stylesheet" href="/styles.css">
</head>
<body>
    <main>
        <h1>${heading}</h1>
        <p>${message}</p>
        <p><a href="/roombooking.html">Back to the booking form</a> | <a href="/index.html">Home</a></p>
    </main>
</body>
</html>`;
}

// GET: home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "frontend", "index.html"));
});

// GET: list all current bookings as JSON
app.get("/api/bookings", (req, res) => {
    res.json(bookings);
});

// POST: process the booking form
app.post("/api/book", (req, res) => {
    const studentName = (req.body.studentName || "").trim();
    const studentId = (req.body.studentId || "").trim();
    const roomSelection = req.body.roomSelection || "";
    const bookingDate = req.body.bookingDate || "";

    // Validate again on the server, because the browser check can be bypassed
    if (studentName.length < 2 ||
        !/^\d{7}$/.test(studentId) ||
        !ROOMS.includes(roomSelection) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(bookingDate) ||
        bookingDate < todayString()) {
        return res.status(400).send(
            resultPage("Booking Declined", "Some of the information was invalid. Please go back and check the form.")
        );
    }

    const key = roomSelection + "|" + bookingDate;

    // Availability check
    if (bookings[key]) {
        return res.status(409).send(
            resultPage("Booking Declined",
                escapeHtml(roomSelection) + " is already booked on " + escapeHtml(bookingDate) +
                ". Please choose a different room or date.")
        );
    }

    // Save the booking
    bookings[key] = { studentName, studentId };

    res.send(
        resultPage("Booking Confirmed",
            "Thank you, " + escapeHtml(studentName) + ". " + escapeHtml(roomSelection) +
            " is reserved for you on " + escapeHtml(bookingDate) + ".")
    );
});

app.listen(PORT, () => {
    console.log("Server running at http://localhost:" + PORT);
});