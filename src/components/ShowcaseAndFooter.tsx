import React, { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Mail, Plus } from 'lucide-react';
import {
  CONTACT_EMAIL,
  FAQ_ITEMS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  TESTIMONIALS,
  buildMailto,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/siteData';
import { RollingText, VmasysLogo } from './RollingText';

export const MidCtaSection: React.FC = () => {
  return (
    <section style={{ padding: '48px 0' }}>
      <div className="container">
        <div
          style={{
            position: 'relative',
            borderRadius: '14px',
            padding: '38px 40px',
            background: 'linear-gradient(95deg, #0b7dff 0%, #0066ff 100%)',
            boxShadow:
              '0 0 65px rgba(0, 115, 255, 0.42), 0 12px 36px rgba(0, 102, 255, 0.28), inset 0 1px 1px rgba(255, 255, 255, 0.3)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
            overflow: 'hidden',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '-60px',
              right: '15%',
              width: '320px',
              height: '220px',
              background: 'radial-gradient(circle, rgba(255,255,255,0.22) 0%, transparent 70%)',
              filter: 'blur(24px)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', zIndex: 1, maxWidth: '680px' }}>
            <div style={{ marginBottom: '16px' }}>
              <VmasysLogo height={18} white />
            </div>
            <h2
              className="h2-compact"
              style={{
                color: '#FFFFFF',
                fontWeight: 500,
                lineHeight: '1.2',
              }}
            >
              Tem um software, site, aplicativo, jogo ou automação de IA em mente?
            </h2>
          </div>

          <a
            href={buildMailto('Nova conversa sobre projeto - VMASYS')}
            className="rolling-trigger"
            style={{
              position: 'relative',
              zIndex: 1,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              height: '48px',
              padding: '0 24px',
              borderRadius: '8px',
              background: '#01071d',
              color: '#FFFFFF',
              fontSize: '15px',
              fontWeight: 500,
              boxShadow: '0 8px 24px rgba(1, 5, 19, 0.35)',
            }}
          >
            <RollingText text="Conversar por e-mail" />
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export const TestimonialsSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const goToSlide = (index: number) => {
    setActiveSlide(index);
    if (trackRef.current) {
      const slideWidth = trackRef.current.clientWidth;
      trackRef.current.scrollTo({ left: slideWidth * index, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (!trackRef.current) return;
    const slideWidth = trackRef.current.clientWidth;
    if (slideWidth > 0) {
      const index = Math.round(trackRef.current.scrollLeft / slideWidth);
      if (index !== activeSlide) {
        setActiveSlide(index);
      }
    }
  };

  return (
    <section id="depoimentos" style={{ padding: '96px 0' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
            marginBottom: '48px',
          }}
        >
          <h2 className="h2-compact">
            <span style={{ fontWeight: 400 }}>O que dizem </span>
            <span style={{ fontWeight: 600 }}>sobre nossas entregas</span>
          </h2>

          <a
            href={buildMailto('Quero conversar sobre um projeto - VMASYS')}
            className="btn-secondary rolling-trigger"
          >
            <Mail size={16} />
            <RollingText text="Conversar por e-mail" />
          </a>
        </div>

        <div
          className="glass-card"
          style={{ borderRadius: '24px', padding: '48px 36px 76px', position: 'relative' }}
        >
          <div ref={trackRef} onScroll={handleScroll} className="carousel-track">
            {TESTIMONIALS.map((t) => (
              <div key={t.author} className="carousel-slide" style={{ padding: '0 8px' }}>
                <p
                  style={{
                    fontFamily: 'var(--font-figtree)',
                    fontSize: 'clamp(22px, 2.8vw, 32px)',
                    fontWeight: 300,
                    lineHeight: '1.45',
                    color: 'var(--text-white)',
                    marginBottom: '36px',
                    maxWidth: '960px',
                  }}
                >
                  “{t.quote}”
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <img
                    src={t.avatarSrc}
                    alt={t.author}
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '1px solid var(--border-blue)',
                    }}
                  />
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-figtree)',
                        fontSize: '18px',
                        fontWeight: 700,
                        color: 'var(--text-white)',
                      }}
                    >
                      {t.author}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-figtree)',
                        fontSize: '15px',
                        fontWeight: 300,
                        color: 'var(--text-muted)',
                      }}
                    >
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Frosted Pill Pagination */}
          <div
            style={{
              position: 'absolute',
              bottom: '24px',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 14px',
              borderRadius: '100px',
              backgroundColor: 'rgba(0, 0, 0, 0.25)',
              backdropFilter: 'blur(4px)',
              WebkitBackdropFilter: 'blur(4px)',
              border: '1px solid rgba(235, 243, 254, 0.1)',
            }}
          >
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.author}
                type="button"
                aria-label={`Ir para depoimento ${idx + 1}`}
                onClick={() => goToSlide(idx)}
                style={{
                  width: idx === activeSlide ? '22px' : '8px',
                  height: '8px',
                  borderRadius: '100px',
                  backgroundColor:
                    idx === activeSlide ? '#2889ff' : 'rgba(235, 243, 254, 0.35)',
                  transition: 'all 0.25s ease',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const RemoteFirstSection: React.FC = () => {
  return (
    <section style={{ padding: '56px 0', textAlign: 'center' }}>
      <div className="container">
        <p className="h2-compact" style={{ maxWidth: '820px', margin: '0 auto' }}>
          Operação Remote First, com sede no Brasil e projetos de tecnologia ao redor do mundo
        </p>
      </div>
    </section>
  );
};

const PortfolioCard: React.FC<{ item: PortfolioItem }> = ({ item }) => (
  <div
    style={{
      backgroundColor: 'rgb(20, 22, 30)',
      border: '1px solid rgba(41, 137, 255, 0.16)',
      borderRadius: '16px',
      padding: '12px',
    }}
  >
    <div
      style={{
        height: '360px',
        borderRadius: '10px',
        marginBottom: '12px',
        overflow: 'hidden',
        backgroundColor: '#010513',
        border: '1px solid rgba(235, 243, 254, 0.08)',
      }}
    >
      <img
        src={item.imageSrc}
        alt={item.title}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'top',
          display: 'block',
        }}
      />
    </div>
    <div style={{ padding: '0 4px' }}>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '16px',
          fontWeight: 500,
          color: 'var(--text-white)',
          marginBottom: '2px',
        }}
      >
        {item.title}
      </div>
      <div style={{ fontSize: '12px', color: 'var(--text-dimmed)' }}>{item.tags}</div>
    </div>
  </div>
);

