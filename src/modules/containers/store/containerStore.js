import { create } from 'zustand'

export const useContainerStore = create((set) => ({ selectedContainer: null, setSelectedContainer: (selectedContainer) => set({ selectedContainer }) }))
