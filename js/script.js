
/* =========================================
   ExOR - Personal Web Development Portfolio
   TECH1101 Final Project
   JavaScript Functionality
   ========================================= */


/* 1. HTML Form Validation */

const demoForm = document.getElementById("demo-form");

if (demoForm) {

    const emailInput = document.getElementById("email");
    const formMessage = document.getElementById("form-message");

    // Email validation pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    // Display errors from native HTML validation
    demoForm.addEventListener("invalid", function (event) {

        if (event.target === emailInput) {

            formMessage.textContent =
                "Error: Please enter a complete email address, such as user@example.com.";

        } else {

            formMessage.textContent =
                "Error: Please complete all required fields.";

        }

        formMessage.className = "error";

    }, true);

    // Handle form submission
    demoForm.addEventListener("submit", function (event) {

        // Prevent page refresh
        event.preventDefault();

        const email = emailInput.value.trim();

        // Check for incomplete email addresses
        if (!emailPattern.test(email)) {

            formMessage.textContent =
                "Error: Enter a valid email address with a domain extension, such as .com or .ca.";

            formMessage.className = "error";

            emailInput.focus();

            return;
        }

        // Display successful validation
        formMessage.textContent =
            "Success! Your information passed validation. No data was sent.";

        formMessage.className = "success";

    });

    // Clear messages when the user changes any field
    demoForm.addEventListener("input", function () {

        formMessage.textContent = "";
        formMessage.className = "";

    });

    // Reset form feedback
    demoForm.addEventListener("reset", function () {

        formMessage.textContent = "";
        formMessage.className = "";

    });
}


/* 2. Interactive Counter */

const counterValue = document.getElementById("counter-value");

if (counterValue) {

    let count = 0;

    // Update the displayed counter value
    function updateCounter() {

        counterValue.textContent = count;

    }

    // Increase counter
    document.getElementById("increase-btn")
        .addEventListener("click", function () {

            count++;
            updateCounter();

        });

    // Decrease counter
    document.getElementById("decrease-btn")
        .addEventListener("click", function () {

            count--;
            updateCounter();

        });

    // Reset counter
    document.getElementById("reset-counter-btn")
        .addEventListener("click", function () {

            count = 0;
            updateCounter();

        });
}


/* 3. JavaScript Calculator */

const calculateButton = document.getElementById("calculate-btn");

if (calculateButton) {

    calculateButton.addEventListener("click", function () {

        const firstInput =
            document.getElementById("number-one").value;

        const secondInput =
            document.getElementById("number-two").value;

        const operator =
            document.getElementById("operator").value;

        const resultDisplay =
            document.getElementById("calculator-result");

        // Validate empty input fields
        if (firstInput.trim() === "" ||
            secondInput.trim() === "") {

            resultDisplay.textContent =
                "Error: Please enter both numbers.";

            resultDisplay.className = "error";

            return;
        }

        // Convert input values into numbers
        const firstNumber = Number(firstInput);
        const secondNumber = Number(secondInput);

        // Validate numeric input
        if (!Number.isFinite(firstNumber) ||
            !Number.isFinite(secondNumber)) {

            resultDisplay.textContent =
                "Error: Please enter valid numbers.";

            resultDisplay.className = "error";

            return;
        }

        let result;

        // Perform selected mathematical operation
        switch (operator) {

            case "add":

                result = firstNumber + secondNumber;
                break;

            case "subtract":

                result = firstNumber - secondNumber;
                break;

            case "multiply":

                result = firstNumber * secondNumber;
                break;

            case "divide":

                // Prevent division by zero
                if (secondNumber === 0) {

                    resultDisplay.textContent =
                        "Error: Cannot divide by zero.";

                    resultDisplay.className = "error";

                    return;
                }

                result = firstNumber / secondNumber;
                break;

            default:

                resultDisplay.textContent =
                    "Error: Invalid operation.";

                resultDisplay.className = "error";

                return;
        }

        // Check whether the result is finite
        if (!Number.isFinite(result)) {

            resultDisplay.textContent =
                "Error: Result is outside the supported range.";

            resultDisplay.className = "error";

            return;
        }

        // Display calculation result
        resultDisplay.textContent = "Result: " + result;
        resultDisplay.className = "success";

    });
}


/* 4. String Analyzer */

const analyzeButton = document.getElementById("analyze-btn");

if (analyzeButton) {

    analyzeButton.addEventListener("click", function () {

        const text =
            document.getElementById("text-input").value;

        // Count characters, including spaces
        const characters = text.length;

        // Count words
        let words = 0;

        if (text.trim() !== "") {

            words = text.trim().split(/\s+/).length;

        }

        // Display character count
        document.getElementById("character-count")
            .textContent = characters;

        // Display word count
        document.getElementById("word-count")
            .textContent = words;

        // Convert text to uppercase
        document.getElementById("uppercase-result")
            .textContent = text.toUpperCase() || "--";

        // Convert text to lowercase
        document.getElementById("lowercase-result")
            .textContent = text.toLowerCase() || "--";

    });
}


/* 5. Background Color Changer */

const changeColorButton =
    document.getElementById("change-color-btn");

