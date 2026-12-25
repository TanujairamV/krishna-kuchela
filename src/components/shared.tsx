import React, { useEffect, useRef, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const Container = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.layout.containerMax};
  margin-inline: auto;
  padding-inline: 1.25rem;
`;

export const TempleBorder = styled.div<{ $bottom?: boolean }>`
  height: 10px;
  background-color: ${({ theme }) => theme.colors.terracotta};
  background-image: linear-gradient(
      135deg,
      ${({ theme }) => theme.colors.brassLight} 25%,
      transparent 25%
    ),
    linear-gradient(
      225deg,
      ${({ theme }) => theme.colors.brassLight} 25%,
      transparent 25%
    );
  background-position: 0 0, 10px 0;
  background-size: 20px 10px;
  ${({ $bottom }) =>
    $bottom &&
    css`
      transform: rotate(180deg);
    `}
`;

const DividerWrap = styled.div`
  display: flex;
  justify-content: center;
  padding-block: 0.5rem;
  opacity: 0.92;
`;

export function KolamDivider() {
  return (
    <DividerWrap aria-hidden="true">
      <svg viewBox="0 0 280 28" width="280" height="28">
        <line
          x1="0"
          y1="14"
          x2="104"
          y2="14"
          stroke="#C59341"
          strokeWidth="1.2"
        />
        <circle cx="116" cy="14" r="2.2" fill="#8C2D19" />
        <path
          d="M140 4 L152 14 L140 24 L128 14 Z"
          fill="none"
          stroke="#8C2D19"
          strokeWidth="1.5"
        />
        <circle cx="140" cy="14" r="2.8" fill="#C59341" />
        <circle cx="164" cy="14" r="2.2" fill="#8C2D19" />
        <line
          x1="176"
          y1="14"
          x2="280"
          y2="14"
          stroke="#C59341"
          strokeWidth="1.2"
        />
      </svg>
    </DividerWrap>
  );
}

export const Eyebrow = styled.p`
  margin-bottom: 0.45rem;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.terracotta};
`;

export const Section = styled.section`
  padding-block: 3.5rem;

  @media (max-width: 599px) {
    padding-block: 2.25rem;
  }
`;

export const SectionHeader = styled.div`
  max-width: 660px;
  margin-inline: auto;
  margin-bottom: 2.25rem;
  text-align: center;

  h2 {
    font-size: clamp(1.7rem, 3.2vw, 2.35rem);
  }
`;

export const SectionLead = styled.p`
  color: ${({ theme }) => theme.colors.inkMuted};
  margin-bottom: 0;
`;

export type ButtonSize = 'sm' | 'md' | 'lg';

const sizeStyles = {
  sm: css`
    padding: 0.55rem 1.05rem;
    font-size: 0.875rem;
  `,
  md: css`
    padding: 0.72rem 1.3rem;
    font-size: 0.95rem;
  `,
  lg: css`
    padding: 0.88rem 1.55rem;
    font-size: 1rem;
  `,
};

const baseButtonStyles = css<{ $size?: ButtonSize; $fullWidth?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-family: ${({ theme }) => theme.fonts.sans};
  font-weight: 600;
  text-decoration: none;
  border-radius: 999px;
  border: 1.5px solid transparent;
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease,
    transform 0.18s ease, box-shadow 0.18s ease;
  ${({ $size = 'md' }) => sizeStyles[$size]}
  ${({ $fullWidth }) =>
    $fullWidth &&
    css`
      width: 100%;
    `}
`;

export const WhatsAppButton = styled.a<{
  $size?: ButtonSize;
  $fullWidth?: boolean;
}>`
  ${baseButtonStyles}
  background-color: ${({ theme }) => theme.colors.leaf};
  color: #ffffff;
  box-shadow: ${({ theme }) => theme.shadows.whatsapp};

  &:hover {
    background-color: ${({ theme }) => theme.colors.leafDark};
    transform: translateY(-1px);
  }

  @media (prefers-reduced-motion: reduce) {
    &:hover {
      transform: none;
    }
  }
`;

export const OutlineButton = styled.a<{
  $size?: ButtonSize;
  $fullWidth?: boolean;
}>`
  ${baseButtonStyles}
  background-color: transparent;
  color: ${({ theme }) => theme.colors.terracotta};
  border-color: ${({ theme }) => theme.colors.terracotta};

  &:hover {
    background-color: ${({ theme }) => theme.colors.terracottaSoft};
  }
`;

const WaIconSpan = styled.span`
  display: inline-block;
  width: 1.1em;
  height: 1.1em;
  flex-shrink: 0;
  background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.6 14.2c-.2.6-1.3 1.2-1.9 1.3-.5.1-1.1.1-1.8-.1a14 14 0 0 1-1.6-.6c-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 .9-2.2.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5.2.6.8 1.9.8 2.1.1.1.1.3 0 .5-.1.2-.2.3-.3.5l-.4.5c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.5 1.5.3.1.5.1.7-.1l.9-1c.2-.2.4-.2.7-.1l2 .9c.2.1.4.2.5.4.1.2.1.7-.1 1.3Z'/%3E%3C/svg%3E")
    center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.6 14.2c-.2.6-1.3 1.2-1.9 1.3-.5.1-1.1.1-1.8-.1a14 14 0 0 1-1.6-.6c-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 .9-2.2.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5.2.6.8 1.9.8 2.1.1.1.1.3 0 .5-.1.2-.2.3-.3.5l-.4.5c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.5 1.5.3.1.5.1.7-.1l.9-1c.2-.2.4-.2.7-.1l2 .9c.2.1.4.2.5.4.1.2.1.7-.1 1.3Z'/%3E%3C/svg%3E")
    center / contain no-repeat;
`;

export function WhatsAppIcon() {
  return <WaIconSpan aria-hidden="true" />;
}

const RevealBox = styled.div<{ $visible: boolean }>`
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: ${({ $visible }) => ($visible ? 'translateY(0)' : 'translateY(16px)')};
  animation: ${({ $visible }) =>
    $visible
      ? css`
          ${fadeUp} 0.48s ease both
        `
      : 'none'};

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    transform: none;
    animation: none;
  }
`;

export function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <RevealBox ref={ref} $visible={visible}>
      {children}
    </RevealBox>
  );
}
