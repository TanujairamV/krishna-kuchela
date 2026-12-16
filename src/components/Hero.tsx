import styled from 'styled-components';
import {
  BRAND_NAME,
  WHATSAPP_GREETING,
  buildWhatsAppUrl,
} from '../data/products';
import {
  Container,
  Eyebrow,
  OutlineButton,
  WhatsAppButton,
  WhatsAppIcon,
} from './shared';

const HeroSection = styled.section`
  padding-block: 2.25rem 3rem;
  background: radial-gradient(
      circle at 85% 20%,
      rgba(229, 183, 93, 0.2),
      transparent 48%
    ),
    ${({ theme }) => theme.colors.bg};

  @media (min-width: 900px) {
    padding-block: 3.25rem 4rem;
  }
`;

const HeroGrid = styled(Container)`
  display: grid;
  gap: 2rem;
  align-items: center;

  @media (min-width: 900px) {
    grid-template-columns: 1.05fr 0.95fr;
    gap: 3rem;
  }
`;

const HeroContent = styled.div`
  h1 {
    font-size: clamp(2rem, 4.6vw, 3.05rem);
    line-height: 1.15;
    margin-bottom: 1rem;
  }
`;

const StoryText = styled.p`
  font-size: 1.04rem;
  color: ${({ theme }) => theme.colors.inkMuted};
  max-width: 56ch;
  margin-bottom: 1rem;
`;

const StoryLine = styled.p`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-style: italic;
  font-weight: 600;
  font-size: 1.12rem;
  color: ${({ theme }) => theme.colors.terracotta};
  margin-bottom: 1.55rem;
`;

const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
`;

const StoryCard = styled.div`
  padding: 0.65rem;
  border-radius: ${({ theme }) => theme.radii.lg};
  border: 1.5px solid ${({ theme }) => theme.colors.brassLight};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.md};
`;

const StoryInnerFrame = styled.div`
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};

  img {
    width: 100%;
    height: auto;
    display: block;
  }
`;

const HighlightsSection = styled.section`
  background-color: ${({ theme }) => theme.colors.bgAlt};
  border-block: 1px solid ${({ theme }) => theme.colors.border};
  padding-block: 2rem;
`;

const HighlightsGrid = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1.25rem;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 900px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

const HighlightItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  background: ${({ theme }) => theme.colors.surface};
  padding: 1.1rem;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.border};

  h2 {
    font-size: 1.02rem;
    margin-bottom: 0.25rem;
  }

  p {
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.inkMuted};
    margin-bottom: 0;
  }
`;

const HighlightBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.terracottaSoft};
  color: ${({ theme }) => theme.colors.terracotta};
  font-family: ${({ theme }) => theme.fonts.serif};
  font-weight: 700;
  font-size: 0.85rem;
  border: 1px solid rgba(140, 45, 25, 0.22);
`;

const highlights = [
  {
    number: '01',
    title: 'Fresh Small Batches',
    body: 'Prepared and packed weekly so every 250 g pouch opens fresh and aromatic.',
  },
  {
    number: '02',
    title: 'Pure Grain Only',
    body: 'No artificial whitening, oil polish, or chemical preservatives.',
  },
  {
    number: '03',
    title: '10 Traditional Varieties',
    body: 'Millet flakes, rava, heirloom rice, and foxtail flour for daily cooking.',
  },
  {
    number: '04',
    title: 'Simple WhatsApp Orders',
    body: 'Tap + to add packs to your cart, review your list, and send one WhatsApp order.',
  },
];

export function Hero() {
  const waUrl = buildWhatsAppUrl(WHATSAPP_GREETING);
  const externalProps = waUrl.startsWith('http')
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <>
      <HeroSection>
        <HeroGrid>
          <HeroContent>
            <Eyebrow>Our Story</Eyebrow>
            <h1>A Humble Bundle of Aval, Blessed by Devotion</h1>
            <StoryText>
              Years after their childhood days together, Kuchela, a poor
              village scholar, journeyed to the golden city of Dwaraka to visit
              his dear friend, Lord Krishna. Having no grand riches to bring, he
              carried only a humble cloth bundle of aval. Krishna welcomed
              Kuchela with warm affection, happily untied the modest bundle, and
              ate the aval with pure delight. When Kuchela returned home, he
              found his simple cottage blessed with lasting abundance and
              prosperity. At {BRAND_NAME}, this timeless story inspires every
              wholesome pack we share with you.
            </StoryText>
            <StoryLine>Aval offered with love</StoryLine>
            <HeroActions>
              <WhatsAppButton href={waUrl} $size="lg" {...externalProps}>
                <WhatsAppIcon />
                <span>Order on WhatsApp</span>
              </WhatsAppButton>
              <OutlineButton href="#products" $size="lg">
                View products
              </OutlineButton>
            </HeroActions>
          </HeroContent>

          <StoryCard>
            <StoryInnerFrame>
              <img
                src="/story.png"
                alt="Traditional illustration of Kuchela offering a humble bundle of aval to Lord Krishna in Dwaraka"
                decoding="async"
              />
            </StoryInnerFrame>
          </StoryCard>
        </HeroGrid>
      </HeroSection>

      <HighlightsSection aria-label={`Why choose ${BRAND_NAME}`}>
        <Container>
          <HighlightsGrid>
            {highlights.map((item) => (
              <HighlightItem key={item.number}>
                <HighlightBadge aria-hidden="true">{item.number}</HighlightBadge>
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.body}</p>
                </div>
              </HighlightItem>
            ))}
          </HighlightsGrid>
        </Container>
      </HighlightsSection>
    </>
  );
}
