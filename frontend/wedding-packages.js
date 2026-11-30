document.addEventListener("DOMContentLoaded", function () {

    const arrangement = document.getElementById("wedding-arrangement");
    const packageName = document.getElementById("wedding-package-name");
    const packageDescription = document.getElementById("wedding-package-description");
    const archButtons = document.querySelectorAll("[data-arch]");

    let selectedArch = "blue";

    // WEDDING PACKAGE OPTIONS

    const weddingPackages = {

        blue: {
            name: "Royal Blue",
            image: "blue.png",
            description: "Elegant blue and ivory flowers with crossed draping, hanging lights and decorative lanterns."
        },

        gold: {
            name: "Golden Sunshine",
            image: "gold.png",
            description: "Beautiful yellow and ivory flowers paired with sheer white draping and warm decorative lighting."
        },

        pink: {
            name: "Blushing Romance",
            image: "pink.png",
            description: "A romantic full floral arch featuring soft pink and ivory flowers with coordinating lanterns."
        },

        purple: {
            name: "Royal Lavender",
            image: "purple.png",
            description: "A luxurious arrangement of purple, lavender and ivory flowers with matching floral lanterns."
        },

        red: {
            name: "Eternal Romance",
            image: "red.png",
            description: "A timeless red and white floral arch with elegant ivory draping and glowing lanterns."
        },

        "red-tshaped-drape": {
            name: "Autumn Elegance",
            image: "red-tshaped-drape.png",
            description: "Warm autumn florals complemented by burgundy draping and illuminated decorative lanterns."
        }

    };

    // UPDATE WEDDING ARCH

    function updateWeddingArch() {

        const selectedPackage = weddingPackages[selectedArch];

        arrangement.src =
            "images/wedding_arches/" + selectedPackage.image;

        arrangement.alt = selectedPackage.name;

        packageName.textContent = selectedPackage.name;

        packageDescription.textContent =
            selectedPackage.description;

    }

    archButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedArch = button.dataset.arch;

            archButtons.forEach(function (option) {
                option.classList.remove("selected");
            });

            button.classList.add("selected");

            updateWeddingArch();

        });

    });

    updateWeddingArch();


    // DISPLAY SELECTED EVENT DATE

    const selectedDate = localStorage.getItem("selectedDate");

    const dateDisplay =
        document.getElementById("wedding-selected-date");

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


    // PERSONALIZED EASEL MESSAGE

    const easelMessage =
        document.getElementById("easel-message");

    const easelLiveText =
        document.getElementById("easel-live-text");

    function updateEaselMessage() {

        easelLiveText.textContent =
            easelMessage.value.trim() ||
            "Welcome to our wedding!";

    }

    easelMessage.addEventListener(
        "input",
        updateEaselMessage
    );

    updateEaselMessage();


    // EASEL PICTURE UPLOAD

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


    // REMOVE EASEL PICTURE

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
    // CONTINUE TO REVIEW

    const reviewButton =
        document.getElementById("wedding-review-button");

    reviewButton.addEventListener("click", function () {

    if (!selectedDate) {
        alert("Please select an event date first.");
        return;
    }

    const selectedPackage = {
        eventType: "Wedding",
        eventDate: selectedDate,
        packageName: weddingPackages[selectedArch].name,
        palette: weddingPackages[selectedArch].name,
        birthdayNumber: "",
        easelMessage: easelMessage.value.trim() ||
            "Welcome to our wedding!"
    };

    localStorage.setItem(
        "selectedPackage",
        JSON.stringify(selectedPackage)
    );

    window.location.href = "review.html?flow=package";

   });
});