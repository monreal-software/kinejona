import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import FAQ from "../FAQ";

// Mock ScrollReveal to render children immediately
vi.mock("@/components/ui/ScrollReveal", () => ({
  default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

// Mock SectionHeader
vi.mock("@/components/ui/SectionHeader", () => ({
  default: ({ title }: { title: string }) => <h2>{title}</h2>,
}));

describe("FAQ", () => {
  it("renders all FAQ questions", () => {
    render(<FAQ />);
    const questions = screen.getAllByRole("button", { expanded: false });
    expect(questions.length).toBe(6);
  });

  it("toggles answer visibility on click", () => {
    render(<FAQ />);
    const firstButton = screen.getAllByRole("button")[0];

    // Answer should not be visible initially
    expect(firstButton.getAttribute("aria-expanded")).toBe("false");

    // Click to open
    fireEvent.click(firstButton);
    expect(firstButton.getAttribute("aria-expanded")).toBe("true");

    // Click again to close
    fireEvent.click(firstButton);
    expect(firstButton.getAttribute("aria-expanded")).toBe("false");
  });
});
