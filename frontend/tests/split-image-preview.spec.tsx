import { act, fireEvent, render, screen } from "@testing-library/react";
import { SplitImagePreview } from "../src/features/split-image/components/split-image-preview";

describe("SplitImagePreview", () => {
  it("updates a vertical guide when the user drags it", () => {
    const onGuideChange = vi.fn();

    render(
      <SplitImagePreview
        sourceImage={{
          fileName: "sample.png",
          mimeType: "image/png",
          width: 400,
          height: 300,
          objectUrl: "blob:sample",
        }}
        rows={2}
        columns={3}
        guideLayout={{
          rowGuides: [0.5],
          columnGuides: [1 / 3, 2 / 3],
        }}
        onGuideChange={onGuideChange}
        onResetGuides={() => undefined}
      />
    );

    const frame = screen.getByRole("img", { name: /vista previa de sample\.png/i }).parentElement;

    if (!frame) {
      throw new Error("Expected preview frame to exist.");
    }

    vi.spyOn(frame, "getBoundingClientRect").mockReturnValue({
      x: 0,
      y: 0,
      top: 0,
      left: 0,
      right: 300,
      bottom: 200,
      width: 300,
      height: 200,
      toJSON: () => ({}),
    });

    fireEvent.pointerDown(screen.getByRole("button", { name: /mover límite vertical 1/i }));

    act(() => {
      const pointerMoveEvent = new Event("pointermove");
      Object.defineProperties(pointerMoveEvent, {
        clientX: { value: 90 },
        clientY: { value: 0 },
      });
      window.dispatchEvent(pointerMoveEvent);
      window.dispatchEvent(new Event("pointerup"));
    });

    expect(onGuideChange).toHaveBeenCalledWith("columnGuides", 0, 0.3);
  });
});
