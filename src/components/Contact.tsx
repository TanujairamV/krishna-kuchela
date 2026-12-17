import styled from 'styled-components';
import {
  BRAND_NAME,
  BRAND_NAME_TA,
  buildWhatsAppUrl,
} from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import {
  Container,
  Eyebrow,
  Reveal,
  Section,
  WhatsAppButton,
  WhatsAppIcon,
} from './shared';

const ContactSection = styled(Section)`
  padding-top: 1.5rem;
`;

const ContactCard = styled.div`
  display: grid;
  gap: 1.75rem;
  background: ${({ theme }) => theme.colors.surface};
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: 1.75rem 1.4rem;
  box-shadow: ${({ theme }) => theme.shadows.md};

  @media (min-width: 640px) {
    padding: 2.5rem;
  }

  @media (min-width: 900px) {
    grid-template-columns: 1.35fr 0.85fr;
    align-items: center;
    gap: 2.5rem;
  }
`;

const ContactInfo = styled.div`
  h2 {
    font-size: clamp(1.6rem, 3vw, 2.15rem);
  }
`;

const ContactLead = styled.p`
  color: ${({ theme }) => theme.colors.inkMuted};
  max-width: 54ch;
`;

const ContactDetails = styled.dl`
  display: grid;
  gap: 1.1rem;
  margin: 1.25rem 0 0;

  dt {
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: ${({ theme }) => theme.colors.terracotta};
    margin-bottom: 0.2rem;
  }

  dd {
    margin: 0;
    color: ${({ theme }) => theme.colors.inkMuted};
    font-size: 0.95rem;
  }
`;

const ContactCtaBox = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: ${({ theme }) => theme.colors.bgAlt};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 1.5rem;
  text-align: center;
`;

const CtaTitle = styled.p`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.35rem;
`;

const CtaNote = styled.p`
  font-size: 0.92rem;
  color: ${({ theme }) => theme.colors.inkMuted};
  margin-bottom: 1.25rem;
`;

export function Contact() {
  const { lang, t } = useLanguage();
  const brand = lang === 'ta' ? BRAND_NAME_TA : BRAND_NAME;
  const waUrl = buildWhatsAppUrl(t('greeting'));
  const externalProps = waUrl.startsWith('http')
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <ContactSection id="contact">
      <Container>
        <Reveal>
          <ContactCard>
            <ContactInfo>
              <Eyebrow>{t('getInTouch')}</Eyebrow>
              <h2>{t('orderDirect')}</h2>
              <ContactLead>{t('contactLead', { brand })}</ContactLead>

              <ContactDetails>
                <div>
                  <dt>{t('deliveryArea')}</dt>
                  <dd>{t('deliveryDetails')}</dd>
                </div>
                <div>
                  <dt>{t('supportHours')}</dt>
                  <dd>{t('supportDetails')}</dd>
                </div>
              </ContactDetails>
            </ContactInfo>

            <ContactCtaBox>
              <CtaTitle>{t('readyToOrder')}</CtaTitle>
              <CtaNote>{t('contactCtaNote')}</CtaNote>
              <WhatsAppButton
                href={waUrl}
                $size="lg"
                $fullWidth
                {...externalProps}
              >
                <WhatsAppIcon />
                <span>{t('messageOnWhatsApp')}</span>
              </WhatsAppButton>
            </ContactCtaBox>
          </ContactCard>
        </Reveal>
      </Container>
    </ContactSection>
  );
}
