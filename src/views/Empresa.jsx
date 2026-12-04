import { motion } from 'framer-motion';
import { BookOpenCheck, Scale, ShieldCheck } from 'lucide-react';

const VALUES = [
  {
    icon: BookOpenCheck,
    title: 'Evidencia Normativa',
    description:
      'Análisis riguroso basado en normativa oficial vigente: Código Sanitario, DS 3/2010, Ley 20.724, resoluciones del ISP y Diario Oficial.',
  },
  {
    icon: Scale,
    title: 'Enfoque Regulatorio',
    description:
      'Dominio práctico en registros sanitarios, importación, fiscalización y cumplimiento para laboratorios y empresas reguladas.',
  },
  {
    icon: ShieldCheck,
    title: 'Ética y Confidencialidad',
    description:
      'Atención directa con abogados especialistas, orientada a decisiones claras para direcciones jurídicas y gerencias.',
  },
];

export default function Empresa() {
  return (
    <section id="empresa" className="section-block">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="editorial-image-frame"
              style={{ height: '470px' }}
            >
              <img
                src="./images/1.png"
                alt="Sede corporativa Chicago y Macfarlane Asesorías"
              />
              <div className="editorial-image-caption">
                <div
                  className="small fw-bold text-uppercase"
                  style={{ color: 'var(--gold-light)', letterSpacing: '0.1em' }}
                >
                  Chicago y Macfarlane Asesorías
                </div>
                <div className="small text-light">
                  Especialistas en derecho regulatorio farmacéutico, sanitario y asesoría corporativa en Chile.
                </div>
              </div>
            </motion.div>
          </div>

          <div className="col-lg-7">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
            >
              <span className="eyebrow-badge">Nuestra Firma</span>
              <h2 className="section-title">
                Especialistas en Derecho Regulatorio Farmacéutico y Sanitario
              </h2>
              <div className="gold-divider" />

              <p className="mb-3 fs-5" style={{ color: 'var(--text-primary)' }}>
                Chicago y Macfarlane Asesorías es una firma jurídica enfocada en el derecho
                regulatorio farmacéutico chileno y la asesoría legal estratégica para empresas del
                sector salud y corporativo.
              </p>
              <p className="mb-4">
                Acompañamos a direcciones jurídicas, áreas de asuntos regulatorios y gerencias de
                laboratorios nacionales y transnacionales, droguerías y farmacias en materias ante
                el Instituto de Salud Pública (ISP) y el Ministerio de Salud (MINSAL), integrando
                además sólida experiencia en propiedad industrial, derecho público y contratación
                comercial.
              </p>

              <div className="row g-3 mt-2">
                {VALUES.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={item.title} className="col-md-4">
                      <div className="glass-panel h-100 p-3">
                        <div
                          className="icon-badge-gold mb-3"
                          style={{ width: '40px', height: '40px' }}
                        >
                          <IconComponent size={20} />
                        </div>
                        <h3 className="h5 text-white mb-2">{item.title}</h3>
                        <p className="small mb-0" style={{ color: 'var(--text-muted)' }}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
