import React, { useState } from 'react';
import { ArrowRight, Mail, Menu, Star, X } from 'lucide-react';
import { NAV_LINKS, PARTNER_LOGOS, buildMailto } from '../data/siteData';
import { RollingText, VmasysLogo } from './RollingText';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <a href="#hero" aria-label="VMASYS Início">
          <VmasysLogo height={20} />
        </a>

        <div className="nav-links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="rolling-trigger">
              <RollingText text={link.label} />
            </a>
          ))}
        </div>

        <div className="nav-cta-desktop">
          <a
            href={buildMailto('Conversa sobre projeto de tecnologia - VMASYS')}
            className="btn-primary rolling-trigger"
            style={{ height: '42px', padding: '0 18px', fontSize: '14px' }}
          >
            <Mail size={16} />
            <RollingText text="Falar por e-mail" />
          </a>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          style={{
            position: 'absolute',
            top: '84px',
            left: 0,
            right: 0,
            background: '#010513',
            borderBottom: '1px solid var(--border-blue)',
            padding: '20px 24px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            zIndex: 60,
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{ fontSize: '16px', color: 'var(--text-primary)', padding: '6px 0' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={buildMailto('Conversa sobre projeto de tecnologia - VMASYS')}
            className="btn-primary"
            style={{ marginTop: '8px' }}
            onClick={() => setMobileOpen(false)}
          >
            <Mail size={16} />
            <span>Falar por e-mail</span>
          </a>
        </div>
      )}
    </nav>
  );
};

export const HeroSection: React.FC = () => {
  return (
    <header
      id="hero"
      role="banner"
      style={{
        position: 'relative',
        paddingTop: '88px',
        paddingBottom: '72px',
        overflow: 'hidden',
      }}
    >
      {/* Dot Grid Background */}
      <img
        src="/assets/backgrounds/hero-dot-grid.png"
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.75,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Ambient Blue Top Glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-140px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '680px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(0, 115, 255, 0.28) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {/* Top Rating Pill */}
        <div className="pill-badge" style={{ marginBottom: '32px' }}>
          <span>Engenharia Digital Sob Medida</span>
          <span style={{ color: 'rgba(235, 243, 254, 0.3)' }}>|</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}>
            5.0
            <span style={{ display: 'inline-flex', gap: '2px', color: '#2889FF', filter: 'drop-shadow(0 0 6px rgba(0, 115, 255, 0.6))' }}>
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} size={13} fill="#2889FF" stroke="#2889FF" />
              ))}
            </span>
          </span>
        </div>

        {/* H1 */}
        <h1 className="h1-hero" style={{ maxWidth: '925px', marginBottom: '24px' }}>
          Tecnologia sob medida para tirar seus projetos digitais do papel e escalar sua operação
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: '18px',
            lineHeight: '28px',
            color: 'var(--text-muted)',
            maxWidth: '720px',
            marginBottom: '36px',
          }}
        >
          Desenvolvemos softwares personalizados, sites, aplicativos, jogos digitais e automações
          com inteligência artificial — tudo o que sua empresa precisa para inovar com arquitetura
          sólida e design de alto nível.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            marginBottom: '64px',
          }}
        >
          <a
            href={buildMailto('Quero conversar sobre um projeto - VMASYS')}
            className="btn-primary rolling-trigger"
          >
            <Mail size={17} />
            <RollingText text="Conversar por e-mail" />
            <ArrowRight size={16} />
          </a>

          <a href="#solucoes" className="btn-secondary rolling-trigger">
            <RollingText text="Explorar soluções" />
          </a>
        </div>

        {/* Ticker */}
        <div style={{ width: '100%', maxWidth: '760px' }}>
          <p
            style={{
              fontSize: '12px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--text-dimmed)',
              marginBottom: '18px',
            }}
          >
            Ecossistema completo de tecnologia
          </p>
          <div className="ticker-x-wrapper">
            <div className="ticker-x-track">
              {[...PARTNER_LOGOS, ...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, index) => (
                <img
                  key={`${logo.name}-${index}`}
                  src={logo.src}
                  alt={logo.name}
                  style={{
                    height: '30px',
                    width: 'auto',
                    objectFit: 'contain',
                    opacity: 0.72,
                    filter: 'brightness(1.05)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
