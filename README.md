# My Study Planner – To-Do App

## Project Overview 

My Study Planner is a responsive To-Do Application developed as part of the Week 3 project assignment.

This application helps users organize their daily tasks by adding, viewing, completing, filtering and deleting tasks.

## Technologies Used

- HTML5 – To create the application structure.
- CSS3 – To style the application.
- Tailwind CSS v4 – To create a responsive and modern user interface.
- JavaScript – To handle task operations and application functionality.

## Features Implemented

### 1. Responsive Task Dashboard
- Created a clean and responsive dashboard.
- Displays Total Tasks, Pending Tasks and Completed Tasks.
- Dashboard layout adjusts to different screen sizes.

### 2. Add New Task
- Created a task input field.
- Added an Add Task button.
- Users can add tasks by clicking the button or pressing Enter.
- Empty task submissions are prevented.

### 3. Display Task List
- Displays all added tasks dynamically.
- Uses JavaScript DOM manipulation to create task elements.

### 4. Task Completion
- Users can mark tasks as completed using a checkbox.
- Completed tasks appear with a strikethrough style.
- Users can also change completed tasks back to pending.

### 5. Delete Tasks
- Added a Delete button for each task.
- Users can remove tasks from the list.

### 6. Task Filtering
- All – Displays all tasks.
- Pending – Displays only pending tasks.
- Completed – Displays only completed tasks.

### 7. Dashboard Count Updates
- Automatically updates the total task count.
- Calculates pending tasks.
- Calculates completed tasks.

### 8. Hover Effects and Styling
- Added hover effects to buttons and task cards.
- Used purple-themed styling.
- Added smooth transitions and shadows.

### 9. JavaScript Arrays and Objects
- Used an array to store tasks.
- Used objects to represent individual tasks.
- Used JavaScript array methods such as `push()`, `filter()` and `map()`.

## Project Folder Structure

```text
Project_3/
│
├── index.html
├── script.js
├── README.md
│
├── src/
│   └── input.css
│
├── dist/
│   └── output.css
│
├── package.json
└── package-lock.json
```

## How to Run the Project

### Step 1: Install Dependencies

Open the project folder in VS Code and run:

```bash
npm install
```

### Step 2: Build Tailwind CSS

```bash
npm run build:css
```

### Step 3: Run the Application

Open `index.html` using the VS Code Live Server extension.

## How to Use the Application

1. Enter a task in the input field.
2. Click the Add Task button.
3. View the task in the task list.
4. Click the checkbox to mark it as completed.
5. Use the All, Pending and Completed filters to organize tasks.
6. Click Delete to remove a task.
7. View the updated task counts on the dashboard.

## JavaScript Concepts Used

- Variables and constants
- Arrays and objects
- Functions
- Arrow functions
- DOM manipulation
- Event listeners
- Conditional statements
- Array methods (`push`, `filter`, `map`)
- Template literals

## Note

Tasks are currently stored in a JavaScript array. They will reset when the browser page is refreshed.

## Conclusion

This project demonstrates the use of HTML, CSS, Tailwind CSS and JavaScript to build a responsive and interactive To-Do Application.

**Project:** Week 3 – My Study Planner (To-Do App)
