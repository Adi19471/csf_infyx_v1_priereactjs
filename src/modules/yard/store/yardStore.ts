import { create } from 'zustand'

export const useYardStore = create((set) => ({ selectedSlot: null, setSelectedSlot: (selectedSlot) => set({ selectedSlot }) }))
