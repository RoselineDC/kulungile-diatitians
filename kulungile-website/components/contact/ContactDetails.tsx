import type { ReactNode } from "react";
import { FaClock, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp, FaCalendarCheck } from "react-icons/fa";
import { CONSULTATION_INFO, CONTACT } from "./contactConfig";

export const directionsHref = CONTACT.address
  ? CONTACT.mapsUrl ??
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`
  : null;

const link =
  "inline-block py-1 text-forest underline decoration-forest/25 underline-offset-4 motion-safe:transition-colors hover:decoration-leaf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf rounded-sm";

function Row({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 border-t border-forest/15 py-5">
      <span aria-hidden="true" className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#102f16] via-[#14421A] to-[#25442b] text-white">
        {icon}
      </span>
      <div className="min-w-0">
        <h3 className="font-serif text-lg font-semibold text-forest">{title}</h3>
        <div className="mt-1 break-words text-[15px] leading-relaxed text-forest/80 sm:text-base">{children}</div>
      </div>
    </li>
  );
}

const Placeholder = ({ children }: { children: ReactNode }) => (
  <p className="italic text-forest/50">{children}</p>
);

export default function ContactDetails() {
  const wa = CONTACT.whatsappNumber ? `https://wa.me/${CONTACT.whatsappNumber.replace(/\D/g, "")}` : null;

  return (
    <ul className="border-b border-forest/15">
      <Row icon={<FaPhoneAlt className="h-4 w-4" />} title="Phone">
        {CONTACT.phone ? (
          <a href={`tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`} className={link}>{CONTACT.phone}</a>
        ) : (
          <Placeholder>Phone number to be added</Placeholder>
        )}
      </Row>
      <Row icon={<FaWhatsapp className="h-5 w-5" />} title="WhatsApp">
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" className={link}>
            Message us on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <Placeholder>WhatsApp number to be added</Placeholder>
        )}
      </Row>
      <Row icon={<FaEnvelope className="h-4 w-4" />} title="Email">
        {CONTACT.email ? (
          <a href={`mailto:${CONTACT.email}`} className={link}>{CONTACT.email}</a>
        ) : (
          <Placeholder>Email address to be added</Placeholder>
        )}
      </Row>
      <Row icon={<FaMapMarkerAlt className="h-4 w-4" />} title="Practice address">
        {CONTACT.address ? (
          <>
            <address className="not-italic">{CONTACT.address}</address>
            {/* {directionsHref ? (
              <a href={directionsHref} target="_blank" rel="noopener noreferrer" className={link}>
                Get directions<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null} */}
          </>
        ) : (
          <Placeholder>Practice address to be added</Placeholder>
        )}
      </Row>
      {CONTACT.hours ? (
        <Row icon={<FaClock className="h-4 w-4" />} title="Opening hours">
          <p>{CONTACT.hours}</p>
        </Row>
      ) : null}
      <Row icon={<FaCalendarCheck className="h-4 w-4" />} title="Consultations">
        <p>{CONSULTATION_INFO}</p>
      </Row>
    </ul>
  );
}