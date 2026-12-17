import styled from 'styled-components';
import { recipes } from '../data/recipes';
import { useLanguage } from '../i18n/LanguageContext';
import {
  Container,
  Eyebrow,
  Reveal,
  Section,
  SectionHeader,
  SectionLead,
} from './shared';

const RecipesGrid = styled.div`
  display: grid;
  gap: 1.5rem;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 960px) {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
`;

const RecipeCard = styled.article<{ $index: number }>`
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.sm};
  transition: transform 0.24s ease, box-shadow 0.24s ease,
    border-color 0.24s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadows.md};
    border-color: ${({ theme }) => theme.colors.borderHover};
  }

  @media (min-width: 640px) and (max-width: 959px) {
    ${({ $index }) =>
      $index === 4 &&
      `
      grid-column: 1 / -1;
      display: grid;
      grid-template-columns: 1fr 1.15fr;
    `}
  }

  @media (min-width: 960px) {
    grid-column: ${({ $index }) => ($index < 2 ? 'span 3' : 'span 2')};
  }

  @media (prefers-reduced-motion: reduce) {
    &:hover {
      transform: none;
    }
  }
`;

const RecipeMedia = styled.div`
  position: relative;
  background: ${({ theme }) => theme.colors.bgAlt};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    transition: transform 0.4s ease;
  }

  ${RecipeCard}:hover & img {
    transform: scale(1.04);
  }

  @media (prefers-reduced-motion: reduce) {
    ${RecipeCard}:hover & img {
      transform: none;
    }
  }
`;

const TimeBadge = styled.span`
  position: absolute;
  bottom: 0.75rem;
  left: 0.75rem;
  padding: 0.28rem 0.7rem;
  border-radius: 999px;
  background: rgba(36, 23, 14, 0.82);
  backdrop-filter: blur(4px);
  color: #fffdf8;
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.02em;
`;

const RecipeBody = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.35rem;
`;

const RecipeCategory = styled.span`
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.brass};
  margin-bottom: 0.3rem;
`;

const RecipeTitle = styled.h3`
  font-size: 1.24rem;
  margin-bottom: 0.45rem;
`;

const TamilTitle = styled.span`
  font-family: ${({ theme }) => theme.fonts.tamil};
  font-size: 0.88em;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.terracotta};
`;

const RecipeDesc = styled.p`
  font-size: 0.93rem;
  color: ${({ theme }) => theme.colors.inkMuted};
  margin-bottom: 0.95rem;
`;

const RecommendedTag = styled.div`
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 0.35rem;
  padding: 0.28rem 0.7rem;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.terracottaSoft};
  color: ${({ theme }) => theme.colors.terracotta};
  font-size: 0.77rem;
  font-weight: 600;
  margin-bottom: 1rem;
`;

const StepsHeading = styled.p`
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.ink};
  margin: 0 0 0.55rem;
  padding-top: 0.85rem;
  border-top: 1px dashed ${({ theme }) => theme.colors.border};
`;

const StepsList = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.52rem;
`;

const StepItem = styled.li`
  display: grid;
  grid-template-columns: 22px 1fr;
  gap: 0.55rem;
  align-items: start;
  font-size: 0.87rem;
  line-height: 1.48;
  color: ${({ theme }) => theme.colors.inkMuted};
`;

const StepBullet = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.bgAlt};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.terracotta};
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 0.74rem;
  font-weight: 700;
  margin-top: 0.08rem;
`;

export function Recipes() {
  const { lang, t } = useLanguage();

  return (
    <Section id="recipes">
      <Container>
        <Reveal>
          <SectionHeader>
            <Eyebrow>{t('kitchenInspiration')}</Eyebrow>
            <h2>{t('recipesTitle')}</h2>
            <SectionLead>{t('recipesIntro')}</SectionLead>
          </SectionHeader>

          <RecipesGrid>
            {recipes.map((recipe, index) => (
              <RecipeCard key={recipe.id} $index={index}>
                <RecipeMedia>
                  <img
                    src={recipe.image}
                    alt={
                      lang === 'ta'
                        ? `${recipe.title.ta} (${recipe.title.en})`
                        : `${recipe.title.en} (${recipe.title.ta})`
                    }
                    loading="lazy"
                    decoding="async"
                    width={600}
                    height={450}
                  />
                  <TimeBadge>{recipe.prepTime[lang]}</TimeBadge>
                </RecipeMedia>

                <RecipeBody>
                  <RecipeCategory>{recipe.category[lang]}</RecipeCategory>
                  <RecipeTitle>
                    {lang === 'ta' ? (
                      <>
                        {recipe.title.ta}{' '}
                        <TamilTitle lang="en">({recipe.title.en})</TamilTitle>
                      </>
                    ) : (
                      <>
                        {recipe.title.en}{' '}
                        <TamilTitle lang="ta">({recipe.title.ta})</TamilTitle>
                      </>
                    )}
                  </RecipeTitle>
                  <RecipeDesc>{recipe.intro[lang]}</RecipeDesc>

                  <RecommendedTag>
                    {t('tryWith', { aval: recipe.recommendedAval[lang] })}
                  </RecommendedTag>

                  <StepsHeading>{t('simplePreparation')}</StepsHeading>
                  <StepsList>
                    {recipe.steps.map((step, stepIndex) => (
                      <StepItem key={stepIndex}>
                        <StepBullet aria-hidden="true">
                          {stepIndex + 1}
                        </StepBullet>
                        <span>{step[lang]}</span>
                      </StepItem>
                    ))}
                  </StepsList>
                </RecipeBody>
              </RecipeCard>
            ))}
          </RecipesGrid>
        </Reveal>
      </Container>
    </Section>
  );
}