export const PortfolioMarqueeSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('Todos');

  const filteredItems =
    selectedCategory === 'Todos'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  const columns: PortfolioItem[][] = [[], [], [], []];
  PORTFOLIO_ITEMS.forEach((item, index) => {
    columns[index % 4].push(item);
  });

  return (
    <section
      className="portfolio-section"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        padding: '56px 24px 64px',
        borderTop: '1px solid var(--border-blue)',
        borderBottom: '1px solid var(--border-blue)',
      }}
    >
      <div className="container" style={{ maxWidth: '1360px' }}>
        {/* Filter Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            marginBottom: '36px',
          }}
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                style={{
                  padding: '9px 18px',
                  borderRadius: '100px',
                  fontSize: '14px',
                  fontWeight: 500,
                  background: isActive ? 'var(--accent-blue-gradient)' : 'rgba(2, 8, 29, 0.7)',
                  color: isActive ? '#FFFFFF' : 'var(--text-muted)',
                  border: isActive
                    ? '1px solid rgba(40, 137, 255, 0.8)'
                    : '1px solid var(--border-blue)',
                  boxShadow: isActive ? '0 0 24px rgba(0, 115, 255, 0.45)' : 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                {category}
              </button>
            );
          })}
        </div>

        {selectedCategory === 'Todos' ? (
          <div
            className="portfolio-grid-4"
            style={{
              height: '760px',
              overflow: 'hidden',
              maskImage: 'linear-gradient(180deg, transparent, #000 8%, #000 92%, transparent)',
              WebkitMaskImage:
                'linear-gradient(180deg, transparent, #000 8%, #000 92%, transparent)',
            }}
          >
            {columns.map((colItems, colIndex) => (
              <div key={colIndex} style={{ overflow: 'hidden', height: '100%' }}>
                <div className={colIndex % 2 === 0 ? 'portfolio-track-up' : 'portfolio-track-down'}>
                  {[...colItems, ...colItems].map((item, idx) => (
                    <PortfolioCard key={`${item.title}-${idx}`} item={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="portfolio-grid-4">
            {filteredItems.map((item) => (
              <PortfolioCard key={item.title} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" style={{ padding: '96px 0' }}>
      <div className="container split-faq">
        <div>
          <h2 className="h2-section" style={{ marginBottom: '20px' }}>
            Perguntas frequentes
          </h2>
          <p className="section-intro" style={{ marginBottom: '24px' }}>
            Respondemos às principais dúvidas sobre desenvolvimento de softwares, sites,
            aplicativos, jogos e automações com IA. Se precisar falar sobre o seu projeto, envie
            um e-mail para:
          </p>
          <a
            href={buildMailto('Dúvida sobre projeto - VMASYS')}
            className="btn-secondary rolling-trigger"
          >
            <Mail size={16} />
            <RollingText text={CONTACT_EMAIL} />
          </a>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="glass-card"
                style={{ borderRadius: '12px', padding: '0 24px' }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  style={{
                    width: '100%',
                    padding: '22px 0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                    textAlign: 'left',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '20px',
                      fontWeight: 600,
                      letterSpacing: '-0.03em',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {item.question}
                  </span>
                  <Plus
                    size={18}
                    style={{
                      flexShrink: 0,
                      color: '#2889ff',
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                    }}
                  />
                </button>
                {isOpen && (
                  <p
                    style={{
                      paddingBottom: '22px',
                      fontSize: '16px',
                      lineHeight: '25px',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const FinalCtaSection: React.FC = () => {
  return (
    <section style={{ padding: '48px 0 96px' }}>
      <div className="container">
        <div
          style={{
            position: 'relative',
            borderRadius: '20px',
            border: '1px dashed rgba(41, 137, 255, 0.38)',
            background:
              'radial-gradient(65% 85% at 50% 0%, rgba(0, 115, 255, 0.32) 0%, transparent 70%), linear-gradient(180deg, #020922 0%, #010513 100%)',
            boxShadow:
              '0 0 70px rgba(0, 115, 255, 0.22), inset 0 1px 0 rgba(116, 176, 253, 0.25), var(--shadow-glass-blue)',
            padding: '80px 32px',
            textAlign: 'center',
            overflow: 'hidden',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '-90px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '480px',
              height: '200px',
              background: 'radial-gradient(circle, rgba(40, 137, 255, 0.45) 0%, transparent 70%)',
              filter: 'blur(36px)',
              pointerEvents: 'none',
            }}
          />
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '760px', margin: '0 auto' }}>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(28px, 3.6vw, 45px)',
                fontWeight: 500,
                lineHeight: '1.12',
                letterSpacing: '-0.04em',
                marginBottom: '18px',
                color: 'var(--text-primary)',
              }}
            >
              Vamos construir a próxima tecnologia da sua empresa
            </h2>
            <p
              style={{
                fontSize: '18px',
                lineHeight: '27px',
                color: 'var(--text-muted)',
                marginBottom: '32px',
              }}
            >
              Softwares personalizados, sites, aplicativos, jogos ou automações de IA. Envie um
              e-mail contando o seu objetivo e iniciamos a conversa técnica.
            </p>
            <a
              href={buildMailto('Quero iniciar um projeto de tecnologia - VMASYS')}
              className="btn-primary rolling-trigger"
            >
              <Mail size={17} />
              <RollingText text="Conversar por e-mail" />
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer
      style={{
        position: 'relative',
        background: 'var(--bg-surface-gradient)',
        borderTop: '1px solid var(--border-blue)',
        padding: '72px 0 36px',
        overflow: 'hidden',
      }}
    >
      {/* Ambient Footer Glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '-120px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '640px',
          height: '200px',
          background: 'rgba(10, 99, 244, 0.25)',
          filter: 'blur(48px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '48px',
            marginBottom: '56px',
          }}
        >
          <div style={{ maxWidth: '340px' }}>
            <div style={{ marginBottom: '18px' }}>
              <VmasysLogo height={20} />
            </div>
            <p style={{ fontSize: '15px', lineHeight: '23px', color: 'var(--text-muted)' }}>
              Empresa de tecnologia focada em softwares personalizados, sites, aplicativos, jogos
              digitais, automações de IA e infraestrutura sob medida.
            </p>
          </div>

          <div>
            <h4
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '15px',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '16px',
              }}
            >
              Navegação
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', color: 'var(--text-muted)' }}>
              <li><a href="#vantagens" className="rolling-trigger"><RollingText text="Vantagens" /></a></li>
              <li><a href="#solucoes" className="rolling-trigger"><RollingText text="Soluções" /></a></li>
              <li><a href="#como-funciona" className="rolling-trigger"><RollingText text="Como funciona" /></a></li>
              <li><a href="#diferencial" className="rolling-trigger"><RollingText text="Diferenciais" /></a></li>
              <li><a href="#depoimentos" className="rolling-trigger"><RollingText text="Depoimentos" /></a></li>
              <li><a href="#faq" className="rolling-trigger"><RollingText text="FAQ" /></a></li>
            </ul>
          </div>

          <div>
            <h4
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '15px',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '16px',
              }}
            >
              Contato
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', color: 'var(--text-muted)' }}>
              <a
                href={buildMailto('Contato VMASYS')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#2889ff' }}
              >
                <Mail size={16} />
                <span>{CONTACT_EMAIL}</span>
              </a>

              <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                <a
                  href="https://www.linkedin.com/company/vmasys"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    padding: '8px 14px',
                    borderRadius: '112px',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-hairline)',
                    fontSize: '13px',
                  }}
                >
                  LinkedIn
                </a>
                <a
                  href="https://www.instagram.com/vmasys"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    padding: '8px 14px',
                    borderRadius: '112px',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-hairline)',
                    fontSize: '13px',
                  }}
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--border-hairline)',
            paddingTop: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            fontSize: '13px',
            color: 'var(--text-dimmed)',
          }}
        >
          <span>© 2026 VMASYS. Todos os direitos reservados.</span>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href={buildMailto('Solicitação de Política de Privacidade - VMASYS')}>
              Política de Privacidade
            </a>
            <a href={buildMailto('Solicitação de Termos de Serviço - VMASYS')}>
              Termos de Serviço
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
