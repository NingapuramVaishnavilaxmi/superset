```javascript
// =====================================
// 1. JavaScript Basics & Setup
// =====================================

console.log("Welcome to the Community Portal");

window.onload = function () {
    alert("Page Loaded Successfully");
};

// =====================================
// 2. Data Types and Operators
// =====================================

const eventName = "Music Festival";
const eventDate = "2026-06-20";
let seats = 50;

console.log(`Event: ${eventName}, Date: ${eventDate}, Seats: ${seats}`);

function registerSeat() {
    seats--;
    console.log("Seats Remaining:", seats);
}

// =====================================
// 3. Conditionals, Loops, Error Handling
// =====================================

const events = [
    { name: "Music Festival", seats: 20, status: "upcoming", category: "Music" },
    { name: "Food Carnival", seats: 0, status: "upcoming", category: "Food" },
    { name: "Old Event", seats: 15, status: "past", category: "General" }
];

events.forEach(event => {
    if (event.status === "upcoming" && event.seats > 0) {
        console.log(event.name);
    }
});

function registerUser(event) {
    try {
        if (event.seats <= 0) {
            throw new Error("No seats available");
        }
        event.seats--;
        alert("Registration Successful");
    } catch (error) {
        console.error(error.message);
    }
}

// =====================================
// 4. Functions, Closures, Higher Order
// =====================================

function addEvent(name, category, seats) {
    events.push({ name, category, seats, status: "upcoming" });
}

function filterEventsByCategory(category, callback) {
    const filtered = events.filter(e => e.category === category);
    callback(filtered);
}

function registrationTracker() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const trackMusicRegistration = registrationTracker();

// =====================================
// 5. Objects and Prototypes
// =====================================

class Event {
    constructor(name, category, seats) {
        this.name = name;
        this.category = category;
        this.seats = seats;
    }
}

Event.prototype.checkAvailability = function () {
    return this.seats > 0;
};

const workshop = new Event(
    "Workshop on Baking",
    "Food",
    30
);

console.log(Object.entries(workshop));

// =====================================
// 6. Arrays and Methods
// =====================================

events.push({
    name: "Dance Show",
    seats: 25,
    status: "upcoming",
    category: "Music"
});

const musicEvents =
    events.filter(e => e.category === "Music");

const eventCards =
    events.map(e => `Workshop on ${e.name}`);

console.log(eventCards);

// =====================================
// 7. DOM Manipulation
// =====================================

const eventContainer =
    document.querySelector("#eventContainer");

function displayEvents() {

    if (!eventContainer) return;

    eventContainer.innerHTML = "";

    events.forEach(event => {

        const card =
            document.createElement("div");

        card.className = "event-card";

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p>Seats: ${event.seats}</p>
            <button onclick="registerUser(events[0])">
                Register
            </button>
        `;

        eventContainer.appendChild(card);
    });
}

// =====================================
// 8. Event Handling
// =====================================

function filterCategory() {

    const selected =
        document.getElementById("categoryFilter").value;

    console.log(selected);
}

document.addEventListener("keydown", function (e) {

    console.log("Key Pressed:", e.key);
});

// =====================================
// 9. Async JS, Promises, Async/Await
// =====================================

// Promise Style

fetch("https://jsonplaceholder.typicode.com/posts")
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error(error));

// Async/Await Style

async function loadEvents() {

    const spinner =
        document.getElementById("loading");

    if (spinner) {
        spinner.style.display = "block";
    }

    try {

        const response =
            await fetch(
                "https://jsonplaceholder.typicode.com/posts"
            );

        const data =
            await response.json();

        console.log(data);

    } catch (error) {

        console.error(error);

    } finally {

        if (spinner) {
            spinner.style.display = "none";
        }
    }
}

// =====================================
// 10. Modern JavaScript Features
// =====================================

function greetUser(name = "Guest") {
    return `Welcome ${name}`;
}

const { name, category, seats: availableSeats } =
    workshop;

const clonedEvents = [...events];

// =====================================
// 11. Forms
// =====================================

function handleForm(event) {

    event.preventDefault();

    const form =
        document.getElementById("registrationForm");

    const userName =
        form.elements["name"].value;

    const email =
        form.elements["email"].value;

    const selectedEvent =
        form.elements["event"].value;

    if (!userName || !email) {

        document.getElementById("error")
            .innerText =
            "Please fill all fields";

        return;
    }

    console.log(
        userName,
        email,
        selectedEvent
    );
}

// =====================================
// 12. AJAX & Fetch API
// =====================================

function submitRegistration() {

    const userData = {
        name: "John",
        email: "john@example.com"
    };

    setTimeout(() => {

        fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                    "application/json"
                },
                body:
                JSON.stringify(userData)
            }
        )
        .then(response => response.json())
        .then(data => {

            alert(
                "Registration Successful"
            );

            console.log(data);
        })
        .catch(() => {

            alert(
                "Registration Failed"
            );
        });

    }, 2000);
}

// =====================================
// 13. Debugging
// =====================================

console.log("Form submission started");
console.log("Checking payload...");
console.log("Fetch request sending...");

// Use Chrome DevTools:
// Console Tab
// Network Tab
// Breakpoints in Sources

// =====================================
// 14. jQuery
// =====================================

// Example:

/*
$(document).ready(function(){

    $('#registerBtn').click(function(){

        $('.event-card').fadeOut();

        $('.event-card').fadeIn();

    });

});
*/

// Benefit of React/Vue:
// Better component reuse and easier
// state management for large projects.
```
