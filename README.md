✅ **Feature**: The View is as "dumb" as possible (only UI), while the Presenter manages all logic.

---

## ⚖️ When to Use MVC vs MVP

The key difference between **MVC** and **MVP** is **who controls View updates** and **where the logic is located**.

### ✅ MVC in React

- Suitable when the logic is simple and the View can subscribe directly to data changes (`useState`, `useEffect`, Zustand, Redux, etc.).
- Good for small apps, prototypes, and cases where strict separation of responsibilities is not necessary.
- **Drawback**: The View knows about the Model directly → tighter coupling.

### ✅ MVP in React

- Best when you need to **separate rendering from logic**, especially when the same View is reused (e.g., mobile + web).
- Useful when you need a **testable logic layer** — the Presenter can be tested independently of the UI.
- Suitable for complex UIs with business logic (finance apps, CRM systems, dashboards).

---

## 🔎 Summary

| Pattern | Who updates the View? | View–Model connection    | Logic location | Best for                                  |
| ------- | --------------------- | ------------------------ | -------------- | ----------------------------------------- |
| **MVC** | Model (via notify)    | Direct                   | Controller     | Small/simple apps, prototypes             |
| **MVP** | Presenter             | Indirect (via Presenter) | Presenter      | Complex apps, reusable Views, testability |

---

## 📊 Visual Comparison

### MVC

**data flow**
View → events (click, input) → Controller → updates Model → Model notifies → View

**MVC** is an architectural pattern that separates an application into three layers:

### Model

- Manages data, business logic, and state.
- Notifies the View when data changes.

### View

- The user interface (UI).
- Displays data from the Model.
- Sends user actions (clicks, input) to the Controller.

### Controller

- Handles user input.
- Updates the Model based on actions.

✅ Key Feature: The Model and Controller are separated from the UI, but the View is still directly aware of the Model.

## 📌 MVP Pattern

**MVP** is an architectural pattern that separates an application into three layers, with the **Presenter** acting as the main mediator between the View and the Model.

### Model

- Stores the application data.
- Provides operations to manipulate the data.
- Does **not** update the View directly.

### View

- Represents the UI components.
- Displays data passed from the Presenter.
- Provides callbacks to notify the Presenter about user actions (clicks, input).
- Is intentionally “dumb” — contains **no business logic**.

### Presenter

- Contains all the application logic.
- Interacts with the Model to perform operations.
- Updates the View explicitly (through callbacks or state).
- Decides **when and how the View should change**.

### Data Flow

View → callback → Presenter → works with Model → Presenter updates → View

## 📌 Composite Pattern

**Composite** is a structural pattern that lets you treat individual objects and groups of objects uniformly

### In React, this maps naturally to component trees:

- Leaf components → simple components with no children.

- Composite components → components that can contain other components (children).

✅ Why use it

- Allows building nested structures like trees, menus, folders, or comments.
- Lets you render single items and groups in the same way.
- Makes UI flexible and extensible without changing existing components.

❌ When NOT to use it

- Your data or UI is flat (no nesting).
- You don’t need uniform treatment of single items and groups.
- Overly complex for small apps — unnecessary abstraction.

## 📌 Facade Pattern

Facade is waiter between UI and backend. It keeps your React code clean and makes your life easier when backend changes

✅ Why use Facade?

- Less mess → Your React components don’t know about URLs or fetch.
- Easy to change → If backend changes, you only update the Facade, not every component.
- Cleaner code.

🎯 When to use it?

- Your app is getting bigger (more than a few API calls).
- You want one clean place to handle all requests.
- You don’t want to repeat fetch("https://...") in every component.

❌ When NOT to Use Facade

- Tiny apps / prototypes.
- When you don’t have a subsystem to hide.
- When performance matters and extra layers add overhead.
- When you actually need full control.