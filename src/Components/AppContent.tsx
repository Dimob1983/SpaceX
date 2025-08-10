import { useRef, useState } from 'react';
import CartDropdown from './CartDropdown';
import Header from './Header';
import Main from './Main';
import { useCart } from './useCart';

export default function AppContent() {
    const { cart } = useCart();
    const [isCartOpen, setIsCartOpen] = useState(false);
    const cartButtonRef = useRef<HTMLButtonElement | null>(null);
  
    const handleCartClick = () => setIsCartOpen(prev => !prev);
  
    return (
      <>
        <Header
          cartCount={cart.length}
          onCartClick={handleCartClick}
          cartButtonRef={cartButtonRef}
        />
        {isCartOpen && (
          <CartDropdown anchorRef={cartButtonRef} onClose={() => setIsCartOpen(false)} />
        )}
        <Main />
      </>
    );
  }