console.log("Arch designer JavaScript is working!");


// =========================
// FLORAL DESIGN CATALOG
// =========================

const floralDesigns = [

    {
        name: "Golden Garden",
        image: "images/archcreator-arches/arch1.png"
    },

    {
        name: "Purple Garden",
        image: "images/archcreator-arches/arch2.png"
    },

    {
        name: "Royal Blue",
        image: "images/archcreator-arches/blue.png"
    },

    {
        name: "Pink and Blue",
        image: "images/archcreator-arches/pinkblue-arch.png"
    },

    {
        name: "Blushing Romance",
        image: "images/archcreator-arches/pinkwhite.png"
    },

    {
        name: "Romantic Garden",
        image: "images/archcreator-arches/redpinkwhite-arch.png"
    },

    {
        name: "Eternal Romance",
        image: "images/archcreator-arches/redwhite.png"
    },

    {
        name: "White Elegance",
        image: "images/archcreator-arches/whiteshrubhalf-arch.png"
    },

    {
        name: "Golden Sunshine",
        image: "images/archcreator-arches/yellowgold.png"
    }

];


// =========================
// DRAPING CATALOG
// =========================

const drapeDesigns = [

    {
        name: "None",
        image: ""
    },

    {
        name: "Orange and White",
        image: "images/drapes/orangewhite-drapes.png"
    },

    {
        name: "Pink and Blue",
        image: "images/drapes/pinkblue-drapes.png"
    },

    {
        name: "Pink and White",
        image: "images/drapes/pinkwhite-drapes.png"
    },

    {
        name: "Purple Drapes",
        image: "images/drapes/purple-drapes.png"
    },

    {
        name: "Red Drapes",
        image: "images/drapes/red-drapes.png"
    },

    {
        name: "Red T-Shaped Drapes",
        image: "images/drapes/redtshaped-drapes.png"
    },

    {
        name: "Red and White",
        image: "images/drapes/redwhite-drapes.png"
    },

    {
        name: "Red and White Side Drapes",
        image: "images/drapes/redwhiteside-drapes.png"
    },

    {
        name: "Classic White",
        image: "images/drapes/white-drapes.png"
    },

    {
        name: "White Left Drape",
        image: "images/drapes/whiteleft_drape.png"
    },

    {
        name: "White Middle Drape",
        image: "images/drapes/whitemiddle_drape.png"
    },

    {
        name: "White Right Drape",
        image: "images/drapes/whiteright_drape.png"
    },

    {
        name: "White Side Drapes",
        image: "images/drapes/whiteside-drapes.png"
    }

];


// =========================
// GET PAGE ELEMENTS
// =========================

const floralContainer =
    document.querySelector(".floral-options");

const drapeContainer =
    document.querySelector(".drape-options");

const archPreviewImage =
    document.getElementById("arch-preview-image");

const drapePreviewImage =
    document.getElementById("drape-preview-image");

const lightPreviewImage =
    document.getElementById("light-preview-image");

const selectedDesign =
    document.getElementById("selected-design");

const selectedDraping =
    document.getElementById("selected-draping");


// =========================
// CURRENT SELECTIONS
// =========================

let currentFloral = floralDesigns[0];

let currentDrape = drapeDesigns[0];

let currentLighting = "None";


// =========================
// GENERATE FLORAL OPTIONS
// =========================

function generateFloralOptions() {

    floralContainer.innerHTML = "";

    floralDesigns.forEach(function (design, index) {

        const button = document.createElement("button");

        button.type = "button";

        button.classList.add("floral-option");

        button.dataset.image = design.image;

        button.dataset.name = design.name;

        if (index === 0) {

            button.classList.add("selected");

        }

        button.innerHTML = `
            <img src="${design.image}" alt="${design.name}">
            <span>${design.name}</span>
        `;

        button.addEventListener("click", function () {

            selectFloralDesign(design, button);

        });

        floralContainer.appendChild(button);

    });

}


// =========================
// SELECT FLORAL DESIGN
// =========================

