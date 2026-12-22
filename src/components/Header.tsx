import { useEffect, useRef, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';
import { useCart } from '../context/CartContext';
import {
  BRAND_NAME,
  BRAND_NAME_TA,
  buildWhatsAppUrl,
} from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { Container, WhatsAppButton, WhatsAppIcon } from './shared';

const badgePop = keyframes`
  0% { transform: scale(0.8); }
  50% { transform: scale(1.18); }
  100% { transform: scale(1); }
`;

const SiteHeader = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(250, 245, 236, 0.94);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const HeaderInner = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
  padding-block: 0.4rem;
  min-height: ${({ theme }) => theme.layout.headerHeight};
`;

const BrandLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  flex: 1 0 auto;

  @media (max-width: 599px) {
    flex: 0 0 100%;
  }

  @media (max-width: 479px) {
    gap: 0.4rem;
  }
`;

const BrandLogo = styled.img`
  height: 44px;
  width: auto;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: ${({ theme }) => theme.shadows.sm};

  @media (max-width: 479px) {
    height: 44px;
  }
`;

const BrandText = styled.span`
  display: flex;
  flex-direction: column;
`;

const BrandName = styled.span<{ $tamil: boolean }>`
  font-family: ${({ theme, $tamil }) =>
    $tamil ? `'Noto Serif Tamil', ${theme.fonts.serif}` : theme.fonts.serif};
  font-size: 1.1rem;
  font-weight: 700;
  line-height: ${({ $tamil }) => ($tamil ? 1.45 : 1.15)};
  color: ${({ theme }) => theme.colors.terracotta};

  @media (max-width: 479px) {
    font-size: ${({ $tamil }) => ($tamil ? '0.95rem' : '1rem')};
  }

  @media (min-width: 480px) {
    font-size: 1.15rem;
  }
`;

const BrandSub = styled.span`
  font-family: ${({ theme }) => theme.fonts.tamil};
  font-size: 0.74rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.inkMuted};

  @media (max-width: 539px) {
    display: none;
  }
`;

const DesktopNav = styled.nav`
  display: none;
  align-items: center;
  gap: 1.75rem;

  a {
    font-size: 0.95rem;
    font-weight: 600;
    text-decoration: none;
    color: ${({ theme }) => theme.colors.ink};
    padding-block: 0.25rem;
    border-bottom: 2px solid transparent;
    transition: color 0.18s ease, border-color 0.18s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.terracotta};
      border-bottom-color: ${({ theme }) => theme.colors.brassLight};
    }
  }

  @media (min-width: 900px) {
    display: flex;
  }
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-shrink: 0;
  margin-left: auto;
`;

const LanguageToggle = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.surface};
`;

const LanguageOption = styled.button<{ $active: boolean }>`
  min-height: 34px;
  padding: 0.25rem 0.48rem;
  border: 0;
  border-radius: 999px;
  background: ${({ theme, $active }) =>
    $active ? theme.colors.terracotta : 'transparent'};
  color: ${({ theme, $active }) =>
    $active ? '#fffdf8' : theme.colors.inkMuted};
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.78rem;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
`;

const LanguageDivider = styled.span`
  color: ${({ theme }) => theme.colors.border};
  font-size: 0.75rem;
  line-height: 1;
`;

const CartButton = styled.button<{ $hasItems: boolean }>`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  height: 42px;
  padding: 0 0.75rem;
  border-radius: 999px;
  border: 1.5px solid
    ${({ theme, $hasItems }) =>
      $hasItems ? theme.colors.terracotta : theme.colors.border};
  background: ${({ theme, $hasItems }) =>
    $hasItems ? theme.colors.terracottaSoft : theme.colors.surface};
  color: ${({ theme, $hasItems }) =>
    $hasItems ? theme.colors.terracotta : theme.colors.ink};
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease,
    color 0.18s ease, transform 0.18s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.terracotta};
    background: ${({ theme }) => theme.colors.terracottaSoft};
    color: ${({ theme }) => theme.colors.terracotta};
    transform: translateY(-1px);
  }

  @media (prefers-reduced-motion: reduce) {
    &:hover {
      transform: none;
    }
  }
`;

const CartLabel = styled.span`
  display: none;

  @media (min-width: 540px) {
    display: inline;
  }
`;

const CartCountBadge = styled.span<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 0.38rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1;
  background: ${({ theme, $active }) =>
    $active ? theme.colors.terracotta : theme.colors.bgAlt};
  color: ${({ theme, $active }) => ($active ? '#fffdf8' : theme.colors.inkMuted)};
  ${({ $active }) =>
    $active &&
    css`
      animation: ${badgePop} 0.28s ease;
    `}
`;

