import { render, screen } from "@testing-library/react";

import { ProofLine } from "./ProofLine";

it("renders the text when there is one", () => {
  render(<ProofLine text="Our team has written approximately seven million words." />);
  expect(screen.getByText(/seven million/)).toBeInTheDocument();
});

it("renders nothing for an empty or blank text", () => {
  const { container } = render(<><ProofLine text="" /><ProofLine text="   " /></>);
  expect(container).toBeEmptyDOMElement();
});
