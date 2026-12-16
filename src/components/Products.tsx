import styled from 'styled-components';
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

export function Products() {
  return (
    <Section id="products">
      <Container>
        <Reveal>
          <SectionHeader>
            <Eyebrow>Our Pantry Selection</Eyebrow>
            <h2>Fresh Millet Flakes, Rava, Rice &amp; Flour</h2>
            <SectionLead>
              All 10 traditional varieties come in fresh{' '}
              <strong>250 g</strong> packs. Tap <strong>Order</strong> on any
              item to send your choice straight to our WhatsApp.
            </SectionLead>
          </SectionHeader>

          <ProductsGrid aria-live="polite">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductsGrid>
        </Reveal>
      </Container>
    </Section>
  );
}
