import { create } from 'zustand'

export const useGateOutStore = create((set) => ({ selectedOutPass: null, setSelectedOutPass: (selectedOutPass) => set({ selectedOutPass }) }))