const HeaderCta = styled(WhatsAppButton)`
  display: none;

  @media (min-width: 980px) {
    display: inline-flex;
  }
`;

const MenuToggle = styled.button`
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 42px;
  height: 42px;
  padding: 0;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.surface};
  cursor: pointer;

  @media (min-width: 900px) {
    display: none;
  }
`;

const MenuBar = styled.span<{ $open: boolean; $index: number }>`
  width: 20px;
  height: 2px;
  background-color: ${({ theme }) => theme.colors.ink};
  border-radius: 2px;
  transition: transform 0.2s ease, opacity 0.2s ease;

  ${({ $open, $index }) =>
    $open &&
    $index === 0 &&
    'transform: translateY(7px) rotate(45deg);'}
  ${({ $open, $index }) => $open && $index === 1 && 'opacity: 0;'}
  ${({ $open, $index }) =>
    $open &&
    $index === 2 &&
    'transform: translateY(-7px) rotate(-45deg);'}
`;

const MobileMenuDrawer = styled.div`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  padding-block: 1rem 1.35rem;
  box-shadow: ${({ theme }) => theme.shadows.md};

  @media (min-width: 900px) {
    display: none;
  }
`;

const MobileNav = styled(Container)`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;

  a:not(:last-child) {
    padding: 0.7rem 0.5rem;
    font-weight: 600;
    text-decoration: none;
    border-bottom: 1px solid ${({ theme }) => theme.colors.bgAlt};
  }
`;

const MobileCta = styled(WhatsAppButton)`
  margin-top: 0.75rem;
`;

const navLinks = [
  { href: '#products', label: 'products' },
  { href: '#about', label: 'about' },
  { href: '#recipes', label: 'recipes' },
  { href: '#contact', label: 'contact' },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { totalItems, openCart } = useCart();
  const { lang, setLang, t } = useLanguage();
  const brand = lang === 'ta' ? BRAND_NAME_TA : BRAND_NAME;
  const waUrl = buildWhatsAppUrl(t('greeting'));
  const externalProps = waUrl.startsWith('http')
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <SiteHeader id="site-header">
      <HeaderInner>
        <BrandLink href="#top" aria-label={t('home', { brand })}>
          <BrandLogo src="/logo.png" alt={t('home', { brand })} height={44} />
          <BrandText>
            <BrandName $tamil={lang === 'ta'}>{brand}</BrandName>
            <BrandSub lang={lang}>{lang === 'ta' ? BRAND_NAME : BRAND_NAME_TA}</BrandSub>
          </BrandText>
        </BrandLink>

        <DesktopNav aria-label={t('primaryNavigation')}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {t(link.label)}
            </a>
          ))}
        </DesktopNav>

        <HeaderActions>
          <LanguageToggle role="group" aria-label={t('languageSelection')}>
            <LanguageOption
              type="button"
              $active={lang === 'ta'}
              aria-pressed={lang === 'ta'}
              onClick={() => setLang('ta')}
            >
              தமிழ்
            </LanguageOption>
            <LanguageDivider aria-hidden="true">|</LanguageDivider>
            <LanguageOption
              type="button"
              $active={lang === 'en'}
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
            >
              EN
            </LanguageOption>
          </LanguageToggle>
          <CartButton
            type="button"
            $hasItems={totalItems > 0}
            onClick={openCart}
            aria-label={t('openCart', {
              count: totalItems,
              items: t(totalItems === 1 ? 'item' : 'items'),
            })}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <CartLabel>{t('cart')}</CartLabel>
            <CartCountBadge key={totalItems} $active={totalItems > 0}>
              {totalItems}
            </CartCountBadge>
          </CartButton>

          <HeaderCta href={waUrl} $size="sm" {...externalProps}>
            <WhatsAppIcon />
            <span>{t('whatsapp')}</span>
          </HeaderCta>

          <MenuToggle
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={t('toggleNavigation')}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <MenuBar $open={menuOpen} $index={0} />
            <MenuBar $open={menuOpen} $index={1} />
            <MenuBar $open={menuOpen} $index={2} />
          </MenuToggle>
        </HeaderActions>
      </HeaderInner>

      <MobileMenuDrawer id="mobile-menu" hidden={!menuOpen}>
        <MobileNav as="nav" aria-label={t('mobileNavigation')}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {t(link.label)}
            </a>
          ))}
          <MobileCta
            href={waUrl}
            $fullWidth
            onClick={() => setMenuOpen(false)}
            {...externalProps}
          >
            <WhatsAppIcon />
            <span>{t('orderOnWhatsApp')}</span>
          </MobileCta>
        </MobileNav>
      </MobileMenuDrawer>
    </SiteHeader>
  );
}
