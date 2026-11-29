# StudentHub — Student Registration & Management System

A modern, responsive **Student Registration & Management Dashboard** built with React, TypeScript, Tailwind CSS, and browser `localStorage` persistence.

## Features

- **Dashboard Overview**: Live KPI summary cards (Total Registered, Active Students, Departments Covered, Latest Registration), interactive department enrollment breakdown, and recent admissions table.
- **Student Registration & Editing**: Complete form with Full Name, auto-generated unique Student ID, Email, Phone Number, Gender, Date of Birth, Department (`CSE`, `AIML`, `ECE`, `EEE`, `Civil`, `Mechanical`), Year of Study, Enrollment Status, and Address.
- **Validation & Duplicate Protection**: Required field checks, email format validation, phone number validation, and duplicate Email / Student ID prevention.
- **Instant Search & Filtering**: Filter students in real time by name, student ID, email, department, or year of study.
- **Safe Actions & Feedback**: Confirmation dialogs before deleting or clearing records, animated registration success modal, and CSV / JSON export.
- **Light & Dark Mode**: Persistent theme toggle with responsive desktop sidebar and mobile slide-over navigation.

## Project Structure

```text
src/
├── components/
│   ├── ConfirmModal.tsx
│   ├── DashboardView.tsx
│   ├── SettingsView.tsx
│   ├── Sidebar.tsx
│   ├── StudentDetailModal.tsx
│   ├── StudentFormView.tsx
│   ├── StudentListView.tsx
│   ├── SuccessFeedback.tsx
│   └── TopBar.tsx
├── hooks/
│   └── useLocalStorage.ts
├── types/
│   └── student.ts
├── utils/
│   └── studentHelpers.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.

### Build for Production

```bash
npm run build
```

This generates an optimized static bundle inside the `dist/` directory.

## Deploying the Application

Because StudentHub stores data in browser `localStorage` and compiles to a static bundle, you can deploy `dist/` directly to any static hosting provider:

- **Vercel**: Connect your GitHub repository, set Build Command to `npm run build` and Output Directory to `dist`.
- **Netlify**: Connect your GitHub repository, set Build Command to `npm run build` and Publish Directory to `dist`.
- **GitHub Pages**: Build `dist/` and publish via GitHub Actions or `gh-pages`.
