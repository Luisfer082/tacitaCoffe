import { business } from '../data/content';

export default function WhatsAppButton({ className = '', children = 'Reservar por WhatsApp' }) {
  return (
    <a
      href={business.whatsappLink}
      target="_blank"
      rel="noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
