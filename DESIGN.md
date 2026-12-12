# HabitFlow Design System

## 1. Application Name and Purpose

HabitFlow is a responsive habit-tracking application built to help users build positive routines through small, consistent actions. It allows users to create habits, record daily check-ins, track weekly goals, and review activity trends.

The implemented interface follows the message **“Small steps, steady change.”** and uses encouraging, low-pressure language throughout the application.

## 2. Target Users and Problems

HabitFlow is intended for users who want to:

- Remember and organize positive daily habits.
- Record whether a habit is complete on a selected day.
- Understand recent activity without leaving the browser.
- Set a realistic weekly activity goal.
- Review progress across weekly, monthly, and yearly periods.
- Use a simple interface on desktop or mobile devices.

The application addresses the problem of losing track of repeated routines by keeping habits, check-in dates, weekly targets, and statistics in the same shared browser state.

## 3. Design Concept

HabitFlow uses a **Soft Neumorphism + Glassmorphism** design concept.

- Soft neumorphism is created with paired light and dark shadows, gentle gradients, inset controls, and rounded surfaces.
- Glassmorphism is used for the sidebar and translucent cards, with semi-transparent backgrounds and backdrop blur.
- Pastel blue and green are the primary visual accents.
- Information is arranged in restrained cards, progress indicators, and small Lucide icons.
- The layout aims to feel calm and encouraging rather than highly saturated or data-dense.

## 4. Color Palette

The main CSS variables in `src/index.css` are:

| Role | Color |
| --- | --- |
| Main background | `#DCE4EA` |
| Primary blue | `#5277A8` |
| Primary dark blue | `#3F6392` |
| Main ink | `#263747` |
| Muted text | `#788995` |
| Glass surface | `rgba(245, 249, 252, 0.58)` |
| Glass border | `rgba(255, 255, 255, 0.72)` |

Additional colors used in gradients and chart data include:

- Soft blue: `#648AB8`, `#7699C0`, `#93B7D8`
- Soft green: `#73A88D`, `#9BC9B1`, `#8FBEA4`
- Amber/orange: `#C19B67`
- Soft violet: `#8A88B4`
- Soft headings and text: `#30475B`, `#344B60`, `#40586C`
- Error text: `#AD5D5D`
- Error/danger accent: `#AD7474`

The chart category palette includes blue, green, amber, violet, and rose shades. Pastel colors are used sparingly as statistical accents.

## 5. Typography

- Primary font stack: `Inter`, `"Segoe UI"`, `ui-sans-serif`, `system-ui`, `sans-serif`
- Font smoothing and legibility are enabled through CSS.
- Page titles use approximately 29–39 px and negative letter spacing.
- Section headings use approximately 17–29 px.
- Eyebrow labels use small uppercase text, around 9 px, with wide letter spacing.
- Body descriptions use approximately 12–14 px with comfortable line height.
- Small metadata and chart labels use approximately 8–11 px.

The hierarchy is based on weight, compact uppercase labels, and contrast rather than many different typefaces.

## 6. Spacing, Corners, and Shadows

### Spacing

- The desktop application shell uses 24 px outer padding and a 24 px gap.
- Main page content uses 22 px spacing in the desktop layout.
- Page cards generally use 18–24 px internal padding.
- Grid gaps are commonly 18 px for desktop cards.
- Tablet and mobile layouts reduce outer padding and card gaps.

### Border Radius

- Main cards and sidebar: 24 px.
- Many dashboard cards: 18–24 px.
- Buttons and inputs: 14 px.
- Small icon containers and badges: 11–15 px.
- Progress tracks and status badges: rounded or pill-shaped.

### Shadows

The application defines three reusable CSS shadow variables:

- `--hf-shadow`: the main outer card shadow, paired with soft highlights and a small inset highlight.
- `--hf-shadow-soft`: smaller shadows for controls, icons, buttons, and secondary cards.
- `--hf-shadow-inset`: recessed inputs and progress tracks.

Cards commonly combine a translucent white border with outer shadow and a subtle inset highlight. The sidebar combines a glass background, white border, `backdrop-filter: blur(24px)`, outer shadow, and soft highlights.

### Visual Components

Reusable visual elements include:

- Card: translucent rounded container with soft shadow.
- Button: primary, surface, danger, and link-style visual variants.
- Input: recessed text field with optional Lucide icon.
- Progress tracks and filled progress bars.
- Modal dialogs for add, edit, details, delete, and goal updates.
- Status badges for active/archived habits.
- Icon containers and category badges.
- Daily summary cards and statistics cards.
- Chart cards created with Chart.js.

