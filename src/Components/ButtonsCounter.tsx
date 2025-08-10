import './ButtonsCounter.scss';

type CounterProps = {
  quantity: number;
  setQuantity: React.Dispatch<React.SetStateAction<number>>;
};

export default function Counter({ quantity, setQuantity }: CounterProps) {
  const increment = () => setQuantity(prev => prev + 1);
  const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="counter">
      <button className="counter-btn" onClick={decrement}>−</button>
      <span className="counter-value">{quantity}</span>
      <button className="counter-btn" onClick={increment}>+</button>
    </div>
  );
}
