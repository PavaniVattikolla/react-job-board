# React Job Board Application

This repository contains a simple multi-page job board built with React. It includes client-side filtering, searching, sorting, pagination, and bookmarking with local storage.

## Features

- Job listings loaded from a local JSON file (`src/data/mock-data.json`).
- View toggle between grid and list layouts.
- Filters: job type, skills (multi-select), salary range.
- Search by job title or company name with debouncing.
- Sort by salary (high to low).
- Client-side pagination.
- Bookmark jobs with localStorage persistence.
- Application tracker page shows bookmarked jobs.
- "Clear All Filters" button resets filters and search.
- Responsive UI (basic).

## Project Structure

- `src/pages` - Contains `JobListPage` and `TrackerPage`.
- `src/components` - Reusable UI components.
- `src/data/mock-data.json` - Mock job and company data.

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Docker & docker-compose (for containerized setup)

### Install Dependencies

```bash
npm install
```

### Run Locally

```bash
npm start
```

Open http://localhost:3000 in your browser.

### Build

```bash
npm run build
```

### Docker

Build and run the application using Docker Compose:

```bash
docker-compose up --build -d
```

The service will expose port `3000` and include a healthcheck.
Access the app at http://localhost:3000.

## Core Paths

- `/` - Main job listings page.
- `/tracker` - Application tracker showing bookmarked jobs.

## Notes

No backend is required; all data is fetched from a local JSON file. The multi-select for skills uses a native HTML `<select multiple>` element.

## Testing

The application includes `data-testid` attributes for programmatic verification of features.

## Environment

Example environment variables are documented in `.env.example`.

---
Thank you for trying out this job board sample!

