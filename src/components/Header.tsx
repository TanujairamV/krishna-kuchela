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
  0% { transform: scale(0.75); }
  55% { transform: scale(1.18); }
  100% { transform: scale(1); }
`;

type MobileSection = 'home' | 'products' | 'location';

/* ---------- Top bar ---------- */

const SiteHeader = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(250, 245, 236, 0.96);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  padding-top: env(safe-area-inset-top);

  @media (max-width: 599px) {
    box-shadow: 0 2px 12px rgba(36, 23, 14, 0.06);
  }
`;

const HeaderInner = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
  padding-block: 0.45rem;
  min-height: ${({ theme }) => theme.layout.headerHeight};

  @media (max-width: 599px) {
    flex-wrap: nowrap;
    min-height: 60px;
    padding-inline: 0.85rem;
    padding-block: 0.45rem;
    gap: 0.6rem;
  }
`;

const BrandLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  min-width: 0;
  flex: 1 1 auto;

  @media (min-width: 600px) {
    flex: 0 0 auto;
  }
`;

const BrandLogo = styled.img`
  height: 44px;
  width: 44px;
  flex-shrink: 0;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: ${({ theme }) => theme.shadows.sm};

  @media (max-width: 599px) {
    height: 40px;
    width: 40px;
  }
`;

const BrandText = styled.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
`;

const BrandName = styled.span<{ $tamil: boolean }>`
  font-family: ${({ theme, $tamil }) =>
    $tamil ? `'Noto Serif Tamil', ${theme.fonts.serif}` : theme.fonts.serif};
  font-size: 1.1rem;
  font-weight: 700;
  line-height: ${({ $tamil }) => ($tamil ? 1.45 : 1.15)};
  color: ${({ theme }) => theme.colors.terracotta};

  @media (max-width: 599px) {
    font-size: ${({ $tamil }) => ($tamil ? '0.84rem' : '0.98rem')};
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }
`;

const BrandSub = styled.span`
  font-family: ${({ theme }) => theme.fonts.tamil};
  font-size: 0.74rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.inkMuted};

  @media (max-width: 599px) {
    font-size: 0.66rem;
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }
`;

/* ---------- Desktop & tablet nav ---------- */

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
  gap: 0.45rem;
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
  box-shadow: 0 1px 4px rgba(36, 23, 14, 0.05);
`;

const LanguageOption = styled.button<{ $active: boolean }>`
  min-height: 32px;
  padding: 0.2rem 0.56rem;
  border: 0;
  border-radius: 999px;
  background: ${({ theme, $active }) =>
    $active ? theme.colors.terracotta : 'transparent'};
  color: ${({ theme, $active }) =>
    $active ? '#fffdf8' : theme.colors.inkMuted};
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.76rem;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease;

  @media (max-width: 599px) {
    min-height: 30px;
    padding: 0.18rem 0.52rem;
    font-size: 0.72rem;
  }
`;

const LanguageDivider = styled.span`
  color: ${({ theme }) => theme.colors.border};
  font-size: 0.72rem;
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

  /* Mobile uses the bottom bar cart button instead */
  @media (max-width: 599px) {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    &:hover {
      transform: none;
    }
  }
`;

const CartLabel = styled.span`
  display: none;

  @media (min-width: 600px) {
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
  display: none;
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

  /* Tablet only: mobile uses continuous scroll + bottom bar */
  @media (min-width: 600px) and (max-width: 899px) {
    display: inline-flex;
  }
`;

const MenuBar = styled.span<{ $open: boolean; $index: number }>`
  width: 20px;
  height: 2px;
  background-color: ${({ theme }) => theme.colors.ink};
  border-radius: 2px;
  transition: transform 0.2s ease, opacity 0.2s ease;

  ${({ $open, $index }) =>
    $open && $index === 0 && 'transform: translateY(7px) rotate(45deg);'}
  ${({ $open, $index }) => $open && $index === 1 && 'opacity: 0;'}
  ${({ $open, $index }) =>
    $open && $index === 2 && 'transform: translateY(-7px) rotate(-45deg);'}
`;

