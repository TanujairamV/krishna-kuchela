import { useEffect, useRef, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';
import { useCart } from '../context/CartContext';
import {
  BRAND_NAME,
  BRAND_NAME_TA,
  WHATSAPP_GREETING,
  buildWhatsAppUrl,
} from '../data/products';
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
  gap: 0.75rem;
  min-height: ${({ theme }) => theme.layout.headerHeight};
`;

const BrandLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  flex-shrink: 0;
  min-width: 0;
`;

const BrandLogo = styled.img`
  height: 44px;
  width: auto;
  border-radius: 10px;
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

const BrandText = styled.span`
  display: flex;
  flex-direction: column;
`;

const BrandName = styled.span`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.15;
  color: ${({ theme }) => theme.colors.terracotta};

  @media (min-width: 480px) {
    font-size: 1.15rem;
  }
`;

const BrandSub = styled.span`
  font-family: ${({ theme }) => theme.fonts.tamil};
  font-size: 0.74rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.inkMuted};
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
  gap: 0.55rem;
  flex-shrink: 0;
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
  { href: '#products', label: 'Products' },
  { href: '#about', label: 'About' },
  { href: '#recipes', label: 'Recipes' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { totalItems, openCart } = useCart();
  const waUrl = buildWhatsAppUrl(WHATSAPP_GREETING);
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
        <BrandLink href="#top" aria-label={`${BRAND_NAME} home`}>
          <BrandLogo src="/logo.png" alt={`${BRAND_NAME} logo`} height={44} />
          <BrandText>
            <BrandName>{BRAND_NAME}</BrandName>
            <BrandSub lang="ta">{BRAND_NAME_TA}</BrandSub>
          </BrandText>
        </BrandLink>

        <DesktopNav aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </DesktopNav>

        <HeaderActions>
          <CartButton
            type="button"
            $hasItems={totalItems > 0}
            onClick={openCart}
            aria-label={`Open cart, ${totalItems} ${
              totalItems === 1 ? 'item' : 'items'
            }`}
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
            <CartLabel>Cart</CartLabel>
            <CartCountBadge key={totalItems} $active={totalItems > 0}>
              {totalItems}
            </CartCountBadge>
          </CartButton>

          <HeaderCta href={waUrl} $size="sm" {...externalProps}>
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </HeaderCta>

          <MenuToggle
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <MenuBar $open={menuOpen} $index={0} />
            <MenuBar $open={menuOpen} $index={1} />
            <MenuBar $open={menuOpen} $index={2} />
          </MenuToggle>
        </HeaderActions>
      </HeaderInner>

      <MobileMenuDrawer id="mobile-menu" hidden={!menuOpen}>
        <MobileNav as="nav" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <MobileCta
            href={waUrl}
            $fullWidth
            onClick={() => setMenuOpen(false)}
            {...externalProps}
          >
            <WhatsAppIcon />
            <span>Order on WhatsApp</span>
          </MobileCta>
        </MobileNav>
      </MobileMenuDrawer>
    </SiteHeader>
  );
}
