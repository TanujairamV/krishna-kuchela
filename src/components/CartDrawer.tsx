import React, { useEffect, useRef } from 'react';
import styled, { css } from 'styled-components';
import { useCart } from '../context/CartContext';
import { BRAND_NAME, BRAND_NAME_TA } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { WhatsAppButton, WhatsAppIcon } from './shared';

const Backdrop = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 240;
  background: rgba(36, 23, 14, 0.48);
  backdrop-filter: blur(3px);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  pointer-events: ${({ $open }) => ($open ? 'auto' : 'none')};
  transition: opacity 0.28s ease, visibility 0.28s ease;
`;

const DrawerPanel = styled.aside<{ $open: boolean }>`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 250;
  width: min(100vw, 430px);
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.surface};
  border-left: 1.5px solid ${({ theme }) => theme.colors.border};
  box-shadow: -12px 0 36px rgba(36, 23, 14, 0.16);
  transform: ${({ $open }) => ($open ? 'translateX(0)' : 'translateX(100%)')};
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    visibility 0.3s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const DrawerHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.15rem 1.35rem;
  background: ${({ theme }) => theme.colors.bg};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const TitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;

  h2 {
    margin: 0;
    font-size: 1.25rem;
    line-height: 1.2;
  }
`;

const CountPill = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.terracottaSoft};
  color: ${({ theme }) => theme.colors.terracotta};
  font-size: 0.78rem;
  font-weight: 700;
`;

const CloseButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.ink};
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.16s ease, border-color 0.16s ease,
    color 0.16s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.terracottaSoft};
    border-color: ${({ theme }) => theme.colors.terracotta};
    color: ${({ theme }) => theme.colors.terracotta};
  }
`;

const DrawerBody = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1.25rem 1.35rem;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 3rem 1.25rem;
  height: 100%;
  min-height: 280px;
`;

const EmptyIconWrap = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.bgAlt};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.terracotta};
  margin-bottom: 1rem;
`;

const EmptyTitle = styled.p`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1.18rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.ink};
  margin-bottom: 0.4rem;
`;

const EmptyText = styled.p`
  font-size: 0.92rem;
  color: ${({ theme }) => theme.colors.inkMuted};
  max-width: 30ch;
  margin-bottom: 1.4rem;
`;

const BrowseButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.72rem 1.4rem;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.terracotta};
  color: #fffdf8;
  font-weight: 600;
  font-size: 0.92rem;
  text-decoration: none;
  transition: background-color 0.18s ease, transform 0.18s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.terracottaDark};
    transform: translateY(-1px);
  }
`;

const CartList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
`;

const CartItemRow = styled.li`
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 0.9rem;
  align-items: start;
  padding: 0.9rem;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.bg};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

const ItemThumb = styled.img`
  width: 64px;
  height: 52px;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.bgAlt};
`;

const ItemContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  min-width: 0;
`;

const ItemTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
`;

const ItemNames = styled.div`
  min-width: 0;
`;

const ItemNameEn = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.ink};
  line-height: 1.25;
`;

const ItemMeta = styled.p`
  margin: 0.15rem 0 0;
  font-size: 0.82rem;
  color: ${({ theme }) => theme.colors.inkMuted};
`;

const RemoveBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.25rem 0.5rem;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: transparent;
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
  transition: color 0.16s ease, background-color 0.16s ease,
    border-color 0.16s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.terracotta};
    background: ${({ theme }) => theme.colors.terracottaSoft};
    border-color: rgba(140, 45, 25, 0.22);
  }
`;

const StepperRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

const QtyLabel = styled.span`
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.inkMuted};
`;

const Stepper = styled.div`
  display: inline-flex;
  align-items: center;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 999px;
  padding: 2px;
`;

