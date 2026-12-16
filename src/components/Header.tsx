import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import {
  BRAND_NAME,
  BRAND_NAME_TA,
  WHATSAPP_GREETING,
  buildWhatsAppUrl,
} from '../data/products';
import { Container, WhatsAppButton, WhatsAppIcon } from './shared';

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
  gap: 1rem;
  min-height: ${({ theme }) => theme.layout.headerHeight};
`;

const BrandLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  text-decoration: none;
  flex-shrink: 0;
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
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.15;
  color: ${({ theme }) => theme.colors.terracotta};
`;

const BrandSub = styled.span`
  font-family: ${({ theme }) => theme.fonts.tamil};
  font-size: 0.76rem;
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
  gap: 0.65rem;
`;

const HeaderCta = styled(WhatsAppButton)`
  display: none;

  @media (min-width: 900px) {
    display: inline-flex;
  }
`;

const MenuToggle = styled.button`
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 44px;
  height: 44px;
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
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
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
          <HeaderCta href={waUrl} $size="sm" {...externalProps}>
            <WhatsAppIcon />
            <span>Order on WhatsApp</span>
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
