"use server";

import { checkBotId } from "botid/server";
import { Resend } from "resend";

const FROM = "Formularz SBMPP <formularz@sbmpp.lublin.pl>";
const TO = "sekretariat@sbmpp.lublin.pl";

// Mirror the inputs' maxLength in ContactForm.tsx.
const MAX_FIELD = 256;
const MAX_MESSAGE = 5000;

const INACTIVE_ERROR =
  "Formularz kontaktowy nie jest jeszcze aktywny. Prosimy o kontakt mailowy lub telefoniczny.";
const SEND_ERROR = "Nie udało się wysłać wiadomości.";

type Result = { success: true } | { success: false; error: string };

function field(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function submitContactForm(formData: FormData): Promise<Result> {
  // Without a key the form renders inactive; direct calls get the same notice.
  if (!process.env.RESEND_API_KEY) {
    return { success: false, error: INACTIVE_ERROR };
  }

  try {
    const { isBot } = await checkBotId();
    if (isBot) return { success: false, error: SEND_ERROR };

    // Honeypot: a filled hidden field means a bot. Pretend success, send nothing.
    if (field(formData, "strona")) return { success: true };

    const data = {
      imie: field(formData, "imie"),
      nazwisko: field(formData, "nazwisko"),
      email: field(formData, "email"),
      temat: field(formData, "temat"),
      // Browsers submit textarea line breaks as CRLF but count them as one
      // character for maxLength; normalise so the server limit matches.
      wiadomosc: field(formData, "wiadomosc").replace(/\r\n?/g, "\n"),
    };

    if (!data.imie || !data.email || !data.temat || !data.wiadomosc) {
      return { success: false, error: "Wypełnij wszystkie wymagane pola." };
    }

    if (
      [data.imie, data.nazwisko, data.email, data.temat].some((v) => v.length > MAX_FIELD) ||
      data.wiadomosc.length > MAX_MESSAGE
    ) {
      return { success: false, error: "Jedno z pól przekracza dozwoloną długość." };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return { success: false, error: "Podaj poprawny adres email." };
    }

    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: FROM,
      to: TO,
      replyTo: data.email,
      subject: `Formularz kontaktowy: ${data.temat.replace(/[\r\n]+/g, " ")}`,
      text: [
        `Imię: ${data.imie}`,
        `Nazwisko: ${data.nazwisko || "-"}`,
        `Email: ${data.email}`,
        `Temat: ${data.temat}`,
        "",
        "Wiadomość:",
        data.wiadomosc,
        "",
        "--",
        "Wysłano z formularza kontaktowego na stronie sbmpp.lublin.pl.",
        "Odpowiedź na tę wiadomość trafi do nadawcy.",
      ].join("\n"),
    });

    if (error) {
      // Never log the submission or the visitor's address.
      console.error(
        "[contact-form] Resend error:",
        error.name,
        error.statusCode,
        error.message.replaceAll(data.email, "[email]"),
      );
      return { success: false, error: SEND_ERROR };
    }

    return { success: true };
  } catch (err) {
    console.error(
      "[contact-form] send failed:",
      err instanceof Error ? `${err.name}: ${err.message}` : "unknown error",
    );
    return { success: false, error: SEND_ERROR };
  }
}
