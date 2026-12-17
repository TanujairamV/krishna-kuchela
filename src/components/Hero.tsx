import styled from 'styled-components';
import {
  BRAND_NAME,
  buildWhatsAppUrl,
} from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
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

  > div {
    min-width: 0;
  }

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
  { number: '01', title: 'highlightFreshTitle', body: 'highlightFreshBody' },
  { number: '02', title: 'highlightPureTitle', body: 'highlightPureBody' },
  { number: '03', title: 'highlightVarietiesTitle', body: 'highlightVarietiesBody' },
  { number: '04', title: 'highlightOrdersTitle', body: 'highlightOrdersBody' },
] as const;

export function Hero() {
  const { t } = useLanguage();
  const waUrl = buildWhatsAppUrl(t('greeting'));
  const externalProps = waUrl.startsWith('http')
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <>
      <HeroSection>
        <HeroGrid>
          <HeroContent>
            <Eyebrow>{t('ourStory')}</Eyebrow>
            <h1>{t('heroTitle')}</h1>
            <StoryText>
              {t('heroStory', { brand: BRAND_NAME })}
            </StoryText>
            <StoryLine>{t('avalWithLove')}</StoryLine>
            <HeroActions>
              <WhatsAppButton href={waUrl} $size="lg" {...externalProps}>
                <WhatsAppIcon />
                <span>{t('orderOnWhatsApp')}</span>
              </WhatsAppButton>
              <OutlineButton href="#products" $size="lg">
                {t('viewProducts')}
              </OutlineButton>
            </HeroActions>
          </HeroContent>

          <StoryCard>
            <StoryInnerFrame>
              <img
                src="/story.png"
                alt={t('storyImageAlt')}
                decoding="async"
              />
            </StoryInnerFrame>
          </StoryCard>
        </HeroGrid>
      </HeroSection>

      <HighlightsSection aria-label={t('whyChoose', { brand: BRAND_NAME })}>
        <Container>
          <HighlightsGrid>
            {highlights.map((item) => (
              <HighlightItem key={item.number}>
                <HighlightBadge aria-hidden="true">{item.number}</HighlightBadge>
                <div>
                  <h2>{t(item.title)}</h2>
                  <p>{t(item.body)}</p>
                </div>
              </HighlightItem>
            ))}
          </HighlightsGrid>
        </Container>
      </HighlightsSection>
    </>
  );
}
