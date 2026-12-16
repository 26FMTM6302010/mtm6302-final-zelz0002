
/*
HOUSEPLANT WATERING TRACKER
App name: LeafLog

This is where the actual JavaScript for my application goes.

The main things I want my app to do are:
- Add plants to my collection.
- Keep track of watering dates.
- Show which plants need water.
- Let users mark plants as watered.
- Let users remove plants.
- Save everything so the collection stays after refreshing.
*/


// 1. PLANT DATA AND STORAGE

// This array holds all the plants in my collection.
let plants = [];

// This is the key I use to save my plants in Local Storage.
const STORAGE_KEY = "mtm6302-houseplant-watering-tracker";

// These are the HTML elements I need to work with.
const plantForm = document.getElementById("plant-form");
const plantNameInput = document.getElementById("plant-name");
const intervalInput = document.getElementById("interval");
const lastWateredInput = document.getElementById("last-watered");
const plantList = document.getElementById("plant-list");
const plantCount = document.getElementById("plant-count");
const overdueCount = document.getElementById("overdue-count");
const todayCount = document.getElementById("today-count");
const upcomingCount = document.getElementById("upcoming-count");
const formMessage = document.getElementById("form-message");
const emptyMessage = document.getElementById("empty-message");
const clearAllButton = document.getElementById("clear-all");
const summarySection = document.querySelector(".summary");
const notification = document.getElementById("app-notification");
const notificationText = document.getElementById("notification-text");
const closeNotification = document.getElementById("close-notification");


// 2. DATE FUNCTIONS

// Get today's date without the time.
function getToday() {
    const today = new Date();

    return new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );
}

// Convert a date into YYYY-MM-DD.
function formatDateForInput(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// Convert a saved date into a Date object.
function parseDate(dateString) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        return null;
    }

    const [year, month, day] = dateString.split("-").map(Number);
    const date = new Date(year, month - 1, day);

    // Make sure the date is a real calendar date.
    if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
    ) {
        return null;
    }

    return date;
}

// Display a date in a format that is easier to read.
function formatDisplayDate(dateString) {
    const date = parseDate(dateString);

    if (!date) {
        return "Unknown date";
    }

    return date.toLocaleDateString("en-CA", {
        month: "short",
        day: "numeric"
    });
}

// Calculate when a plant needs water next.
function getNextWateringDate(plant) {
    const nextWatering = parseDate(plant.lastWatered);

    nextWatering.setDate(
        nextWatering.getDate() + Number(plant.wateringInterval)
    );

    return nextWatering;
}

// Find out whether a plant is overdue, due today, or upcoming.
function getWateringStatus(plant) {
    const today = getToday();
    const nextWatering = getNextWateringDate(plant);

    const daysRemaining = Math.round(
        (nextWatering - today) / (1000 * 60 * 60 * 24)
    );

    if (daysRemaining < 0) {
        const days = Math.abs(daysRemaining);

        return {
            text: `Overdue by ${days} ${days === 1 ? "day" : "days"}`,
            className: "overdue-status",
            category: "overdue"
        };
    }

    if (daysRemaining === 0) {
        return {
            text: "Due today",
            className: "today-status",
            category: "today"
        };
    }

    if (daysRemaining === 1) {
        return {
            text: "Due tomorrow",
            className: "upcoming-status",
            category: "upcoming"
        };
    }

    return {
        text: `Due in ${daysRemaining} days`,
        className: "upcoming-status",
        category: "upcoming"
    };
}

// Calculate how many days have passed since the plant was watered.
function getDaysSinceWatering(plant) {
    const today = getToday();
    const lastWatered = parseDate(plant.lastWatered);

    return Math.round(
        (today - lastWatered) / (1000 * 60 * 60 * 24)
    );
}


// 3. FORM VALIDATION

// Check the information entered in the Add a Plant form.
function validatePlant(name, interval, lastWatered) {
    const cleanName = name.trim();
    const wateringInterval = Number(interval);
    const selectedDate = parseDate(lastWatered);

    if (cleanName === "") {
        return "Enter a plant name.";
    }

    if (cleanName.length > 40) {
        return "Plant names must be 40 characters or less.";
    }

    if (
        interval.trim() === "" ||
        !Number.isInteger(wateringInterval) ||
        wateringInterval < 1 ||
        wateringInterval > 365
    ) {
        return "Enter a whole number from 1 to 365 days.";
    }

    if (!selectedDate || selectedDate > getToday()) {
        return "Choose a valid date that is today or earlier.";
    }

    return "";
}