function selectFloralDesign(design, button) {

    const floralOptions =
        document.querySelectorAll(".floral-option");

    floralOptions.forEach(function (option) {

        option.classList.remove("selected");

    });

    button.classList.add("selected");

    currentFloral = design;

    archPreviewImage.src = design.image;

    selectedDesign.textContent =
        "Selected: " + design.name;

    localStorage.setItem(
        "selectedFloralDesign",
        design.name
    );

    console.log("Selected floral design:", design.name);

}


// =========================
// GENERATE DRAPING OPTIONS
// =========================

function generateDrapeOptions() {

    drapeContainer.innerHTML = "";

    drapeDesigns.forEach(function (design, index) {

        const button = document.createElement("button");

        button.type = "button";

        button.classList.add("drape-option");

        button.dataset.image = design.image;

        button.dataset.name = design.name;

        if (index === 0) {

            button.classList.add("selected");

        }

        if (design.image === "") {

            button.innerHTML = `
                <div class="no-drape-icon">∅</div>
                <span>None</span>
            `;

        } else {

            button.innerHTML = `
                <img src="${design.image}" alt="${design.name}">
                <span>${design.name}</span>
            `;

        }

        button.addEventListener("click", function () {

            selectDrapeDesign(design, button);

        });

        drapeContainer.appendChild(button);

    });

}


// =========================
// SELECT DRAPING DESIGN
// =========================

function selectDrapeDesign(design, button) {

    const drapeOptions =
        document.querySelectorAll(".drape-option");

    drapeOptions.forEach(function (option) {

        option.classList.remove("selected");

    });

    button.classList.add("selected");

    currentDrape = design;

    if (design.image === "") {

        drapePreviewImage.removeAttribute("src");

        drapePreviewImage.style.display = "none";

    } else {

        drapePreviewImage.src = design.image;

        drapePreviewImage.style.display = "block";

    }

    if (selectedDraping) {

        selectedDraping.textContent =
            "Selected: " + design.name;

    }

    localStorage.setItem(
        "selectedDraping",
        design.name
    );

    console.log("Selected draping:", design.name);

}


// =========================
// LIGHTING OPTIONS
// =========================

const lightOptions =
    document.querySelectorAll(".light-option");

lightOptions.forEach(function (option) {

    option.addEventListener("click", function () {

        lightOptions.forEach(function (button) {

            button.classList.remove("selected");

        });

        option.classList.add("selected");

        const lightImage = option.dataset.image;

        if (lightImage === "") {

            lightPreviewImage.removeAttribute("src");

            lightPreviewImage.style.display = "none";

            currentLighting = "None";

        } else {

            lightPreviewImage.src = lightImage;

            lightPreviewImage.style.display = "block";

            currentLighting = "Hanging Lights";

        }

        localStorage.setItem(
            "selectedLighting",
            currentLighting
        );

        console.log("Selected lighting:", currentLighting);

    });

});


// =========================
// INITIALIZE ARCH DESIGNER
// =========================

function initializeDesigner() {

    generateFloralOptions();

    generateDrapeOptions();

    archPreviewImage.src = currentFloral.image;

    drapePreviewImage.style.display = "none";

    lightPreviewImage.style.display = "none";

    selectedDesign.textContent =
        "Selected: " + currentFloral.name;

    if (selectedDraping) {

        selectedDraping.textContent = "Selected: None";

    }

    localStorage.setItem(
        "selectedFloralDesign",
        currentFloral.name
    );

    localStorage.setItem(
        "selectedDraping",
        currentDrape.name
    );

    localStorage.setItem(
        "selectedLighting",
        currentLighting
    );

}

initializeDesigner();


// =========================
// CONTINUE TO REVIEW
// =========================

const continueButton =
    document.querySelector(".arch-continue");

continueButton.addEventListener("click", function () {

    localStorage.setItem(
        "selectedFloralDesign",
        currentFloral.name
    );

    localStorage.setItem(
        "selectedDraping",
        currentDrape.name
    );

    localStorage.setItem(
        "selectedLighting",
        currentLighting
    );

});