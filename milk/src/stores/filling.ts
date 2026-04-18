import { create } from "zustand";

interface FillingState {
    filledProgress:number;
    setFilledProgress: (progress:number) => void;
}

export const useFillingStore = create<FillingState>((set) => ({
    filledProgress:0,
    setFilledProgress:(progress:number) => set((state) => ({ filledProgress: progress + state.filledProgress })),
}));