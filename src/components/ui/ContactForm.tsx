"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { submitContactForm } from "@/app/kontakt/actions";
import { officeEmail, officePhone } from "@/lib/data/contact";
import { nb } from "@/lib/typography";
import styles from "./ContactForm.module.css";

const SEND_ERROR = "Nie udało się wysłać wiadomości.";

const FIELD_ERRORS: Record<string, string> = {
  nazwa: "Wpisz imię i nazwisko.",
  email: "Wpisz adres e-mail, na przykład jan.kowalski@poczta.pl.",
  temat: "Wpisz temat wiadomości.",
  wiadomosc: "Napisz, w jakiej sprawie się kontaktujesz.",
};

type Control = HTMLInputElement | HTMLTextAreaElement;

const isWrong = (control: Control) => !control.value.trim() || !control.checkValidity();

function OfficeLinks() {
  return (
    <>
      <a href={officeEmail.href}>{officeEmail.label}</a> lub telefoniczny:{" "}
      <a href={officePhone.href}>{nb(officePhone.label)}</a>.
    </>
  );
}

export function ContactForm({ active }: { active: boolean }) {
  const [wrong, setWrong] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sent) resultRef.current?.focus();
  }, [sent]);

  // onSubmit rather than <form action>: React 19 resets a form after its action
  // resolves, which would wipe the visitor's message on a failed send.
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const wrongControls = Object.keys(FIELD_ERRORS)
      .map((name) => form.elements.namedItem(name) as Control)
      .filter(isWrong);
    setWrong(wrongControls.map(({ name }) => name));
    setError("");
    if (wrongControls.length) return wrongControls[0].focus();

    setPending(true);
    try {
      const result = await submitContactForm(new FormData(form));
      if (result.success) setSent(true);
      else setError(result.error);
    } catch {
      setError(SEND_ERROR);
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div ref={resultRef} className={`box ${styles.sent}`} tabIndex={-1}>
        <h3>Wiadomość wysłana</h3>
        <p>
          {nb("Odpowiemy na podany adres e-mail. W pilnej sprawie zadzwoń: ")}
          <a href={officePhone.href}>{nb(officePhone.label)}</a>.
        </p>
      </div>
    );
  }

  const field = (name: string) => ({
    id: name,
    name,
    required: true,
    "aria-invalid": wrong.includes(name),
    "aria-describedby": `${name}-blad`,
    onInput: ({ currentTarget }: FormEvent<Control>) => {
      if (!isWrong(currentTarget)) setWrong((names) => names.filter((other) => other !== name));
    },
  });
  const message = (name: string) => (
    <p id={`${name}-blad`} className={styles.message} aria-live="polite">
      {wrong.includes(name) && FIELD_ERRORS[name]}
    </p>
  );

  return (
    <>
      {!active && (
        <p className={styles.notice} role="status">
          Formularz kontaktowy nie jest jeszcze aktywny. Prosimy o kontakt mailowy: <OfficeLinks />
        </p>
      )}
      <form method="post" noValidate onSubmit={handleSubmit}>
        {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
        <div className={styles.honeypot} aria-hidden="true">
          <label htmlFor="strona">Nie wypełniaj tego pola</label>
          <input id="strona" name="strona" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <fieldset disabled={!active} className={styles.fields}>
          <div>
            <label htmlFor="nazwa">Imię i nazwisko</label>
            <input {...field("nazwa")} type="text" maxLength={256} autoComplete="name" />
            {message("nazwa")}
          </div>
          <div>
            <label htmlFor="email">Adres e-mail</label>
            {/* The pattern is the rule of the server action */}
            <input
              {...field("email")}
              type="email"
              maxLength={256}
              pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
              autoComplete="email"
            />
            {message("email")}
          </div>
          <div className={styles.wide}>
            <label htmlFor="temat">Temat</label>
            <input {...field("temat")} type="text" maxLength={256} />
            {message("temat")}
          </div>
          <div className={styles.wide}>
            <label htmlFor="wiadomosc">Wiadomość</label>
            <textarea {...field("wiadomosc")} maxLength={5000} />
            {message("wiadomosc")}
          </div>
          <button type="submit" className="button" disabled={pending}>
            {pending ? "Wysyłam..." : "Wyślij wiadomość"}
          </button>
          <p className={`${styles.message} ${styles.wide}`} role="alert">
            {error && (
              <>
                {nb(error)} W razie problemów prosimy o kontakt mailowy: <OfficeLinks />
              </>
            )}
          </p>
        </fieldset>
      </form>
    </>
  );
}
