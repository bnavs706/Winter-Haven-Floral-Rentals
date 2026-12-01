document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // COLOR PALETTE SELECTION
    // =========================

    const arrangement = document.getElementById("baby-arrangement");

    const paletteButtons = document.querySelectorAll("[data-palette]");

    let selectedPalette = "mixed";

    const palettes = {

        pink: {
            name: "Baby Pink",
            image: "pink.png"
        },

        blue: {
            name: "Baby Blue",
            image: "blue.png"
        },

        mixed: {
            name: "Sweet Surprise",
            image: "mixed.png"
        },

        ivory: {
            name: "Little Blessing",
            image: "ivory.png"
        }

    };


    function updateArrangement() {

        const palette = palettes[selectedPalette];

        arrangement.src =
            "images/baby_arches/" + palette.image;

        arrangement.alt = palette.name;

    }


    paletteButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedPalette = button.dataset.palette;

            paletteButtons.forEach(function (option) {

                option.classList.remove("selected");

            });

            button.classList.add("selected");

            updateArrangement();

        });

    });

    updateArrangement();


    // =========================
    // DISPLAY SELECTED DATE
    // =========================

    const selectedDate = localStorage.getItem("selectedDate");

    const dateDisplay =
        document.getElementById("baby-selected-date");

    if (selectedDate) {

        const date = new Date(selectedDate + "T00:00:00");

        dateDisplay.textContent = date.toLocaleDateString(
            "en-US",
            {
                month: "long",
                day: "numeric",
                year: "numeric"
            }
        );

    } else {

        dateDisplay.textContent = "No date selected";

    }


    // =========================
    // PERSONALIZED EASEL
    // =========================

    const easelMessage =
        document.getElementById("easel-message");

    const easelLiveText =
        document.getElementById("easel-live-text");


    function updateEaselMessage() {

        easelLiveText.textContent =
            easelMessage.value.trim() || "Welcome Baby!";

    }


    easelMessage.addEventListener(
        "input",
        updateEaselMessage
    );

    updateEaselMessage();


    // =========================
    // EASEL PHOTO UPLOAD
    // =========================

    const uploadArea =
        document.getElementById("easel-upload-area");

    const photoInput =
        document.getElementById("easel-photo-input");

    const photoPreview =
        document.getElementById("easel-photo-preview");

    const removePhotoButton =
        document.getElementById("remove-easel-photo");

    let easelPhotoURL = null;


    function displayEaselPhoto(file) {

        if (!file) {
            return;
        }

        if (!["image/png", "image/jpeg"].includes(file.type)) {

            alert("Please upload a PNG or JPG image.");

            return;

        }

        if (file.size > 10 * 1024 * 1024) {

            alert("Please select an image smaller than 10 MB.");

            return;

        }

        if (easelPhotoURL) {

            URL.revokeObjectURL(easelPhotoURL);

        }

        easelPhotoURL = URL.createObjectURL(file);

        photoPreview.src = easelPhotoURL;

        photoPreview.hidden = false;

        easelLiveText.hidden = false;

        easelLiveText.classList.add("with-photo");

        removePhotoButton.hidden = false;

    }


    // CLICK TO UPLOAD

    uploadArea.addEventListener("click", function () {

        photoInput.click();

    });


    photoInput.addEventListener("change", function () {

        displayEaselPhoto(photoInput.files[0]);

    });


    // DRAG AND DROP

    uploadArea.addEventListener("dragover", function (event) {

        event.preventDefault();

        uploadArea.classList.add("dragging");

    });


    uploadArea.addEventListener("dragleave", function () {

        uploadArea.classList.remove("dragging");

    });


    uploadArea.addEventListener("drop", function (event) {

        event.preventDefault();

        uploadArea.classList.remove("dragging");

        displayEaselPhoto(event.dataTransfer.files[0]);

    });


    // REMOVE PICTURE

    removePhotoButton.addEventListener("click", function () {

        photoPreview.hidden = true;

        photoPreview.removeAttribute("src");

        if (easelPhotoURL) {

            URL.revokeObjectURL(easelPhotoURL);

            easelPhotoURL = null;

        }

        photoInput.value = "";

        easelLiveText.hidden = false;

        easelLiveText.classList.remove("with-photo");

        removePhotoButton.hidden = true;

    });


    // =========================
    // CONTINUE TO REVIEW
    // =========================

    const reviewButton =
        document.getElementById("baby-review-button");


    reviewButton.addEventListener("click", function () {

        if (!selectedDate) {

            alert("Please select an event date first.");

            return;

        }

        const selectedPackage = {

            eventType: "Baby Shower",

            eventDate: selectedDate,

            packageName: "The Sweet Beginnings Collection",

            palette: palettes[selectedPalette].name,

            birthdayNumber: "",

            easelMessage:
                easelMessage.value.trim() || "Welcome Baby!"

        };


        localStorage.setItem(
            "selectedPackage",
            JSON.stringify(selectedPackage)
        );


        window.location.href = "review.html?flow=package";

    });

});