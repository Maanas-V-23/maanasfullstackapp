# Linktree Clone

A responsive React and Vite remake of the Class 5 Linktree-style page. The MVP includes a profile, icon links, and a persistent light/dark mode toggle.

## Features

- Profile avatar, name, headline, and short bio.
- YouTube, Discord, and Instagram link buttons with icons.
- Light and dark themes with saved preference.
- Responsive layout for phones and laptops.
- Keyboard-friendly focus indicators.
- No backend or server-side data.

## Requirements

- Node.js 20.19 or newer (Node.js 22.12 or newer is also supported by current Vite releases).
- npm.

## Setup

Open a terminal in this project folder.

### macOS

```sh
cd class-6/portfolio
npm install
```

### Windows PowerShell

```powershell
Set-Location .\class-6\portfolio
npm.cmd install
```

If the terminal is already in the portfolio folder, skip the `cd` or `Set-Location` line.

## Run the development app

macOS:

```sh
npm run dev
```

Windows PowerShell:

```powershell
npm.cmd run dev
```

Open the address printed by Vite in your browser. It is usually `http://localhost:5173`.

## Run tests

macOS:

```sh
npm test
```

Windows PowerShell:

```powershell
npm.cmd test
```

## Build and preview

Build the static site:

```sh
npm run build
```

On Windows PowerShell use `npm.cmd run build`. To preview the built site, run `npm run preview` (Windows PowerShell: `npm.cmd run preview`) and open the address printed by Vite.

## Edit the page

- Profile name, role, bio, and image path: `src/data/profile.js`.
- Link labels, destinations, and icons: `src/data/links.js`.
- Theme colors, layout, and responsive styles: `src/App.css` and each component's CSS file.
- Profile illustration: `public/images/avatar.svg`. Replace it with your own image and update the path and alternative text in `src/data/profile.js`.

The social URLs and email address are clearly marked starter values and should be replaced with your own destinations.

## Not included yet

Animations, custom cursor, QR code, backend services, analytics, and content management are deliberately deferred until after the MVP.
