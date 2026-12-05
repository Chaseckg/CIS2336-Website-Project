# UH Sugar Land Student Center Web App

## Project structure

```text
project-folder/
├── frontend/
│   ├── index.html       (Home page)
│   ├── booking.html     (Room booking form)
│   ├── gallery.html     (Campus tour video)
│   ├── faq.html         (Collapsible FAQ)
│   ├── references.html  (Sources and AI prompts)
│   ├── style.css
│   ├── script.js        (FAQ toggle + booking form checks)
│   └── media/
├── backend/
│   └── app.js           (Express server + booking API)
├── package.json
└── README.md
```

## How to run the app (first-time setup)

In VS Code, open a terminal in the project root (the folder containing both `frontend` and `backend`) and run:

```bash
npm install
node backend/app.js
```

(`npm start` does the same thing as `node backend/app.js`.)

Open http://localhost:8080 in a browser. Use this address instead of opening the HTML files directly - the booking form needs the server to check room availability.

To stop the server, press `Ctrl+C` in the terminal. Restart it after changing `backend/app.js`.

## Booking API

| Method | URL | What it does |
|---|---|---|
| GET | `/api/bookings` | Returns every current booking, grouped by room |
| POST | `/api/bookings` | Tries to book a room. Returns `{ success, message }` - a confirmation, or a decline if the room is already booked that day, over capacity, or missing fields |

Bookings are stored in a JavaScript object in `backend/app.js`. They are **not permanent** and reset every time the server restarts. A few sample bookings are included for testing (for example, Study Room A on January 15 is already booked).

## How to test the booking form

1. Book **Study Room A** on **January 15** - you should see "Error: Room is already booked."
2. Book any room on a free day - you should see "Confirmed! ..."
3. Submit the same room and day again - it should now be declined.
4. Visit http://localhost:8080/api/bookings to see your booking in the list.