const TabletMenuDrawer = styled.div`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  padding-block: 1rem 1.35rem;
  box-shadow: ${({ theme }) => theme.shadows.md};
  display: none;

  &[data-open='true'] {
    display: block;
  }

  @media (max-width: 599px), (min-width: 900px) {
    display: none !important;
  }
`;

const TabletNav = styled(Container)`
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

const TabletCta = styled(WhatsAppButton)`
  margin-top: 0.75rem;
`;

/* ---------- Native Android Material 3 Bottom Navigation Bar (mobile) ---------- */

const BottomBar = styled.nav`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 120;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  align-items: center;
  gap: 0.1rem;
  padding: 0.42rem 0.35rem max(0.5rem, env(safe-area-inset-bottom));
  background-color: rgba(255, 253, 248, 0.97);
  backdrop-filter: blur(16px);
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: 0 -4px 20px rgba(36, 23, 14, 0.08);
  user-select: none;
  -webkit-tap-highlight-color: transparent;

  @media (min-width: 600px) {
    display: none;
  }
`;

const sharedNavItemStyles = css<{ $active?: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-width: 0;
  padding: 0.15rem 0.1rem;
  border: 0;
  background: transparent;
  color: ${({ theme, $active }) =>
    $active ? theme.colors.terracotta : theme.colors.inkMuted};
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.66rem;
  font-weight: ${({ $active }) => ($active ? 700 : 600)};
  line-height: 1.15;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: color 0.18s ease;

  &:active span[data-pill] {
    transform: scale(0.92);
  }
`;

const BottomNavLink = styled.a<{ $active?: boolean }>`
  ${sharedNavItemStyles}
`;

const BottomNavButton = styled.button<{ $active?: boolean }>`
  ${sharedNavItemStyles}
`;

const IconPill = styled.span<{ $active?: boolean; $variant?: 'default' | 'whatsapp' }>`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 30px;
  border-radius: 999px;
  transition: background-color 0.2s cubic-bezier(0.2, 0, 0, 1),
    transform 0.14s ease, color 0.18s ease;

  ${({ theme, $active, $variant = 'default' }) => {
    if ($variant === 'whatsapp') {
      return css`
        background: ${theme.colors.leaf};
        color: #ffffff;
        box-shadow: 0 3px 10px rgba(31, 110, 67, 0.28);
      `;
    }
    if ($active) {
      return css`
        background: ${theme.colors.terracottaSoft};
        color: ${theme.colors.terracotta};
      `;
    }
    return css`
      background: transparent;
      color: ${theme.colors.inkMuted};
    `;
  }}
`;

const NavLabel = styled.span<{ $whatsapp?: boolean }>`
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: ${({ theme, $whatsapp }) => ($whatsapp ? theme.colors.leafDark : 'inherit')};
`;

const BottomBadge = styled.span`
  position: absolute;
  top: -3px;
  right: 3px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 0.28rem;
  border-radius: 999px;
  font-size: 0.62rem;
  font-weight: 700;
  line-height: 1;
  background: ${({ theme }) => theme.colors.terracotta};
  color: #fffdf8;
  border: 1.5px solid ${({ theme }) => theme.colors.surface};
  animation: ${badgePop} 0.28s ease;
`;

