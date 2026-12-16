import styled from 'styled-components';
import { BRAND_NAME, BRAND_NAME_TA } from '../data/products';
import { Container, Eyebrow, Reveal, Section } from './shared';

const AboutSection = styled(Section)`
  background-color: ${({ theme }) => theme.colors.bgAlt};
  border-block: 1px solid ${({ theme }) => theme.colors.border};
`;

const AboutCard = styled.div`
  max-width: 820px;
  margin-inline: auto;
  background: ${({ theme }) => theme.colors.surface};
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: 2rem 1.5rem;
  box-shadow: ${({ theme }) => theme.shadows.sm};

  h2 {
    font-size: clamp(1.65rem, 3vw, 2.2rem);
    margin-bottom: 1.15rem;
  }

  @media (min-width: 640px) {
    padding: 2.75rem 2.5rem;
  }
`;

const AboutCopy = styled.div`
  p {
    color: ${({ theme }) => theme.colors.inkMuted};
    font-size: 1.02rem;

    &:last-child {
      margin-bottom: 0;
    }
  }
`;

export function About() {
  return (
    <AboutSection id="about">
      <Container>
        <Reveal>
          <AboutCard>
            <Eyebrow>About Us</Eyebrow>
            <h2>A Family Kitchen Rooted in Tamil Tradition</h2>
            <AboutCopy>
              <p>
                {BRAND_NAME} (<span lang="ta">{BRAND_NAME_TA}</span>) is a
                family-run South Indian small business built around honest,
                traditional grains. Inspired by the timeless story of Krishna
                and Kuchela, we honour the spirit of giving wholesome food with
                sincerity and warmth.
              </p>
              <p>
                We source clean millets and heritage Tamil rice varieties to
                prepare small batches of ragi, pearl, sorghum, wheat, and
                Mapillai Samba flakes alongside millet rava, Karupu Kavuni rice,
                and foxtail flour—packed fresh in convenient 250 g pouches.
              </p>
              <p>
                We keep ordering personal and simple: you connect directly with
                our family on WhatsApp, and we make sure every pack reaches your
                kitchen fresh and ready to cook.
              </p>
            </AboutCopy>
          </AboutCard>
        </Reveal>
      </Container>
    </AboutSection>
  );
}
