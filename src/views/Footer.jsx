import { Mail, Phone } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="executive-footer">
      <div className="container">
        <div className="row g-4 pb-4 border-bottom border-secondary border-opacity-25">
          <div className="col-lg-5">
            <div className="brand-lockup mb-3">
              <img
                src="./images/3.png"
                alt="Logo Chicago y Macfarlane Asesorías"
                className="brand-emblem"
              />
              <div>
                <div className="brand-title">Chicago y Macfarlane</div>
                <div className="brand-subtitle">Asesorías · chymc.cl</div>
              </div>
            </div>
            <p className="small mb-0" style={{ color: 'var(--text-muted)', maxWidth: '380px' }}>
              Estudio jurídico especializado en derecho regulatorio farmacéutico y sanitario en
              Chile, propiedad industrial, derecho público y asesoría corporativa.
            </p>
          </div>

          <div className="col-6 col-lg-3">
            <div
              className="small fw-bold text-uppercase mb-3"
              style={{ color: 'var(--gold-light)', letterSpacing: '0.1em' }}
            >
              Navegación
            </div>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li><a className="footer-link" href="#home">Inicio</a></li>
              <li><a className="footer-link" href="#empresa">Nuestra Empresa</a></li>
              <li><a className="footer-link" href="#areas">Áreas de Práctica</a></li>
              <li><a className="footer-link" href="#servicios">Servicios Adicionales</a></li>
              <li><a className="footer-link" href="#contacto">Contacto</a></li>
            </ul>
          </div>

          <div className="col-6 col-lg-4">
            <div
              className="small fw-bold text-uppercase mb-3"
              style={{ color: 'var(--gold-light)', letterSpacing: '0.1em' }}
            >
              Contacto Directo
            </div>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li>
                <a className="footer-link d-inline-flex align-items-center gap-2" href="tel:+56992265309">
                  <Phone size={14} style={{ color: 'var(--gold-light)' }} />
                  <span>+56 9 9226 5309</span>
                </a>
              </li>
              <li>
                <a
                  className="footer-link d-inline-flex align-items-center gap-2"
                  href="mailto:pilarchicago@chymc.cl"
                >
                  <Mail size={14} style={{ color: 'var(--gold-light)' }} />
                  <span>pilarchicago@chymc.cl</span>
                </a>
              </li>
              <li>
                <a
                  className="footer-link"
                  href="https://mail.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Acceso Webmail Corporativo →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 pt-4 small" style={{ color: 'var(--text-muted)' }}>
          <span>
            &copy; {year} Chicago y Macfarlane Asesorías (chymc.cl). Todos los derechos reservados.
          </span>
          <span>Derecho Regulatorio Farmacéutico y Asesoría Legal</span>
        </div>
      </div>
    </footer>
  );
}