## 7. Desktop and Mobile Layout

### Desktop

- A fixed-width 252 px sidebar is positioned at the left.
- The sidebar is sticky and 24 px from the top and bottom.
- The remaining width is used by the main content area.
- A header is placed above every routed page.
- Dashboard cards use a large welcome section, four statistics cards in one row, and a two-column content layout.
- My Habits uses a three-column card grid on wide screens.
- Daily Tracker uses a checklist column and right-side summary cards.
- Weekly Goals uses an overview card followed by a two-column weekly/daily breakdown layout.
- Statistics uses overview cards, chart grids, and performance/category panels.

### Tablet

- At 900 px and below, the sidebar narrows to 180 px and has a limited fixed height.
- Dashboard statistics adapt to a smaller grid.
- My Habits changes to two columns at 1200 px and below.
- Daily and weekly layouts collapse as the available width decreases.

### Mobile

- At 680 px and below, the sidebar becomes a horizontal top navigation panel.
- The sidebar note is hidden.
- Navigation links remain accessible in a horizontally scrollable row.
- The main header remains compact.
- Habit cards and summary panels change to one column.
- The dashboard, Daily Tracker, Weekly Goals, and Statistics panels stack vertically.
- Dialogs and forms remain contained within the viewport.

## 8. Page Structure and Functions

| Page | Route | Implemented Function |
| --- | --- | --- |
| Dashboard | `/` | Displays dynamic welcome content, today's statistics, active habits, weekly progress, a seven-day chart, quick add, and Daily Inspiration. |
| My Habits | `/explore`, `/habits`, `/manage` | Provides habit search, category/status filters, habit cards, CRUD modals, details, and check-in controls. |
| Habit Detail | `/explore/:id` | Shows a selected habit's category, description, target, total check-ins, status, and recent activity. |
| Daily Tracker | `/daily-tracker` | Navigates local dates, checks or cancels daily activity, and shows summary, progress, and weekly preview data. |
| Weekly Goals | `/weekly-goals` | Calculates Monday-through-Sunday activity, updates a persistent weekly target, and shows daily/weekly breakdowns. |
| Statistics | `/statistics` | Filters weekly, monthly, and yearly statistics and renders Chart.js activity, period, and category charts. |
| About | `/about` | Presents HabitFlow's purpose, mission, features, process, technology stack, and footer. |
| Not Found | `*` | Displays an in-application 404 page with a return link to the Dashboard. |

Unknown routes remain inside the application layout and show the Not Found page instead of redirecting unexpectedly.

## 9. Reusable React Components

The project uses reusable components, including:

- `Card`
- `Button`
- `Input`
- `StatCard`
- `AnalyticsStatCard`
- `HabitCard`
- `HabitForm`
- `HabitDetailsModal`
- `DeleteHabitModal`
- `DailyHabitItem`
- `DailySummary`
- `DailyProgressCard`
- `WeeklyActivityPreview`
- `WeeklyGoalOverview`
- `DailyBreakdown`
- `UpdateWeeklyGoalModal`
- `WeeklyActivityChart`
- `MonthlyActivityChart`
- `CategoryChart`
- `HabitPerformanceList`
- `DailyInspiration`

Shared hooks include `useHabits`, `useWeeklyGoal`, and `useDailyInspiration`. The data and calculation modules separate habit storage from weekly and statistics logic.

## 10. Responsive and UX Principles

- Use local date values in `YYYY-MM-DD` format to keep check-ins consistent with local time.
- Prevent check-ins on future dates in the Daily Tracker.
- Allow one check-in per habit per date; duplicate logs are normalized.
- Use immutable React state updates for habit and check-in changes.
- Keep one shared habit source across Dashboard, My Habits, Daily Tracker, Weekly Goals, and Statistics.
- Persist habits and weekly goals after refresh.
- Keep API inspiration data separate from habit data.
- Show loading, success, error, retry, fallback, and empty states where appropriate.
- Provide visible labels and accessible names for controls and dialogs.
- Use `:focus-visible` with a soft blue focus ring.
- Use Lucide icons for navigation and actions.
- Respect `prefers-reduced-motion` so animation can be removed for users who request reduced motion.
- Avoid horizontal page overflow and convert grids to stacked or scrollable layouts at narrow widths.

## 11. Screenshots

[Dashboard screenshot - To be added]

[My Habits screenshot - To be added]

[Daily Tracker screenshot - To be added]

[Weekly Goals screenshot - To be added]

[Statistics screenshot - To be added]

[About screenshot - To be added]

[Mobile responsive screenshot - To be added]
