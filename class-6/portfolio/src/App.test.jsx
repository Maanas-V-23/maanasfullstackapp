import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App.jsx";

// Resets persisted theme state so each test starts from a known preference.
function clearSavedTheme() {
  window.localStorage.clear();
}

// Verifies profile content, all links, and safe external link attributes.
function rendersProfileAndLinks() {
  render(<App />);

  expect(screen.getByRole("heading", { name: "Maanas" })).toBeTruthy();
  expect(
    screen.getByRole("link", { name: "maanas.vijayagopal@gmail.com" }),
  ).toBeTruthy();
  expect(screen.getByRole("img", { name: /profile avatar/i })).toBeTruthy();

  const youtube = screen.getByRole("link", { name: "YouTube" });
  const discord = screen.getByRole("link", { name: "Discord" });
  const instagram = screen.getByRole("link", { name: "Instagram" });

  expect(youtube.getAttribute("target")).toBe("_blank");
  expect(youtube.getAttribute("rel")).toBe("noopener noreferrer");
  expect(discord.getAttribute("target")).toBe("_blank");
  expect(instagram.getAttribute("target")).toBe("_blank");
}

// Verifies that the toggle updates the active theme and persists the choice.
function togglesAndPersistsTheme() {
  render(<App />);

  const toggle = screen.getByRole("button", { name: "Switch to dark mode" });
  expect(document.documentElement.dataset.theme).toBe("light");

  fireEvent.click(toggle);

  expect(
    screen.getByRole("button", { name: "Switch to light mode" }),
  ).toBeTruthy();
  expect(document.documentElement.dataset.theme).toBe("dark");
  expect(window.localStorage.getItem("portfolio-theme")).toBe("dark");
}

// Verifies that a saved dark theme is restored when the page loads.
function restoresSavedTheme() {
  window.localStorage.setItem("portfolio-theme", "dark");
  render(<App />);

  expect(
    screen.getByRole("button", { name: "Switch to light mode" }),
  ).toBeTruthy();
  expect(document.documentElement.dataset.theme).toBe("dark");
}

describe("Linktree page", () => {
  beforeEach(clearSavedTheme);

  it("renders the profile and link destinations", rendersProfileAndLinks);
  it("toggles the theme and saves the choice", togglesAndPersistsTheme);
  it("restores a previously saved theme", restoresSavedTheme);
});
