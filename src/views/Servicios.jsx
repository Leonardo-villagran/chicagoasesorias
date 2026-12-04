import { motion } from 'framer-motion';
import { FileText, ShieldCheck, Briefcase, Check, ArrowRight } from 'lucide-react';

const SERVICES = [
  {
    index: '01',
    icon: FileText,
    title: 'Informes Regulatorios Farmacéuticos',
    description:
      'Elaboramos informes jurídicos regulatorios concisos y trazables para laboratorios farmacéuticos y empresas del sector salud, sustentados en fuentes oficiales verificadas.',
    highlights: [
      'Análisis de normativa vigente en LeyChile/BCN, ISP y MINSAL',
      'Cobertura en medicamentos, biológicos y dispositivos médicos',
      'Conclusiones ejecutivas y recomendaciones accionables',
    ],
  },
  {
    index: '02',
    icon: ShieldCheck,
    title: 'Asesoría Regulatoria y Sanitaria',
    description:
      'Acompañamos a equipos de asuntos regulatorios, droguerías y farmacias en la gestión sanitaria, internación de productos y respuesta ante fiscalizaciones de la autoridad.',
    highlights: [
      'Registros sanitarios, renovaciones y modificaciones ante el ISP',
      'Importación e internación bajo normativa sanitaria vigente',
      'Defensa y descargos en sumarios sanitarios',
    ],
  },
  {
    index: '03',
    icon: Briefcase,
    title: 'Propiedad Industrial y Corporativo',
    description:
      'Ofrecemos respaldo legal integral en protección de marcas, derecho administrativo y contratación comercial para consolidar la operación de su empresa en Chile.',
    highlights: [
      'Registro, oposiciones y nulidades marcarias ante INAPI y TDPI',
      'Asesoría en derecho público, permisos y normativa estatal',
      'Contratos comerciales, distribución y acuerdos regulatorios',
    ],
  },
];

export default function Servicios() {
  return (
    <section id="servicios" className="section-block">
      <div className="container">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '700px' }}>
          <span className="eyebrow-badge">Servicios Especializados</span>
          <h2 className="section-title">Soluciones Jurídicas de Alto Rigor Técnico</h2>
          <p className="section-subtitle mx-auto mb-0">
            Informes regulatorios, asesoramiento continuo ante organismos sanitarios y respaldo
            corporativo adaptado a las exigencias del mercado farmacéutico y empresarial.
          </p>
        </div>

        <div className="row g-4">
          {SERVICES.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <div key={service.title} className="col-12 col-lg-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="glass-panel service-card"
                >
                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <div className="icon-badge-gold">
                      <IconComponent size={22} />
                    </div>
                    <span className="service-index">{service.index}</span>
                  </div>

                  <h3 className="h3 text-white mb-3">{service.title}</h3>
                  <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                    {service.description}
                  </p>

                  <ul className="list-unstyled d-flex flex-column gap-2 mb-4 mt-auto">
                    {service.highlights.map((item) => (
                      <li key={item} className="d-flex align-items-center gap-2 small text-light">
                        <Check size={15} style={{ color: 'var(--gold-light)', flexShrink: 0 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 border-top border-secondary border-opacity-25">
                    <a
                      href="#contacto"
                      className="small fw-semibold d-inline-flex align-items-center gap-2"
                      style={{ color: 'var(--gold-light)' }}
                    >
                      <span>Consultar este servicio</span>
                      <ArrowRight size={15} />
                    </a>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
