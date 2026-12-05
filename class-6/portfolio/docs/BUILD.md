# Build Specification: React Linktree Clone MVP

## 1. Purpose

This document describes how to build the first version of the Linktree clone. Anyone following it should end with a React app that resembles the Class 5 page and includes a profile, link buttons, and dark/light mode on laptop and phone screens.

This MVP does not include animation, a changing cursor, or a QR code.

## 2. Required Technology

- React
- Vite
- Plain JavaScript and JSX
- npm
- react-icons
- Vitest 5
- Testing Library with jsdom
- CSS

Do not use TypeScript, a backend, an API, a database, or a server framework. Vite's development command may serve the app locally in a browser, but the built application should be a static site.

## 3. Supported Browsers and Devices

The app must work in current Chrome, Edge, Firefox, and Safari releases.

Check it on:

- A laptop or desktop running macOS or Windows.
- A phone with a modern mobile browser.
- Narrow and wide browser widths.

The interface must not require hover to work.

## 4. Project Location

Create the React app in the portfolio folder:

- Folder: `class-6/portfolio`
- Development files: below `src`
- Static images: below `public`
- Tests: beside the component or utility they cover
- Documentation: below `docs`

Do not create an old-site copy inside the React app.

## 5. Source Structure

Keep every meaningful React part in its own file. Use this structure:

```text
portfolio/
  README.md
  index.html
  package.json
  vite.config.js
  public/
    images/
      avatar.jpg
  src/
    main.jsx
    App.jsx
    App.css
    data/
      links.js
    components/
      Profile.jsx
      Profile.css
      LinkList.jsx
      LinkList.css
      LinkButton.jsx
      LinkButton.css
      ThemeToggle.jsx
      ThemeToggle.css
    hooks/
      useTheme.js
  docs/
    APP.md
    MVP.md
    BUILD.md
    context.txt
```

Rules:

- `src/data/links.js` is the only file that contains the visible link list.
- Add profile content to `src/data/profile.js` if profile data becomes large; otherwise keep it in `src/App.jsx`.
- Each React component should have its own CSS file.
- Shared page variables and reset styles belong in `src/App.css`.
- Do not duplicate the LinkedIn, GitHub, Instagram, or email destinations across components.

## 6. Dependencies

Install the app and test dependencies with npm.

Required dependencies:

- `react`
- `react-dom`
- `react-icons`

Required development dependencies:

- `vite`
- `@vitejs/plugin-react`
- `vitest` with major version 5
- `jsdom`
- `@testing-library/react`
- `@testing-library/dom`

Use npm scripts for:

- `dev`: start the Vite development page.
- `build`: create the production site.
- `preview`: preview the production site locally.
- `test`: run Vitest once.
- `test:watch`: optionally run Vitest in watch mode.

The exact dependency versions should remain compatible. Pin or verify the major Vite and Vitest versions before publishing.

## 7. Profile and Link Content

### 7.1 Profile

Create the profile section from:

- A circular profile photo.
- A name.
- A role or headline.
- A short biography.
- The footer text if it remains in the MVP.

Place the photo at `public/images/avatar.jpg`, or use a clearly named replacement. Every profile image needs descriptive alternative text.

Suggested placeholder profile values:

- Name: "Faisal K"
- Role: "Aspiring full-stack developer"
- Biography: "Learning to build web apps. Based in Toronto."

These placeholders must be easy to replace. Do not add real private information to the source or documentation.

### 7.2 Link Data

Put the four starting links in `src/data/links.js`:

- LinkedIn
- GitHub
- Instagram
- Email

Each link entry should contain a label and a destination. External links should include a flag or type so the link button can choose safe browser behavior.

Use `react-icons` for the visible icons:

- LinkedIn icon
- GitHub icon
- Instagram icon
- Email icon

## 8. Component Responsibilities

### 8.1 `main.jsx`

- Import React global setup and styles.
- Find the page root.
- Render `App` inside React Strict Mode or the project-standard equivalent.
- Put no page layout or link data in this file.

### 8.2 `App.jsx`

- Compose the profile, theme toggle, and link list.
- Connect the theme hook to the page theme.
- Keep the layout centered and readable.
- Keep the component focused on composition rather than low-level style rules.

### 8.3 `Profile.jsx`

- Render the photo, name, role, and biography.
- Use a heading for the name.
- Use semantic text elements for the role and biography.

### 8.4 `LinkList.jsx`

- Render the link array as an unordered list.
- Pass each link to `LinkButton`.
- Add no duplicated link values.

### 8.5 `LinkButton.jsx`

- Render one icon and label.
- Open external links in a new tab.
- Use `rel="noopener noreferrer"` on links that open externally.
- Use `mailto:` for email links.
- Provide an accessible name through visible text.

### 8.6 `ThemeToggle.jsx`

- Render one button.
- Show "Dark mode" while light mode is active.
- Show "Light mode" while dark mode is active.
- Include a matching sun or moon icon from `react-icons`.
- Use `aria-pressed` or a clear accessible label that matches the selected state.

### 8.7 `useTheme.js`

- Return the active theme and the theme-switch function.
- Read a saved theme from browser local storage when present.
- Fall back to the operating system theme if no saved choice exists.
- Save a user's choice after a toggle.
- Update the page's theme at the root level.

## 9. Visual Implementation

### 9.1 Light Theme

Use the original Class 5 visual ideas:

- Pale background.
- White or nearly white card.
- Dark text.
- Muted supporting text.
- Blue brand or accent color.
- Light borders.

### 9.2 Dark Theme

Use the original Class 5 dark-theme ideas:

- Dark navy background.
- Dark card.
- Light text.
- Muted blue-grey supporting text.
- Brighter blue accent.
- Darker borders.

