"use client";

import type { FormEvent } from "react";

const inputClass =
    "block w-full rounded-xl border border-neutral-800 bg-neutral-950/60 px-4 py-3 text-white placeholder:text-neutral-600 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-500/20";

// Lomake kokoaa viestin ja avaa sen käyttäjän sähköpostiohjelmassa (mailto).
// Sivusto on staattinen, joten erillistä palvelinta ei tarvita.
export default function ContactForm({ email }: { email: string }) {
    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const name = `${data.get("first-name") ?? ""} ${data.get("last-name") ?? ""}`.trim();
        const body = [
            data.get("message"),
            "",
            `${name}`,
            `${data.get("email") ?? ""}`,
            `${data.get("phone-number") ?? ""}`,
        ].join("\n");
        window.location.href = `mailto:${email}?subject=${encodeURIComponent(
            `Yhteydenotto portfoliosta: ${name}`,
        )}&body=${encodeURIComponent(body)}`;
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto mt-14 max-w-2xl rounded-[2rem] border border-neutral-800 bg-neutral-900/40 p-6 backdrop-blur sm:p-10"
        >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Field label="Etunimi" id="first-name" autoComplete="given-name" required />
                <Field label="Sukunimi" id="last-name" autoComplete="family-name" />
                <Field label="Sähköposti" id="email" type="email" autoComplete="email" required wide />
                <Field label="Puhelinnumero" id="phone-number" type="tel" autoComplete="tel" wide />
                <div className="sm:col-span-2">
                    <label htmlFor="message" className="block text-sm font-semibold text-neutral-200">
                        Viesti
                    </label>
                    <textarea id="message" name="message" rows={5} required className={`mt-2 ${inputClass}`} />
                </div>
            </div>
            <button
                type="submit"
                className="mt-8 w-full rounded-full bg-green-500 px-6 py-3.5 font-semibold text-neutral-950 shadow-lg shadow-green-500/20 transition hover:bg-green-400"
            >
                Keskustellaan!
            </button>
        </form>
    );
}

function Field({
    label,
    id,
    type = "text",
    autoComplete,
    required,
    wide,
}: {
    label: string;
    id: string;
    type?: string;
    autoComplete?: string;
    required?: boolean;
    wide?: boolean;
}) {
    return (
        <div className={wide ? "sm:col-span-2" : undefined}>
            <label htmlFor={id} className="block text-sm font-semibold text-neutral-200">
                {label}
            </label>
            <input
                id={id}
                name={id}
                type={type}
                autoComplete={autoComplete}
                required={required}
                className={`mt-2 ${inputClass}`}
            />
        </div>
    );
}
