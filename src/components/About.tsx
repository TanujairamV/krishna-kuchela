import styled from 'styled-components';
import { BRAND_NAME, BRAND_NAME_TA } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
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
  const { lang, t } = useLanguage();
  const brand = lang === 'ta' ? BRAND_NAME_TA : BRAND_NAME;

  return (
    <AboutSection id="about">
      <Container>
        <Reveal>
          <AboutCard>
            <Eyebrow>{t('aboutUs')}</Eyebrow>
            <h2>{t('aboutTitle')}</h2>
            <AboutCopy>
              <p>{t('aboutFirst', { brand })}</p>
              <p>{t('aboutSecond')}</p>
              <p>{t('aboutThird')}</p>
            </AboutCopy>
          </AboutCard>
        </Reveal>
      </Container>
    </AboutSection>
  );
}
