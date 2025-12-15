import { create } from "zustand"

type CardDialogStateType = {
    cardId?: string,
    isOpen: boolean,
    onOpen: (cardId: string) => void,
    onClose: () => void
}

export const useCardDialogStore = create<CardDialogStateType>()((set) => ({
    cardId: undefined,
    isOpen: false,
    onOpen: (cardId) => set(() => ({ isOpen: true, cardId })),
    onClose: () => set(() => ({ isOpen: false, cardId: undefined }))
}))