const API_URL = "http://localhost:3000/api/owner";

const loginSection = document.getElementById("login-section");
const dashboardSection = document.getElementById("dashboard-section");

const loginForm = document.getElementById("login-form");
const passwordInput = document.getElementById("owner-password");
const loginMessage = document.getElementById("login-message");

const dashboardMessage = document.getElementById("dashboard-message");
const bookingList = document.getElementById("booking-list");

const logoutButton = document.getElementById("logout-button");
const refreshButton = document.getElementById("refresh-button");

const filterButtons = document.querySelectorAll(".filter-button");

let ownerPassword = "";
let bookings = [];
let currentFilter = "all";


// =========================
// OWNER LOGIN
// =========================

loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    ownerPassword = passwordInput.value;

    loginMessage.textContent = "Signing in...";

    try {

        await loadBookings();

        loginSection.hidden = true;
        dashboardSection.hidden = false;
        logoutButton.hidden = false;

        passwordInput.value = "";
        loginMessage.textContent = "";

    } catch (error) {

        loginMessage.textContent = error.message;
        ownerPassword = "";

    }

});


// =========================
// LOAD BOOKINGS
// =========================

async function loadBookings() {

    const response = await fetch(`${API_URL}/bookings`, {

        headers: {
            "x-owner-password": ownerPassword
        }

    });

    if (response.status === 401) {

        throw new Error("Incorrect owner password.");

    }

    if (!response.ok) {

        throw new Error("Unable to retrieve bookings.");

    }

    bookings = await response.json();

    updateStatistics();
    displayBookings();

}


// =========================
// UPDATE STATISTICS
// =========================

function updateStatistics() {

    document.getElementById("pending-count").textContent =
        bookings.filter(booking =>
            booking.status === "pending"
        ).length;

    document.getElementById("confirmed-count").textContent =
        bookings.filter(booking =>
            booking.status === "confirmed"
        ).length;

    document.getElementById("rejected-count").textContent =
        bookings.filter(booking =>
            booking.status === "rejected"
        ).length;

}


// =========================
// FORMAT EVENT DATE
// =========================

function formatDate(date) {

    if (!date) {
        return "Not provided";
    }

    return new Date(date + "T00:00:00")
        .toLocaleDateString("en-US", {

            year: "numeric",
            month: "long",
            day: "numeric"

        });

}


// =========================
// CREATE BOOKING DETAILS
// =========================

function addDetail(container, label, value) {

    const paragraph = document.createElement("p");

    const title = document.createElement("strong");

    title.textContent = label + ": ";

    paragraph.appendChild(title);

    paragraph.appendChild(
        document.createTextNode(value || "None")
    );

    container.appendChild(paragraph);

}


// =========================
// DISPLAY BOOKINGS
// =========================

function displayBookings() {

    bookingList.innerHTML = "";

    const filteredBookings = bookings.filter(booking => {

        return currentFilter === "all" ||
            booking.status === currentFilter;

    });

    if (filteredBookings.length === 0) {

        const message = document.createElement("p");

        message.className = "empty-message";
        message.textContent = "No booking requests found.";

        bookingList.appendChild(message);

        return;

    }

    filteredBookings.forEach(booking => {

        const card = document.createElement("div");

        card.className = "booking-card";


        // Booking header

        const header = document.createElement("div");

        header.className = "booking-card-header";

        const bookingId = document.createElement("span");

        bookingId.className = "booking-id";
        bookingId.textContent = "Booking #" + booking.id;

        const status = document.createElement("span");

        status.className = "status-badge";

        if (["pending", "confirmed", "rejected"]
            .includes(booking.status)) {

            status.classList.add(booking.status);

        }

        status.textContent = booking.status;

        header.appendChild(bookingId);
        header.appendChild(status);

        card.appendChild(header);


        // Event title

        const title = document.createElement("h3");

        title.textContent = booking.event_type;

        card.appendChild(title);


        // Customer and design details

        const details = document.createElement("div");

        details.className = "booking-details";

        addDetail(details, "Customer", booking.name);

        addDetail(details, "Email", booking.email);

        addDetail(details, "Phone", booking.phone);

        addDetail(details, "Event Date",
            formatDate(booking.event_date));

        addDetail(details, "Design", booking.package_name);

        addDetail(details, "Draping", booking.draping);

        addDetail(details, "Lighting", booking.lighting);


        // Package customization details

        if (booking.palette) {

            addDetail(details, "Palette", booking.palette);

        }

        if (booking.birthday_number) {

            addDetail(details, "Birthday Number",
                booking.birthday_number);

        }

        if (booking.easel_message) {

            addDetail(details, "Easel Message",
                booking.easel_message);

        }

        card.appendChild(details);


        // Accept and Deny buttons

        if (booking.status === "pending") {

            const actions = document.createElement("div");

            actions.className = "booking-actions";

            const acceptButton = document.createElement("button");

            acceptButton.className = "accept-button";
            acceptButton.textContent = "Accept";

            const denyButton = document.createElement("button");

            denyButton.className = "deny-button";
            denyButton.textContent = "Deny";

            acceptButton.addEventListener("click", function () {

                updateBookingStatus(
                    booking.id,
                    "confirmed",
                    acceptButton,
                    denyButton
                );

            });

            denyButton.addEventListener("click", function () {

                updateBookingStatus(
                    booking.id,
                    "rejected",
                    acceptButton,
                    denyButton
                );

            });

            actions.appendChild(acceptButton);
            actions.appendChild(denyButton);

            card.appendChild(actions);

        }

        bookingList.appendChild(card);

    });

}


// =========================
// ACCEPT OR DENY BOOKING
// =========================

async function updateBookingStatus(
    bookingId,
    status,
    acceptButton,
    denyButton
) {

    const action = status === "confirmed"
        ? "accept"
        : "deny";

    const confirmed = window.confirm(
        `Are you sure you want to ${action} booking #${bookingId}?`
    );

    if (!confirmed) {
        return;
    }

    acceptButton.disabled = true;
    denyButton.disabled = true;

    dashboardMessage.textContent = "Updating booking...";

    try {

        const response = await fetch(
            `${API_URL}/bookings/${bookingId}/status`,
            {

                method: "PATCH",

                headers: {

                    "Content-Type": "application/json",
                    "x-owner-password": ownerPassword

                },

                body: JSON.stringify({
                    status: status
                })

            }
        );

        const result = await response.json();

        if (!response.ok) {

            throw new Error(result.message);

        }

        const booking = bookings.find(
            item => item.id === bookingId
        );

        if (booking) {
            booking.status = status;
        }

        updateStatistics();
        displayBookings();

        dashboardMessage.textContent = result.message;

    } catch (error) {

        dashboardMessage.textContent = error.message;

        acceptButton.disabled = false;
        denyButton.disabled = false;

    }

}


// =========================
// BOOKING FILTERS
// =========================

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        filterButtons.forEach(item => {

            item.classList.remove("active");

        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayBookings();

    });

});


// =========================
// REFRESH BOOKINGS
// =========================

refreshButton.addEventListener("click", async function () {

    try {

        await loadBookings();

        dashboardMessage.textContent = "Bookings refreshed.";

    } catch (error) {

        dashboardMessage.textContent = error.message;

    }

});


// =========================
// LOG OUT
// =========================

logoutButton.addEventListener("click", function () {

    ownerPassword = "";
    bookings = [];

    bookingList.innerHTML = "";

    dashboardSection.hidden = true;
    logoutButton.hidden = true;
    loginSection.hidden = false;

    loginMessage.textContent = "";
    dashboardMessage.textContent = "";

    passwordInput.value = "";

    updateStatistics();

});