// Show a message under the form.
function showMessage(message, type = "normal") {
    formMessage.textContent = message;

    if (type === "error") {
        formMessage.style.color = "#a34b43";
    } else if (type === "success") {
        formMessage.style.color = "#426b50";
    } else {
        formMessage.style.color = "#778078";
    }
}

// Show a notification above the plant collection.
function showNotification(message) {
    notificationText.textContent = message;
    notification.hidden = false;
}

// Let the user close the notification.
closeNotification.addEventListener("click", function() {
    notification.hidden = true;
});


// 4. LOCAL STORAGE

// Save my plant collection so it stays after refreshing.
function savePlants() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(plants));
        return true;
    } catch (error) {
        showMessage("Unable to save your plants. Please try again.", "error");
        return false;
    }
}

// Load saved plants when the page opens.
function loadPlants() {
    try {
        const savedPlants = localStorage.getItem(STORAGE_KEY);

        // Start with an empty collection for new users.
        if (savedPlants === null) {
            plants = [];
            savePlants();
            return;
        }

        const parsedPlants = JSON.parse(savedPlants);

        const savedDataIsValid =
            Array.isArray(parsedPlants) &&
            parsedPlants.every(plant => {
                const date = parseDate(plant.lastWatered);
                const interval = Number(plant.wateringInterval);

                return (
                    plant &&
                    typeof plant.id === "string" &&
                    typeof plant.name === "string" &&
                    plant.name.trim() !== "" &&
                    date !== null &&
                    Number.isInteger(interval) &&
                    interval >= 1 &&
                    interval <= 365
                );
            });

        if (!savedDataIsValid) {
            throw new Error("Saved plant information is invalid.");
        }

        plants = parsedPlants;

    } catch (error) {
        plants = [];

        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch (storageError) {
            // The app can still open if storage is unavailable.
        }

        showMessage(
            "Saved plant information could not be loaded. Please add your plants again.",
            "error"
        );
    }
}


// 5. STARTING SAMPLE PLANTS

/*
These sample plants are kept as reference examples.
They are not loaded into the application.
New users start with an empty collection.

function createSamplePlants() {
    const today = getToday();

    function daysAgo(days) {
        const date = new Date(today);
        date.setDate(date.getDate() - days);
        return formatDateForInput(date);
    }

    return [
        {
            id: "sample-1",
            name: "Monstera",
            wateringInterval: 7,
            lastWatered: daysAgo(8)
        },
        {
            id: "sample-2",
            name: "Peace Lily",
            wateringInterval: 5,
            lastWatered: daysAgo(6)
        },
        {
            id: "sample-3",
            name: "Snake Plant",
            wateringInterval: 14,
            lastWatered: daysAgo(14)
        },
        {
            id: "sample-4",
            name: "Pothos",
            wateringInterval: 7,
            lastWatered: daysAgo(3)
        },
        {
            id: "sample-5",
            name: "Rubber Plant",
            wateringInterval: 10,
            lastWatered: daysAgo(4)
        }
    ];
}
*/


// 6. DISPLAY THE PLANT COLLECTION

// Create and display the plant cards.
function displayPlants() {
    plantList.innerHTML = "";

    const sortedPlants = [...plants].sort((a, b) => {
        const dateDifference =
            getNextWateringDate(a) - getNextWateringDate(b);

        // Sort by next watering date first.
        if (dateDifference !== 0) {
            return dateDifference;
        }

        // Sort alphabetically when watering dates match.
        return a.name.localeCompare(b.name);
    });

    sortedPlants.forEach(plant => {
        const status = getWateringStatus(plant);
        const daysSince = getDaysSinceWatering(plant);

        const card = document.createElement("article");
        card.className = "plant-card";

        const icon = document.createElement("div");
        icon.className = "plant-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = "✿";

        const info = document.createElement("div");
        info.className = "plant-info";

        const name = document.createElement("h3");
        name.textContent = plant.name;

        const details = document.createElement("p");
        details.textContent =
            `Water every ${plant.wateringInterval} days · Last watered: ${formatDisplayDate(plant.lastWatered)} · ${daysSince} ${daysSince === 1 ? "day" : "days"} ago`;

        info.append(name, details);

        const statusLabel = document.createElement("span");
        statusLabel.className = `status ${status.className}`;
        statusLabel.textContent = status.text;

        const waterButton = document.createElement("button");
        waterButton.className = "water-button";
        waterButton.type = "button";
        waterButton.dataset.action = "water";
        waterButton.dataset.id = plant.id;
        waterButton.textContent = "Mark as watered";
        waterButton.setAttribute(
            "aria-label",
            `Mark ${plant.name} as watered`
        );

        const removeButton = document.createElement("button");
        removeButton.className = "remove-button";
        removeButton.type = "button";
        removeButton.dataset.action = "remove";
        removeButton.dataset.id = plant.id;
        removeButton.textContent = "Remove";
        removeButton.setAttribute(
            "aria-label",
            `Remove ${plant.name}`
        );

        card.append(
            icon,
            info,
            statusLabel,
            waterButton,
            removeButton
        );

        plantList.appendChild(card);
    });

    updateSummary();
    updateEmptyState();
}


