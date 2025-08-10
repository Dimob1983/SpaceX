import { act, renderHook } from '@testing-library/react';
import React from 'react';
import { CartProvider } from './CartProvider';
import { ProductType } from './types';
import { useCart } from './useCart';

const testProduct: ProductType = {
  id: '1',
  name: 'Test Product',
  image: 'test.jpg',
  price: 100,
  category: 'TestCategory',
};

describe('CartProvider and useCart', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <CartProvider>{children}</CartProvider>
  );

  test('Добавляет товары в корзину в нужном количестве', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(testProduct, 3);
    });

    expect(result.current.cart).toHaveLength(1);
    expect(result.current.cart[0].quantity).toBe(3);
  });

  test('Увеличивает количество, если товар уже есть в корзине', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(testProduct, 2);
      result.current.addToCart(testProduct, 1);
    });

    expect(result.current.cart).toHaveLength(1);
    expect(result.current.cart[0].quantity).toBe(3);
  });

  test('Удаляет товар из корзины', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(testProduct, 2);
      result.current.removeFromCart(testProduct.id);
    });

    expect(result.current.cart).toHaveLength(0);
  });

  test('Очищает корзину', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(testProduct, 2);
      result.current.clearCart();
    });

    expect(result.current.cart).toHaveLength(0);
  });
});