### 9.3 Page Shape

- Center the card in the browser window.
- Set a mobile-friendly maximum width near 420 pixels.
- Use a border radius that looks soft but not excessive.
- Give the card and page comfortable padding.
- Put the theme button at the top-right of the page.
- Place link buttons vertically with consistent spacing.

### 9.4 Phone Behavior

- Allow the card to fit with less than 16 pixels of side overflow.
- Reduce card padding on small screens.
- Keep text labels readable.
- Give link rows and the theme button at least comfortable touch heights.
- Prevent fixed widths or large margins from overflowing the viewport.
- Preserve the layout at widths from 320 pixels upward.

### 9.5 Interaction States

- Add a visible hover state on devices that support hover.
- Add a visible keyboard focus ring.
- Do not remove the browser focus indicator without replacing it.
- Keep link and button text readable in both themes.

## 10. Comments in Source Code

Every JavaScript function must have a comment directly above it describing what the function does.

Examples of functions that need comments:

- React components.
- Custom hooks.
- Event handlers.
- Test helper functions.
- Theme initialization and persistence functions.

Use short comments at important places:

- Where theme state is read.
- Where theme state is saved.
- Where link data is converted into rendered buttons.
- Where external and email links receive different behavior.
- Where responsive page or card layout begins.
- Where global theme variables are assigned.

Do not add comments that repeat code with no extra meaning.

## 11. README Requirements

Write `README.md` with these sections:

1. Project name and purpose.
2. Features in the MVP.
3. Requirements:
   - Node.js
   - npm
4. macOS setup commands.
5. Windows setup commands.
6. Installation command.
7. Development command.
8. Test command.
9. Production build command.
10. Production preview command.
11. Where to change profile details.
12. Where to change links.
13. Where to change colors.
14. What is intentionally not included yet.

README commands must work in the normal terminal on the stated operating system.

Use a local address such as `http://localhost:5173` if Vite chooses that address and explain that the terminal output is the source of truth.

## 12. Setup Steps

1. Open a terminal in `class-6/portfolio`.
2. Confirm npm is available:
   - macOS or Windows: `node --version`
   - macOS or Windows: `npm --version`
3. Create the Vite React app without TypeScript.
4. Replace starter source files with the structure in this document.
5. Install `react-icons`.
6. Install Vitest 5 and Testing Library dependencies.
7. Configure Vitest and jsdom in `vite.config.js`.
8. Add the profile photo to `public/images`.
9. Add profile and link content.
10. Add components and CSS.
11. Add theme persistence.
12. Run tests.
13. Run the development server.
14. Check laptop and phone layouts.
15. Run a production build.

## 13. Test Plan

Add a few focused tests, not a large test suite. Vitest must use major version 5.

Configure tests in `vite.config.js` or an isolated Vitest configuration. Use jsdom for component tests.

Add tests for:

### 13.1 Profile and Links

Verify:

- The profile name is visible.
- The profile photo is visible.
- The LinkedIn, GitHub, Instagram, and Email labels are present.
- Link count matches the link data.
- Social links open in a new tab.
- Social links use the expected safe rel attribute.
- The email link begins with `mailto:`.

### 13.2 Theme Toggle

Verify:

- The initial button label matches the starting theme.
- Clicking the toggle changes the theme.
- The button label changes after the click.
- The selected theme is saved to local storage.

### 13.3 Optional Theme Initialization

Verify one fallback rule:

- A saved theme is restored.
- Or the operating system preference is used when no saved theme exists.

Do not mock every browser API unless the behavior being tested requires it.

## 14. Manual Verification

Complete these checks after implementation:

### 14.1 Laptop

- Open the app in a browser on macOS or Windows.
- Verify that the card is centered.
- Verify that the profile image is circular.
- Verify that all four links look consistent.
- Verify that external links open.
- Verify that the email link opens an email client.
- Toggle light and dark mode.
- Refresh and verify that the selected theme persists.

### 14.2 Phone

- Open the app using a phone viewport or browser device mode.
- Check at least 320 pixels wide.
- Verify that no content extends outside the screen.
- Verify that no link is too narrow to tap.
- Verify that the theme button is reachable.
- Toggle both themes.
- Confirm that text remains readable.

### 14.3 Accessibility

- Navigate using only the Tab key.
- Verify that every link and the theme button can receive focus.
- Verify that focus is visible.
- Verify that the profile image alternative text makes sense.
- Verify that link text clearly explains where it goes.
- Verify that the theme button has a useful name.

### 14.4 Production

- Run `npm run build`.
- Verify that the build exits successfully.
- Run `npm run preview`.
- Open the preview address.
- Check that the production page behaves like the development page.

## 15. Completion Checklist

The MVP is complete only when:

- [ ] React and Vite run with plain JavaScript.
- [ ] npm commands work on macOS and Windows.
- [ ] The app has no backend or database.
- [ ] The old Linktree-style profile and four link buttons are present.
- [ ] `react-icons` provides the link icons.
- [ ] Link destinations are kept in one link data file.
- [ ] The theme toggle changes the full page.
- [ ] The theme label changes with the mode.
- [ ] The theme choice persists where supported.
- [ ] The layout works on a laptop and phone.
- [ ] Focus states and accessible labels work.
- [ ] A few Vitest 5 tests pass.
- [ ] `README.md` explains setup and running commands.
- [ ] `npm run build` succeeds.
- [ ] No animation, changing cursor, or QR code is included.

## 16. Out of Scope

Do not implement these items in this build:

- Custom cursor.
- Page entrance or card animations.
- QR code.
- User accounts.
- Backend storage.
- Analytics.
- Admin interface.
- API calls.
