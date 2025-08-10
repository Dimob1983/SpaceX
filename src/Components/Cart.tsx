import { useState } from 'react';
import CartImg from '../assets/cart-icon.svg';
import LoaderImg from '../assets/loader.svg';
import Counter from './ButtonsCounter';
import './Card.scss';
import NewName from './NewName';
import { ProductType } from './types';
import { useCart } from './useCart';

type CardProps = {
  card?: ProductType;
};

export default function Card({ card }: CardProps) {
  const isLoading = !card;
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (isLoading) {
    return (
      <div className="card-mag loading">
        <div className="loader-centered">
          <img src={LoaderImg} alt="Loading" />
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (card) {
      addToCart(card, quantity);
      setQuantity(1);
    }
  };

  return (
    <div className="card-mag">
      <img className="mag-img" src={card.image} alt={card.name} />
      <div className="mag-stepper">
        <NewName newName={card} />
        <Counter quantity={quantity} setQuantity={setQuantity} />
      </div>
      <div className="mag-price">
        $ {card.price}
        <button className="mag-btn" onClick={handleAddToCart}>
          Add to cart
          <img className="mag-cart-img" src={CartImg} alt="Cart icon" />
        </button>
      </div>
    </div>
  );
}
