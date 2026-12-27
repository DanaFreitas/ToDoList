// Use jsdom to supply the browser APIs needed to render and click the button.
// @vitest-environment jsdom
import { act, createElement } from "react"; // Import React helpers to render and flush the component.
import { createRoot, type Root } from "react-dom/client"; // Import the React DOM root and its type.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"; // Import Vitest test and mock helpers.
import { CreateButton } from "./ToDoList"; // Import the button component under test.
describe("CreateButton", () => { // Group this test with other CreateButton behavior tests.
  let container: HTMLDivElement; // Store the DOM element React will render into.
  let root: Root; // Store the React root so it can be unmounted after each test.
  beforeEach(() => { // Prepare a clean browser-like setup before the test runs.
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true); // Tell React this test environment supports act().
    vi.spyOn(window, "alert").mockImplementation(() => undefined); // Mock the alert so it does not open a dialog.
    container = document.createElement("div"); // Create a container for the rendered button.
    document.body.append(container); // Attach the container to the document.
    root = createRoot(container); // Create a React root inside the container.
  }); // Finish the per-test setup.
  afterEach(() => { // Clean up after each test so state cannot leak.
    act(() => root.unmount()); // Unmount the component and flush React updates.
    container.remove(); // Remove the test container from the document.
    vi.restoreAllMocks(); // Restore alert and any other mocked functions.
    vi.unstubAllGlobals(); // Remove the React test-environment flag.
  }); // Finish the cleanup hook.
  it("shows success in the alert and terminal when clicked", async () => { // Describe the click behavior being tested.
    await act(async () => root.render(createElement(CreateButton))); // Render the button and wait for React to finish.
    const button = container.querySelector<HTMLButtonElement>(".TheCreateButton"); // Find the rendered button by its CSS class.
    if (!button) throw new Error("CreateButton was not rendered"); // Fail clearly if the button is missing.
    await act(async () => button.dispatchEvent(new MouseEvent("click", { bubbles: true }))); // Dispatch a real bubbling click event.
    expect(window.alert).toHaveBeenCalledWith("success"); // Verify the click ran the handler with the expected message.
    console.log("success"); // Print success in the terminal only after the assertion passes.
  }); // Finish the click test.
}); // Finish the CreateButton test group.