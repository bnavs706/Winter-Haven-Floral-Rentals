
document.addEventListener("DOMContentLoaded", function () {

   // customizable objects

    const arrangement = document.getElementById("birthday-arrangement");
    const paletteButtons = document.querySelectorAll(".palette-option");

    const numberInput = document.getElementById("birthday-number");
    const numberLayer = document.getElementById("birthday-number-layer");

    const easelMessage = document.getElementById("easel-message");
    const easelLiveText = document.getElementById("easel-live-text");

    const uploadArea = document.getElementById("easel-upload-area");
    const photoInput = document.getElementById("easel-photo-input");
    const photoPreview = document.getElementById("easel-photo-preview");
    const removePhotoButton = document.getElementById("remove-easel-photo");

    let selectedPalette = "purple";
    let easelPhotoURL = null;


   // event date displayer

    const selectedDate = localStorage.getItem("selectedDate");

    const dateDisplay = document.getElementById("birthday-selected-date");

    if (selectedDate) {

        const date = new Date(selectedDate + "T00:00:00");

        const formattedDate = date.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric"
        });

        dateDisplay.textContent = formattedDate;

    } else {

        dateDisplay.textContent = "No date selected";

    }


   // pallets cordinated by folder name

    const numberFolders = {
        purple: "purple",
        pink: "gold",
        blue: "blue",
        green: "sage"
    };


   // display age balloons 
   
    function updateNumberBalloons() {

        const number = numberInput.value.replace(/[^0-9]/g, "");

        numberInput.value = number;

        numberLayer.innerHTML = "";

        const folder = numberFolders[selectedPalette];

        for (const digit of number) {

            const balloon = document.createElement("img");

            balloon.src =
                "images/balloon-numbers/" +
                folder + "/" +
                digit + ".png";

            balloon.alt = "Number balloon " + digit;

            balloon.classList.add("birthday-number-balloon");

            numberLayer.appendChild(balloon);

        }

    }


    // =====================================
    // COLOR PALETTE SWITCHING
    // =====================================

    paletteButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedPalette = button.dataset.palette;

            arrangement.src =
                "images/birthday-" +
                selectedPalette +
                "-arrangement.png";

            paletteButtons.forEach(function (option) {

                option.classList.remove("selected");

            });

            button.classList.add("selected");

            updateNumberBalloons();

        });

    });

    numberInput.addEventListener("input", updateNumberBalloons);


    // =====================================
    // LIVE EASEL MESSAGE
    // =====================================

    function updateEaselMessage() {

        easelLiveText.textContent =
            easelMessage.value.trim() || "Happy Birthday!";

    }

    easelMessage.addEventListener("input", updateEaselMessage);


    // =====================================
    // EASEL PICTURE UPLOAD
    // =====================================

    function displayEaselPhoto(file) {

        if (!file) {
            return;
        }

        // Validate image type

        if (!["image/png", "image/jpeg"].includes(file.type)) {

            alert("Please upload a PNG or JPG image.");

            return;

        }

        // Validate image size

        if (file.size > 10 * 1024 * 1024) {

            alert("Please select an image smaller than 10 MB.");

            return;

        }

        // Remove previous temporary image URL

        if (easelPhotoURL) {

            URL.revokeObjectURL(easelPhotoURL);

        }

        // Create new picture preview

        easelPhotoURL = URL.createObjectURL(file);

        photoPreview.src = easelPhotoURL;

        photoPreview.hidden = false;


        // Keep text visible OVER the picture

        easelLiveText.hidden = false;

        easelLiveText.classList.add("with-photo");


        // Show remove picture button

        removePhotoButton.hidden = false;

    }


    // =====================================
    // CLICK TO UPLOAD
    // =====================================

    uploadArea.addEventListener("click", function () {

        photoInput.click();

    });


    // =====================================
    // FILE SELECTED
    // =====================================

    photoInput.addEventListener("change", function () {

        displayEaselPhoto(photoInput.files[0]);

    });


    // =====================================
    // DRAG AND DROP
    // =====================================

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


    // =====================================
    // REMOVE UPLOADED PICTURE
    // =====================================

    removePhotoButton.addEventListener("click", function () {

        photoPreview.hidden = true;

        photoPreview.removeAttribute("src");

        if (easelPhotoURL) {

            URL.revokeObjectURL(easelPhotoURL);

            easelPhotoURL = null;

        }

        photoInput.value = "";


        // Restore centered easel message

        easelLiveText.hidden = false;

        easelLiveText.classList.remove("with-photo");


        // Hide remove picture button

        removePhotoButton.hidden = true;

    });


    // =====================================
    // INITIALIZE PREVIEWS
    // =====================================

    updateNumberBalloons();

    updateEaselMessage();
    
    // =====================================
    // CONTINUE TO REVIEW
    // =====================================

    const reviewButton =
    document.getElementById("birthday-review-button");

    reviewButton.addEventListener("click", function () {

    if (!selectedDate) {
        alert("Please select an event date.");
        return;
    }

    const paletteNames = {
        purple: "Purple Luxe",
        pink: "Blush & Gold",
        blue: "Blue & Silver",
        green: "Sage & Cream"
    };

    const packageDetails = {
        eventType: "Birthday",
        packageName: "The Signature Birthday Backdrop",
        palette: paletteNames[selectedPalette],
        birthdayNumber: numberInput.value,
        easelMessage: easelLiveText.textContent,
        eventDate: selectedDate
    };

    localStorage.setItem(
        "selectedPackage",
        JSON.stringify(packageDetails)
    );

    window.location.href = "review.html?flow=package";

});

});
