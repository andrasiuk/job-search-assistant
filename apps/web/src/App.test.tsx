// @vitest-environment jsdom

import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import App from "./App.js";

describe("placeholder application shell", () => {
  it("renders the accessible foundation status without product workflows", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: "Your job search, in one place." }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Foundation in progress" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Job Search Assistant home" })).toHaveAttribute(
      "href",
      "/",
    );
  });
});
