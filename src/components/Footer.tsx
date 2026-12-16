import styled from 'styled-components';
import { BRAND_NAME, BRAND_NAME_TA } from '../data/products';
import { Container } from './shared';

const SiteFooter = styled.footer`
  background-color: ${({ theme }) => theme.colors.footerBg};
  color: ${({ theme }) => theme.colors.footerText};
  padding-block: 2.25rem;
`;

const FooterInner = styled(Container)`
  display: flex;
  flex-direction: column;
  gap: 1.35rem;

  @media (min-width: 900px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

const FooterTitle = styled.p`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1.2rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.brassLight};
  margin-bottom: 0.25rem;
`;

const FooterTamil = styled.span`
  font-family: ${({ theme }) => theme.fonts.tamil};
  font-size: 0.92em;
  font-weight: 500;
`;

const FooterCopy = styled.p`
  font-size: 0.88rem;
  color: ${({ theme }) => theme.colors.footerMuted};
  margin-bottom: 0;
`;

const FooterLinks = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 1.4rem;

  a {
    font-size: 0.92rem;
    color: ${({ theme }) => theme.colors.footerText};
    text-decoration: none;

    &:hover {
      color: ${({ theme }) => theme.colors.brassLight};
      text-decoration: underline;
    }
  }
`;

const BackToTop = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  align-self: flex-start;
  padding: 0.5rem 0.95rem;
  border-radius: 999px;
  border: 1px solid rgba(229, 183, 93, 0.45);
  color: ${({ theme }) => theme.colors.brassLight};
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 600;

  &:hover {
    background-color: rgba(229, 183, 93, 0.14);
  }

  @media (min-width: 900px) {
    align-self: center;
  }
`;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <SiteFooter>
      <FooterInner>
        <div>
          <FooterTitle>
            {BRAND_NAME}{' '}
            <FooterTamil lang="ta">({BRAND_NAME_TA})</FooterTamil>
          </FooterTitle>
          <FooterCopy>
            &copy; {year} {BRAND_NAME}. All rights reserved.
          </FooterCopy>
          {/* TODO: Add FSSAI registration number once issued */}
        </div>

        <FooterLinks aria-label="Footer navigation">
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#recipes">Recipes</a>
          <a href="#contact">Contact</a>
        </FooterLinks>

        <BackToTop href="#top" aria-label="Back to top">
          <span>Back to top</span>
          <span aria-hidden="true">&uarr;</span>
        </BackToTop>
      </FooterInner>
    </SiteFooter>
  );
}
