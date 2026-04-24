import { create } from "zustand";

interface SceneReadyState {
    ready: boolean;
    isReady: () => void;
}

export const useSceneReadyStore = create<SceneReadyState>((set) => ({
    ready: false,
    isReady: () => set({ ready: true }),
}));

