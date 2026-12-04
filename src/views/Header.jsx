import { Mail, Phone, ExternalLink } from 'lucide-react';

export default function Header() {
  return (
    <div className="top-utility-bar d-none d-md-block">
      <div className="container d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-4">
          <a className="top-utility-link" href="tel:+56992265309">
            <Phone size={13} className="text-warning" />
            <span>+56 9 9226 5309</span>
          </a>
          <a className="top-utility-link" href="mailto:pilarchicago@chymc.cl">
            <Mail size={13} className="text-warning" />
            <span>pilarchicago@chymc.cl</span>
          </a>
        </div>
        <div className="d-flex align-items-center gap-3">
          <span>Derecho Regulatorio Farmacéutico · Chile</span>
          <a
            className="top-utility-link"
            href="https://mail.google.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Acceso Correo</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}