const navLinks = [
  { href: '#products', label: 'products' },
  { href: '#about', label: 'about' },
  { href: '#recipes', label: 'recipes' },
  { href: '#contact', label: 'contact' },
  { href: '#location', label: 'location' },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<MobileSection>('home');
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

  useEffect(() => {
    function updateActiveSection() {
      const scrollY = window.scrollY;
      const locationEl = document.getElementById('location');
      const productsEl = document.getElementById('products');

      if (locationEl) {
        const locTop = locationEl.getBoundingClientRect().top + scrollY;
        const nearBottom =
          scrollY + window.innerHeight >= document.documentElement.scrollHeight - 120;
        if (nearBottom || scrollY + 220 >= locTop) {
          setActiveSection('location');
          return;
        }
      }

      if (productsEl) {
        const prodTop = productsEl.getBoundingClientRect().top + scrollY;
        if (scrollY + 180 >= prodTop) {
          setActiveSection('products');
          return;
        }
      }

      setActiveSection('home');
    }

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  return (
    <>
      <SiteHeader id="site-header">
        <HeaderInner>
          <BrandLink href="#top" aria-label={t('home', { brand })}>
            <BrandLogo src="/logo.png" alt={t('home', { brand })} height={44} />
            <BrandText>
              <BrandName $tamil={lang === 'ta'}>{brand}</BrandName>
              <BrandSub>{lang === 'ta' ? BRAND_NAME : BRAND_NAME_TA}</BrandSub>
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
              aria-controls="tablet-menu"
              aria-label={t('toggleNavigation')}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <MenuBar $open={menuOpen} $index={0} />
              <MenuBar $open={menuOpen} $index={1} />
              <MenuBar $open={menuOpen} $index={2} />
            </MenuToggle>
          </HeaderActions>
        </HeaderInner>

        <TabletMenuDrawer id="tablet-menu" data-open={menuOpen}>
          <TabletNav as="nav" aria-label={t('primaryNavigation')}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {t(link.label)}
              </a>
            ))}
            <TabletCta
              href={waUrl}
              $fullWidth
              onClick={() => setMenuOpen(false)}
              {...externalProps}
            >
              <WhatsAppIcon />
              <span>{t('orderOnWhatsApp')}</span>
            </TabletCta>
          </TabletNav>
        </TabletMenuDrawer>
      </SiteHeader>

      {/* Native Android Material 3 bottom navigation bar (mobile only) */}
      <BottomBar aria-label={t('mobileNavigation')}>
        <BottomNavLink
          href="#top"
          $active={activeSection === 'home'}
          aria-current={activeSection === 'home' ? 'location' : undefined}
        >
          <IconPill data-pill $active={activeSection === 'home'}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill={activeSection === 'home' ? 'currentColor' : 'none'}
              fillOpacity={activeSection === 'home' ? '0.16' : '0'}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5" />
            </svg>
          </IconPill>
          <NavLabel>{t('homeTab')}</NavLabel>
        </BottomNavLink>

        <BottomNavLink
          href="#products"
          $active={activeSection === 'products'}
          aria-current={activeSection === 'products' ? 'location' : undefined}
        >
          <IconPill data-pill $active={activeSection === 'products'}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
          </IconPill>
          <NavLabel>{t('shopTab')}</NavLabel>
        </BottomNavLink>

        <BottomNavLink
          href="#location"
          $active={activeSection === 'location'}
          aria-current={activeSection === 'location' ? 'location' : undefined}
          aria-label={t('locationTitle')}
        >
          <IconPill data-pill $active={activeSection === 'location'}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill={activeSection === 'location' ? 'currentColor' : 'none'}
              fillOpacity={activeSection === 'location' ? '0.16' : '0'}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </IconPill>
          <NavLabel>{t('locationTab')}</NavLabel>
        </BottomNavLink>

        <BottomNavButton
          type="button"
          onClick={openCart}
          $active={totalItems > 0}
          aria-label={t('openCart', {
            count: totalItems,
            items: t(totalItems === 1 ? 'item' : 'items'),
          })}
        >
          <IconPill data-pill $active={totalItems > 0}>
            <svg
              width="20"
              height="20"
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
            {totalItems > 0 && <BottomBadge key={totalItems}>{totalItems}</BottomBadge>}
          </IconPill>
          <NavLabel>{t('cart')}</NavLabel>
        </BottomNavButton>

        <BottomNavLink
          href={waUrl}
          {...externalProps}
          aria-label={t('orderOnWhatsApp')}
        >
          <IconPill data-pill $variant="whatsapp">
            <WhatsAppIcon />
          </IconPill>
          <NavLabel $whatsapp>{t('whatsapp')}</NavLabel>
        </BottomNavLink>
      </BottomBar>
    </>
  );
}
