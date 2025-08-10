import { useEffect, useState } from "react";
import Card from './Card';
import GetData, { DataProps } from './GetData';
import './Main.scss';

export default function Main() {
  const [product, setProduct] = useState<DataProps []>([]);
  const [loading, setLoading] = useState(true);

  async function fetchProducts() {
    try {
      const data = await GetData();
      setProduct(data);
      setLoading(false);
      
    } catch (error) {
      if (error instanceof Error) {
        console.error('Ошибка загрузки:', error.message);
        throw new Error('Ошибка загрузки: ' + error.message);
      } else {
        throw new Error('Неизвестная ошибка при загрузке данных');
        
      }
    }
    
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      <div className='mag-title'>Catalog</div>
      <div className='mag-main'>
        {loading
          ? Array.from({ length: 6 }).map((_, index) => (
              <Card key={index} />
            ))
          : product.map((item) => (
              <Card key={item.id} card={item} />
            ))}
      </div>
    </>
  );
}
