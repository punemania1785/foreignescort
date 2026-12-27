import type { AnchorHTMLAttributes, ReactNode } from "react";
import { WHATSAPP_LINK_REL, whatsappHrefWithMessage } from "@/lib/externalLinks";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel"> & {
  message: string;
  children: ReactNode;
};

/** Full `wa.me?text=…` in HTML so site auditors and crawlers can read the real outbound URL. */
export function WhatsAppLink({ message, children, ...rest }: Props) {
  return (
    <a href={whatsappHrefWithMessage(message)} target="_blank" rel={WHATSAPP_LINK_REL} {...rest}>
      {children}
    </a>
  );
}
