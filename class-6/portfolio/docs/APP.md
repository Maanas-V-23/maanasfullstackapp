# Linktree Clone Application

## 1. Overview

This project rebuilds the Class 5 Linktree-style page as a polished React application. The page acts as a personal links hub, with a profile, a dark/light theme control, and buttons that lead visitors to the owner's social profiles and contact channels.

The first release should preserve all useful behavior from the original page. Later enhancements will add animation and interactivity while keeping the experience fast, accessible, and easy to use on mobile devices.

## 2. Goals

- Recreate the existing Linktree clone in React.
- Preserve the original profile, link, and theme functionality.
- Improve the visual design and responsive behavior.
- Make the page accessible across keyboard, mouse, and touch devices.
- Add attractive features without compromising performance or usability.

## 3. Legacy Requirements

The original Class 5 Linktree page includes:

- A profile photo.
- A name and a short role or title.
- A short biography.
- A link list containing LinkedIn, GitHub, Instagram, and email.
- External social links that open in a new browser tab.
- An email link that opens the user's email application.
- A theme toggle button.
- A light theme and a dark theme.
- A theme button label that changes to match the active mode.
- A centered card layout with a maximum width.
- Responsive spacing for smaller screens.
- A footer credit identifying the page as a Class 5 project.

## 4. React Application Requirements

### 4.1 Profile Section

- Display a circular profile image.
- Display the owner's name prominently.
- Display a role or headline beneath the name.
- Display a short biography.
- Keep profile content editable from a single central data source.

### 4.2 Link Section

- Render a vertical list of prominent link buttons.
- Each link should have a label and an icon.
- Support external web links and email links.
- Open external links safely in a new tab.
- Use clear focus and hover states.
- Keep link data editable in one central location.

### 4.3 Theme Switching

- Provide a clearly labeled dark/light mode button.
- Switch theme values across the full page.
- Update button text and icon appropriately for the selected theme.
- Respect the user's saved theme preference when available.
- Fall back to the system preference when no saved preference exists.
- Preserve the selected theme after a page refresh.
- Support keyboard activation and assistive technology.

### 4.4 Layout and Responsiveness

- Center the main content without stretching it excessively.
- Use a card-based layout with appropriate spacing and contrast.
- Adapt comfortably to phones, tablets, laptops, and desktop screens.
- Reduce spacing and avoid fixed-width overflow on small phones.
- Maintain readable text and comfortable touch targets.

### 4.5 Footer

- Include an understated footer.
- Preserve the original educational/project credit.
- Avoid clutter or distracting effects.

## 5. Enhanced Features

The following features are planned but should be implemented only after the core React rebuild is complete.

### 5.1 Animations

- Add a gentle page entrance animation.
- Animate profile content, link cards, and the footer in sequence.
- Add smooth hover and active states to interactive elements.
- Add a smooth visual transition when switching themes.
- Respect the user's reduced-motion preference.

### 5.2 Smooth Transitions

- Animate theme colors rather than switching them abruptly.
- Use polished transitions for links, buttons, and cards.
- Avoid animations that delay content or make navigation slower.

### 5.3 Changing Cursor

- Add an optional custom cursor for desktop pointer devices.
- Provide a distinct pointer state for links and controls.
- Leave the normal system cursor unchanged for touch devices and unsupported environments.
- Preserve normal keyboard and browser accessibility behavior.

### 5.4 QR Code

- Generate a QR code for the deployed page URL.
- Display the QR code through a clearly labeled control or section.
- Keep the QR code optional and out of the way on small screens.
- Provide a text alternative or visible URL for users who cannot scan it.

## 6. Visual Design Direction

- Modern, clean, and personal.
- The profile should remain the visual center of the page.
- Use a consistent palette in both themes.
- Use readable font sizes and strong text contrast.
- Use subtle shadows and borders without making the card too heavy.
- Ensure all decorative elements are compatible with reduced-motion settings.

## 7. Accessibility Requirements

- Use semantic HTML elements and a clear heading structure.
- Use meaningful image alternative text.
- Use decorative icons only when adjacent text already explains the action.
- Maintain visible keyboard focus.
- Avoid relying on color alone to communicate state.
- Ensure theme switching is announced naturally through the button label.
- Verify that all interactions can be completed without a mouse.

## 8. Technical Direction

- Use React.
- Prefer component-based structure.
- Store profile and link content in reusable data structures.
- Keep theme logic separated from presentational components.
- Support the browser-local persistence needed for theme preferences.
- Organize styles for maintainability and responsive behavior.
- Use a current React build setup supported by the project.

## 9. Suggested Structure

The exact implementation names may change, but the application should follow a simple, maintainable structure with:

- An application entry point.
- A main page or layout component.
- A profile component.
- A links list and individual link components.
- A theme toggle component.
- Central profile and link data.
- Global styles and theme variables.
- Public assets for the profile image and link icons.

## 10. Content to Confirm

Before implementation, confirm or provide:

- The owner's final name.
- The final role or headline.
- The final biography.
- The profile photo.
- Final LinkedIn, GitHub, Instagram, and email URLs.
- Any extra links to include.
- Preferred light and dark color palettes.
- The deployed URL to use for the QR code.
- Whether the footer credit should remain or be revised.

## 11. Acceptance Criteria

The core rebuild is complete when:

- The React page loads successfully.
- The profile photo, name, role, biography, and links are visible.
- Every link opens the correct destination.
- The dark/light toggle changes the complete theme.
- The button label matches the active mode.
- The chosen theme persists after refresh.
- The layout works at phone and desktop widths.
- Keyboard focus is visible and all controls are usable.
- The page matches or improves the functionality of the original Class 5 page.

## 12. Out of Scope for the Initial Build

- Backend services.
- User accounts or authentication.
- Analytics.
- Admin editing.
- Dynamic content management.
- Server-side storage.

## 13. Implementation Sequence

1. Set up the React project structure.
2. Add profile and link data.
3. Recreate the core page component and responsive layout.
4. Add the theme toggle and preference behavior.
5. Integrate the original assets or suitable replacements.
6. Improve hover, focus, and mobile states.
7. Test functionality and responsiveness.
8. Add animations and advanced enhancements.
9. Add the QR code feature if a final page URL is available.
