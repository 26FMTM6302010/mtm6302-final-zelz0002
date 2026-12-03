
# Milestone 3 Progress Note

## Completed interface work

I created the Houseplant Watering Tracker interface using HTML and CSS.

The page includes:
- Navigation links.
- A page heading and description.
- Overdue, due-today, and upcoming summary cards.
- An Add a Plant form.
- A plant collection with sample plants.
- Watered, Remove, and Clear all buttons.
- An empty-state message.
- A footer.

## Design changes

The original low-fidelity wireframe used a two-column layout, with the Add a Plant form on the left and the plant collection on the right.

I kept this layout but made some visual changes during development. I used green as the main colour, with red and yellow to distinguish watering statuses. I also added rounded cards, spacing, and button styling.

I used LeafLog as a shorter name in the navigation instead of repeating the full project title.

I adjusted the layout for smaller screens and added visible keyboard focus styles.

## Interface states

The page includes an empty state, success example, and error example.

The examples are inside an expandable section called "View interface state examples". This keeps them separate from the normal dashboard.

The initial state is represented by the page startup process. The project does not use an outside API, so an API loading screen is not required.

## JavaScript progress

I added JavaScript functions for:

- Getting today's date.
- Calculating the next watering date.
- Checking watering status.
- Validating plant information.

I also documented the planned steps for loading and saving plants, adding plants, displaying the collection, marking plants as watered, removing plants, and clearing all saved plants.

The remaining interactions have not yet been implemented.

## Remaining JavaScript work

1. Select the required HTML elements.
2. Load and validate saved plant data.
3. Connect the Add a Plant form.
4. Display and sort the plant collection.
5. Update summary counts.
6. Connect the Watered buttons.
7. Connect the Remove buttons.
8. Connect the Clear all button and confirmation.
9. Save changes using Local Storage.
10. Test the empty, success, and error messages.

## Known limitations

The plant cards currently use sample information to demonstrate the interface.

The form and action buttons still need their JavaScript functionality.

Plant symbols are decorative and do not represent actual plant photographs.

The application does not require an outside API.

## Inspection results

Testing has not yet been completed.

The following checks remain:

- Check the desktop layout.
- Check the mobile layout.
- Check for horizontal scrolling.
- Test keyboard navigation and visible focus.
- Check form labels and messages.
- Check the browser console.
- Open the published website and check its layout and assets.

## Client communication

The project follows the five features in the assigned client brief.

The client clarification responses and decisions are recorded in the Milestone 2 planning document and communication log.
