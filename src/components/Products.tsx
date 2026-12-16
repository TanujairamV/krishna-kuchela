import styled from 'styled-components';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { ProductCard } from './ProductCard';
import {
  Container,
  Eyebrow,
  Reveal,
  Section,
  SectionHeader,
  SectionLead,
} from './shared';

const ProductsGrid = styled.div`
  display: grid;
  gap: 1.5rem;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 900px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const CartBanner = styled.div`
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.1rem 1.4rem;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.bgAlt};
  border: 1.5px solid ${({ theme }) => theme.colors.brassLight};
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

const CartBannerText = styled.p`
  margin: 0;
  font-size: 0.96rem;
  color: ${({ theme }) => theme.colors.ink};

  strong {
    color: ${({ theme }) => theme.colors.terracotta};
  }
`;

const ReviewCartBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.65rem 1.25rem;
  border-radius: 999px;
  border: 0;
  background: ${({ theme }) => theme.colors.terracotta};
  color: #fffdf8;
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.18s ease, transform 0.18s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.terracottaDark};
    transform: translateY(-1px);
  }
`;

export function Products() {
  const { totalItems, openCart } = useCart();

  return (
    <Section id="products">
      <Container>
        <Reveal>
          <SectionHeader>
            <Eyebrow>Our Pantry Selection</Eyebrow>
            <h2>Fresh Millet Flakes, Rava, Rice &amp; Flour</h2>
            <SectionLead>
              All 10 traditional varieties come in fresh{' '}
              <strong>250 g</strong> packs. Use <strong>+</strong> and{' '}
              <strong>&minus;</strong> to build your cart, then send your
              complete order on WhatsApp.
            </SectionLead>
          </SectionHeader>

          <ProductsGrid aria-live="polite">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductsGrid>

          {totalItems > 0 && (
            <CartBanner>
              <CartBannerText>
                You have <strong>{totalItems}</strong>{' '}
                {totalItems === 1 ? 'pack' : 'packs'} ready in your cart.
              </CartBannerText>
              <ReviewCartBtn type="button" onClick={openCart}>
                <span>Review Cart &amp; Checkout</span>
                <span aria-hidden="true">&rarr;</span>
              </ReviewCartBtn>
            </CartBanner>
          )}
        </Reveal>
      </Container>
    </Section>
  );
}
