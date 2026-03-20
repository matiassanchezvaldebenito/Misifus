import { render, screen } from "@testing-library/react";
import { App } from "../src/app/App";
import { AppProviders } from "../src/app/providers";

describe("App shell", () => {
  it("renders the tool catalog home", () => {
    render(
      <AppProviders>
        <App />
      </AppProviders>
    );

    expect(
      screen.getByRole("heading", {
        name: /herramientas simples para editar imágenes/i,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: /dividir imagen/i,
      })
    ).toBeInTheDocument();
  });
});
