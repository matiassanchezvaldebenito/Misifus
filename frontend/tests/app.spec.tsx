import { render, screen } from "@testing-library/react";
import { App } from "../src/app/App";
import { AppProviders } from "../src/app/providers";

describe("App shell", () => {
  it("renders the foundation heading", () => {
    render(
      <AppProviders>
        <App />
      </AppProviders>
    );

    expect(
      screen.getByRole("heading", {
        name: /herramienta local-first para edición y recorte de imágenes/i,
      })
    ).toBeInTheDocument();
  });
});
