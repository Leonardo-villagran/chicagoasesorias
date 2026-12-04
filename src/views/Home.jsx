import { motion } from 'framer-motion';
import { ArrowRight, Scale, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Home() {
  return (
    <section id="home" className="hero-section">
      <div
        className="hero-bg-image"
        style={{ backgroundImage: 'url(./images/4.png)' }}
        aria-hidden="true"
      />
      <div className="hero-bg-overlay" aria-hidden="true" />

      <div className="container hero-content">
        <div className="row align-items-center g-5">
          <div className="col-lg-7">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
            >
              <span className="eyebrow-badge">
                <Scale size={14} />
                <span>Derecho Regulatorio Farmacéutico &amp; Asesoría Legal</span>
              </span>

              <h1 className="hero-headline">
                Chicago y Macfarlane
                <span className="hero-headline-accent">Asesorías Legales</span>
              </h1>

              <p className="hero-lead">
                Especialistas en derecho regulatorio farmacéutico y sanitario en Chile. Asesoramos
                a laboratorios farmacéuticos, droguerías y empresas del sector salud en regulación
                ante el ISP y MINSAL, propiedad industrial y derecho corporativo.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <a href="#contacto" className="btn-gold">
                  <span>Solicitar Asesoría</span>
                  <ArrowRight size={16} />
                </a>
                <a href="#areas" className="btn-outline-executive">
                  <span>Explorar Especialidades</span>
                </a>
              </div>

              <div className="hero-stat-row">
                <div>
                  <div className="hero-stat-value">ISP · MINSAL</div>
                  <div className="hero-stat-label">Regulación farmacéutica y sanitaria chilena</div>
                </div>
                <div>
                  <div className="hero-stat-value">B2B Legal</div>
                  <div className="hero-stat-label">Laboratorios, droguerías y empresas</div>
                </div>
                <div>
                  <div className="hero-stat-value">Directo</div>
                  <div className="hero-stat-label">Informes jurídicos y asesoría estratégica</div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="col-lg-5">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
              className="hero-credential-card"
            >
              <div className="d-flex align-items-center gap-3 mb-4">
                <img
                  src="./images/3.png"
                  alt="Sello de Justicia Chicago y Macfarlane Asesorías"
                  className="hero-seal-img"
                />
                <div>
                  <div
                    className="text-uppercase small fw-bold"
                    style={{ color: 'var(--gold-light)', letterSpacing: '0.12em' }}
                  >
                    chymc.cl
                  </div>
                  <h2 className="h3 mb-1 text-white">Chicago y Macfarlane Asesorías</h2>
                  <p className="small mb-0" style={{ color: 'var(--text-muted)' }}>
                    Especialistas en regulación farmacéutica y asesoría jurídica integral.
                  </p>
                </div>
              </div>

              <div className="d-flex flex-column gap-3 mb-4">
                <div className="d-flex align-items-start gap-2">
                  <CheckCircle2
                    size={18}
                    style={{ color: 'var(--gold-light)', marginTop: '3px', flexShrink: 0 }}
                  />
                  <span className="small text-light">
                    Medicamentos, productos biológicos, dispositivos médicos y criterios del ISP.
                  </span>
                </div>
                <div className="d-flex align-items-start gap-2">
                  <CheckCircle2
                    size={18}
                    style={{ color: 'var(--gold-light)', marginTop: '3px', flexShrink: 0 }}
                  />
                  <span className="small text-light">
                    Informes regulatorios sustentados en normativa oficial de LeyChile/BCN, Diario Oficial y MINSAL.
                  </span>
                </div>
                <div className="d-flex align-items-start gap-2">
                  <ShieldCheck
                    size={18}
                    style={{ color: 'var(--gold-light)', marginTop: '3px', flexShrink: 0 }}
                  />
                  <span className="small text-light">
                    Propiedad industrial (INAPI/TDPI), derecho público y asesoría corporativa estratégica.
                  </span>
                </div>
              </div>

              <div className="pt-3 border-top border-secondary border-opacity-25 d-flex justify-content-between align-items-center flex-wrap gap-2">
                <span className="small" style={{ color: 'var(--text-muted)' }}>
                  ¿Requiere orientación inmediata?
                </span>
                <a
                  href="tel:+56992265309"
                  className="fw-semibold small"
                  style={{ color: 'var(--gold-light)' }}
                >
                  +56 9 9226 5309 →
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
