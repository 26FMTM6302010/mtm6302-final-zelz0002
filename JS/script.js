

/*
HOUSEPLANT WATERING TRACKER
Short app name: LeafLog

MILESTONE 3 JAVASCRIPT

The functions below begin the date calculations and input
validation for the application.

The remaining features are documented as implementation steps.
*/

// Store the plant information.
let plants = [];

// Name used to save the plant information in Local Storage.
const STORAGE_KEY = "mtm6302-houseplant-watering-tracker";

// Get today's date without the time.
function getToday() {
    const today = new Date();

    return new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );
}

// Calculate when the plant needs water next.
function getNextWateringDate(plant) {
    const lastWatered = new Date(plant.lastWatered);

    lastWatered.setDate(
        lastWatered.getDate() + Number(plant.wateringInterval)
    );

    return lastWatered;
}

// Find out whether the plant is overdue, due today, or upcoming.
function getWateringStatus(plant) {
    const today = getToday();
    const nextWatering = getNextWateringDate(plant);

    const daysRemaining = Math.round(
        (nextWatering - today) / (1000 * 60 * 60 * 24)
    );

    if (daysRemaining < 0) {
        return `Overdue by ${Math.abs(daysRemaining)} days`;
    }

    if (daysRemaining === 0) {
        return "Due today";
    }

    return `Due in ${daysRemaining} days`;
}

// Check the information entered in the Add a Plant form.
function validatePlant(name, interval, lastWatered) {
    const cleanName = name.trim();
    const wateringInterval = Number(interval);
    const selectedDate = new Date(`${lastWatered}T00:00:00`);

    if (cleanName === "") {
        return "Please enter a plant name.";
    }

    if (cleanName.length > 40) {
        return "Plant names must be 40 characters or less.";
    }

    if (
        !Number.isInteger(wateringInterval) ||
        wateringInterval < 1 ||
        wateringInterval > 365
    ) {
        return "Enter a watering interval from 1 to 365 days.";
    }

    if (
        !lastWatered ||
        Number.isNaN(selectedDate.getTime()) ||
        selectedDate > getToday()
    ) {
        return "Choose a valid date that is today or earlier.";
    }

    return "";
}


/*
REMAINING JAVASCRIPT IMPLEMENTATION PLAN

1. LOAD SAVED PLANTS

- Read plant information from Local Storage.
- Convert the saved information from JSON.
- Restore the plant collection when the page opens.
- Start with an empty collection if no saved plants exist.
- Show an error message if the saved information cannot be read.
- Remove only the application's own saved-data key if the data is invalid.


2. ADD A PLANT

- Listen for the Add a Plant form submission.
- Stop the page from refreshing.
- Read the plant name, watering interval, and last-watered date.
- Use validatePlant() to check the information.
- Display an error if the information is invalid.
- Create a plant object with a unique ID if the information is valid.
- Add the plant object to the plants array.
- Save the updated collection.
- Refresh the plant cards and summary numbers.
- Clear the form and show a success message.


3. DISPLAY THE PLANT COLLECTION

- Create a card for every saved plant.
- Display its name, watering interval, and last-watered date.
- Use getWateringStatus() to display its status.
- Add a Watered button and a Remove button to each card.
- Update the total plant count.
- Update the overdue, due-today, and upcoming counts.
- Sort overdue plants first, due-today plants second,
  and upcoming plants last.
- Sort plants by their next watering date within each group.
- Display the empty message when the collection has no plants.
- Calculate how many days have passed since each plant was watered.
- Display the last-watered date and the number of days since watering.
- Recalculate these values whenever the page loads.


4. MARK A PLANT AS WATERED

- Listen for clicks on the Watered button.
- Find the selected plant using its unique ID.
- Check whether the plant was already watered today.
- If it was, show an Already watered today message.
- Otherwise, update its last-watered date to today's date.
- Recalculate its next watering date.
- Refresh the collection and summary cards.
- Save the updated information.


5. REMOVE A PLANT

- Listen for clicks on the Remove button.
- Find the selected plant using its unique ID.
- Ask the user to confirm the removal.
- Remove the plant if the user confirms.
- Update the collection and summary cards.
- Save the updated information.


6. CLEAR ALL PLANTS

- Listen for clicks on the Clear all button.
- Check whether the collection is empty.
- Show a message if there are no saved plants.
- Ask for confirmation before clearing the collection.
- Empty the plants array if the user confirms.
- Remove the application's saved information from Local Storage.
- Display the empty state and update the summary cards.


7. SAVE PLANT INFORMATION

- Convert the plants array into JSON.
- Save it using the STORAGE_KEY.
- Save after adding a plant.
- Save after marking a plant as watered.
- Save after removing a plant.
- Keep other applications' Local Storage information unchanged.


8. API AND LOADING

- The application does not require an outside API.
- No API loading screen is required.
- Handle errors when reading saved plant information.
*/
