# Interactive Portfolio Website

Created by Dolton for a JavaScript interactivity assignment.

## Project files
- `index.html` contains the page structure.
- `style.css` controls the page layout, colors, and appearance.
- `script.js` contains the JavaScript interactions.

## Assignment requirements

1. **Button changes content:** The "Click Me!" button uses `addEventListener("click")` to replace the welcome message.
2. **Style changes on input:** Typing in the first text field changes the message background color immediately. Clearing the field resets its appearance.
3. **Dynamic list:** The "Add Item" button creates a new `<li>` with `document.createElement()` and adds it with `appendChild()`. Each item also has a Remove button.
4. **Code quality:** JavaScript is in the separate `script.js` file, loaded with `defer`. There are no inline `onclick` attributes. Variables and functions use descriptive names.

## How to use
Open `index.html` in a web browser. Type in the color field, click the welcome button, and add or remove favorite things from the list.
