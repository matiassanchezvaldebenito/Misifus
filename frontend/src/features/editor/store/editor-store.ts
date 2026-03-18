import { create } from "zustand";

export type ToolMode = "guided" | "advanced";

type EditorStore = {
  toolMode: ToolMode;
  setToolMode: (mode: ToolMode) => void;
  reset: () => void;
};

const initialState: Pick<EditorStore, "toolMode"> = {
  toolMode: "guided",
};

export const useEditorStore = create<EditorStore>((set) => ({
  ...initialState,
  setToolMode: (mode) => set({ toolMode: mode }),
  reset: () => set(initialState),
}));
