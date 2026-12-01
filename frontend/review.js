
console.log("Review page JavaScript is working!");

// =========================
// DETECT BOOKING FLOW
// =========================

const params = new URLSearchParams(window.location.search);

const isPackageBooking = params.get("flow") === "package";

const selectedPackage = JSON.parse(
    localStorage.getItem("selectedPackage") || "null"
);


// =========================
// GET SAVED SELECTIONS
// =========================

const selectedDate = isPackageBooking
    ? selectedPackage?.eventDate
    : localStorage.getItem("selectedDate");

const selectedFloralDesign =
    localStorage.getItem("selectedFloralDesign");

const selectedDraping =
    localStorage.getItem("selectedDraping");

const selectedLighting =
    localStorage.getItem("selectedLighting");


// =========================
// GET PAGE ELEMENTS
// =========================

const archDetails =
    document.getElementById("arch-review-details");

const packageDetails =
    document.getElementById("package-review-details");

const editDesignButton =
    document.getElementById("edit-design-button");

const eventTypeInput =
    document.getElementById("booking-event-type");

const confirmButton =
    document.getElementById("confirm-design");

const bookingMessage =
    document.getElementById("booking-message");


// =========================
// FORMAT EVENT DATE
// =========================

function formatEventDate(dateString) {

    if (!dateString) {
        return "No date selected";
    }

    const [year, month, day] = dateString
        .split("-")
        .map(Number);

    const eventDate = new Date(year, month - 1, day);

    return eventDate.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });

}


// =========================
// DISPLAY EVENT DATE
// =========================

document.getElementById("review-date").textContent =
    formatEventDate(selectedDate);


// =========================
// DISPLAY PREMADE PACKAGE
// =========================

if (isPackageBooking && selectedPackage) {

    archDetails.hidden = true;

    packageDetails.hidden = false;

    document.getElementById("review-package-name").textContent =
        selectedPackage.packageName;

    document.getElementById("review-palette").textContent =
        selectedPackage.palette || "None";

    document.getElementById("review-easel-message").textContent =
        selectedPackage.easelMessage || "None";


    // Automatically select the event type

    eventTypeInput.value = selectedPackage.eventType;

    eventTypeInput.disabled = true;


    // Birthday package

    if (selectedPackage.eventType === "Birthday") {

        document.getElementById("review-number-section").hidden =
            false;

        document.getElementById("review-birthday-number").textContent =
            selectedPackage.birthdayNumber || "None";

        editDesignButton.href = "birthday-packages.html";

    }


    // Wedding package

    else if (selectedPackage.eventType === "Wedding") {

        document.getElementById("review-number-section").hidden = true;

        editDesignButton.href = "wedding-packages.html";

    }


    else if (selectedPackage.eventType === "Baby Shower") {

    document.getElementById("review-number-section").hidden = true;

    editDesignButton.href = "baby-package.html";

    }
}


// =========================
// DISPLAY CUSTOM ARCH
// =========================

else if (!isPackageBooking) {

    archDetails.hidden = false;

    packageDetails.hidden = true;

    document.getElementById("review-floral").textContent =
        selectedFloralDesign || "Golden Garden";

    document.getElementById("review-draping").textContent =
        selectedDraping || "None";

    document.getElementById("review-lighting").textContent =
        selectedLighting || "None";

    editDesignButton.href = "arch.html";

}


// =========================
// HANDLE MISSING PACKAGE
// =========================

else {

    archDetails.hidden = true;

    packageDetails.hidden = true;

    bookingMessage.textContent =
        "No package was selected. Please return to the Event page.";

    editDesignButton.href = "event.html";

    confirmButton.disabled = true;

}


// =========================
// SUBMIT BOOKING REQUEST
// =========================

confirmButton.addEventListener("click", async function () {

    const name =
        document.getElementById("booking-name")
            .value.trim();

    const emailInput =
        document.getElementById("booking-email");

    const email =
        emailInput.value.trim();

    const phone =
        document.getElementById("booking-phone")
            .value.trim();

    const eventType =
        eventTypeInput.value;


    // =========================
    // VALIDATE INFORMATION
    // =========================

    if (!name || !email || !eventType || !selectedDate) {

        bookingMessage.textContent =
            "Please complete all required fields and select an event date.";

        return;

    }

    if (!emailInput.checkValidity()) {

        bookingMessage.textContent =
            "Please enter a valid email address.";

        return;

    }


    // =========================
    // PREPARE BOOKING DATA
    // =========================

    let booking;


    // PREMADE PACKAGE BOOKING

    if (isPackageBooking && selectedPackage) {

        booking = {
            name: name,
            email: email,
            phone: phone,
            eventType: selectedPackage.eventType,
            eventDate: selectedDate,
            packageName: selectedPackage.packageName,
            palette: selectedPackage.palette,
            birthdayNumber: selectedPackage.birthdayNumber || "",
            easelMessage: selectedPackage.easelMessage || "",
            draping: "None",
            lighting: "None"
        };

    }


    // CUSTOM ARCH BOOKING

    else {

        booking = {
            name: name,
            email: email,
            phone: phone,
            eventType: eventType,
            eventDate: selectedDate,
            packageName: selectedFloralDesign || "Golden Garden",
            draping: selectedDraping || "None",
            lighting: selectedLighting || "None"
        };

    }


    console.log("Booking data:", booking);


    // Prevent double submissions

    confirmButton.disabled = true;

    confirmButton.textContent = "Submitting...";

    bookingMessage.textContent = "";


    try {

        // =========================
        // SEND BOOKING TO BACKEND
        // =========================

        const response = await fetch(
            "http://localhost:3000/api/bookings",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(booking)
            }
        );

        const result = await response.json();


        // =========================
        // HANDLE SERVER ERRORS
        // =========================

        if (!response.ok) {

            bookingMessage.textContent =
                result.message ||
                result.error ||
                "Unable to submit your booking request.";

            return;

        }


        // =========================
        // SAVE SUCCESS INFORMATION
        // =========================

        sessionStorage.setItem(
            "havenBookingSuccess",
            JSON.stringify({
                bookingId: result.bookingId,
                eventDate: selectedDate,
                status: result.status
            })
        );


        // =========================
        // REDIRECT TO SUCCESS PAGE
        // =========================

        window.location.href =
            "booking-success.html";


    } catch (error) {

        console.error(
            "Booking submission failed:",
            error
        );

        bookingMessage.textContent =
            "Unable to connect to the booking server. Please try again.";

    } finally {

        confirmButton.disabled = false;

        confirmButton.textContent =
            "Submit Booking Request";

    }

});
