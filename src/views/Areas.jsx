import { motion } from 'framer-motion';
import {
  FlaskConical,
  Stethoscope,
  PackageCheck,
  ShieldAlert,
  FileLock2,
  Award,
  Building2,
  ArrowRight,
} from 'lucide-react';

const PRACTICE_AREAS = [
  {
    icon: FlaskConical,
    title: 'Registro Sanitario de Medicamentos y Biológicos',
    description:
      'Tramitación, renovaciones, modificaciones de registro sanitario y criterios regulatorios ante el ISP conforme al DS 3/2010 y el Código Sanitario.',
  },
  {
    icon: Stethoscope,
    title: 'Dispositivos Médicos y Tecnología Sanitaria',
    description:
      'Análisis del régimen regulatorio aplicable, clasificación sanitaria, exigencias de certificación, control y comercialización en Chile.',
  },
  {
    icon: PackageCheck,
    title: 'Importación, Droguerías y Farmacias',
    description:
      'Autorizaciones de internación de medicamentos, instalación y operación de establecimientos bajo el DS 466/1984 y la Ley 20.724.',
  },
  {
    icon: ShieldAlert,
    title: 'Fiscalización Sanitaria ante ISP y MINSAL',
    description:
      'Asistencia en inspecciones, respuesta a oficios, defensa en sumarios sanitarios, recursos administrativos y medidas de la autoridad.',
  },
  {
    icon: FileLock2,
    title: 'Estupefacientes y Psicotrópicos',
    description:
      'Cumplimiento normativo, cuotas, autorizaciones especiales y control documental de productos sujetos al DS 404/1983 y DS 405/1983.',
  },
  {
    icon: Award,
    title: 'Propiedad Intelectual e Industrial',
    description:
      'Registro y defensa de marcas comerciales, oposiciones, nulidades y litigación especializada ante INAPI y el Tribunal de Propiedad Industrial (TDPI).',
  },
  {
    icon: Building2,
    title: 'Derecho Público y Asesoría Corporativa',
    description:
      'Relacionamiento regulatorio con organismos del Estado, derecho administrativo, contratación comercial y estructuración societaria.',
  },
];

export default function Areas() {
  return (
    <section id="areas" className="section-block section-block-alt">
      <div className="container">
        <div className="row align-items-end justify-content-between mb-5 g-3">
          <div className="col-lg-8">
            <span className="eyebrow-badge">Áreas de Especialización</span>
            <h2 className="section-title">Regulación Farmacéutica y Práctica Jurídica</h2>
            <p className="section-subtitle mb-0">
              Cobertura especializada en la normativa sanitaria chilena y en las disciplinas legales
              clave para laboratorios, importadores, establecimientos de salud y empresas.
            </p>
          </div>
          <div className="col-lg-auto">
            <a href="#contacto" className="btn-outline-executive">
              <span>Evaluar su caso</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>

        <div className="row g-4">
          {PRACTICE_AREAS.map((area, index) => {
            const IconComponent = area.icon;
            return (
              <div key={area.title} className="col-md-6 col-lg-4">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="glass-panel h-100 d-flex flex-column justify-content-between"
                >
                  <div>
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <div className="icon-badge-gold">
                        <IconComponent size={22} />
                      </div>
                      <span
                        className="small fw-bold"
                        style={{ color: 'rgba(212, 175, 55, 0.55)', letterSpacing: '0.08em' }}
                      >
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="h4 text-white mb-2">{area.title}</h3>
                    <p className="small mb-3" style={{ color: 'var(--text-muted)' }}>
                      {area.description}
                    </p>
                  </div>
                  <a
                    href="#contacto"
                    className="small fw-semibold d-inline-flex align-items-center gap-1"
                    style={{ color: 'var(--gold-light)' }}
                  >
                    <span>Consultar esta área</span>
                    <ArrowRight size={14} />
                  </a>
                </motion.div>
              </div>
            );
          })}

          <div className="col-md-6 col-lg-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="editorial-image-frame h-100"
              style={{ minHeight: '260px' }}
            >
              <img
                src="./images/2.png"
                alt="Reunión de asesoría jurídica regulatoria"
                style={{ objectPosition: 'center 35%' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(90deg, rgba(7, 14, 26, 0.92) 0%, rgba(7, 14, 26, 0.65) 55%, rgba(7, 14, 26, 0.25) 100%)',
                }}
              />
              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  padding: '2.25rem',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  maxWidth: '480px',
                }}
              >
                <span
                  className="small fw-bold text-uppercase mb-2"
                  style={{ color: 'var(--gold-light)', letterSpacing: '0.12em' }}
                >
                  Atención a Laboratorios y Empresas
                </span>
                <h3 className="h3 text-white mb-2">
                  ¿Necesita un análisis regulatorio o estrategia legal en Chile?
                </h3>
                <p className="small mb-4 text-light opacity-75">
                  Coordinamos reuniones directas con direcciones jurídicas y equipos regulatorios
                  para evaluar antecedentes bajo estricta reserva profesional.
                </p>
                <div>
                  <a href="#contacto" className="btn-gold">
                    <span>Agendar Reunión</span>
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
