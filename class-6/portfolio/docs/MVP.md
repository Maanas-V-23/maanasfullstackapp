# Linktree Clone - Minimum Viable Product

## 1. MVP Goal

Build the first React version of the Linktree clone with only the features that recreate the important behavior of the original Class 5 page:

- A profile photo and short description.
- Link buttons with icons.
- A working dark/light mode button.
- A layout that looks good on a phone.

The MVP should feel complete and polished but should not include advanced enhancements.

## 2. What We Build Now

### 2.1 Profile

- Display a circular photo.
- Display the owner's name.
- Display a short role or headline.
- Display a short personal description.
- Keep the content easy to replace through central React data.

### 2.2 Link Buttons

- Display the owner's links as a vertical list.
- Include an icon and a text label for each link.
- Preserve LinkedIn, GitHub, Instagram, and email links as the starting set.
- Open social and website links in a new tab.
- Open email links in the visitor's email application.
- Add clear hover and keyboard-focus styles.

### 2.3 Dark and Light Mode

- Add a visible theme toggle button near the top of the page.
- Start in light or dark mode based on a clear default or the user's preference.
- Change the background, card, text, borders, and button colors together.
- Update the button label to "Light mode" or "Dark mode" according to the active theme.
- Remember the user's selected theme when possible.

### 2.4 Phone-Friendly Layout

- Center the content on small and large screens.
- Use a narrow card or page width that feels natural on a phone.
- Prevent horizontal scrolling.
- Keep text readable and buttons easy to tap.
- Reduce spacing on very small screens.
- Maintain a usable layout in both light and dark themes.

### 2.5 Basic Visual Quality

- Use a clean card, consistent spacing, readable typography, and a small number of colors.
- Make the profile image and link buttons visually prominent.
- Use subtle borders or shadows only where they improve clarity.
- Preserve the owner's personality through profile content and layout choices.

### 2.6 React Structure

- Use React components for the page, profile, links, and theme toggle.
- Keep profile and link content in a central data source.
- Keep theme variables and global styles separate from component logic.
- Use public assets for the profile photo and icons.

## 3. What Comes Later

The following features are intentionally not part of the MVP:

- Cool entrance or page-load animations.
- Animated link cards or sequence effects.
- Smooth theme transition effects beyond basic usability.
- A changing or custom cursor.
- QR code generation or a QR code display.
- Advanced hover effects.
- Backend services or accounts.
- Analytics or visitor tracking.
- Content management or admin editing.

These enhancements belong in later versions after the MVP is complete and tested.

## 4. Content Needed for the MVP

Before implementation, provide or confirm:

- Final name.
- Final role or short headline.
- Final short description.
- Profile photo.
- LinkedIn URL.
- GitHub URL.
- Instagram URL.
- Email address.
- Preferred light or dark design colors.
- Whether the footer credit should remain.

The exact content can initially use clearly marked sample values if final details are not ready, but those placeholders must be easy to replace.

## 5. MVP Acceptance Criteria

The first version is done when all of these checks pass:

- The React app starts and renders successfully.
- The profile photo is visible and has appropriate text alternative.
- The name and short description are visible.
- LinkedIn, GitHub, Instagram, and email buttons are visible.
- Every link points to the correct destination.
- Social links open safely in a new tab.
- The email link opens an email application.
- The theme toggle switches every major surface from light to dark and back.
- The theme button label changes correctly.
- The selected theme remains selected after refreshing where persistence is supported.
- The page is readable and usable at phone widths.
- Buttons are large enough to tap comfortably.
- The page does not overflow horizontally on a phone.
- Text and controls remain visible in both themes.
- The layout is usable with keyboard navigation.
- Focus indicators are visible on buttons and links.
- No animations, custom cursor, QR code, or backend feature is required for launch.

## 6. MVP Build Order

1. Set up the React project.
2. Add profile and link data.
3. Create the profile section.
4. Create reusable link buttons with icons.
5. Create the theme toggle.
6. Add light and dark theme styles.
7. Make the layout responsive for phones.
8. Test light mode, dark mode, links, keyboard use, and phone layout.
9. Replace placeholder content where necessary.

## 7. Success Statement

The MVP is successful if a visitor can open the page on a phone, immediately understand who it belongs to, tap familiar social or email buttons, and switch comfortably between light and dark modes.