// 7. UPDATE SUMMARY NUMBERS

// Count plants in each watering category.
function updateSummary() {
    let overdue = 0;
    let dueToday = 0;
    let upcoming = 0;

    plants.forEach(plant => {
        const status = getWateringStatus(plant);

        if (status.category === "overdue") {
            overdue++;
        } else if (status.category === "today") {
            dueToday++;
        } else {
            upcoming++;
        }
    });

    overdueCount.textContent = overdue;
    todayCount.textContent = dueToday;
    upcomingCount.textContent = upcoming;

    plantCount.textContent =
        `${plants.length} ${plants.length === 1 ? "plant" : "plants"}`;
}

// Show the empty message when there are no plants.
function updateEmptyState() {
    const isEmpty = plants.length === 0;

    emptyMessage.hidden = !isEmpty;
    plantList.hidden = isEmpty;
    summarySection.hidden = isEmpty;
}


// 8. ADD A PLANT

// Listen for the form submission.
plantForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = plantNameInput.value;
    const interval = intervalInput.value;
    const lastWatered = lastWateredInput.value;

    const errorMessage = validatePlant(name, interval, lastWatered);

    if (errorMessage) {
        showMessage(errorMessage, "error");
        return;
    }

    // Create a new plant with its own unique ID.
    const newPlant = {
        id: crypto.randomUUID(),
        name: name.trim(),
        wateringInterval: Number(interval),
        lastWatered: lastWatered
    };

    plants.push(newPlant);

    if (!savePlants()) {
        plants.pop();
        return;
    }

    displayPlants();

    // Clear the form and reset the date to today.
    plantForm.reset();
    intervalInput.value = 7;
    lastWateredInput.value = formatDateForInput(getToday());

    showMessage(`${newPlant.name} added to your collection.`, "success");

    // Return focus to the plant name field.
    plantNameInput.focus();
});


// 9. WATER AND REMOVE PLANTS

// Listen for clicks on the plant buttons.
plantList.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const plantId = button.dataset.id;
    const action = button.dataset.action;

    const selectedPlant = plants.find(plant => plant.id === plantId);

    if (!selectedPlant) {
        return;
    }

    // Mark a plant as watered.
    if (action === "water") {
        const todayString = formatDateForInput(getToday());

        if (selectedPlant.lastWatered === todayString) {
            showNotification("Already watered today.");
            return;
        }

        const previousDate = selectedPlant.lastWatered;
        selectedPlant.lastWatered = todayString;

        if (!savePlants()) {
            selectedPlant.lastWatered = previousDate;
            return;
        }

        displayPlants();
        showNotification(`${selectedPlant.name} marked as watered.`);
    }

    // Remove one plant from the collection.
    if (action === "remove") {
        const confirmed = confirm(
            `Remove ${selectedPlant.name}? This cannot be undone.`
        );

        if (!confirmed) {
            return;
        }

        const removedPlant = selectedPlant;
        plants = plants.filter(plant => plant.id !== plantId);

        if (!savePlants()) {
            plants.push(removedPlant);
            displayPlants();
            return;
        }

        displayPlants();
        showNotification(`${removedPlant.name} removed.`);
    }
});


// 10. CLEAR ALL PLANTS

// Clear the collection but save the empty list.
clearAllButton.addEventListener("click", function() {
    if (plants.length === 0) {
        showNotification("There are no saved plants to clear.");
        return;
    }

    const confirmed = confirm(
        "Clear all plants? This removes every plant saved in this browser and cannot be undone."
    );

    if (!confirmed) {
        return;
    }

    const previousPlants = plants;
    plants = [];

    if (!savePlants()) {
        plants = previousPlants;
        displayPlants();
        return;
    }

    displayPlants();
    showNotification("All plants cleared.");
});


// 11. START THE APPLICATION

// Set the date field to today and prevent future dates.
lastWateredInput.max = formatDateForInput(getToday());
lastWateredInput.value = formatDateForInput(getToday());

// Load the plants and display the collection.
loadPlants();
displayPlants();
