import {render, screen, fireEvent} from "@testing-library/react";
import Counter from "../Counter";

describe("Counter", () => {
  it("should increment counter", () => {
    // render component in the virtual dom
    render(<Counter />);

    // select elements to interact
    const counter = screen.getByTestId("counterId");
    const incrementBtn = screen.getByTestId("addId");

    // interact with elements
    fireEvent.click(incrementBtn);

    expect(counter).toHaveTextContent("2");
  });

  it("should decrement counter", () => {
    // render component in the virtual dom
    render(<Counter />);

    // select elements to interact
    const counter = screen.getByTestId("counterId");
    const decrementBtn = screen.getByTestId("lessId");

    // interact with elements
    fireEvent.click(decrementBtn);

    expect(counter).toHaveTextContent("0");
  });
});

describe('Create a Counter Snapshot', () => {

    it('Match the Tree', () => {

        const { container } = render(<Counter />);

        expect(container).toMatchSnapshot();

    });

});

