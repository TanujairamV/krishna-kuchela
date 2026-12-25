import styled, { ThemeProvider, createGlobalStyle } from 'styled-components';
import { About } from './components/About';
import { CartDrawer } from './components/CartDrawer';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Location } from './components/Location';
import { Marquee } from './components/Marquee';
import { Hero } from './components/Hero';
import { Products } from './components/Products';
import { Recipes } from './components/Recipes';
import { KolamDivider, TempleBorder } from './components/shared';
import { CartProvider } from './context/CartContext';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { theme } from './theme';

const GlobalStyle = createGlobalStyle`
  :root {
    --bg: ${({ theme: t }) => t.colors.bg};
    --bg-alt: ${({ theme: t }) => t.colors.bgAlt};
    --surface: ${({ theme: t }) => t.colors.surface};
    --ink: ${({ theme: t }) => t.colors.ink};
    --ink-muted: ${({ theme: t }) => t.colors.inkMuted};
    --terracotta: ${({ theme: t }) => t.colors.terracotta};
    --terracotta-dark: ${({ theme: t }) => t.colors.terracottaDark};
    --terracotta-soft: ${({ theme: t }) => t.colors.terracottaSoft};
    --brass: ${({ theme: t }) => t.colors.brass};
    --brass-light: ${({ theme: t }) => t.colors.brassLight};
    --leaf: ${({ theme: t }) => t.colors.leaf};
    --leaf-dark: ${({ theme: t }) => t.colors.leafDark};
    --border: ${({ theme: t }) => t.colors.border};
    --font-serif: ${({ theme: t }) => t.fonts.serif};
    --font-sans: ${({ theme: t }) => t.fonts.sans};
    --font-tamil: ${({ theme: t }) => t.fonts.tamil};
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: calc(${({ theme: t }) => t.layout.headerHeight} + 16px);
  }

  @media (max-width: 599px) {
    html {
      scroll-padding-top: 72px;
    }

    body {
      overflow-x: hidden;
      -webkit-tap-highlight-color: transparent;
    }

    footer {
      padding-bottom: calc(92px + env(safe-area-inset-bottom));
    }
  }

  body {
    margin: 0;
    background-color: ${({ theme: t }) => t.colors.bg};
    color: ${({ theme: t }) => t.colors.ink};
    font-family: ${({ theme: t }) => t.fonts.sans};
    font-size: 1rem;
    line-height: 1.65;
    -webkit-font-smoothing: antialiased;
  }

  html[lang='ta'] body {
    line-height: 1.7;
  }

  img {
    display: block;
    max-width: 100%;
    height: auto;
  }

  h1,
  h2,
  h3 {
    margin: 0 0 0.65rem;
    font-family: ${({ theme: t }) => t.fonts.serif};
    color: ${({ theme: t }) => t.colors.ink};
    line-height: 1.24;
    letter-spacing: -0.01em;
  }

  html[lang='ta'] body h1,
  html[lang='ta'] body h2,
  html[lang='ta'] body h3 {
    font-family: 'Noto Serif Tamil', ${({ theme: t }) => t.fonts.serif};
    line-height: 1.5;
    letter-spacing: 0;
  }

  html[lang='ta'] body p,
  html[lang='ta'] body a,
  html[lang='ta'] body button,
  html[lang='ta'] body dt,
  html[lang='ta'] body dd,
  html[lang='ta'] body li {
    overflow-wrap: anywhere;
  }

  html[lang='ta'] body p,
  html[lang='ta'] body li {
    line-height: 1.7;
  }

  p {
    margin: 0 0 1rem;
  }

  a {
    color: inherit;
  }

  :focus-visible {
    outline: 2.5px solid ${({ theme: t }) => t.colors.terracotta};
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

const SkipLink = styled.a`
  position: absolute;
  left: -9999px;
  top: 0;
  z-index: 200;
  background: ${({ theme: t }) => t.colors.terracotta};
  color: #fffdf8;
  padding: 0.75rem 1.25rem;
  font-weight: 600;
  border-radius: 0 0 ${({ theme: t }) => t.radii.sm} 0;

  &:focus {
    left: 0;
  }
`;

function LocalizedApp() {
  const { t } = useLanguage();

  return (
    <>
      <SkipLink href="#main-content">{t('skipToMain')}</SkipLink>
      <TempleBorder aria-hidden="true" />
      <Header />
      <Marquee />
      <main id="main-content">
        <Hero />
        <KolamDivider />
        <Products />
        <About />
        <Recipes />
        <Contact />
        <Location />
      </main>
      <TempleBorder $bottom aria-hidden="true" />
      <Footer />
      <CartDrawer />
    </>
  );
}

export function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <LanguageProvider>
        <CartProvider>
          <LocalizedApp />
        </CartProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
