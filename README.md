# LeafLog: Houseplant Watering Tracker

**Developer:** Abbas Zelzle  
**Course:** MTM6302: Web Development with JavaScript  
**Project:** Final Project

## About the Project

I created LeafLog as a houseplant watering tracker. The purpose of this project is to give users a simple way to keep track of their plants and their watering schedules.

I wanted to keep the application focused on the main features requested in the client brief. Users can add plants, view their watering information, mark plants as watered, remove individual plants, and clear their entire collection.

I used HTML, CSS, and JavaScript to build the application. I also used Local Storage so that plant information stays saved in the browser when the user closes or refreshes the page.

## Project Links

- **Published Website:** [Insert GitHub Pages URL]
- **GitHub Repository:** [Insert repository URL]

## Main Features

The application includes five main features:

1. **Add a Plant:** Users can enter a plant's name, watering interval, and last-watered date to add it to their collection.
2. **View Watering Information:** Each plant displays its next watering date and current watering status. The application also shows summary counts to help users see which plants need attention.
3. **Mark as Watered:** Users can mark a plant as watered. This updates its last-watered date and recalculates its next watering date.
4. **Remove a Plant:** Users can remove an individual plant from their collection.
5. **Clear All Plants:** Users can clear their entire collection after confirming the action.

## Technologies Used

I used the following technologies to build LeafLog:

- HTML for the page structure.
- CSS for the layout, styling, and responsive design.
- JavaScript for the application logic, form validation, plant information, and page updates.
- Local Storage to save and restore the plant collection.
- GitHub Pages to publish the application.

## How to Use LeafLog

1. Open the published website.
2. Enter the plant's name.
3. Enter the number of days between watering.
4. Select the date the plant was last watered.
5. Add the plant to your collection.
6. Check the plant's watering status and next watering date.
7. When you water a plant, use the Mark as Watered action to update its information.
8. Use Remove to delete an individual plant or Clear All Plants to remove the entire collection.

## Running the Project Locally

To run the project on your computer:

1. Download or clone the GitHub repository.
2. Open the project folder in your code editor.
3. Open `index.html` using a browser or local development server.

The project does not require an external API, database, or additional setup.

## How Plant Information Is Stored

I used browser Local Storage to save the plant collection.

Each plant is stored as an object containing:

- `id`: A unique ID assigned to the plant.
- `name`: The plant's name.
- `wateringInterval`: The number of days between watering.
- `lastWatered`: The date the plant was last watered.

The application calculates the next watering date, watering status, and summary counts using this information. These calculated values do not need to be saved separately.

The plant collection is saved when a plant is added, marked as watered, or removed. When the user clears all plants, the application removes its Local Storage entry.

The saved information belongs to the browser and device where it was entered. It does not automatically transfer to another browser or device.

## Data Sources

I did not use an external API or plant database for this project. Plant information should be entered manually by the user.

The application uses the information entered by the user to calculate watering dates and statuses.

## Project Documentation

I included the project documentation in the `docs` folder of the repository.

This folder contains:

- The original assigned client brief.
- The application plan and architecture.
- The project wireframes.
- The communication log.
- The testing record.
- The technical summary.

## Credits

I developed LeafLog as my final project for MTM6302: Web Development with JavaScript at Algonquin College.

## Limitations

There are a few limitations to the application:

- Plant information must be entered manually by the user.
- The application does not provide plant care information or recommendations.
- Plant information is saved locally in the browser and does not automatically sync between devices.
- There is no edit feature. If a user enters incorrect plant information, they can remove that plant and add it again.