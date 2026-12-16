import styled from 'styled-components';
import { Container, Eyebrow, Reveal, Section, SectionHeader } from './shared';

const StepsGrid = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1.35rem;

  @media (min-width: 900px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const StepCard = styled.li`
  position: relative;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 1.5rem 1.35rem;
  box-shadow: ${({ theme }) => theme.shadows.sm};

  h3 {
    font-size: 1.15rem;
  }

  p {
    font-size: 0.94rem;
    color: ${({ theme }) => theme.colors.inkMuted};
    margin-bottom: 0;
  }
`;

const StepNumber = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.terracotta};
  color: #fffdf8;
  font-family: ${({ theme }) => theme.fonts.serif};
  font-weight: 700;
  font-size: 1.05rem;
  margin-bottom: 0.9rem;
`;

export function HowToOrder() {
  return (
    <Section id="how-to-order">
      <Container>
        <Reveal>
          <SectionHeader>
            <Eyebrow>Easy Ordering</Eyebrow>
            <h2>How to Order in 3 Simple Steps</h2>
          </SectionHeader>

          <StepsGrid>
            <StepCard>
              <StepNumber>1</StepNumber>
              <h3>Choose Your Variety</h3>
              <p>
                Browse our ten 250 g varieties above—from millet flakes and rava
                to heirloom rice and foxtail flour.
              </p>
            </StepCard>
            <StepCard>
              <StepNumber>2</StepNumber>
              <h3>Send Your Cart List</h3>
              <p>
                Use <strong>+</strong> and <strong>&minus;</strong> to add your
                packs, then tap <strong>Checkout on WhatsApp</strong> with your
                full item list ready to send.
              </p>
            </StepCard>
            <StepCard>
              <StepNumber>3</StepNumber>
              <h3>Confirm &amp; Receive</h3>
              <p>
                We reply during business hours to confirm stock, share order
                details, and arrange fresh delivery.
              </p>
            </StepCard>
          </StepsGrid>
        </Reveal>
      </Container>
    </Section>
  );
}
