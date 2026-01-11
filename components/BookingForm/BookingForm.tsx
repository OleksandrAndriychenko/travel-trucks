"use client";

import { ChangeEvent, FormEvent } from "react";
import css from "./BookingForm.module.css";
import { useBookingStore } from "@/lib/store/formStore";

export default function BookingForm() {
    const { draft, setDraft, clearDraft } = useBookingStore();

    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setDraft({
            ...draft,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Sent:", draft);
        clearDraft();
    };

    return (
        <section className={css.wrapper}>
            <div className={css.container}>
                <h2 className={css.title}>Book your campervan now</h2>
                <p className={css.subtitle}>Stay connected! We are always ready to help you.</p>

                <form onSubmit={handleSubmit} className={css.form}>
                    <input
                        className={css.input}
                        type="text"
                        name="name"
                        placeholder="Name*"
                        required
                        value={draft.name}
                        onChange={handleChange}
                    />

                    <input
                        className={css.input}
                        type="email"
                        name="email"
                        placeholder="Email*"
                        required
                        value={draft.email}
                        onChange={handleChange}
                    />

                    <input
                        className={css.input}
                        type="date"
                        name="date"
                        required
                        value={draft.date}
                        onChange={handleChange}
                    />

                    <textarea
                        className={css.textarea}
                        name="comment"
                        placeholder="Comment"
                        value={draft.comment}
                        onChange={handleChange}
                    />

                    <button className={css.button} type="submit">
                        Send
                    </button>
                </form>
            </div>
        </section>
    );
}
