import { fireEvent, render, screen } from "@testing-library/react";
import { App } from "../src/app/App";
import { AppProviders } from "../src/app/providers";

describe("App shell", () => {
  it("renders the tool catalog home with links", () => {
    window.history.pushState({}, "", "/");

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

    expect(screen.getByRole("link", { name: /abrir dividir imagen/i })).toHaveAttribute(
      "href",
      "/tools/split-image"
    );
  });

  it("renders the shared workspace for split image", () => {
    window.history.pushState({}, "", "/tools/split-image");

    render(
      <AppProviders>
        <App />
      </AppProviders>
    );

    expect(screen.getByRole("heading", { name: /dividir imagen/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /carga la imagen/i })).toBeInTheDocument();
  });

  it("shows validation when trying to generate without an image", async () => {
    window.history.pushState({}, "", "/tools/split-image");

    render(
      <AppProviders>
        <App />
      </AppProviders>
    );

    fireEvent.click(screen.getByRole("button", { name: /generar piezas/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/carga una imagen/i);
  });
});
