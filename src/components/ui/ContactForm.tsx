"use client";

import { useState, type FormEvent } from "react";
import { submitContactForm } from "@/app/kontakt/actions";
import { contactNumbers } from "@/lib/data/contact";
import { Toast } from "./Toast";
import styles from "./ContactForm.module.css";

const email = contactNumbers.find((c) => c.value.startsWith("sekretariat@"))!;
const phone = contactNumbers.find((c) => c.icon === "phone")!;
const fallback = `W razie problemów prosimy o kontakt mailowy: ${email.value} lub telefoniczny: ${phone.value}.`;

export function ContactForm({ active }: { active: boolean }) {
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);
  const [pending, setPending] = useState(false);

  // onSubmit rather than <form action>: React 19 resets a form after its action
  // resolves, which would wipe the visitor's message on a failed send.
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setPending(true);
    try {
      const result = await submitContactForm(formData);
      if (result.success) {
        setToast({
          message:
            "Wiadomość została wysłana pomyślnie! Postaramy się odpowiedzieć na Twoje zgłoszenie w najbliższym czasie.",
          type: "success",
        });
        const form = document.getElementById("contact-form") as HTMLFormElement;
        form?.reset();
      } else {
        setToast({ message: `${result.error} ${fallback}`, type: "error" });
      }
    } catch {
      setToast({
        message: `Nie udało się wysłać wiadomości. ${fallback}`,
        type: "error",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      {!active && (
        <p className={styles.notice} role="status">
          Formularz kontaktowy nie jest jeszcze aktywny. Prosimy o kontakt
          mailowy: <a href={email.href}>{email.value}</a> lub telefoniczny:{" "}
          <a href={phone.href}>{phone.value}</a>.
        </p>
      )}
      <form id="contact-form" method="post" onSubmit={handleSubmit}>
        {/* Honeypot: hidden from people and assistive tech; bots fill it.
            Kept outside the fieldset so the grid's nth-child rules still apply. */}
        <div className={styles.honeypot} aria-hidden="true">
          <label htmlFor="strona">Nie wypełniaj tego pola</label>
          <input id="strona" name="strona" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <fieldset disabled={!active} className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor="imie" className={styles.label}>
            Imię*
          </label>
          <input
            className={styles.input}
            maxLength={256}
            name="imie"
            placeholder="Jan"
            type="text"
            id="imie"
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="nazwisko" className={styles.label}>
            Nazwisko
          </label>
          <input
            className={styles.input}
            maxLength={256}
            name="nazwisko"
            placeholder="Kowalski"
            type="text"
            id="nazwisko"
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>
            Adres Mailowy*
          </label>
          <input
            className={styles.input}
            maxLength={256}
            name="email"
            placeholder="jankowalski@gmail.com"
            type="email"
            id="email"
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="temat" className={styles.label}>
            Temat *
          </label>
          <input
            className={styles.input}
            maxLength={256}
            name="temat"
            placeholder="Temat"
            type="text"
            id="temat"
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="wiadomosc" className={styles.label}>
            Wiadomość *
          </label>
          <textarea
            id="wiadomosc"
            name="wiadomosc"
            maxLength={5000}
            placeholder="Kontaktuję się w sprawie..."
            required
            className={`${styles.input} ${styles.textarea}`}
          />
        </div>
        <div className={styles.field}>
          <button
            type="submit"
            className={styles.submit}
            disabled={pending}
          >
            {pending ? "Wysyłam..." : "Wyślij Wiadomość"}
          </button>
        </div>
        </fieldset>
      </form>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
}
