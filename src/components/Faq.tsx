import React from 'react';
import styled from 'styled-components';
import { BRAND_NAME } from '../data/products';
import { Container, Eyebrow, Reveal, Section, SectionHeader } from './shared';

const FaqContainer = styled(Container)`
  max-width: 820px;
`;

const FaqList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`;

const FaqDetails = styled.details`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;

  &[open] summary span:last-child::after {
    transform: translate(-50%, -50%) rotate(0deg);
    opacity: 0;
  }
`;

const FaqSummary = styled.summary`
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.1rem 1.25rem;
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1.06rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
  cursor: pointer;

  &::-webkit-details-marker {
    display: none;
  }

  &:hover {
    background-color: rgba(243, 232, 214, 0.45);
  }
`;

const FaqIcon = styled.span`
  position: relative;
  width: 20px;
  height: 20px;
  flex-shrink: 0;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 14px;
    height: 2px;
    background: ${({ theme }) => theme.colors.terracotta};
    border-radius: 2px;
    transform: translate(-50%, -50%);
    transition: transform 0.2s ease, opacity 0.2s ease;
  }

  &::after {
    transform: translate(-50%, -50%) rotate(90deg);
  }
`;

const FaqAnswer = styled.div`
  padding: 0 1.25rem 1.15rem;
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 0.96rem;

  p {
    margin-bottom: 0;
  }
`;

interface FaqItem {
  question: string;
  answer: React.ReactNode;
}

const faqItems: FaqItem[] = [
  {
    question: 'What grains and aval varieties do you offer?',
    answer: (
      <p>
        At {BRAND_NAME}, we offer 10 varieties in 250 g packs: Ragi Flakes,
        Pearl Flakes, White &amp; Red Sorghum Flakes, Wheat Flakes, Mapillai
        Samba Flakes, Ragi Rava, Pearl Rava, Karupu Kavuni Rice, and Foxtail
        Flour.
      </p>
    ),
  },
  {
    question: 'How are your millet flakes (aval) prepared?',
    answer: (
      <p>
        Whole grains are cleaned, gently steamed or roasted, and pressed into
        light flakes so they retain natural fibre and aroma while softening
        quickly with just a brief rinse or warm water.
      </p>
    ),
  },
  {
    question: 'How do I place an order?',
    answer: (
      <p>
        Tap <strong>Order</strong> on any product card to open WhatsApp with the
        item name, Tamil variety, 250 g pack size, and price pre-filled. You can
        also add multiple varieties in the same WhatsApp chat.
      </p>
    ),
  },
  {
    question: 'How should I store flakes, rava, and flour after opening?',
    answer: (
      <p>
        Transfer the contents into a clean, dry, airtight steel or glass
        container and keep it in a cool cupboard away from moisture. Always use
        a dry spoon when scooping.
      </p>
    ),
  },
  {
    question: 'What is the shelf life of your products?',
    answer: (
      <p>
        Because our millet flakes, rava, rice, and foxtail flour contain no
        chemical preservatives, they are best enjoyed within 2 to 3 months in an
        airtight jar for peak freshness and aroma.
      </p>
    ),
  },
  {
    question: 'Where do you deliver and how long does it take?',
    answer: (
      <p>
        We offer local delivery across selected Chennai neighbourhoods within 1
        to 2 business days, and parcel shipping across Tamil Nadu in 2 to 4
        business days. Delivery charges are confirmed on WhatsApp before payment.
      </p>
    ),
  },
  {
    question: 'What payment methods do you accept?',
    answer: (
      <p>
        We accept UPI payments (GPay, PhonePe, Paytm, BHIM) and bank transfers
        once your order is confirmed on WhatsApp.
      </p>
    ),
  },
  {
    question: 'Can you share a quick 5-minute aval recipe?',
    answer: (
      <p>
        For quick <strong>Sweet Millet Aval</strong>: rinse 1 cup of Ragi or
        Mapillai Samba Flakes briefly and drain for 5 minutes until soft. Toss
        with freshly grated coconut, powdered palm jaggery, cardamom, and warm
        ghee with roasted cashews.
      </p>
    ),
  },
];

export function Faq() {
  return (
    <Section id="faq">
      <FaqContainer>
        <Reveal>
          <SectionHeader>
            <Eyebrow>Common Questions</Eyebrow>
            <h2>Frequently Asked Questions</h2>
          </SectionHeader>

          <FaqList>
            {faqItems.map((item) => (
              <FaqDetails key={item.question}>
                <FaqSummary>
                  <span>{item.question}</span>
                  <FaqIcon aria-hidden="true" />
                </FaqSummary>
                <FaqAnswer>{item.answer}</FaqAnswer>
              </FaqDetails>
            ))}
          </FaqList>
        </Reveal>
      </FaqContainer>
    </Section>
  );
}
