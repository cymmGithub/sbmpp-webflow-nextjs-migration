import type { ReactNode } from "react";
import styles from "./icons.module.css";

/* One line width for all icons, like the engravings of the page */
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

export const PhoneIcon = () => (
  <Icon>
    <path d="M7.2 3.5H4.6A1.6 1.6 0 0 0 3 5.2C3.4 13.6 10.4 20.6 18.8 21a1.6 1.6 0 0 0 1.7-1.6v-2.6a1.4 1.4 0 0 0-1.1-1.4l-3-.7a1.4 1.4 0 0 0-1.4.5l-.9 1.2a12.6 12.6 0 0 1-6.5-6.5l1.2-.9a1.4 1.4 0 0 0 .5-1.4l-.7-3a1.4 1.4 0 0 0-1.4-1.1z" />
  </Icon>
);

export const WrenchIcon = () => (
  <Icon>
    <path d="M14.5 6.2a4.3 4.3 0 0 1 5.6-2.4l-2.7 2.7.5 2 2 .5 2.4-2.4a4.3 4.3 0 0 1-5.8 5.3L8.6 19.8a2 2 0 0 1-2.9 0l-1.5-1.5a2 2 0 0 1 0-2.9l8-8" />
  </Icon>
);

export const FileIcon = () => (
  <Icon>
    <path d="M6 2.8h8.2L19 7.6v13.6H6zM14 3v5h5M9 12.5h7M9 16h7" />
  </Icon>
);

export const KeyIcon = () => (
  <Icon>
    <circle cx="7.6" cy="15.6" r="4.3" />
    <path d="M10.8 12.6 20 3.4M16.4 7l3 3M13.6 9.8l2 2" />
  </Icon>
);

export const SearchIcon = () => (
  <Icon>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m15.5 15.5 5 5" />
  </Icon>
);
