import React from 'react';
import CartIcon from '../assets/cart-icon.svg';
import './Header.scss';

type HeaderProps = {
    cartCount: number;
    onCartClick: () => void;
    cartButtonRef: React.RefObject<HTMLButtonElement | null>;
  };

export default function Header({ cartCount, onCartClick, cartButtonRef }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-title">
        Vegetable <span className="shop-label">SHOP</span>
      </div>

      <button
        className="cart-button"
        onClick={onCartClick}
        ref={cartButtonRef}
        aria-label="Open cart"
      >
        {cartCount > 0 && <div className="cart-count">{cartCount}</div>}

        <img src={CartIcon} alt="Cart" className="cart-icon" />
        <span className="cart-text">Cart</span>
      </button>
    </header>
  );
}
