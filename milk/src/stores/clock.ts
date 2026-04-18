import { create } from 'zustand'

export interface ClockStoreState {
  uTime: number
    setuTime: (time: number) => void
}

export const useClockStore = create<ClockStoreState>((set) => ({
  uTime: 0,
  setuTime: (time: number) => set({ uTime: time }),
}))
