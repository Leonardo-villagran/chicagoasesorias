import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MessageSquare,
  Copy,
  Check,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';

export default function Contacto() {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section id="contacto" className="section-block section-block-alt">
      <div className="container">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
          <span className="eyebrow-badge">Contacto Directo</span>
          <h2 className="section-title">Programe su Consulta Legal</h2>
          <p className="section-subtitle mx-auto mb-0">
            Para más información sobre nuestros servicios o para programar una consulta
            confidencial, comuníquese directamente con nuestro equipo a través de teléfono,
            WhatsApp o correo electrónico.
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          <div className="col-md-6 col-lg-4">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="glass-panel h-100 d-flex flex-column justify-content-between"
            >
              <div>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="icon-badge-gold">
                    <Phone size={21} />
                  </div>
                  <button
                    type="button"
                    className="copy-pill-btn"
                    onClick={() => handleCopy('+56 9 9226 5309', 'phone')}
                    aria-label="Copiar teléfono"
                  >
                    {copiedField === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedField === 'phone' ? 'Copiado' : 'Copiar'}</span>
                  </button>
                </div>
                <div className="small text-uppercase fw-bold mb-1" style={{ color: 'var(--gold-light)', letterSpacing: '0.08em' }}>
                  Teléfono
                </div>
                <div className="contact-value mb-2">+56 9 9226 5309</div>
                <p className="small mb-4" style={{ color: 'var(--text-muted)' }}>
                  Atención telefónica directa para coordinar reuniones y consultas jurídicas.
                </p>
              </div>
              <a href="tel:+56992265309" className="btn-outline-executive w-100">
                <Phone size={16} />
                <span>Llamar ahora</span>
              </a>
            </motion.div>
          </div>

          <div className="col-md-6 col-lg-4">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="glass-panel h-100 d-flex flex-column justify-content-between"
              style={{ borderColor: 'var(--gold-border)' }}
            >
              <div>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="icon-badge-gold">
                    <MessageSquare size={21} />
                  </div>
                  <span
                    className="small fw-semibold px-2 py-1 rounded-pill"
                    style={{
                      background: 'rgba(212, 175, 55, 0.14)',
                      color: 'var(--gold-light)',
                      fontSize: '0.72rem',
                    }}
                  >
                    Respuesta rápida
                  </span>
                </div>
                <div className="small text-uppercase fw-bold mb-1" style={{ color: 'var(--gold-light)', letterSpacing: '0.08em' }}>
                  WhatsApp
                </div>
                <div className="contact-value mb-2">+56 9 9226 5309</div>
                <p className="small mb-4" style={{ color: 'var(--text-muted)' }}>
                  Escríbanos directamente por WhatsApp para agendar una asesoría o enviar su consulta.
                </p>
              </div>
              <a
                href="https://wa.me/56992265309"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold w-100"
              >
                <MessageSquare size={16} />
                <span>Escribir por WhatsApp</span>
                <ArrowUpRight size={15} />
              </a>
            </motion.div>
          </div>

          <div className="col-md-12 col-lg-4">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="glass-panel h-100 d-flex flex-column justify-content-between"
            >
              <div>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="icon-badge-gold">
                    <Mail size={21} />
                  </div>
                  <button
                    type="button"
                    className="copy-pill-btn"
                    onClick={() => handleCopy('pilarchicago@chymc.cl', 'email')}
                    aria-label="Copiar correo electrónico"
                  >
                    {copiedField === 'email' ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedField === 'email' ? 'Copiado' : 'Copiar'}</span>
                  </button>
                </div>
                <div className="small text-uppercase fw-bold mb-1" style={{ color: 'var(--gold-light)', letterSpacing: '0.08em' }}>
                  Correo Electrónico
                </div>
                <div className="contact-value contact-value-email mb-2">
                  pilarchicago@chymc.cl
                </div>
                <p className="small mb-4" style={{ color: 'var(--text-muted)' }}>
                  Envíenos sus antecedentes por correo electrónico y le responderemos a la brevedad.
                </p>
              </div>
              <a href="mailto:pilarchicago@chymc.cl" className="btn-outline-executive w-100">
                <Mail size={16} />
                <span>Enviar Correo</span>
              </a>
            </motion.div>
          </div>
        </div>

        <div className="d-flex align-items-center justify-content-center gap-2 small mt-4" style={{ color: 'var(--text-muted)' }}>
          <ShieldCheck size={16} style={{ color: 'var(--gold-light)', flexShrink: 0 }} />
          <span>Toda consulta es tratada bajo estricta reserva y ética profesional.</span>
        </div>
      </div>
    </section>
  );
}
