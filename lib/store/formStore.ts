import { create } from "zustand";
import { persist } from "zustand/middleware";

export type BookingFormData = {
    name: string;
    email: string;
    date: string;
    comment: string;
};

type BookingStore = {
    draft: BookingFormData;
    setDraft: (data: BookingFormData) => void;
    clearDraft: () => void;
};

const initialDraft: BookingFormData = {
    name: "",
    email: "",
    date: "",
    comment: "",
};

export const useBookingStore = create<BookingStore>()(
    persist(
        (set) => ({
            draft: initialDraft,

            setDraft: (data) =>
                set(() => ({
                    draft: data,
                })),

            clearDraft: () => set(() => ({ draft: initialDraft })),
        }),
        {
            name: "booking-form",
            partialize: (state) => ({ draft: state.draft }),
        }
    )
);
