import styled from 'styled-components';
import {
  BRAND_NAME,
  WHATSAPP_GREETING,
  buildWhatsAppUrl,
} from '../data/products';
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
  const waUrl = buildWhatsAppUrl(WHATSAPP_GREETING);
  const externalProps = waUrl.startsWith('http')
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <ContactSection id="contact">
      <Container>
        <Reveal>
          <ContactCard>
            <ContactInfo>
              <Eyebrow>Get in Touch</Eyebrow>
              <h2>Order Directly on WhatsApp</h2>
              <ContactLead>
                Have a question about our millet flakes, rava, rice, or flour,
                or want to place a mixed family order with {BRAND_NAME}? Message
                us directly and we will be glad to help.
              </ContactLead>

              <ContactDetails>
                <div>
                  <dt>Delivery Area</dt>
                  <dd>
                    Local delivery in Chennai (Adyar, Mylapore, T. Nagar,
                    Velachery, Tambaram &amp; nearby areas) and courier dispatch
                    across Tamil Nadu.
                  </dd>
                </div>
                <div>
                  <dt>Order &amp; Support Hours</dt>
                  <dd>
                    Monday to Saturday, 9:00 AM – 7:00 PM IST. Messages sent
                    after hours or on Sundays are answered the next working
                    morning.
                  </dd>
                </div>
              </ContactDetails>
            </ContactInfo>

            <ContactCtaBox>
              <CtaTitle>Ready to order fresh packs?</CtaTitle>
              <CtaNote>
                Tap below to start a WhatsApp chat with our family team.
              </CtaNote>
              <WhatsAppButton
                href={waUrl}
                $size="lg"
                $fullWidth
                {...externalProps}
              >
                <WhatsAppIcon />
                <span>Message on WhatsApp</span>
              </WhatsAppButton>
            </ContactCtaBox>
          </ContactCard>
        </Reveal>
      </Container>
    </ContactSection>
  );
}