if (changeColorButton) {

    const colorPicker =
        document.getElementById("color-picker");

    const colorPreview =
        document.getElementById("color-preview");

    // Apply the selected color
    changeColorButton.addEventListener("click", function () {

        const selectedColor = colorPicker.value;

        colorPreview.style.backgroundColor = selectedColor;

        colorPreview.textContent =
            "Selected Color: " + selectedColor.toUpperCase();

    });

    // Reset the color to its default value
    document.getElementById("reset-color-btn")
        .addEventListener("click", function () {

            colorPicker.value = "#2563eb";

            colorPreview.style.backgroundColor = "#2563eb";

            colorPreview.textContent = "Color Preview";

        });
}


/* 6. JavaScript Knowledge Quiz */

const quizForm = document.getElementById("quiz-form");

if (quizForm) {

    const quizResult =
        document.getElementById("quiz-result");

    // Display feedback if no answer is selected
    quizForm.addEventListener("invalid", function () {

        quizResult.textContent = "Please select an answer.";
        quizResult.className = "error";

    }, true);

    // Handle quiz submission
    quizForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const selectedAnswer = document.querySelector(
            'input[name="quiz-answer"]:checked'
        );

        // Validate answer selection
        if (!selectedAnswer) {

            quizResult.textContent =
                "Please select an answer.";

            quizResult.className = "error";

            return;
        }

        // Check whether the answer is correct
        if (selectedAnswer.value === "const") {

            quizResult.textContent =
                "Correct! The const keyword prevents variable reassignment.";

            quizResult.className = "success";

        } else {

            quizResult.textContent =
                "Incorrect! Try again. Think about constant variables.";

            quizResult.className = "error";

        }

    });

    // Clear feedback when selecting another answer
    quizForm.addEventListener("change", function () {

        quizResult.textContent = "";
        quizResult.className = "";

    });

    // Reset quiz feedback
    quizForm.addEventListener("reset", function () {

        quizResult.textContent = "";
        quizResult.className = "";

    });
}


/* 7. Light and Dark Mode */

const navigation = document.querySelector("nav");

if (navigation) {

    const themeButton = document.createElement("button");

    themeButton.type = "button";
    themeButton.id = "theme-toggle";

    navigation.appendChild(themeButton);

    let savedTheme = "dark";

    try {
        savedTheme = localStorage.getItem("exor-theme") || "dark";
    } catch (error) {
        // Continue if browser storage is unavailable
    }

    function applyTheme(theme) {

        const isLight = theme === "light";

        document.body.classList.toggle("light-mode", isLight);

        themeButton.textContent =
            isLight ? "Dark Mode" : "Light Mode";

        themeButton.setAttribute(
            "aria-label",
            isLight ? "Switch to dark mode" : "Switch to light mode"
        );

        try {
            localStorage.setItem("exor-theme", theme);
        } catch (error) {
            // The theme still works without saved preferences
        }
    }

    applyTheme(savedTheme);

    themeButton.addEventListener("click", function () {

        const isLight =
            document.body.classList.contains("light-mode");

        applyTheme(isLight ? "dark" : "light");

    });
}


/* 8. Live Cheat Sheet Search */

const referenceTable =
    document.querySelector(".reference-section .cheat-table");

if (referenceTable) {

    const tableContainer =
        referenceTable.closest(".table-container");

    const searchContainer = document.createElement("div");

    searchContainer.className = "search-container";

    const searchLabel = document.createElement("label");

    searchLabel.htmlFor = "cheat-search";
    searchLabel.textContent = "Search Concepts";

    const searchInput = document.createElement("input");

    searchInput.type = "search";
    searchInput.id = "cheat-search";
    searchInput.placeholder =
        "Search concepts, descriptions or code...";

    const searchCount = document.createElement("p");

    searchCount.id = "search-count";
    searchCount.setAttribute("role", "status");

    searchContainer.appendChild(searchLabel);
    searchContainer.appendChild(searchInput);
    searchContainer.appendChild(searchCount);

    tableContainer.before(searchContainer);

    const rows =
        referenceTable.querySelectorAll("tbody tr");

    function filterConcepts() {

        const searchTerm =
            searchInput.value.toLowerCase().trim();

        let visibleCount = 0;

        rows.forEach(function (row) {

            const rowText =
                row.textContent.toLowerCase();

            const matches =
                rowText.includes(searchTerm);

            row.hidden = !matches;

            if (matches) {
                visibleCount++;
            }

        });

        searchCount.textContent =
            "Showing " + visibleCount +
            " of " + rows.length + " concepts.";

        if (visibleCount === 0) {

            searchCount.textContent =
                "No matching concepts found.";

        }
    }

    searchInput.addEventListener("input", filterConcepts);

    filterConcepts();
}


/* 9. Back-to-Top Button */

const backToTop = document.createElement("button");

backToTop.type = "button";
backToTop.id = "back-to-top";
backToTop.textContent = "↑";
backToTop.hidden = true;

backToTop.setAttribute("aria-label", "Back to top");

document.body.appendChild(backToTop);

function updateBackToTop() {

    backToTop.hidden = window.scrollY <= 400;

}

window.addEventListener("scroll", updateBackToTop);

backToTop.addEventListener("click", function () {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "instant" : "smooth"
    });

});

updateBackToTop();

