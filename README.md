# UH Sugar Land Student Center Website

CIS 2336, Fall 2026, Web Project (individual project)

## Developer
- Name: Jason Iyamu
- Email: ijiyamu@cougarnet.uh.edu

## Project description
A website for the new University of Houston Sugar Land student center. Visitors can read about the center, browse the FAQ, and request a study room reservation. The front end is HTML, CSS and JavaScript. The back end is Node.js with Express.

## Project structure
```text
CIS2336-FA26-project-JasonIyamu/
├── frontend/
│   ├── index.html        (Homepage)
│   ├── FAQ.html          (FAQ page)
│   ├── roombooking.html  (Room booking form)
│   ├── reference.html    (References and AI prompts)
│   ├── styles.css
│   └── script.js
├── backend/
│   └── app.js            (Express server)
├── package.json
└── README.md
```

## How to run
1. Install Node.js (https://nodejs.org).
2. In the project's main folder, run:
   ```bash
   npm install
   npm start
   ```
3. Open http://localhost:8080 in your browser.
4. Press Ctrl+C in the terminal to stop the server.

## Front-end features
- **Homepage:** Hero section, an embedded YouTube video, and a "Developer Contact" section.
- **Dynamic navigation menu:** Built with JavaScript from a list of pages in `script.js`, and highlights the current page.
- **FAQ page:** 5 questions that open and close as collapsibles.
- **Room booking form:** 5 rooms, with JavaScript validation on every field:
  - Full name: required, at least 2 characters.
  - PeopleSoft ID: exactly 7 digits.
  - Room: must choose one.
  - Date: required and cannot be in the past.
  - Error messages appear under each field and clear as the user fixes them.
- **References page:** Lists the AI prompts used during development.
- **Responsive design:** Layout adjusts for screens under 600px wide.

## Back end (Node.js + Express)
| Method | Route | Purpose |
|--------|-------|---------|
| GET | `/` | Serves the homepage |
| GET | `/api/bookings` | Returns all current bookings as JSON |
| POST | `/api/book` | Validates the booking form, checks room availability, returns a confirmation or decline page |

- Bookings are stored in a JavaScript object in memory, so they reset when the server restarts.
- A room can only be booked once per date.
- The server re-validates every field and escapes user input before showing it.

## Notes
- The video on the homepage is embedded from YouTube.
- AI assistance is documented on the References page.