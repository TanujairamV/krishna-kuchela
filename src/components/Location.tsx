import styled from 'styled-components';
import {
  BRAND_NAME,
  BRAND_NAME_TA,
  STORE_LOCATION_URL,
} from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { Container, Eyebrow, Reveal, Section } from './shared';

const LocationSection = styled(Section)`
  padding-top: 0.5rem;
  padding-bottom: 3rem;

  @media (max-width: 599px) {
    padding-top: 0.25rem;
    padding-bottom: 2rem;
  }
`;

const LocationCard = styled.div`
  display: grid;
  gap: 1.5rem;
  background: ${({ theme }) => theme.colors.surface};
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: 1.75rem 1.4rem;
  box-shadow: ${({ theme }) => theme.shadows.md};

  @media (min-width: 640px) {
    padding: 2.35rem 2.5rem;
  }

  @media (min-width: 900px) {
    grid-template-columns: 1.35fr 0.85fr;
    align-items: center;
    gap: 2.5rem;
  }
`;

const LocationInfo = styled.div`
  h2 {
    font-size: clamp(1.55rem, 3vw, 2.1rem);
  }
`;

const LocationLead = styled.p`
  color: ${({ theme }) => theme.colors.inkMuted};
  max-width: 54ch;
  margin-bottom: 0;
`;

const MapActionBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: ${({ theme }) => theme.colors.bgAlt};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 1.5rem 1.35rem;
`;

const PinBadge = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.terracottaSoft};
  color: ${({ theme }) => theme.colors.terracotta};
  border: 1.5px solid rgba(140, 45, 25, 0.22);
  margin-bottom: 0.85rem;
`;

const MapTitle = styled.p`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1.18rem;
  font-weight: 700;
  margin-bottom: 0.3rem;
`;

const MapNote = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.inkMuted};
  margin-bottom: 1.15rem;
`;

const MapButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.88rem 1.45rem;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.terracotta};
  color: #fffdf8;
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.98rem;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 4px 14px rgba(140, 45, 25, 0.24);
  transition: background-color 0.18s ease, transform 0.14s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.terracottaDark};
    transform: translateY(-1px);
  }

  &:active {
    transform: scale(0.98);
  }

  @media (prefers-reduced-motion: reduce) {
    &:hover,
    &:active {
      transform: none;
    }
  }
`;

export function Location() {
  const { lang, t } = useLanguage();
  const brand = lang === 'ta' ? BRAND_NAME_TA : BRAND_NAME;

  return (
    <LocationSection id="location">
      <Container>
        <Reveal>
          <LocationCard>
            <LocationInfo>
              <Eyebrow>{t('visitUs')}</Eyebrow>
              <h2>{t('locationTitle')}</h2>
              <LocationLead>{t('locationLead', { brand })}</LocationLead>
            </LocationInfo>

            <MapActionBox>
              <PinBadge aria-hidden="true">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </PinBadge>
              <MapTitle>{t('locationCardTitle')}</MapTitle>
              <MapNote>{t('locationCardHint')}</MapNote>
              <MapButton
                href={STORE_LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="3 11 22 2 13 21 11 13 3 11" />
                </svg>
                <span>{t('openGoogleMaps')}</span>
              </MapButton>
            </MapActionBox>
          </LocationCard>
        </Reveal>
      </Container>
    </LocationSection>
  );
}
