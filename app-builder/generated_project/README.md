# TodoListApp

## Brief Description
A simple, lightweight Todo List web application that allows users to add, edit, delete, and persist tasks directly in the browser. It demonstrates clean separation of concerns using vanilla **HTML**, **CSS**, and **JavaScript**, and stores data locally using `localStorage`.

---

## Tech Stack
- **HTML5** – Structure of the application.
- **CSS3** – Styling and responsive layout.
- **JavaScript (ES6+)** – Application logic, data model, rendering, and event handling.

---

## Features
- Add new todo items.
- Mark items as completed.
- Edit existing items.
- Delete items.
- Persist todos across page reloads using `localStorage`.
- Responsive design – works on desktop, tablet, and mobile screens.

---

## Installation / Usage
1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <repo-directory>
   ```
2. **Open the app**
   - Simply open `index.html` in any modern web browser (no build step or server required).
   - The application will load and you can start managing your todos immediately.

---

## File Structure
```
├── index.html      # Main HTML entry point – contains the UI markup.
├── styles.css      # Global stylesheet – layout, colors, and responsive rules.
├── script.js       # Core JavaScript – data model, persistence, rendering, and event handling.
└── README.md       # Project documentation (this file).
```

- **index.html** – Defines the static structure: input field, add button, and an unordered list where todos are rendered.
- **styles.css** – Provides visual styling, including a mobile‑first responsive layout and simple hover/focus states.
- **script.js** – Implements:
  - **Data Model** – `todos` array of objects (`{ id, text, completed }`).
  - **Persistence Layer** – Load/save the `todos` array to `localStorage`.
  - **Rendering Pipeline** – `render()` builds the DOM list based on the current model.
  - **Event Handling** – Listeners for adding, editing, toggling completion, and deleting items.

---

## JavaScript Architecture Overview
1. **Data Model**
   - Each todo is an object with a unique `id`, `text` content, and a boolean `completed` flag.
   - The model lives in memory as the `todos` array.
2. **Persistence**
   - On app start, `loadTodos()` reads the JSON string from `localStorage` (if present) and populates `todos`.
   - After any mutation (add, edit, toggle, delete), `saveTodos()` serialises the array back to `localStorage`.
3. **Rendering Pipeline**
   - `render()` clears the existing list and iterates over `todos`, creating `<li>` elements with appropriate classes and data attributes.
   - Completed items receive a CSS class that visually strikes through the text.
4. **Event Handling**
   - **Add** – Form submission reads the input, creates a new todo object, updates the model, saves, and re‑renders.
   - **Toggle Completion** – Clicking the checkbox toggles the `completed` flag.
   - **Edit** – Double‑clicking a todo text turns it into an inline editable input; changes are saved on blur or `Enter`.
   - **Delete** – Clicking the delete button removes the item from the model.
   - All event listeners are attached once during initialization to keep the code DRY and maintainable.

---

## Screenshots
> **[Placeholder]** Insert screenshots of the application in various states (empty list, populated list, mobile view, etc.)

**Responsive behavior notes:**
- The layout collapses to a single column on screens narrower than 600 px.
- Buttons and input fields expand to full width for easier touch interaction on mobile devices.

---

## License
[Placeholder] Add your preferred license text here (e.g., MIT, Apache 2.0, GPL, etc.).

---

*This README ties together the implementation and provides guidance for users and future developers.*