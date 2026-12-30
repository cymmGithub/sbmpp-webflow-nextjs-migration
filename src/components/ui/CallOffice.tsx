import { PhoneIcon } from "@/components/icons/icons";
import { officePhone } from "@/lib/data/contact";
import { nb } from "@/lib/typography";

export function CallOffice() {
  return (
    <a className="button button-wide" href={officePhone.href}>
      <PhoneIcon />
      <span>{nb(`Zadzwoń ${officePhone.label}`)}</span>
    </a>
  );
}
