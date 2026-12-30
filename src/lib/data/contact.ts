export interface ContactLink {
  label: string;
  href: string;
}

const phone = (label: string, number = `+48${label.replace(/ /g, "")}`): ContactLink => ({
  label,
  href: `tel:${number}`,
});
const email = (label: string): ContactLink => ({ label, href: `mailto:${label}` });

export const officePhone = phone("81 532 84 43");
export const officeEmail = email("sekretariat@sbmpp.lublin.pl");
export const boardEmail = email("zarzad@sbmpp.lublin.pl");

export const address = { street: "ul. Graniczna 23", city: "20-010 Lublin" };
export const routeUrl =
  "https://www.google.com/maps/dir/?api=1&destination=ul.+Graniczna+23,+20-010+Lublin";

/** Full hours in Warsaw time. Days as in Date.getDay(): Sunday is 0. The table and officeStatus.ts read this. */
export const officeHours = [
  { label: "Poniedziałek", short: "pn.", days: [1], open: 8, close: 18 },
  { label: "Wtorek – czwartek", short: "wt.–czw.", days: [2, 3, 4], open: 7, close: 15 },
  { label: "Piątek", short: "pt.", days: [5], open: 7, close: 13 },
];

/** Working days from 15:00 to 7:00, days off all day */
export const emergencyDuty = { from: 15, to: 7 };

/** Numbers sorted by what broke */
export const emergencies = {
  water: {
    title: "Woda, kanalizacja, prąd",
    hours: "pn.–pt. 15:00–7:00, dni wolne całą dobę",
    phones: [phone("81 744 23 45"), phone("600 270 498")],
  },
  heating: {
    title: "Ogrzewanie i ciepła woda",
    hours: "LPEC, pod numerem 993 całą dobę",
    phones: [phone("993", "993"), phone("327 788 988")],
  },
};

export const departments: { name: string; links?: ContactLink[]; fax?: string }[] = [
  { name: "Sekretariat", links: [officeEmail] },
  {
    name: "Administracja",
    links: [phone("693 699 889"), email("administrator@sbmpp.lublin.pl")],
  },
  { name: "Księgowość", links: [phone("609 333 515")] },
  { name: "Faks", fax: "81 534 29 93" },
];
