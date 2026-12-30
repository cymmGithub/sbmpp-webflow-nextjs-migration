"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileIcon, KeyIcon, PhoneIcon, WrenchIcon } from "@/components/icons/icons";
import { CallOffice } from "@/components/ui/CallOffice";
import { EmergencyNumbers } from "@/components/ui/EmergencyNumbers";
import { OfficeStatus } from "@/components/ui/OfficeStatus";
import { OpeningHours } from "@/components/ui/OpeningHours";
import { currentLink } from "./navigation";
import styles from "./BottomBar.module.css";

interface SheetProps {
  id: string;
  label: string;
  icon: ReactNode;
  titleClass?: string;
  children: ReactNode;
}

/** A button of the bar and the sheet that it opens */
function Sheet({ id, label, icon, titleClass, children }: SheetProps) {
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => dialog.current?.close(), [pathname]);

  return (
    <>
      <button
        ref={button}
        type="button"
        className={styles.item}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        {icon}
        <span>{label}</span>
      </button>
      <dialog
        ref={dialog}
        className={styles.sheet}
        aria-labelledby={id}
        // Safari does not focus a button after a tap, so the browser cannot return the focus itself
        onClose={() => button.current?.focus()}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div className={styles.content}>
          <div className={styles.head}>
            <h2 id={id} className={titleClass}>
              {label}
            </h2>
            <button
              type="button"
              className={styles.close}
              onClick={() => dialog.current?.close()}
            >
              Zamknij
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}

/** Four shortcuts at the lower edge of phones and tablets */
export function BottomBar() {
  const pathname = usePathname();

  return (
    <nav className={styles.bar} aria-label="Na skróty">
      <Sheet id="arkusz-biuro" label="Biuro" icon={<PhoneIcon />}>
        <p className={styles.status}>
          <OfficeStatus withTable />
        </p>
        <CallOffice />
        <OpeningHours />
        <p className={styles.more}>
          <Link href="/kontakt">Adres, e-mail i formularz</Link>
        </p>
      </Sheet>
      <Sheet id="arkusz-awaria" label="Awaria" icon={<WrenchIcon />} titleClass="text-red">
        <EmergencyNumbers />
      </Sheet>
      <Link
        href="/dokumenty"
        className={styles.item}
        aria-current={currentLink(pathname, "/dokumenty")}
      >
        <FileIcon />
        <span>Dokumenty</span>
      </Link>
      <Link
        href="/strefa-mieszkanca"
        className={styles.item}
        aria-current={currentLink(pathname, "/strefa-mieszkanca")}
      >
        <KeyIcon />
        <span>Strefa</span>
      </Link>
    </nav>
  );
}
