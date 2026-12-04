import { useEffect, useState } from 'react';
import { Menu as MenuIcon, X, ArrowRight } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Inicio', href: '#home' },
  { label: 'Nuestra Empresa', href: '#empresa' },
  { label: 'Áreas', href: '#areas' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Menu() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`executive-navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container py-3">
        <div className="d-flex align-items-center justify-content-between gap-3">
          <a href="#home" className="brand-lockup" aria-label="Chicago y Macfarlane Asesorías - Inicio">
            <img
              src="./images/3.png"
              alt="Emblema Chicago y Macfarlane Asesorías"
              className="brand-emblem"
            />
            <div>
              <div className="brand-title">Chicago y Macfarlane</div>
              <div className="brand-subtitle">Asesorías · chymc.cl</div>
            </div>
          </a>

          <nav className="d-none d-lg-flex align-items-center gap-1" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} className="nav-item-link" href={item.href}>
                {item.label}
              </a>
            ))}
            <a
              className="nav-item-link"
              href="https://mail.google.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Correo
            </a>
          </nav>

          <div className="d-flex align-items-center gap-2">
            <a href="#contacto" className="btn-gold d-none d-sm-inline-flex py-2 px-3">
              <span>Agendar Consulta</span>
              <ArrowRight size={15} />
            </a>
            <button
              type="button"
              className="mobile-menu-btn d-lg-none"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {mobileOpen ? <X size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="mobile-drawer d-lg-none" aria-label="Menú móvil">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                className="nav-item-link"
                href={item.href}
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}
            <a
              className="nav-item-link"
              href="https://mail.google.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
            >
              Correo Corporativo
            </a>
            <a
              href="#contacto"
              className="btn-gold mt-2"
              onClick={handleNavClick}
            >
              <span>Agendar Consulta</span>
              <ArrowRight size={15} />
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
