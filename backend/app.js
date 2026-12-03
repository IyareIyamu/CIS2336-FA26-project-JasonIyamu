// start your backend for the project with this file
const express = require("express");
const path = require("path");

const app = express();
const PORT = 8080;

// Serve the front-end files (HTML, CSS, JS) from the frontend folder
app.use(express.static(path.join(__dirname, "..", "frontend")));

// Home route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "frontend", "index.html"));
});

app.listen(PORT, () => {
    console.log("Server running at http://localhost:" + PORT);
});