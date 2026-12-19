import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuoteForm } from "@/routes/quote";

describe("QuoteForm input limits", () => {
  it("enforces length limits and whitespace sanitization on name, email, and location", () => {
    render(<QuoteForm />);

    const nameInput = screen.getByLabelText(/Full Name/i) as HTMLInputElement;
    const phoneInput = screen.getByLabelText(/Phone Number/i) as HTMLInputElement;
    const emailInput = screen.getByLabelText(/Email Address/i) as HTMLInputElement;
    const locationInput = screen.getByLabelText(/City \/ Location/i) as HTMLInputElement;

    expect(nameInput).toHaveAttribute("minLength", "2");
    expect(nameInput).toHaveAttribute("maxLength", "60");

    expect(phoneInput).toHaveAttribute("maxLength", "10");

    expect(emailInput).toHaveAttribute("minLength", "5");
    expect(emailInput).toHaveAttribute("maxLength", "100");

    expect(locationInput).toHaveAttribute("minLength", "2");
    expect(locationInput).toHaveAttribute("maxLength", "100");

    fireEvent.input(nameInput, { target: { value: "   Ramesh Patel  " } });
    expect(nameInput.value).toBe("Ramesh Patel  ");
    fireEvent.blur(nameInput);
    expect(nameInput.value).toBe("Ramesh Patel");

    fireEvent.input(emailInput, { target: { value: " user @company.com " } });
    expect(emailInput.value).toBe("user@company.com");

    fireEvent.input(locationInput, { target: { value: "  Ahmedabad, Gujarat  " } });
    expect(locationInput.value).toBe("Ahmedabad, Gujarat  ");
    fireEvent.blur(locationInput);
    expect(locationInput.value).toBe("Ahmedabad, Gujarat");
  });
});
