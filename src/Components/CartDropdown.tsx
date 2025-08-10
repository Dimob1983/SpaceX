import { Box, Button, Image, Text } from '@mantine/core';
import { useEffect, useRef } from 'react';
import EmptyImg from '../assets/cart_empty.svg';
import { useCart } from './useCart';

interface CartDropdownProps {
  anchorRef: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
}

export default function CartDropdown({ anchorRef, onClose }: CartDropdownProps) {
  const { cart, clearCart } = useCart();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        anchorRef.current &&
        !anchorRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose, anchorRef]);

  return (
    <Box
      ref={dropdownRef}
      style={{
        position: 'absolute',
        top: '60px',
        right: '20px',
        zIndex: 1000,
        background: 'white',
        padding: '16px',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        borderRadius: '8px',
        width: '300px',
      }}
    >
      <Text fw={500} mb="sm">
        Корзина
      </Text>
      
      {cart.length === 0 ? (
        <Text>
          <img src={EmptyImg} alt="" />
          <p>Корзина пуста</p>
        </Text>
      ) : (
        <>
          {cart.map((item) => (
            <Box
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '12px',
              }}
            >
              <Image src={item.image} alt={item.name} width={40} height={40} radius="sm" mr="sm" />
              <Box>
                <Text size="sm">{item.name}</Text>
                <Text size="xs" color="gray">
                  {item.price} × {item.quantity}
                </Text>
              </Box>
            </Box>
          ))}

          <Button fullWidth variant="outline" color="red" mt="sm" onClick={clearCart}>
            Очистить корзину
          </Button>
          <div style={{ marginTop: 16, fontWeight: 'bold', fontSize: 18 }}>
            Итого: ${total.toFixed(2)}
          </div>
        </>
      )}
    </Box>
  );
}
