import { render, screen } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { App } from "../src/app/App";
import { strings } from "../src/strings";

beforeEach(() => {
  localStorage.clear();
  window.location.hash = "";
});

test("starts on Today with the navigation", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: strings.screens.today }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: strings.nav.themes }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: strings.nav.settings }),
  ).toBeInTheDocument();
});

test("an unknown hash falls back to Today", () => {
  window.location.hash = "#/nope";
  render(<App />);
  expect(
    screen.getByRole("heading", { name: strings.screens.today }),
  ).toBeInTheDocument();
});
