import React, { useState } from 'react';
import { Check, Mail } from 'lucide-react';
import {
  BENEFITS,
  HOW_IT_WORKS_STEPS,
  PILLARS,
  SOLUTIONS,
  TRADITIONAL_DRAWBACKS,
  VMASYS_ADVANTAGES,
  buildMailto,
} from '../data/siteData';
import { RollingText } from './RollingText';

export const BenefitsSection: React.FC = () => {
  return (
    <section id="vantagens" style={{ padding: '96px 0' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '56px',
          }}
        >
          <span className="pill-badge" style={{ marginBottom: '20px' }}>
            Tecnologia de ponta a ponta
          </span>
          <h2 className="h2-section" style={{ maxWidth: '760px', marginBottom: '18px' }}>
            O que sua empresa conquista com a nossa engenharia digital
          </h2>
          <p className="section-intro">
            Unimos arquitetura de software, design estratégico e inteligência artificial para
            transformar ideias complexas em produtos digitais rápidos, seguros e escaláveis.
          </p>
        </div>

        <div className="grid-3">
          {BENEFITS.map((item) => (
            <article
              key={item.id}
              className="glass-card"
              style={{
                padding: '32px 28px',
                minHeight: '240px',
                display: 'flex',
                flexDirection: 'column',
                background:
                  'radial-gradient(80% 80% at 15% 0%, rgba(0, 115, 255, 0.08) 0%, transparent 65%), linear-gradient(180deg, #02081b 0%, #010513 100%)',
              }}
            >
              <img
                src={item.iconSrc}
                alt=""
                style={{
                  position: 'relative',
                  width: '52px',
                  height: '52px',
                  marginBottom: '22px',
                }}
              />
              <h3
                style={{
                  position: 'relative',
                  fontFamily: 'var(--font-display)',
                  fontSize: '20px',
                  fontWeight: 500,
                  letterSpacing: '-0.02em',
                  marginBottom: '10px',
                  color: 'var(--text-primary)',
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  position: 'relative',
                  fontSize: '16px',
                  lineHeight: '24px',
                  color: 'var(--text-muted)',
                }}
              >
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const SolutionsSection: React.FC = () => {
  return (
    <section id="solucoes" style={{ padding: '96px 0' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '60px',
          }}
        >
          <span className="pill-badge" style={{ marginBottom: '20px' }}>
            Nossos Produtos & Soluções
          </span>
          <h2 className="h2-section" style={{ maxWidth: '780px', marginBottom: '18px' }}>
            Qual solução tecnológica está alinhada com o próximo passo da sua empresa?
          </h2>
          <p className="section-intro">
            Cada projeto tem escopo, arquitetura e objetivos únicos. Não trabalhamos com pacotes
            engessados: converse com nossa equipe por e-mail para desenharmos a solução ideal.
          </p>
        </div>

        <div className="grid-3" style={{ alignItems: 'stretch' }}>
          {SOLUTIONS.map((sol) => (
            <article
              key={sol.id}
              className="glass-card"
              style={{
                padding: '32px 28px',
                display: 'flex',
                flexDirection: 'column',
                borderColor: sol.featured ? 'rgba(167, 241, 117, 0.35)' : 'var(--border-blue)',
              }}
            >
              <div style={{ marginBottom: '20px' }}>
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: '12px',
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    padding: '5px 12px',
                    borderRadius: '100px',
                    background: sol.featured
                      ? 'rgba(167, 241, 117, 0.12)'
                      : 'rgba(40, 137, 255, 0.12)',
                    color: sol.featured ? '#A7F175' : '#2889FF',
                    border: sol.featured
                      ? '1px solid rgba(167, 241, 117, 0.3)'
                      : '1px solid rgba(40, 137, 255, 0.28)',
                    marginBottom: '16px',
                  }}
                >
                  {sol.badge}
                </span>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '28px',
                    fontWeight: 500,
                    letterSpacing: '-0.03em',
                    lineHeight: '1.15',
                    marginBottom: '12px',
                    color: 'var(--text-white)',
                  }}
                >
                  {sol.title}
                </h3>

                <p
                  style={{
                    fontSize: '15px',
                    lineHeight: '23px',
                    color: 'var(--text-muted)',
                    minHeight: '69px',
                  }}
                >
                  {sol.subtitle}
                </p>
              </div>

              <a
                href={buildMailto(sol.mailSubject, sol.mailBody)}
                className={sol.featured ? 'btn-lime rolling-trigger' : 'btn-primary rolling-trigger'}
                style={{ width: '100%', marginBottom: '28px' }}
              >
                <Mail size={16} />
                <RollingText text={sol.ctaLabel} />
              </a>

              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: 'auto' }}>
                {sol.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      fontSize: '15px',
                      lineHeight: '22px',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <Check
                      size={17}
                      color={sol.featured ? '#A7F175' : '#2889FF'}
                      style={{ flexShrink: 0, marginTop: '3px' }}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const HowItWorksSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HOW_IT_WORKS_STEPS[activeIndex];

  return (
    <section id="como-funciona" style={{ padding: '96px 0' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '64px',
          }}
        >
          <span className="pill-badge" style={{ marginBottom: '20px' }}>
            Simples, organizado e transparente
          </span>
          <h2 className="h2-section" style={{ maxWidth: '760px', marginBottom: '18px' }}>
            É assim que tiramos seu projeto de tecnologia do papel
          </h2>
          <p className="section-intro">
            Trabalhamos com processo claro de engenharia e produto para garantir qualidade,
            previsibilidade técnica e alinhamento em cada etapa.
          </p>
        </div>

        <div className="split-how">
          {/* Left Steps */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {HOW_IT_WORKS_STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={step.number}
                  style={{
                    borderBottom: '3px solid',
                    borderColor: isActive ? '#0073ff' : 'rgba(235, 243, 254, 0.08)',
                    transition: 'border-color 0.25s ease',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '18px 4px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        fontFamily: 'var(--font-display)',
                        fontSize: '20px',
                        fontWeight: 500,
                        letterSpacing: '-0.02em',
                        color: isActive ? 'var(--text-primary)' : 'var(--text-dimmed)',
                        transition: 'color 0.2s ease',
                      }}
                    >
                      <span style={{ color: isActive ? '#2889ff' : 'var(--text-dimmed)' }}>
                        {step.number}
                      </span>
                      <span>{step.title}</span>
                    </div>

                    {isActive && (
                      <p
                        style={{
                          fontSize: '16px',
                          lineHeight: '24px',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {step.description}
                      </p>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right Preview Card (no fixed image) */}
          <div
            className="glass-card"
            style={{
              borderRadius: '24px',
              padding: '40px 36px',
              minHeight: '420px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              gap: '28px',
              background:
                'radial-gradient(90% 90% at 90% 0%, rgba(0, 115, 255, 0.16) 0%, transparent 65%), linear-gradient(180deg, #020a24 0%, #010513 100%)',
            }}
          >
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '24px',
                }}
              >
                <span className="pill-badge">
                  Etapa {current.number} — {current.tag}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '42px',
                    fontWeight: 600,
                    letterSpacing: '-0.04em',
                    color: 'rgba(40, 137, 255, 0.28)',
                    lineHeight: 1,
                  }}
                >
                  {current.number}
                </span>
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '32px',
                  fontWeight: 500,
                  letterSpacing: '-0.03em',
                  marginBottom: '14px',
                  color: 'var(--text-white)',
                }}
              >
                {current.title}
              </h3>
              <p
                style={{
                  fontSize: '17px',
                  lineHeight: '27px',
                  color: 'var(--text-muted)',
                }}
              >
                {current.description}
              </p>
            </div>

            <div
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                padding: '20px 22px',
                borderRadius: '14px',
                background: 'rgba(1, 5, 19, 0.78)',
                border: '1px solid var(--border-blue)',
              }}
            >
              {current.highlights.map((h) => (
                <div key={h} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '15px', color: 'var(--text-primary)' }}>
                  <Check size={16} color="#2889FF" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ComparisonSection: React.FC = () => {
  return (
    <section id="diferencial" style={{ padding: '96px 0' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '56px',
          }}
        >
          <span className="pill-badge" style={{ marginBottom: '20px' }}>
            Por que nos escolher?
          </span>
          <h2 className="h2-section" style={{ maxWidth: '760px', marginBottom: '18px' }}>
            Compare a abordagem da VMASYS
          </h2>
          <p className="section-intro">
            Enquanto fornecedores tradicionais entregam soluções isoladas e difíceis de evoluir, a
            VMASYS constrói tecnologia integrada, escalável e preparada para o futuro do seu negócio.
          </p>
        </div>

        <div className="grid-2">
          {/* VMASYS Card */}
          <div className="glass-card" style={{ padding: '36px 32px', borderRadius: '16px' }}>
            <div style={{ marginBottom: '18px' }}>
              <img
                src="/assets/brand/vmasys-logo-comparison.webp"
                alt="VMASYS"
                style={{ height: '25px', width: 'auto', display: 'block' }}
              />
            </div>
            <p
              style={{
                fontSize: '16px',
                lineHeight: '24px',
                color: 'var(--text-muted)',
                marginBottom: '28px',
              }}
            >
              Engenharia completa para softwares, sites, aplicativos, jogos e automações de IA sob
              um único padrão de qualidade.
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {VMASYS_ADVANTAGES.map((adv) => (
                <li
                  key={adv}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    fontSize: '16px',
                    lineHeight: '24px',
                    color: 'var(--text-primary)',
                  }}
                >
                  <img
                    src="/assets/icons/check-vmasys.svg"
                    alt=""
                    style={{ width: '24px', height: '24px', flexShrink: 0, marginTop: '1px' }}
                  />
                  <span>{adv}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Traditional Model Card */}
          <div
            style={{
              padding: '36px 32px',
              borderRadius: '16px',
              background:
                'radial-gradient(50% 100% at 50% 0, rgba(229, 46, 46, 0.08) 0%, transparent 100%), var(--bg-traditional-gradient)',
              border: '1px solid var(--border-red)',
              boxShadow: 'var(--shadow-glass-red)',
            }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '24px',
                fontWeight: 500,
                letterSpacing: '-0.03em',
                color: 'rgb(228, 46, 46)',
                marginBottom: '14px',
              }}
            >
              Modelo Tradicional
            </h3>
            <p
              style={{
                fontSize: '16px',
                lineHeight: '24px',
                color: 'var(--text-muted)',
                marginBottom: '28px',
              }}
            >
              Fornecedores fragmentados que criam sistemas desconectados e deixam sua empresa sem
              visão técnica contínua.
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {TRADITIONAL_DRAWBACKS.map((item) => (
                <li
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    fontSize: '16px',
                    lineHeight: '24px',
                    color: 'var(--text-muted)',
                  }}
                >
                  <img
                    src="/assets/icons/x-traditional.svg"
                    alt=""
                    style={{ width: '24px', height: '24px', flexShrink: 0, marginTop: '1px' }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export const PillarsSection: React.FC = () => {
  return (
    <section id="passo" style={{ padding: '96px 0' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '56px',
          }}
        >
          <span className="pill-badge" style={{ marginBottom: '20px' }}>
            Do conceito à produção
          </span>
          <h2 className="h2-section" style={{ maxWidth: '760px', marginBottom: '18px' }}>
            Os 6 pilares que guiam cada projeto da VMASYS
          </h2>
          <p className="section-intro">
            Da concepção da arquitetura às automações com inteligência artificial, seguimos um
            método consistente para entregar tecnologia confiável.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '48px 56px',
          }}
        >
          {PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              style={{
                paddingTop: '24px',
                borderTop: '1px solid rgba(41, 137, 255, 0.25)',
                position: 'relative',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '10px',
                  marginBottom: '12px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '15px',
                    fontWeight: 600,
                    color: '#2889FF',
                  }}
                >
                  {pillar.number}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '26px',
                    fontWeight: 500,
                    letterSpacing: '-0.03em',
                    color: 'var(--text-white)',
                  }}
                >
                  {pillar.keyword}
                </h3>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '16px',
                  fontWeight: 500,
                  color: '#7BB6FF',
                  marginBottom: '8px',
                }}
              >
                {pillar.subtitle}
              </div>
              <p style={{ fontSize: '15px', lineHeight: '24px', color: 'var(--text-muted)' }}>
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
