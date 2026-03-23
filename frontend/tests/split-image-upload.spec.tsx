import { fireEvent, render, screen } from "@testing-library/react";
import { SplitImageUpload } from "../src/features/split-image/components/split-image-upload";

describe("SplitImageUpload", () => {
  it("passes the dropped image file to the upload handler", async () => {
    const onFileChange = vi.fn().mockResolvedValue(undefined);
    const file = new File(["image-binary"], "sample.png", { type: "image/png" });

    render(<SplitImageUpload fileName={null} onFileChange={onFileChange} />);

    const dropzone = screen.getByText(/seleccionar imagen/i).closest("label");

    if (!dropzone) {
      throw new Error("Expected upload dropzone label to exist.");
    }

    fireEvent.dragEnter(dropzone, {
      dataTransfer: {
        files: [file],
        items: [],
        types: ["Files"],
      },
    });

    expect(dropzone).toHaveClass("is-drag-active");

    fireEvent.drop(dropzone, {
      dataTransfer: {
        files: [file],
        items: [],
        types: ["Files"],
      },
    });

    expect(onFileChange).toHaveBeenCalledWith(file);
    expect(dropzone).not.toHaveClass("is-drag-active");
  });
});
