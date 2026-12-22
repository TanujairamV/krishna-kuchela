import React from 'react';
import styled, { keyframes } from 'styled-components';
import { useLanguage } from '../i18n/LanguageContext';

const marqueeScroll = keyframes`
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
`;

const MarqueeTrack = styled.div`
  display: inline-flex;
  align-items: center;
  animation: ${marqueeScroll} 38s linear infinite;
  will-change: transform;

  &:hover {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none !important;
    transform: none;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
    width: 100%;
  }
`;

const MarqueeBar = styled.div`
  background-color: ${({ theme }) => theme.colors.bgAlt};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  overflow: hidden;
  white-space: nowrap;
  padding-block: 0.55rem;

  &:hover ${MarqueeTrack} {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    overflow: visible;
    white-space: normal;
  }
`;

const MarqueeDuplicate = styled.div`
  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

const MarqueeUnit = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.9rem;
  padding-right: 2.5rem;
  font-family: 'Noto Serif Tamil', ${({ theme }) => theme.fonts.serif};
  font-size: 1.05rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.terracotta};

  @media (prefers-reduced-motion: reduce) {
    padding-right: 0;
    justify-content: center;
    flex-wrap: wrap;
  }
`;

const MarqueeLine = styled.span`
  white-space: nowrap;

  @media (prefers-reduced-motion: reduce) {
    white-space: normal;
  }
`;

const MarqueeSeparator = styled.span`
  color: ${({ theme }) => theme.colors.brass};
  font-weight: 700;
`;

export function Marquee() {
  const { t } = useLanguage();
  const lines = [t('marqueeLine1'), t('marqueeLine2'), t('marqueeLine3')];

  const unit = (
    <MarqueeUnit>
      {lines.map((line, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <MarqueeSeparator aria-hidden="true">•</MarqueeSeparator>
          )}
          <MarqueeLine>{line}</MarqueeLine>
        </React.Fragment>
      ))}
    </MarqueeUnit>
  );

  return (
    <MarqueeBar role="region">
      <MarqueeTrack>
        {unit}
        <MarqueeDuplicate aria-hidden="true">{unit}</MarqueeDuplicate>
      </MarqueeTrack>
    </MarqueeBar>
  );
}
