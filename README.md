# Task Manager Assignment

A Vanilla JavaScript Task Manager built with HTML and Tailwind CSS. This project demonstrates browser rendering pipeline concepts, dynamic DOM manipulation, event handling, event delegation, custom data attributes, and theme toggling.

## Features

- Add tasks with title and category
- Edit, complete, and delete tasks
- Theme toggle with `data-theme` custom attribute
- Search and filter tasks
- Completed/pending/total task counters
- Clear all tasks button
- Task persistence using Local Storage
- Event delegation for task action buttons
- Event propagation demo (capturing and bubbling)
- Browser rendering pipeline flow section

## Implementation Notes

### DOM Manipulation and Attributes

- Tasks are created dynamically using `document.createElement`, `createTextNode`, `appendChild`, and `append`.
- Each task card stores:
  - `data-id`
  - `data-status`
  - `data-category`
- The application uses `dataset` to access custom data attributes and `setAttribute`/`getAttribute` for demonstration.

### Attributes vs Properties

- `input.value` returns the current value typed by the user.
- `input.getAttribute('value')` returns the original HTML attribute value.
- For example, when an `<input>` starts empty, `input.value` is `""`, while `input.getAttribute('value')` is `null` unless a `value` attribute exists in the HTML.

### Event Delegation

A single `click` listener is attached to the parent `tasksContainer` element. The handler determines whether the clicked button is Edit, Complete, or Delete by checking `event.target.closest('button')` and `dataset.action`.

### Event Propagation

The demo section shows both capturing and bubbling order:

- Bubbling order: Child → Parent → Grandparent
- Capturing order: Grandparent → Parent → Child

These orders are logged to the browser console.

### Browser Rendering Pipeline

The page includes a visual flow explaining:

- HTML
- Parsing
- Tokenization
- DOM Tree
- CSS
- CSSOM Tree
- DOM Tree + CSSOM Tree
- Render Tree

## Usage

1. Open `index.html` in a browser.
2. Add a task with a title and category.
3. Use the Edit, Complete, and Delete buttons on each task card.
4. Toggle theme mode and inspect the task counters.
5. Check the browser console for event propagation logs.

## Notes

- No frameworks or libraries were used beyond Tailwind CSS for styling.
- All task behavior is implemented with Vanilla JavaScript and DOM APIs.