const StepBtn = styled.button<{ $plus?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.colors.ink};
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease,
    transform 0.12s ease;

  ${({ $plus, theme }) =>
    $plus &&
    css`
      background: ${theme.colors.terracottaSoft};
      color: ${theme.colors.terracotta};
    `}

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.terracotta};
    color: #fffdf8;
  }

  &:active:not(:disabled) {
    transform: scale(0.92);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const QtyValue = styled.span`
  min-width: 28px;
  text-align: center;
  font-size: 0.9rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.ink};
`;

const DrawerFooter = styled.div`
  padding: 1.15rem 1.35rem max(1.35rem, env(safe-area-inset-bottom));
  background: ${({ theme }) => theme.colors.bg};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`;

const SummaryRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 700;
  font-size: 0.96rem;
  color: ${({ theme }) => theme.colors.ink};
`;

const TotalPriceValue = styled.span`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1.18rem;
  color: ${({ theme }) => theme.colors.terracotta};
`;

const FooterHint = styled.p`
  margin: 0;
  font-size: 0.82rem;
  color: ${({ theme }) => theme.colors.inkMuted};
  line-height: 1.45;
`;

const ClearCartBtn = styled.button`
  align-self: center;
  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: underline;
  cursor: pointer;
  padding: 0.2rem 0.5rem;

  &:hover {
    color: ${({ theme }) => theme.colors.terracotta};
  }
`;

export function CartDrawer() {
  const {
    items,
    totalItems,
    totalPrice,
    isOpen,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
    closeCart,
    checkoutWhatsAppUrl,
  } = useCart();
  const { lang, t } = useLanguage();
  const brand = lang === 'ta' ? BRAND_NAME_TA : BRAND_NAME;

  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeCart();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeCart]);

  const externalProps = checkoutWhatsAppUrl.startsWith('http')
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <>
      <Backdrop $open={isOpen} onClick={closeCart} aria-hidden="true" />
      <DrawerPanel
        $open={isOpen}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        aria-hidden={!isOpen}
      >
        <DrawerHeader>
          <TitleGroup>
            <h2 id="cart-drawer-title">{t('yourCart')}</h2>
            <CountPill aria-live="polite">
              {totalItems} {t(totalItems === 1 ? 'packSingular' : 'packPlural')}
            </CountPill>
          </TitleGroup>
          <CloseButton
            ref={closeBtnRef}
            type="button"
            aria-label={t('closeCart')}
            onClick={closeCart}
          >
            &times;
          </CloseButton>
        </DrawerHeader>

        <DrawerBody>
          {items.length === 0 ? (
            <EmptyState>
              <EmptyIconWrap aria-hidden="true">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </EmptyIconWrap>
              <EmptyTitle>{t('emptyCart')}</EmptyTitle>
              <EmptyText>{t('emptyCartText', { brand })}</EmptyText>
              <BrowseButton href="#products" onClick={closeCart}>
                {t('browseProducts')}
              </BrowseButton>
            </EmptyState>
          ) : (
            <CartList>
              {items.map(({ product, quantity }) => (
                <CartItemRow key={product.id}>
                  <ItemThumb
                    src={product.image}
                    alt={
                      lang === 'ta'
                        ? `${product.name.ta} (${product.name.en})`
                        : `${product.name.en} (${product.name.ta})`
                    }
                    width={64}
                    height={52}
                  />
                  <ItemContent>
                    <ItemTop>
                      <ItemNames>
                        <ItemNameEn>
                          {product.name[lang]}{' '}
                          <span lang={lang === 'ta' ? 'en' : 'ta'}>
                            ({product.name[lang === 'ta' ? 'en' : 'ta']})
                          </span>
                        </ItemNameEn>
                        <ItemMeta>
                          {product.packSize[lang]} {t('pack')} &middot; ₹{product.price} &times; {quantity} = <strong>₹{product.price * quantity}</strong>
                        </ItemMeta>
                      </ItemNames>
                      <RemoveBtn
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={t('removeProduct', { name: product.name[lang] })}
                      >
                        {t('remove')}
                      </RemoveBtn>
                    </ItemTop>

                    <StepperRow>
                      <QtyLabel>{t('quantity')}</QtyLabel>
                      <Stepper>
                        <StepBtn
                          type="button"
                          onClick={() => decrementItem(product.id)}
                          aria-label={t('decreaseQuantity', {
                            name: product.name[lang],
                          })}
                        >
                          &minus;
                        </StepBtn>
                        <QtyValue aria-live="polite">{quantity}</QtyValue>
                        <StepBtn
                          type="button"
                          $plus
                          onClick={() => incrementItem(product.id)}
                          aria-label={t('increaseQuantity', {
                            name: product.name[lang],
                          })}
                        >
                          +
                        </StepBtn>
                      </Stepper>
                    </StepperRow>
                  </ItemContent>
                </CartItemRow>
              ))}
            </CartList>
          )}
        </DrawerBody>

        {items.length > 0 && (
          <DrawerFooter>
            <SummaryRow>
              <span>{t('totalItems')}</span>
              <span>
                {totalItems} {t(totalItems === 1 ? 'packSingular' : 'packPlural')}
              </span>
            </SummaryRow>
            <SummaryRow>
              <span>{t('totalAmount')}</span>
              <TotalPriceValue>₹{totalPrice}</TotalPriceValue>
            </SummaryRow>
            <FooterHint>{t('cartFooterHint', { brand })}</FooterHint>
            <WhatsAppButton
              href={checkoutWhatsAppUrl}
              $size="lg"
              $fullWidth
              {...externalProps}
            >
              <WhatsAppIcon />
              <span>{t('checkoutWhatsApp')}</span>
            </WhatsAppButton>
            <ClearCartBtn type="button" onClick={clearCart}>
              {t('clearAll')}
            </ClearCartBtn>
          </DrawerFooter>
        )}
      </DrawerPanel>
    </>
  );
}
