export type ProductType = {
    id: string;
    name: string;
    image: string;
    price: number;
    category: string;
    // quantity: number;
  };
  
  export type CartItem = ProductType & {
    quantity: number;
  };
  