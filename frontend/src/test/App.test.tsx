import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

import { MemoryRouter } from "react-router";
import App from "../App";

describe("CloudCart App", () => {
  it("renders the application outlet", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByTestId("app-outlet")).toBeInTheDocument();
  });
});