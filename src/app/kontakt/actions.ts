"use server";

export async function submitContactForm(formData: FormData) {
  const data = {
    imie: formData.get("imie") as string,
    nazwisko: formData.get("nazwisko") as string,
    email: formData.get("email") as string,
    temat: formData.get("temat") as string,
    wiadomosc: formData.get("wiadomosc") as string,
  };

  // Validate required fields
  if (!data.imie || !data.email || !data.temat || !data.wiadomosc) {
    return { success: false, error: "Wypełnij wszystkie wymagane pola." };
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    return { success: false, error: "Podaj poprawny adres email." };
  }

  // No email delivery is wired yet: never report a message as sent.
  return {
    success: false,
    error: "Formularz kontaktowy nie jest jeszcze aktywny. Prosimy o kontakt mailowy lub telefoniczny.",
  };
}
