# Currency Converter (React + Vite)

A modern, responsive currency converter built with **React 19**, **Vite 7**, and **Tailwind CSS 4**.  
It fetches live exchange-rate data from the public Fawaz Ahmed currency API mirror on jsDelivr and lets users convert between currencies with a polished UI.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Run in Development](#run-in-development)
  - [Production Build](#production-build)
  - [Preview Production Build](#preview-production-build)
- [Configuration Notes](#configuration-notes)
- [API Details](#api-details)
- [UI/UX Notes](#uiux-notes)
- [Validation & Input Behavior](#validation--input-behavior)
- [Troubleshooting](#troubleshooting)
- [Available Scripts](#available-scripts)
- [Future Improvements](#future-improvements)
- [License](#license)

---

## Overview

This project is a single-page currency converter application focused on:

- clean UI/UX,
- reliable currency data fetching,
- simple and maintainable React component structure,
- practical edge-case handling (empty input, unavailable API response, invalid values).

The app supports selecting source and target currencies, swapping them quickly, and converting a typed amount using current rates.

---

## Features

- ✅ Live exchange rates from public API
- ✅ Currency dropdowns populated dynamically from fetched data
- ✅ Swap source/target currencies with one click
- ✅ “Current rate” display for quick reference
- ✅ Professional, responsive interface with Tailwind CSS
- ✅ Supports clearing the input field (empty string allowed)
- ✅ Output defaults to `0` when input is empty/invalid
- ✅ Basic fetch failure fallback to avoid crashes

---

## Tech Stack

- **Framework:** React 19
- **Build tool:** Vite 7
- **Styling:** Tailwind CSS 4 (`@tailwindcss/vite`)
- **Linting:** ESLint 9
- **Language:** JavaScript (ES Modules)

---

## Project Structure

```text
currency-converter/
├─ public/
├─ src/
│  ├─ components/
│  │  ├─ InputBox.jsx        # Reusable amount + currency selector component
│  │  └─ index.js            # Component exports
│  ├─ hooks/
│  │  └─ useCurrencyInfo.js  # Custom hook for fetching currency rates
│  ├─ App.jsx                # Main app UI + conversion logic
│  ├─ index.css              # Tailwind import
│  └─ main.jsx               # React app bootstrap
├─ index.html
├─ package.json
├─ vite.config.js
└─ README.md
```

---

## How It Works

1. User selects a **From** currency and a **To** currency.
2. `useCurrencyInfo(from)` fetches a rates object for the selected source currency.
3. Currency options are extracted via `Object.keys(currencyInfo)`.
4. On form submit, `convert()` parses the amount and computes:

```js
convertedAmount = parsedAmount * currencyInfo[to]
```

1. If the amount is invalid/empty or the target rate is unavailable, output resets to `0`.

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (recommended current LTS)
- **npm** (comes with Node)

### Installation

```bash
npm install
```

### Run in Development

```bash
npm run dev
```

Vite will print a local URL, usually:

- `http://localhost:5173/`

If that port is occupied, Vite auto-selects another port.

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## Configuration Notes

- Tailwind is enabled via:
  - `@tailwindcss/vite` plugin
  - `@import "tailwindcss";` in `src/index.css`
- App uses ES module syntax (`"type": "module"` in `package.json`).

---

## API Details

The app currently uses:

```text
https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/{currency}.json
```

Example:

```text
.../currencies/inr.json
```

Response shape (simplified):

```json
{
  "date": "2026-02-27",
  "inr": {
    "usd": 0.0119,
    "eur": 0.0109
  }
}
```

The hook reads `res[currency]` and stores it as the rates map.

---

## UI/UX Notes

Recent improvements include:

- better visual hierarchy (header, badge, subtitle),
- glassmorphism card container,
- refined form controls (focus ring, spacing, disabled states),
- responsive layout with clear call-to-action buttons,
- rate info panel to improve confidence during conversion.

---

## Validation & Input Behavior

- **From amount input** is controlled as a **string** to allow clearing the field.
- Empty input is accepted at typing level.
- On convert:
  - invalid/empty amount → output becomes `0`
  - valid amount → output shown with `toFixed(4)`
- **To amount** field is disabled and displays computed output.

---

## Troubleshooting

### 1) Currency options not appearing

Check internet connection and API availability. The app depends on live API responses.

### 2) Port already in use

Vite auto-switches port (`5173`, `5174`, etc.). Use whichever URL appears in terminal.

### 3) Build works but UI looks unstyled

Confirm Tailwind setup:

- `src/index.css` contains `@import "tailwindcss";`
- Vite plugin `@tailwindcss/vite` is installed and configured.

### 4) API call fails intermittently

Current hook catches errors and returns empty data safely. You can add retry logic for stronger resilience.

---

## Available Scripts

From `package.json`:

- `npm run dev` → start development server
- `npm run build` → create production build
- `npm run preview` → preview production build locally
- `npm run lint` → run ESLint

---

## Future Improvements

- Add loading and error UI states for API fetch
- Add `AbortController` cleanup in the hook for rapid currency switching
- Add unit tests for conversion logic and hook behavior
- Add E2E test for user conversion flow
- Add theme switcher (dark/light)
- Persist last selected currencies in localStorage

---

## License

This project is currently for learning/practice use. Add a formal license (e.g., MIT) if you plan to distribute it.
