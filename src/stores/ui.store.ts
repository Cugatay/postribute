import { create } from "zustand";

interface UIState {
  isBuyCreditModalOpen: boolean;
  setIsBuyCreditModalOpen: (b: boolean) => void;
  isCreatePostModalOpen: boolean;
  setIsCreatePostModalOpen: (b: boolean) => void;
}

const useUIStore = create<UIState>((set) => ({
  isBuyCreditModalOpen: false,
  setIsBuyCreditModalOpen: (b) =>
    set(() => ({
      isBuyCreditModalOpen: b,
    })),
  isCreatePostModalOpen: false,
  setIsCreatePostModalOpen: (b) =>
    set(() => ({
      isCreatePostModalOpen: b,
    })),
}));

export default useUIStore;
