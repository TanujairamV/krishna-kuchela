import styled, { css, keyframes } from 'styled-components';
import { useCart } from '../context/CartContext';
import { Product } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';

const pulseIn = keyframes`
  0% { transform: scale(0.92); opacity: 0.6; }
  60% { transform: scale(1.04); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
`;

const Card = styled.article<{ $inCart: boolean }>`
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.surface};
  border: 1.5px solid
    ${({ theme, $inCart }) =>
      $inCart ? theme.colors.brassLight : theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.sm};
  transition: transform 0.22s ease, box-shadow 0.22s ease,
    border-color 0.22s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${({ theme }) => theme.shadows.md};
    border-color: ${({ theme }) => theme.colors.borderHover};
  }

  @media (prefers-reduced-motion: reduce) {
    &:hover {
      transform: none;
    }
  }
`;

const Media = styled.div`
  position: relative;
  background: ${({ theme }) => theme.colors.bgAlt};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  overflow: hidden;

  img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    transition: transform 0.35s ease;
  }

  ${Card}:hover & img {
    transform: scale(1.02);
  }

  @media (prefers-reduced-motion: reduce) {
    ${Card}:hover & img {
      transform: none;
    }
  }
`;

const CartBadgePill = styled.span`
  position: absolute;
  top: 0.7rem;
  right: 0.7rem;
  padding: 0.26rem 0.65rem;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.terracotta};
  color: #fffdf8;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  box-shadow: 0 3px 10px rgba(36, 23, 14, 0.22);
  animation: ${pulseIn} 0.22s ease;
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.25rem;
`;

const Title = styled.h3`
  font-size: 1.18rem;
  margin-bottom: 0.45rem;
`;

const TamilName = styled.span`
  font-family: ${({ theme }) => theme.fonts.tamil};
  font-size: 0.92em;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.terracotta};
`;

const Description = styled.p`
  font-size: 0.94rem;
  color: ${({ theme }) => theme.colors.inkMuted};
  margin-bottom: 1.15rem;
  flex: 1;
`;

const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 0.95rem;
  border-top: 1px dashed ${({ theme }) => theme.colors.border};
`;

const PackWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
`;

const PriceRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.4rem;
  flex-wrap: wrap;
`;

const PriceTag = styled.span`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1.2rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.terracotta};
  line-height: 1.15;
`;

const PackSize = styled.span`
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.84rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.inkMuted};
  line-height: 1.2;
`;

const PackStatus = styled.span<{ $active: boolean }>`
  font-size: 0.78rem;
  font-weight: 600;
  color: ${({ theme, $active }) =>
    $active ? theme.colors.leaf : theme.colors.inkMuted};
`;

const QuantityControl = styled.div<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  padding: 3px;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.bg};
  border: 1.5px solid
    ${({ theme, $active }) =>
      $active ? theme.colors.terracotta : theme.colors.border};
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
`;

const StepButton = styled.button<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 0;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.16s ease, color 0.16s ease,
    transform 0.12s ease;

  ${({ theme, $primary }) =>
    $primary
      ? css`
          background: ${theme.colors.terracotta};
          color: #fffdf8;

          &:hover:not(:disabled) {
            background: ${theme.colors.terracottaDark};
          }
        `
      : css`
          background: ${theme.colors.surface};
          color: ${theme.colors.ink};

          &:hover:not(:disabled) {
            background: ${theme.colors.terracottaSoft};
            color: ${theme.colors.terracotta};
          }
        `}

  &:active:not(:disabled) {
    transform: scale(0.92);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const QtyReadout = styled.span`
  min-width: 28px;
  text-align: center;
  font-size: 0.95rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.ink};
  font-variant-numeric: tabular-nums;
`;

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { getQuantity, incrementItem, decrementItem, lastAddedId } = useCart();
  const { lang, t } = useLanguage();
  const quantity = getQuantity(product.id);
  const justAdded = lastAddedId === product.id;
  const localizedName =
    lang === 'ta'
      ? `${product.name.ta} (${product.name.en})`
      : `${product.name.en} (${product.name.ta})`;

  return (
    <Card $inCart={quantity > 0}>
      <Media>
        <img
          src={product.image}
          alt={localizedName}
          loading="lazy"
          decoding="async"
          width={600}
          height={450}
        />
        {quantity > 0 && (
          <CartBadgePill key={justAdded ? `${quantity}-pop` : 'static'}>
            {quantity} {t('inCart')}
          </CartBadgePill>
        )}
      </Media>

      <Body>
        <Title>
          {lang === 'ta' ? (
            <>
              {product.name.ta} <TamilName lang="en">({product.name.en})</TamilName>
            </>
          ) : (
            <>
              {product.name.en}{' '}
              <TamilName lang="ta">({product.name.ta})</TamilName>
            </>
          )}
        </Title>
        <Description>{product.description[lang]}</Description>

        <Footer>
          <PackWrap>
            <PriceRow>
              <PriceTag>₹{product.price}</PriceTag>
              <PackSize>{product.packSize[lang]} {t('pack')}</PackSize>
            </PriceRow>
            <PackStatus $active={quantity > 0}>
              {quantity > 0 ? t('addedToCart') : t('tapToAdd')}
            </PackStatus>
          </PackWrap>

          <QuantityControl
            $active={quantity > 0}
            role="group"
            aria-label={t('quantityControls', { name: product.name[lang] })}
          >
            <StepButton
              type="button"
              onClick={() => decrementItem(product.id)}
              disabled={quantity === 0}
              aria-label={t('removeOneFromCart', { name: product.name[lang] })}
            >
              &minus;
            </StepButton>
            <QtyReadout aria-live="polite">{quantity}</QtyReadout>
            <StepButton
              type="button"
              $primary
              onClick={() => incrementItem(product.id)}
              aria-label={t('addOneToCart', { name: product.name[lang] })}
            >
              +
            </StepButton>
          </QuantityControl>
        </Footer>
      </Body>
    </Card>
  );
}
