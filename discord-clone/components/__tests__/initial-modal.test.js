import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { InitialModal } from "@/components/modals/initial-modal";
import "@testing-library/jest-dom";

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    refresh: jest.fn(),
  }),
}));

describe("InitialModal Component", () => {
  it("shows validation error when inputs are empty", async () => {
    render(<InitialModal />);

    // Click the "Create" button without filling inputs
    const createButton = screen.getByRole("button", { name: /create/i });
    fireEvent.click(createButton);

    // Use `waitFor` to ensure validation messages appear after state updates
    await waitFor(() => {
      expect(
        screen.getByText(/server name is required/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/server image is required/i)
      ).toBeInTheDocument();
    });
  });

  it("submits form when inputs are filled", async () => {
    render(<InitialModal />);

    // Fill the inputs
    fireEvent.change(screen.getByPlaceholderText("Enter server name"), {
      target: { value: "My Test Server" },
    });
    fireEvent.change(screen.getByPlaceholderText("Enter image URL"), {
      target: { value: "http://example.com/image.png" },
    });

    // Click the "Create" button
    const createButton = screen.getByRole("button", { name: /create/i });
    fireEvent.click(createButton);

    // Ensure validation errors are not displayed
    await waitFor(() => {
      expect(
        screen.queryByText(/server name is required/i)
      ).not.toBeInTheDocument();
      expect(
        screen.queryByText(/server image is required/i)
      ).not.toBeInTheDocument();
    });
  });
});
