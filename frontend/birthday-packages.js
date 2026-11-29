
document.addEventListener("DOMContentLoaded", function () {

    const arrangement = document.getElementById("birthday-arrangement");

    const paletteButtons = document.querySelectorAll(".palette-option");

    const numberInput = document.getElementById("birthday-number");

    const numberLayer = document.getElementById("birthday-number-layer");

    let selectedPalette = "purple";


    // Match each palette to its number balloon folder
    const numberFolders = {
        purple: "purple",
        pink: "gold",
        blue: "blue",
        green: "sage"
    };


    // =====================================
    // UPDATE NUMBER BALLOONS
    // =====================================

    function updateNumberBalloons() {

        // Only allow digits
        const number = numberInput.value.replace(/[^0-9]/g, "");

        numberInput.value = number;

        // Remove previous number balloons
        numberLayer.innerHTML = "";

        // Get the matching color folder
        const folder = numberFolders[selectedPalette];

        // Create an image for each digit
        for (const digit of number) {

            const balloon = document.createElement("img");

            balloon.src =
                "images/balloon-numbers/" + folder + "/" + digit + ".png";

            balloon.alt = "Number balloon " + digit;

            balloon.classList.add("birthday-number-balloon");

            numberLayer.appendChild(balloon);

        }

    }


    // =====================================
    // SWITCH COLOR PALETTE
    // =====================================

    paletteButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedPalette = button.dataset.palette;

            // Update the arrangement
            arrangement.src =
                "images/birthday-" + selectedPalette + "-arrangement.png";

            // Remove previous selection
            paletteButtons.forEach(function (option) {

                option.classList.remove("selected");

            });

            // Highlight selected palette
            button.classList.add("selected");

            // Update number balloon colors
            updateNumberBalloons();

        });

    });


    // =====================================
    // NUMBER INPUT LISTENER
    // =====================================

    numberInput.addEventListener("input", updateNumberBalloons);

    updateNumberBalloons();

});
