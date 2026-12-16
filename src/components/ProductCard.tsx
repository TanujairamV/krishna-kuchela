import React, { useState } from 'react';
import styled from 'styled-components';
import {
  Product,
  buildOrderMessage,
  buildWhatsAppUrl,
} from '../data/products';
import { WhatsAppButton, WhatsAppIcon } from './shared';

const Card = styled.article`
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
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
  margin-bottom: 1.1rem;
  flex: 1;
`;

const SizeLabel = styled.span`
  display: block;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${({ theme }) => theme.colors.inkMuted};
  margin-bottom: 0.45rem;
`;

const SizeOptions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.15rem;
`;

const SizeButton = styled.button`
  padding: 0.42rem 0.85rem;
  border-radius: 999px;
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.bg};
  color: ${({ theme }) => theme.colors.ink};
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.16s ease, border-color 0.16s ease,
    color 0.16s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.brass};
  }

  &[aria-checked='true'] {
    background-color: ${({ theme }) => theme.colors.terracotta};
    border-color: ${({ theme }) => theme.colors.terracotta};
    color: #fffdf8;
  }
`;

const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 0.9rem;
  border-top: 1px dashed ${({ theme }) => theme.colors.border};
`;

const PriceWrap = styled.div`
  display: flex;
  flex-direction: column;
`;

const PriceCaption = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.inkMuted};
`;

const PriceValue = styled.span`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1.38rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.ink};
  line-height: 1.15;
`;

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const sizes = product.sizes;
  const activeSize = sizes[selectedIndex] ?? sizes[0];
  const showSizeSelector = sizes.length > 1;

  const orderUrl = activeSize
    ? buildWhatsAppUrl(buildOrderMessage(product, activeSize))
    : '#contact';

  const externalProps = orderUrl.startsWith('http')
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  function handleSizeKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) {
    let targetIdx: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      targetIdx = (idx + 1) % sizes.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      targetIdx = (idx - 1 + sizes.length) % sizes.length;
    }
    if (targetIdx !== null) {
      event.preventDefault();
      setSelectedIndex(targetIdx);
      const siblings =
        event.currentTarget.parentElement?.querySelectorAll('button');
      siblings?.[targetIdx]?.focus();
    }
  }

  return (
    <Card>
      <Media>
        <img
          src={product.image}
          alt={`${product.nameEn} (${product.nameTa})`}
          loading="lazy"
          decoding="async"
          width={600}
          height={450}
        />
      </Media>

      <Body>
        <Title>
          {product.nameEn}{' '}
          <TamilName lang="ta">({product.nameTa})</TamilName>
        </Title>
        <Description>{product.description}</Description>

        {showSizeSelector && (
          <>
            <SizeLabel id={`size-label-${product.id}`}>Pack Size</SizeLabel>
            <SizeOptions
              role="radiogroup"
              aria-labelledby={`size-label-${product.id}`}
            >
              {sizes.map((size, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <SizeButton
                    key={size.label}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelectedIndex(idx)}
                    onKeyDown={(e) => handleSizeKeyDown(e, idx)}
                  >
                    {size.label}
                  </SizeButton>
                );
              })}
            </SizeOptions>
          </>
        )}

        <Footer>
          <PriceWrap>
            <PriceCaption>
              {activeSize ? `${activeSize.label} pack` : 'Pack price'}
            </PriceCaption>
            <PriceValue aria-live="polite">
              {activeSize ? `₹${activeSize.price}` : '—'}
            </PriceValue>
          </PriceWrap>

          <WhatsAppButton
            href={orderUrl}
            $size="md"
            aria-label={
              activeSize
                ? `Order ${product.nameEn} ${activeSize.label} for ₹${activeSize.price} on WhatsApp`
                : `Order ${product.nameEn} on WhatsApp`
            }
            {...externalProps}
          >
            <WhatsAppIcon />
            <span>Order</span>
          </WhatsAppButton>
        </Footer>
      </Body>
    </Card>
  );
}
