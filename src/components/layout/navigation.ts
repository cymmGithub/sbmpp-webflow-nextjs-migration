export interface NavLink {
  href: string;
  label: string;
}

export const mainLinks: NavLink[] = [
  { href: "/przetargi", label: "Przetargi" },
  { href: "/dokumenty", label: "Dokumenty" },
  { href: "/ogloszenia", label: "Ogłoszenia" },
  { href: "/kontakt", label: "Kontakt" },
];

export const aboutLinks: NavLink[] = [
  { href: "/historia", label: "Historia" },
  { href: "/schemat-organizacyjny", label: "Rada i Zarząd" },
];

export const residentLink: NavLink = { href: "/strefa-mieszkanca", label: "Strefa mieszkańca" };

/** `page` for the page itself, `true` for a page below it, such as an announcement */
export function currentLink(pathname: string, href: string): "page" | "true" | undefined {
  if (pathname === href) return "page";
  return href !== "/" && pathname.startsWith(`${href}/`) ? "true" : undefined;
}
