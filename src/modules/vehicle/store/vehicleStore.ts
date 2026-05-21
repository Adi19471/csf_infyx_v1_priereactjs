import { create } from 'zustand'

export const useVehicleStore = create((set) => ({ selectedVehicle: null, setSelectedVehicle: (selectedVehicle) => set({ selectedVehicle }) }))
