import { create } from 'zustand'

export const useGateInStore = create((set) => ({ selectedToken: null, setSelectedToken: (selectedToken) => set({ selectedToken }) }))
