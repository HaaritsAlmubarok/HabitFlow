# HabitFlow

HabitFlow is a responsive React habit-tracking application for creating habits, recording daily check-ins, reviewing weekly progress, and exploring habit statistics. The interface uses a soft neumorphism and glassmorphism design system with a blue-gray background and pastel accents.

## Purpose and Benefits

HabitFlow helps users:

- Create and manage daily habits.
- Mark habits as complete for a selected date.
- Review progress across the current week.
- Set and persist a weekly activity target.
- View completion trends with Chart.js.
- Keep habit and weekly-goal data in the browser.

## Main Features

The following features are implemented in the current project:

- Habit dashboard with dynamic statistics and today's habit list.
- Habit CRUD with validation and delete confirmation.
- Habit search and category/status filters.
- Habit detail page with recent check-in history.
- Daily Tracker with date navigation and check-in cancellation.
- Weekly Goals with Monday-to-Sunday activity calculation and target updates.
- Statistics with weekly, monthly, and yearly filters.
- Chart.js visualizations for activity and category breakdowns.
- Daily Inspiration integration using JSONPlaceholder.
- Loading, error, retry, and local fallback states for Daily Inspiration.
- localStorage persistence for habits and weekly goals.
- Responsive layout for desktop, tablet, and mobile.
- Soft neumorphism and glassmorphism UI components.
- Not Found page for unknown routes.

## Screenshots

[Dashboard screenshot - To be added]

[My Habits screenshot - To be added]

[Daily Tracker screenshot - To be added]

[Statistics screenshot - To be added]

## Technology Stack

The dependencies and versions are based on `package.json`:

- React 19
- React DOM 19
- Vite 8
- JavaScript
- React Router DOM 7
- Tailwind CSS 4
- `@tailwindcss/vite`
- Chart.js 4
- `react-chartjs-2`
- `lucide-react`
- Oxlint

## Project Structure

```text
habitflow/
|-- public/
|-- src/
|   |-- assets/
|   |-- components/
|   |   |-- daily/
|   |   |-- dashboard/
|   |   |-- habits/
|   |   |-- statistics/
|   |   |-- weekly-goals/
|   |   |-- Button.jsx
|   |   |-- Card.jsx
|   |   |-- Input.jsx
|   |   `-- PagePlaceholder.jsx
|   |-- data/
|   |-- hooks/
|   |-- layouts/
|   |-- pages/
|   |-- utils/
|   |-- App.jsx
|   |-- index.css
|   `-- main.jsx
|-- index.html
|-- package.json
|-- package-lock.json
|-- vite.config.js
`-- README.md
```

## Installation Requirements

- Node.js
- npm

An exact Node.js version is not specified in `package.json`.

## Running Locally

1. Clone the repository:

```bash
git clone [To be added]
cd [To be added]
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local address displayed by Vite, normally:

```text
http://localhost:5173
```

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

To run the configured Oxlint check:

```bash
npm run lint
```

## Local Storage

HabitFlow stores browser data in `localStorage`.

- Habits are saved under `habitflow.dashboard.habits.v1`.
- The habit data format version is saved under `habitflow.dashboard.habits.version`.
- The weekly goal is saved under `habitflow.weeklyGoal.v1`.

The application reads saved habits and goals when it loads. Invalid JSON, invalid data shapes, unsupported dates, duplicate log dates, and invalid weekly-goal values are handled with fallback or normalization behavior.

Clearing the relevant `localStorage` entries resets HabitFlow data to the configured initial state.

## Daily Inspiration API

The Dashboard uses the JSONPlaceholder Todos endpoint:

```text
https://jsonplaceholder.typicode.com/todos?userId=1
```

The `useDailyInspiration` hook uses `fetch()` and `useEffect()` to retrieve `id`, `title`, and `completed` fields. The component shows loading, success, error, retry, and local fallback states.

The API data is used only for Daily Inspiration. It is not added to habits or used to calculate habit statistics.

## Available Pages and Routes

| Page | Route |
| --- | --- |
| Dashboard | `/` |
| My Habits | `/explore` |
| My Habits compatibility route | `/habits` |
| Habit Management | `/manage` |
| Habit Detail | `/explore/:id` |
| Daily Tracker | `/daily-tracker` |
| Weekly Goals | `/weekly-goals` |
| Statistics | `/statistics` |
| About | `/about` |
| Not Found | Any unmatched route |

The sidebar navigation links the main pages. `/:id` in the Habit Detail route is the stable ID of a habit, such as `/explore/water`.

## Developer

- Developer: [To be added]
- Repository URL: [To be added]
- Deployment URL: [To be added]
